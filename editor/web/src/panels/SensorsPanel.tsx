import { MAX_HOLD, MAX_OFF_DELAY, SHARED_SETTINGS, type Delays, type Floor, type PlacedSensor, type SharedSetting } from '../../../shared/plan';
import { isOffline, liveStore, settingsToFix, useSensorInfo } from '../liveStore';
import { editPlan, planStore } from '../planStore';
import { showValue, valueOf, without } from '../settings';
import { openItem, sensorColor, setTool, uiStore } from '../ui';
import { HOLD_HELP, OFF_DELAY_HELP } from './AreaFields';
import { CalibratePanel, startCalibration } from './CalibratePanel';
import { NumberField, Section, Toggle } from './controls';
import { SensorPanel } from './SensorPanel';
import { SettingControl } from './SettingControl';

/** Sensors Home Assistant knows that are not on any floor yet. */
export const useUnplaced = () => {
  const plan = planStore.use((s) => s.plan);
  const sensors = liveStore.use((s) => s.sensors);
  const placed = new Set(plan?.floors.flatMap((f) => f.sensors.map((s) => s.id)));
  return (sensors ?? []).filter((s) => !placed.has(s.id));
};

export const SensorRow = ({ sensor }: { sensor: PlacedSensor }) => {
  const info = useSensorInfo(sensor.id);
  const plan = planStore.use((s) => s.plan);
  const status = liveStore.use((s) => (isOffline(s, info) ? 'Offline' : settingsToFix(s.states, info!).length > 0 ? 'Check its settings' : 'Online'));
  return (
    <button type="button" className="list-item" onClick={() => openItem('sensor', sensor.id)}>
      <span>
        <span className="swatch" style={{ background: sensorColor(plan, sensor.id) }} />
        {info?.name ?? 'Unknown sensor'}
      </span>
      <small className={status === 'Online' ? '' : 'problem'}>{status}</small>
    </button>
  );
};

const mostCommon = <T,>(list: T[]): T | undefined => {
  const times = (value: T) => list.filter((v) => v === value).length;
  return list.toSorted((a, b) => times(b) - times(a))[0];
};

const SharedRow = ({ name }: { name: SharedSetting }) => {
  const plan = planStore.use((s) => s.plan)!;
  const { sensors, states } = liveStore.use((s) => s);
  const all = plan.floors.flatMap((f) => f.sensors).flatMap((placed) => {
    const info = sensors?.find((i) => i.id === placed.id);
    const setting = info?.settings.find((s) => s.key === name);
    return info && setting ? [{ placed, setting, name: info.name, entity: states[info.entities[name]] }] : [];
  });
  if (all.length === 0) return null;
  const { setting } = all[0];
  const known = all.find((s) => s.entity)?.entity;
  // Models can have different options.
  const entity = known && { ...known, options: known.options && [...new Set(all.flatMap((s) => s.entity?.options ?? []))] };
  const shared = plan.settings[name];
  const values = all.map((s) => valueOf(s.setting, s.entity)).filter((v) => v !== null);
  const start = mostCommon(values);
  const own = all.filter((s) => s.placed.settings[name] !== undefined).map((s) => s.name);
  const hint =
    shared !== undefined
      ? own.length > 0 ? `Except ${own.join(', ')}` : null
      : values.length > 0 ? `Now: ${[...new Set(values.map((v) => showValue(v, entity?.unit)))].join(', ')}` : 'No sensor is online';
  return (
    <div className="own">
      <Toggle
        label={`Same ${setting.label.toLowerCase()}`}
        hint={hint}
        checked={shared !== undefined}
        disabled={shared === undefined && start === undefined}
        onChange={(on) => editPlan((p) => ({ ...p, settings: on ? { ...p.settings, [name]: start! } : without(p.settings, name) }))}
      />
      {shared !== undefined && (
        <SettingControl setting={setting} entity={entity} value={shared} onSave={(value) => editPlan((p) => ({ ...p, settings: { ...p.settings, [name]: value } }))} />
      )}
    </div>
  );
};

