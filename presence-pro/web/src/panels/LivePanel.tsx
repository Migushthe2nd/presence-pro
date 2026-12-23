import type { Floor, PlacedSensor, Zone } from '../../../shared/plan';
import { historyStore, useShownEntity } from '../history';
import { isOffline, liveStore, useSensorInfo } from '../liveStore';
import { planStore } from '../planStore';
import { select, sensorColor, uiStore } from '../ui';
import { SensorPanel } from './SensorPanel';

const ZoneState = ({ zone, occupancyId, offline }: { zone: Zone; occupancyId: string | undefined; offline: boolean }) => {
  const on = useShownEntity(occupancyId)?.state === 'on' && !offline;
  const selected = uiStore.use((s) => s.selection?.id === zone.id);
  return (
    <button type="button" className={`list-item ${selected ? 'selected' : ''}`} onClick={() => select('zone', zone.id)}>
      <span>
        <span className={`dot ${on ? 'on' : ''}`} />
        {zone.name}
      </span>
      <small>{offline ? 'Unknown' : on ? 'Occupied' : 'Clear'}</small>
    </button>
  );
};

const SensorState = ({ floor, sensor }: { floor: Floor; sensor: PlacedSensor }) => {
  const info = useSensorInfo(sensor.id);
  const plan = planStore.use((s) => s.plan);
  const past = historyStore.use((s) => s.states !== null);
  const offline = liveStore.use((s) => isOffline(s, info)) && !past;
  const present = useShownEntity(info?.entities.presence)?.state === 'on';
  const zones = floor.zones.filter((z) => z.sensorId === sensor.id && z.type === 'regular').sort((a, b) => a.slot! - b.slot!);
  return (
    <section>
      <button type="button" className="sensor-heading" onClick={() => select('sensor', sensor.id)}>
        <span className="swatch" style={{ background: sensorColor(plan, sensor.id) }} />
        <h3>{info?.name ?? 'Unknown sensor'}</h3>
        <small className={present && !offline ? 'strong' : ''}>{offline ? 'Offline' : present ? 'Someone here' : 'Nobody'}</small>
      </button>
      {zones.map((z) => (
        <ZoneState key={z.id} zone={z} offline={offline} occupancyId={info?.entities[`zone${z.slot}Occupancy`]} />
      ))}
    </section>
  );
};

export const LivePanel = ({ floor }: { floor: Floor }) => {
  const selection = uiStore.use((s) => s.selection);
  const sensor = selection?.kind === 'sensor' && floor.sensors.find((s) => s.id === selection.id);
  if (sensor) return <SensorPanel key={sensor.id} floor={floor} sensor={sensor} canMove={false} />;
  return (
    <>
      <h2>{floor.name}</h2>
      {floor.sensors.length === 0 && <p className="hint">Put a sensor on the plan in Layout to see people here.</p>}
      {floor.sensors.map((s) => (
        <SensorState key={s.id} floor={floor} sensor={s} />
      ))}
    </>
  );
};
