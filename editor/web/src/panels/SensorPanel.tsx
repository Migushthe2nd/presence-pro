import { useRef } from 'react';
import type { Floor, PlacedSensor } from '../../../shared/plan';
import type { SensorInfo, SensorSetting } from '../../../shared/protocol';
import { api } from '../api';
import { isOffline, lacksAngle, liveStore, settingsToFix, useEntity, useSensorInfo } from '../liveStore';
import { updateSensor } from '../ops';
import { editFloor } from '../planStore';
import { deselect, notify } from '../ui';
import { startCalibration } from './CalibratePanel';
import { Back, NumberField, Section, SelectField, Toggle } from './controls';

const Setting = ({ info, setting, offline }: { info: SensorInfo; setting: SensorSetting; offline: boolean }) => {
  const entity = useEntity(info.entities[setting.key]);
  const busy = useRef(false);
  const send = async (value: number | string | boolean) => {
    try {
      await api.changeSetting(info, setting, value);
    } catch (error) {
      notify(`${setting.label}: ${(error as Error).message}`, true);
      throw error;
    }
  };
  const change = (value: string | boolean) => {
    if (busy.current) return;
    busy.current = true;
    send(value)
      .catch(() => {})
      .finally(() => (busy.current = false));
  };
  const disabled = offline;
  switch (setting.control) {
    case 'number':
      return (
        <NumberField
          label={setting.label}
          value={Number(entity?.state) || 0}
          unit={entity?.unit ?? ''}
          min={entity?.min}
          max={entity?.max}
          step={entity?.step}
          decimals={(entity?.step ?? 1) < 1 ? 2 : 0}
          disabled={disabled}
          onSave={send}
        />
      );
    case 'select':
      return (
        <SelectField
          label={setting.label}
          value={entity?.state ?? ''}
          options={(entity?.options ?? [entity?.state ?? '']).map((o) => ({ value: o, label: o }))}
          disabled={disabled}
          onChange={change}
        />
      );
    case 'button':
      return (
        <button type="button" disabled={disabled} onClick={() => change(true)}>
          {setting.label}
        </button>
      );
    default:
      return <Toggle label={setting.label} hint={setting.description} checked={entity?.state === 'on'} disabled={disabled} onChange={change} />;
  }
};

/** Shown when the sensor sends too little to follow people. */
const Fixes = ({ info }: { info: SensorInfo }) => {
  const open = liveStore.use((s) => !isOffline(s, info) && settingsToFix(s.states, info).length);
  if (!open) return null;
  return settingsToFix(liveStore.get().states, info).map(({ setting, value, why }) => (
    <div key={setting.key} className="warning">
      <p>{why}</p>
      <button type="button" onClick={() => void api.changeSetting(info, setting, value).catch((e: Error) => notify(`${setting.label}: ${e.message}`, true))}>
        Set {setting.label} to {value}
      </button>
    </div>
  ));
};

/** Presence Pro has its own delays, and follows people by itself. */
const FOR_OWN_ENTITIES = /^(occupancyOffDelay|entryExitEnabled|exitThresholdPct|assumedPresenceEnabled|assumePresentTimeout)$/;

/** Settings stored on the sensor. They take effect right away and are not part of undo. */
const Settings = ({ info }: { info: SensorInfo }) => {
  const offline = liveStore.use((s) => isOffline(s, info));
  // The zones on the sensor itself are not used here.
  const settings = info.settings
    .filter((s) => !/^zone\d+OffDelay$/.test(s.key) && s.key !== 'polygonZonesEnabled')
    .map((s) => (FOR_OWN_ENTITIES.test(s.key) ? { ...s, group: 'Not used by Presence Pro' } : s));
  const groups = [...new Set(settings.map((s) => s.group))].sort((a, b) => Number(a.startsWith('Not')) - Number(b.startsWith('Not')));
  return (
    <Section title="Settings on the sensor">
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

export const SensorPanel = ({ floor, sensor, canMove }: { floor: Floor; sensor: PlacedSensor; canMove: boolean }) => {
  const info = useSensorInfo(sensor.id);
  const offline = liveStore.use((s) => isOffline(s, info));
  const pose = (change: Partial<PlacedSensor>) => editFloor(floor.id, (f) => updateSensor(f, sensor.id, change));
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
      {info && <Fixes info={info} />}
      {canMove && (
        <Section title="Place on the map">
          <div className="row">
            <NumberField label="Across" value={sensor.x / 10} unit="cm" onSave={(v) => pose({ x: v * 10 })} />
            <NumberField label="Down" value={sensor.y / 10} unit="cm" onSave={(v) => pose({ y: v * 10 })} />
            <NumberField label="Turned" value={sensor.rotation} unit="°" decimals={1} min={-180} max={180} onSave={(v) => pose({ rotation: v })} />
          </div>
          <button type="button" disabled={offline} onClick={startCalibration}>
            Calibrate by standing somewhere
          </button>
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
        </Section>
      )}
      {info && <Settings info={info} />}
    </>
  );
};
