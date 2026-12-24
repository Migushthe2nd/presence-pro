import type { Floor, Room, Zone } from '../../../shared/plan';
import { historyStore, usePresence } from '../history';
import { liveStore } from '../liveStore';
import * as ops from '../ops';
import { openItem, uiStore } from '../ui';
import { Section } from './controls';
import { SensorRow } from './SensorsPanel';

const Presence = ({ id }: { id: string }) => {
  const count = usePresence(id);
  const past = historyStore.use((s) => s.states !== null);
  const known = liveStore.use((s) => `${id}-occupancy` in s.entities);
  if (!known) return <small>Not applied</small>;
  if (count === null) return <small>Unknown</small>;
  if (count === 0) return <small>Nobody</small>;
  return <small className="strong">{past ? 'Someone' : count === 1 ? '1 person' : `${count} people`}</small>;
};

const ZoneState = ({ zone }: { zone: Zone }) => {
  const count = usePresence(zone.id);
  const selected = uiStore.use((s) => s.selection?.id === zone.id);
  return (
    <button type="button" className={`list-item ${selected ? 'selected' : ''}`} onClick={() => openItem('zone', zone.id)}>
      <span>
        <span className={`dot ${count ? 'on' : ''}`} />
        {zone.name}
      </span>
      <Presence id={zone.id} />
    </button>
  );
};

const RoomState = ({ room, zones }: { room: Room; zones: Zone[] }) => (
  <section>
    <button type="button" className="sensor-heading" onClick={() => openItem('room', room.id)}>
      <h3>{room.name}</h3>
      <Presence id={room.id} />
    </button>
    {zones.map((z) => (
      <ZoneState key={z.id} zone={z} />
    ))}
  </section>
);

export const LivePanel = ({ floor }: { floor: Floor }) => {
  const zones = floor.zones.filter((z) => z.type === 'regular').map((zone) => ({ zone, room: ops.roomOfZone(floor, zone)?.id }));
  const loose = zones.filter((z) => !z.room);
  return (
    <>
      <header>
        <h2>{floor.name}</h2>
        {floor.rooms.length > 0 && <Presence id={floor.id} />}
      </header>
      {floor.rooms.length === 0 && <p className="hint">Draw a room in Layout to see who is in it.</p>}
      {floor.rooms.map((r) => (
        <RoomState key={r.id} room={r} zones={zones.filter((z) => z.room === r.id).map((z) => z.zone)} />
      ))}
      {loose.length > 0 && (
        <Section title="Not in a room">
          {loose.map(({ zone }) => (
            <ZoneState key={zone.id} zone={zone} />
          ))}
        </Section>
      )}
      <Section title="Sensors">
        {floor.sensors.length === 0 && <p className="hint">Put a sensor on the plan in Sensors to see people here.</p>}
        {floor.sensors.map((s) => (
          <SensorRow key={s.id} sensor={s} />
        ))}
      </Section>
    </>
  );
};
