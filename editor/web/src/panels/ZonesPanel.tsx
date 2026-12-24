import { coverageOf, selfIntersects } from '../../../shared/geometry';
import { ZONE_TYPES, type Floor, type Zone, type ZoneType } from '../../../shared/plan';
import { removeSelected } from '../canvas/Canvas';
import { usePresence } from '../history';
import { liveStore, rangeMm } from '../liveStore';
import * as ops from '../ops';
import { editFloor, planStore } from '../planStore';
import { select, sensorColor, uiStore } from '../ui';
import { AreaFields, Entities } from './AreaFields';
import { Back, Section, SelectField, TextField, Toggle } from './controls';
import { CornerButton, GroupPanel, MORE_HINT } from './LayoutPanel';

const TYPE_HELP: Record<ZoneType, string> = {
  regular: 'Gets its own occupancy and people count in Home Assistant.',
  exclusion: 'Nobody is detected here. Use it for fans, curtains and other things that move.',
};

/** Which sensors can see a zone, so a badly watched one stands out. */
const SeenBy = ({ floor, zone }: { floor: Floor; zone: Zone }) => {
  const infos = liveStore.use((s) => s.sensors) ?? [];
  const plan = planStore.use((s) => s.plan);
  const states = liveStore.get().states;
  const seen = floor.sensors.flatMap((s) => {
    const info = infos.find((i) => i.id === s.id);
    const share = info ? Math.round(coverageOf(zone.points, s, rangeMm(states, info), info.fovDeg) * 100) : 0;
    return info && share > 0 ? [{ id: s.id, name: info.name, share }] : [];
  });
  if (infos.length === 0) return null;
  return (
    <Section title="Watched by">
      {seen.length === 0 && <p className="warning">No sensor can see this zone.</p>}
      {seen.sort((a, b) => b.share - a.share).map((s) => (
        <div key={s.id} className="seen-by">
          <span className="swatch" style={{ background: sensorColor(plan, s.id) }} />
          <span>{s.name}</span>
          <small>sees {s.share}%</small>
        </div>
      ))}
    </Section>
  );
};

const IgnoredBy = ({ floor, zone, edit }: { floor: Floor; zone: Zone; edit: (change: Partial<Zone>) => void }) => {
  const infos = liveStore.use((s) => s.sensors) ?? [];
  const all = floor.sensors.map((s) => s.id);
  const chosen = zone.sensorIds ?? all;
  const toggle = (id: string, on: boolean) => {
    const next = on ? [...chosen, id] : chosen.filter((s) => s !== id);
    edit({ sensorIds: all.every((s) => next.includes(s)) ? null : next });
  };
  return (
    <Section title="Sensors that ignore this">
      {floor.sensors.map((s) => (
        <Toggle key={s.id} label={infos.find((i) => i.id === s.id)?.name ?? 'Unknown sensor'} checked={chosen.includes(s.id)} onChange={(on) => toggle(s.id, on)} />
      ))}
    </Section>
  );
};

const ZonePanel = ({ floor, zone, isNew }: { floor: Floor; zone: Zone; isNew: boolean }) => {
  const edit = (change: Partial<Zone>) => editFloor(floor.id, (f) => ops.updateZone(f, zone.id, change));
  const room = ops.roomOfZone(floor, zone);
  return (
    <>
      <Back />
      <TextField key={zone.id} label="Zone name" value={zone.name} autoFocus={isNew} onSave={(name) => edit({ name })} />
      <SelectField label="Kind" value={zone.type} options={ZONE_TYPES.map((t) => ({ value: t, label: ops.zoneTypeLabel(t) }))} onChange={(type) => edit({ type, sensorIds: null })} />
      <p className="hint">{TYPE_HELP[zone.type]}</p>
      {zone.type === 'regular' ? (
        <>
          <p className="hint">{room ? `Part of ${room.name}. People in other rooms do not count, even if the zone is drawn over a wall.` : 'Not in a room, so it belongs to the floor.'}</p>
          <Entities id={zone.id} />
          <AreaFields item={zone} onChange={edit} />
          <SeenBy floor={floor} zone={zone} />
        </>
      ) : (
        floor.sensors.length > 0 && <IgnoredBy floor={floor} zone={zone} edit={edit} />
      )}
      {selfIntersects(zone.points) && <p className="warning">The edges cross each other, so parts of this zone will not count.</p>}
      <CornerButton floor={floor} count={zone.points.length} />
      <button
        type="button"
        className="danger"
        onClick={() => {
          uiStore.set({ corner: null });
          removeSelected(floor, { kind: 'zone', id: zone.id });
        }}
      >
        Remove zone
      </button>
    </>
  );
};

const ZoneRow = ({ zone }: { zone: Zone }) => {
  const count = usePresence(zone.id);
  return (
    <button type="button" className="list-item" onClick={() => select('zone', zone.id)}>
      <span>
        {zone.type === 'regular' && <span className={`dot ${count ? 'on' : ''}`} />}
        {zone.name}
      </span>
      {zone.type === 'exclusion' && <small>Exclusion</small>}
    </button>
  );
};

/** Zones by the room they are in. */
export const zonesByRoom = (floor: Floor): Array<{ id: string; name: string; zones: Zone[] }> => {
  const rooms = new Map(floor.zones.map((z) => [z.id, ops.roomOfZone(floor, z)?.id]));
  return [
    ...floor.rooms.map((r) => ({ id: r.id, name: r.name, zones: floor.zones.filter((z) => rooms.get(z.id) === r.id) })),
    { id: '', name: 'Not in a room', zones: floor.zones.filter((z) => !rooms.get(z.id)) },
  ].filter((group) => group.zones.length > 0);
};

export const ZonesPanel = ({ floor }: { floor: Floor }) => {
  const selection = uiStore.use((s) => s.selection);
  const also = uiStore.use((s) => s.also);
  // Undo can take some of them away.
  const count = floor.zones.filter((i) => i.id === selection?.id || also.includes(i.id)).length;
  if (selection && also.length > 0 && count > 1) return <GroupPanel floor={floor} selection={selection} count={count} />;
  const zone = selection?.kind === 'zone' && floor.zones.find((z) => z.id === selection.id);
  // A name like "Zone 3" was given by the editor, so offer to type a real one.
  if (zone) return <ZonePanel key={zone.id} floor={floor} zone={zone} isNew={/^(Zone|Exclusion) \d+$/.test(zone.name) && window.innerWidth > 760} />;
  return (
    <>
      <h2>Zones</h2>
      <p className="hint">Every room already has its own occupancy. Draw a zone for a place inside a room, like a bed or a desk. All sensors that see it work together.{floor.zones.length > 1 && ` ${MORE_HINT}`}</p>
      {zonesByRoom(floor).map((group) => (
        <Section key={group.id} title={group.name}>
          {group.zones.map((z) => (
            <ZoneRow key={z.id} zone={z} />
          ))}
        </Section>
      ))}
    </>
  );
};
