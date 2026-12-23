import { coverageOf, selfIntersects } from '../../../shared/geometry';
import { ZONE_TYPES, type Floor, type Zone, type ZoneType } from '../../../shared/plan';
import type { SensorInfo } from '../../../shared/protocol';
import { slotKey } from '../../../shared/zones';
import { api } from '../api';
import { removeSelected } from '../canvas/Canvas';
import { useShownEntity } from '../history';
import { isOffline, liveStore, rangeMm, useEntity } from '../liveStore';
import * as ops from '../ops';
import { editFloor, planStore } from '../planStore';
import { notify, select, sensorColor, uiStore } from '../ui';
import { Back, NumberField, Section, SelectField, TextField } from './controls';
import { CornerButton } from './LayoutPanel';
import { SensorPanel } from './SensorPanel';

const TYPE_HELP: Record<ZoneType, string> = {
  regular: 'Has its own occupancy sensor in Home Assistant.',
  exclusion: 'The sensor ignores everything here, also for its overall occupancy. Use it for fans, curtains and other things that move.',
  entry: 'Put this where people leave the room. Someone who disappears here has left; someone who disappears elsewhere is assumed to be still there. Needs "Entry/Exit Enabled" in the sensor settings.',
};

const OffDelay = ({ info, slot }: { info: SensorInfo; slot: number }) => {
  const key = `zone${slot}OffDelay`;
  const entity = useEntity(info.entities[key]);
  if (!entity || !Number.isFinite(Number(entity.state)) || entity.state === '') return null;
  return (
    <NumberField
      label="Stays occupied for"
      value={Number(entity.state)}
      unit={entity.unit ?? 's'}
      min={entity.min}
      max={entity.max}
      onSave={(value) =>
        api.changeSetting(info.id, key, value).catch((e: Error) => {
          notify(e.message, true);
          throw e;
        })
      }
    />
  );
};

const Occupancy = ({ info, slot }: { info: SensorInfo; slot: number }) => {
  const id = info.entities[`zone${slot}Occupancy`];
  const entity = useShownEntity(id);
  if (!id) return <p className="hint">The occupancy entity of this slot is disabled in Home Assistant.</p>;
  return (
    <div className="entity">
      <span className={`dot ${entity?.state === 'on' ? 'on' : ''}`} />
      <code>{id}</code>
    </div>
  );
};

const NONE = 'none';

const ZonePanel = ({ floor, zone, isNew }: { floor: Floor; zone: Zone; isNew: boolean }) => {
  const infos = liveStore.use((s) => s.sensors) ?? [];
  const info = infos.find((i) => i.id === zone.sensorId);
  const sensor = floor.sensors.find((s) => s.id === zone.sensorId);
  const range = liveStore.use((s) => (info ? rangeMm(s.states, info) : 0));
  const offline = liveStore.use((s) => isOffline(s, info));
  const seen = sensor && info ? coverageOf(zone.points, sensor, range, info.fovDeg) : null;
  const edit = (change: Partial<Zone>) => editFloor(floor.id, (f) => ops.updateZone(f, zone.id, change));

  const assign = (sensorId: string, type = zone.type) => {
    const target = infos.find((i) => i.id === sensorId);
    const slots = target ? ops.freeSlots(floor, target, type, zone.id) : [];
    // Keep the slot number when the new place has it free.
    const slot = zone.slot !== null && slots.includes(zone.slot) ? zone.slot : slots[0];
    edit(slot === undefined ? { type, sensorId: null, slot: null } : { type, sensorId, slot });
    if (slot === undefined && sensorId !== NONE) notify(`${target?.name ?? 'This sensor'} has no free ${ops.zoneTypeLabel(type).toLowerCase()} slot, so the zone is now a draft.`, true);
  };

  const sensorOptions = floor.sensors.map((s) => {
    const i = infos.find((x) => x.id === s.id);
    const free = i ? ops.freeSlots(floor, i, zone.type, zone.id).length : 0;
    const share = i ? Math.round(coverageOf(zone.points, s, rangeMm(liveStore.get().states, i), i.fovDeg) * 100) : 0;
    return {
      value: s.id,
      label: i ? `${i.name} (sees ${share}%${free === 0 ? ', no free slot' : ''})` : 'Unknown sensor',
      disabled: free === 0 && s.id !== zone.sensorId,
    };
  });

  return (
    <>
      <Back />
      <TextField key={zone.id} label="Zone name" value={zone.name} autoFocus={isNew} onSave={(name) => edit({ name })} />
      <SelectField label="Kind" value={zone.type} options={ZONE_TYPES.map((t) => ({ value: t, label: ops.zoneTypeLabel(t) }))} onChange={(type) => (zone.sensorId ? assign(zone.sensorId, type) : edit({ type }))} />
      <p className="hint">{TYPE_HELP[zone.type]}</p>
      <SelectField label="Sensor" value={zone.sensorId ?? NONE} options={[{ value: NONE, label: 'None (draft)' }, ...sensorOptions]} onChange={(id) => assign(id)} />
      {info && zone.slot !== null && (
        <SelectField
          label="Slot"
          value={String(zone.slot)}
          options={[zone.slot, ...ops.freeSlots(floor, info, zone.type, zone.id).filter((s) => s !== zone.slot)].sort((a, b) => a - b).map((s) => ({ value: String(s), label: `${ops.zoneTypeLabel(zone.type)} ${s}` }))}
          onChange={(slot) => edit({ slot: Number(slot) })}
        />
      )}
      {zone.sensorId && offline && <p className="warning">This sensor is offline. Changes can be applied once it is back.</p>}
      {info && zone.slot !== null && !info.entities[slotKey(zone.type, zone.slot)] && (
        <p className="warning">
          The entity for {ops.zoneTypeLabel(zone.type)} {zone.slot} is disabled or missing in Home Assistant, so this zone cannot be applied. Enable it, or pick another slot.
        </p>
      )}
      {info && zone.type === 'regular' && zone.slot !== null && (
        <>
          <Occupancy info={info} slot={zone.slot} />
          <p className="hint">Automations use this entity. Another sensor or slot means another entity, so check your automations after changing either.</p>
          <OffDelay info={info} slot={zone.slot} />
        </>
      )}
      {seen !== null && seen < 0.95 && (
        <p className="warning">{seen === 0 ? 'The sensor cannot see this zone at all.' : `The sensor sees only ${Math.round(seen * 100)}% of this zone.`}</p>
      )}
      {selfIntersects(zone.points) && <p className="warning">The edges cross each other, so parts of this zone will not count.</p>}
      <CornerButton floor={floor} count={zone.points.length} />
      <button type="button" className="danger" onClick={() => {
          uiStore.set({ corner: null });
          removeSelected(floor, { kind: 'zone', id: zone.id });
        }}>
        Remove zone
      </button>
    </>
  );
};

