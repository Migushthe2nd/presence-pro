import { useRef } from 'react';
import type { Floor, PlacedSensor, SettingValue } from '../../../shared/plan';
import type { SensorInfo, SensorSetting } from '../../../shared/protocol';
import { api } from '../api';
import { isOffline, lacksAngle, liveStore, settingsToFix, useEntity, useSensorInfo } from '../liveStore';
import { updateSensor } from '../ops';
import { editFloor, planStore } from '../planStore';
import { isShared, showValue, toSend, valueOf, wantedSettings, without } from '../settings';
import { deselect, notify } from '../ui';
import { startCalibration } from './CalibratePanel';
import { Back, NumberField, Section, Toggle } from './controls';
import { SettingControl } from './SettingControl';

type Pose = (change: Partial<PlacedSensor>) => void;

/** A setting that is changed on the sensor right away. */
const Setting = ({ info, setting, offline }: { info: SensorInfo; setting: SensorSetting; offline: boolean }) => {
  const entity = useEntity(info.entities[setting.key]);
  const busy = useRef(false);
  const send = async (value: SettingValue) => {
    try {
      await api.changeSetting(info, setting, value);
    } catch (error) {
      notify(`${setting.label}: ${(error as Error).message}`, true);
      throw error;
    }
  };
  // A number field waits for the answer by itself.
  const change = (value: SettingValue) => {
    if (busy.current) return;
    busy.current = true;
    send(value)
      .catch(() => {})
      .finally(() => (busy.current = false));
  };
  return <SettingControl setting={setting} entity={entity} value={valueOf(setting, entity)} disabled={offline} onSave={setting.control === 'number' ? send : change} />;
};

/** Shown when the sensor sends too little to follow people. */
const Fixes = ({ info, sensor, pose }: { info: SensorInfo; sensor: PlacedSensor; pose: Pose }) => {
  const { plan, applied } = planStore.use((s) => s);
  const open = liveStore.use((s) => !isOffline(s, info) && settingsToFix(s.states, info).length);
  if (!open) return null;
  const wanted = wantedSettings(plan!, sensor);
  const before = applied?.floors.flatMap((f) => f.sensors).find((s) => s.id === sensor.id);
  // Whatever the applied plan has, Home Assistant puts back.
  const managed = { ...(before && wantedSettings(applied!, before)), ...wanted };
  return settingsToFix(liveStore.get().states, info).map(({ setting, value, why }) => {
    const fix = () => {
      if (!isShared(setting) || managed[setting.key] === undefined) {
        return void api.changeSetting(info, setting, value).catch((e: Error) => notify(`${setting.label}: ${e.message}`, true));
      }
      pose({ settings: { ...sensor.settings, [setting.key]: value } });
      notify('Press Apply to change it on the sensor.');
    };
    return (
      <div key={setting.key} className="warning">
        <p>{why}</p>
        {isShared(setting) && wanted[setting.key] === value ? (
          <p>Press Apply to fix it.</p>
        ) : (
          <button type="button" onClick={fix}>
            Set {setting.label} to {value}
          </button>
        )}
      </div>
    );
  });
};

/** Settings that are part of the plan: the same on every sensor, or this one's own. */
const Tracking = ({ info, sensor, pose }: { info: SensorInfo; sensor: PlacedSensor; pose: Pose }) => {
  const plan = planStore.use((s) => s.plan)!;
  const states = liveStore.use((s) => s.states);
  const settings = info.settings.filter(isShared);
  if (settings.length === 0) return null;
  return (
    <Section title="Tracking">
      <p className="hint">Turn one on to give this sensor its own value. Counts after you press Apply.</p>
      {settings.map((setting) => {
        const { key } = setting;
        const entity = states[info.entities[key]];
        const now = valueOf(setting, entity);
        const [own, shared] = [sensor.settings[key], plan.settings[key]];
        const wanted = own ?? shared;
        const start = shared ?? now;
        const hint = [
          shared === undefined ? (own === undefined ? `Stays as it is${now === null ? '' : `: ${showValue(now, entity?.unit)}`}` : '') : `All sensors: ${showValue(shared, entity?.unit)}`,
          wanted !== undefined && toSend(setting, entity, wanted) !== null ? `Now on the sensor: ${showValue(now!, entity?.unit)}` : '',
        ];
        return (
          <div key={key} className="own">
            <Toggle
              label={`Own ${setting.label.toLowerCase()}`}
              hint={hint.filter(Boolean).join('. ')}
              checked={own !== undefined}
              disabled={own === undefined && start === null}
              onChange={(on) => pose({ settings: on ? { ...sensor.settings, [key]: start! } : without(sensor.settings, key) })}
            />
            {own !== undefined && <SettingControl setting={setting} entity={entity} value={own} onSave={(value) => pose({ settings: { ...sensor.settings, [key]: value } })} />}
          </div>
        );
      })}
    </Section>
  );
};

