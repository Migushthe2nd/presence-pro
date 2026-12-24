import { SHARED_SETTINGS, type PlacedSensor, type Plan, type SensorSettings, type SettingValue, type SharedSetting } from '../../shared/plan';
import type { EntityState, SensorInfo, SensorSetting } from '../../shared/protocol';
import { isMissing } from './liveStore';

/** The settings that can be the same on every sensor, or differ per sensor. They are part of the plan. */

type Shared = SensorSetting & { key: SharedSetting };
export const isShared = (setting: SensorSetting): setting is Shared => (SHARED_SETTINGS as readonly string[]).includes(setting.key);

export const wantedSettings = (plan: Plan, sensor: PlacedSensor): SensorSettings => ({ ...plan.settings, ...sensor.settings });

export const without = (settings: SensorSettings, key: SharedSetting): SensorSettings => {
  const { [key]: _, ...rest } = settings;
  return rest;
};

/** What a sensor has now, or null when it does not say. */
export const valueOf = (setting: SensorSetting, entity: EntityState | undefined): SettingValue | null => {
  if (!entity || isMissing(entity) || entity.state === 'unknown') return null;
  if (setting.control === 'number') return Number(entity.state);
  return setting.control === 'select' ? entity.state : entity.state === 'on';
};

export const showValue = (value: SettingValue, unit = ''): string =>
  typeof value === 'boolean' ? (value ? 'On' : 'Off') : typeof value === 'number' ? `${value} ${unit}`.trim() : value.trim();

/** What Home Assistant would send to give a sensor this value, or null when it has it already or does not offer it. */
export const toSend = (setting: SensorSetting, entity: EntityState | undefined, wanted: SettingValue): SettingValue | null => {
  const now = valueOf(setting, entity);
  if (now === null || now === wanted) return null;
  if (setting.control === 'select') return entity!.options?.includes(String(wanted)) ? wanted : null;
  if (typeof wanted !== 'number' || typeof now !== 'number') return wanted;
  const possible = Math.max(entity!.min ?? wanted, Math.min(entity!.max ?? wanted, wanted));
  return Math.abs(possible - now) > (entity!.step ?? 1) / 2 ? possible : null;
};

/** What a sensor would get from this plan. `from` is null while it is offline: then it gets it when it is back. */
export const settingChanges = (plan: Plan, sensor: PlacedSensor, info: SensorInfo, states: Record<string, EntityState>) => {
  const wanted = wantedSettings(plan, sensor);
  return info.settings.filter(isShared).flatMap((setting) => {
    const entity = states[info.entities[setting.key]];
    const value = wanted[setting.key];
    if (value === undefined) return [];
    const from = valueOf(setting, entity);
    const to = from === null ? value : toSend(setting, entity, value);
    return to === null ? [] : [{ key: setting.key, label: setting.label, from, to, unit: entity?.unit }];
  });
};