const ZoneRow = ({ zone, occupancyId }: { zone: Zone; occupancyId: string | undefined }) => {
  const on = useShownEntity(occupancyId)?.state === 'on';
  return (
    <button type="button" className="list-item" onClick={() => select('zone', zone.id)}>
      <span>
        {zone.type === 'regular' && <span className={`dot ${on ? 'on' : ''}`} />}
        {zone.name}
      </span>
      <small>{zone.slot ? `${ops.zoneTypeLabel(zone.type)} ${zone.slot}` : 'Draft'}</small>
    </button>
  );
};

export const ZoneList = ({ floor }: { floor: Floor }) => {
  const infos = liveStore.use((s) => s.sensors) ?? [];
  const offline = liveStore.use((s) => floor.sensors.filter((p) => isOffline(s, s.sensors?.find((i) => i.id === p.id))).map((p) => p.id).join());
  const plan = planStore.use((s) => s.plan);
  const drafts = floor.zones.filter((z) => !z.sensorId);
  return (
    <>
      {floor.sensors.map((s) => {
        const info = infos.find((i) => i.id === s.id);
        const zones = floor.zones.filter((z) => z.sensorId === s.id).sort((a, b) => ZONE_TYPES.indexOf(a.type) - ZONE_TYPES.indexOf(b.type) || a.slot! - b.slot!);
        const count = (type: ZoneType) => (info ? `${zones.filter((z) => z.type === type).length}/${ops.slotsOf(info, type).length}` : '');
        return (
          <section key={s.id}>
            <button type="button" className="sensor-heading" onClick={() => select('sensor', s.id)}>
              <span className="swatch" style={{ background: sensorColor(plan, s.id) }} />
              <h3>{info?.name ?? 'Unknown sensor'}</h3>
              <small title="Zones, exclusions and entries in use">
                {offline.split(',').includes(s.id) ? 'Offline' : info && `${count('regular')} · ${count('exclusion')} · ${count('entry')}`}
              </small>
            </button>
            {zones.map((z) => (
              <ZoneRow key={z.id} zone={z} occupancyId={z.type === 'regular' ? info?.entities[`zone${z.slot}Occupancy`] : undefined} />
            ))}
            {zones.length === 0 && <p className="hint">No zones yet.</p>}
            {info && ops.slotsOf(info, 'regular').length === 0 && !info.disabled.includes(slotKey('regular', 1)) && (
              <p className="warning">The firmware of this sensor has no polygon zones. Update it to 1.4.2 or newer.</p>
            )}
          </section>
        );
      })}
      {drafts.length > 0 && (
        <Section title="Drafts">
          {drafts.map((z) => (
            <ZoneRow key={z.id} zone={z} occupancyId={undefined} />
          ))}
        </Section>
      )}
    </>
  );
};

export const ZonesPanel = ({ floor }: { floor: Floor }) => {
  const selection = uiStore.use((s) => s.selection);
  const zone = selection?.kind === 'zone' && floor.zones.find((z) => z.id === selection.id);
  // A name like "Zone 3" was given by the app, so offer to type a real one.
  if (zone) return <ZonePanel key={zone.id} floor={floor} zone={zone} isNew={/^(Zone|Exclusion|Entry) \d+$/.test(zone.name) && window.innerWidth > 760} />;
  const sensor = selection?.kind === 'sensor' && floor.sensors.find((s) => s.id === selection.id);
  if (sensor) return <SensorPanel key={sensor.id} floor={floor} sensor={sensor} canMove={false} />;
  return (
    <>
      <h2>Zones</h2>
      <p className="hint">
        {floor.sensors.length === 0 ? 'Put a sensor on the plan first, in Layout.' : 'Draw a zone anywhere on the floor. It goes to the sensor that sees it best, and you can pick another one.'}
      </p>
      <ZoneList floor={floor} />
    </>
  );
};