/** Presence Pro has its own delays, and follows people by itself. */
const FOR_OWN_ENTITIES = /^(occupancyOffDelay|entryExitEnabled|exitThresholdPct|assumedPresenceEnabled|assumePresentTimeout)$/;

/** Settings stored on the sensor. They take effect right away and are not part of undo. */
const Settings = ({ info }: { info: SensorInfo }) => {
  const offline = liveStore.use((s) => isOffline(s, info));
  // The zones on the sensor itself are not used here.
  const settings = info.settings
    .filter((s) => !/^zone\d+OffDelay$/.test(s.key) && s.key !== 'polygonZonesEnabled' && !isShared(s))
    .map((s) => (FOR_OWN_ENTITIES.test(s.key) ? { ...s, group: 'Not used by Presence Pro' } : s));
  const groups = [...new Set(settings.map((s) => s.group))].sort((a, b) => Number(a.startsWith('Not')) - Number(b.startsWith('Not')));
  return (
    <Section title="Only on this sensor">
      <p className="hint">{offline ? 'The sensor is offline.' : 'Changes take effect right away.'}</p>
      {groups.map((group, i) => (
        <details key={group} open={i === 0}>
          <summary>{group}</summary>
          {settings.filter((s) => s.group === group).map((s) => (
            <div key={s.key}>
              <Setting info={info} setting={s} offline={offline} />
              {s.description && s.control !== 'switch' && <p className="hint">{s.description}</p>}
            </div>
          ))}
        </details>
      ))}
    </Section>
  );
};

export const SensorPanel = ({ floor, sensor }: { floor: Floor; sensor: PlacedSensor }) => {
  const info = useSensorInfo(sensor.id);
  const offline = liveStore.use((s) => isOffline(s, info));
  const pose: Pose = (change) => editFloor(floor.id, (f) => updateSensor(f, sensor.id, change));
  return (
    <>
      <Back />
      <h2>{info?.name ?? 'Unknown sensor'}</h2>
      <p className="hint">
        {info ? [info.model, info.firmware && `firmware ${info.firmware}`, info.area].filter(Boolean).join(', ') : 'Home Assistant no longer has this sensor.'}
        {info && offline && ' Offline right now.'}
      </p>
      {info && lacksAngle(info) && (
        <p className="warning">Its Installation Angle entity is disabled in Home Assistant, so nobody can tell which way it is turned. Enable it to use this sensor.</p>
      )}
      {info && <Fixes info={info} sensor={sensor} pose={pose} />}
      <Section title="Position">
        {floor.rooms.length > 0 ? (
          <button type="button" className="primary" disabled={offline} onClick={() => startCalibration(sensor.id)}>
            Calibrate position
          </button>
        ) : (
          <p className="hint">Draw its room in Layout first. Then you can calibrate its position here.</p>
        )}
        <p className="hint">Drag the sensor on the map, or type where it hangs.</p>
        <div className="row">
          <NumberField label="Across" value={sensor.x / 10} unit="cm" onSave={(v) => pose({ x: v * 10 })} />
          <NumberField label="Down" value={sensor.y / 10} unit="cm" onSave={(v) => pose({ y: v * 10 })} />
          <NumberField label="Turned" value={sensor.rotation} unit="°" decimals={1} min={-180} max={180} onSave={(v) => pose({ rotation: v })} />
        </div>
      </Section>
      {info && <Tracking info={info} sensor={sensor} pose={pose} />}
      {info && <Settings info={info} />}
      <button
        type="button"
        className="danger"
        onClick={() => {
          editFloor(floor.id, (f) => ({ ...f, sensors: f.sensors.filter((x) => x.id !== sensor.id) }));
          deselect();
        }}
      >
        Remove from plan
      </button>
    </>
  );
};