const DelayField = ({ name, label, unit, max, help }: { name: keyof Delays; label: string; unit: string; max: number; help: string }) => {
  const plan = planStore.use((s) => s.plan)!;
  const own = plan.floors.flatMap((f) => [...f.rooms, ...(name === 'offDelay' ? f.zones.filter((z) => z.type === 'regular') : [])]).filter((a) => a[name as 'offDelay'] !== null);
  return (
    <div>
      <NumberField label={label} value={plan.delays[name]} unit={unit} min={0} max={max} onSave={(value) => editPlan((p) => ({ ...p, delays: { ...p.delays, [name]: value } }))} />
      <p className="hint">
        {own.length > 0 && `Except ${own.map((a) => a.name).join(', ')}. `}
        {help}
      </p>
    </div>
  );
};

const Overview = ({ floor }: { floor: Floor }) => {
  const unplaced = useUnplaced();
  const known = liveStore.use((s) => s.sensors?.length);
  const live = liveStore.use((s) => s.online);
  const placed = planStore.use((s) => s.plan!.floors.some((f) => f.sensors.length > 0));
  return (
    <>
      <h2>Sensors</h2>
      <p className="hint">
        {floor.rooms.length > 0
          ? 'Put each sensor where it hangs, then calibrate to find out how it really hangs.'
          : 'Draw your rooms in Layout first. Then put each sensor where it hangs and calibrate it here.'}
      </p>
      {floor.sensors.length > 0 && floor.rooms.length > 0 && (
        <button type="button" className="primary" disabled={!live} onClick={() => startCalibration()}>
          Calibrate all positions
        </button>
      )}
      {floor.sensors.map((s) => (
        <SensorRow key={s.id} sensor={s} />
      ))}
      {(unplaced.length > 0 || !known || !live) && (
        <Section title="Not on the plan yet">
          {unplaced.map((s) => (
            <button key={s.id} type="button" className="list-item" onClick={() => setTool({ kind: 'sensor', sensorId: s.id })}>
              <span>{s.name}</span>
              <small>{isOffline(liveStore.get(), s) ? 'Offline' : (s.area ?? 'Place')}</small>
            </button>
          ))}
          {unplaced.length === 0 && (
            <p className="hint">{known === undefined || !live ? 'Looking for sensors…' : 'No sensors with position tracking found in Home Assistant.'}</p>
          )}
        </Section>
      )}
      {placed && (
        <Section title="Settings for all sensors">
          <p className="hint">Turn one on to keep it the same on every sensor. A sensor can still get its own value: click it above. Counts after you press Apply.</p>
          {SHARED_SETTINGS.map((name) => (
            <SharedRow key={name} name={name} />
          ))}
        </Section>
      )}
      <Section title="Delays for all rooms and zones">
        <p className="hint">A room or zone can still get its own, in Layout or Zones.</p>
        <DelayField name="offDelay" label="Stays occupied after losing someone" unit="s" max={MAX_OFF_DELAY} help={OFF_DELAY_HELP} />
        <DelayField name="hold" label="Stays occupied for someone who sits still" unit="min" max={MAX_HOLD} help={HOLD_HELP} />
      </Section>
    </>
  );
};

export const SensorsPanel = ({ floor }: { floor: Floor }) => {
  const selection = uiStore.use((s) => s.selection);
  const tool = uiStore.use((s) => s.tool);
  if (tool.kind === 'calibrate') return <CalibratePanel floor={floor} sensorId={tool.sensorId} />;
  const sensor = selection?.kind === 'sensor' && floor.sensors.find((s) => s.id === selection.id);
  if (sensor) return <SensorPanel key={sensor.id} floor={floor} sensor={sensor} />;
  return <Overview floor={floor} />;
};
