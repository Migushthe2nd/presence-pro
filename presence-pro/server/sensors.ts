import type { SensorInfo, SensorSetting } from '../shared/protocol';
import type { HaArea, HaDevice, HaEntity } from './ha';

interface ProfileEntity {
  template: string;
  category: 'sensor' | 'setting' | 'zone' | 'tracking';
  group?: string;
  label?: string;
  controlType?: string;
  description?: string;
  zoneType?: string;
  property?: string;
}

export interface Profile {
  id: string;
  label: string;
  limits: { maxTargets?: number; maxRangeMeters?: number; fieldOfViewDegrees?: number };
  entities: Record<string, ProfileEntity>;
}

const slug = (value: string): string =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '');

/** ESPHome unique ids: "<mac>-<type>-<object_id>" (old) or "<mac>/<device>/<type>/<name>" (new). */
const uniqueIdTail = (uniqueId: string): string =>
  slug(uniqueId.includes('/') ? uniqueId.slice(uniqueId.lastIndexOf('/') + 1) : uniqueId.replace(/^[^-]*-[^-]*-/, ''));

/** The parts of a profile this app uses. Old rectangle coordinates and firmware build info are left out. */
const isUsed = (key: string, def: ProfileEntity): boolean => {
  switch (def.category) {
    case 'tracking':
      return def.property === 'x' || def.property === 'y' || def.property === 'active';
    case 'zone':
      return def.zoneType?.startsWith('polygon') ?? false;
    case 'setting':
      return !def.group?.startsWith('Firmware');
    default:
      return /^(presence|assumedPresent|zone\d+(Occupancy|TargetCount))$/.test(key);
  }
};

const CONTROLS = ['number', 'switch', 'select', 'light', 'button'] as const;

interface Match {
  profile: Profile;
  entities: Record<string, string>;
  disabled: string[];
}

const matchProfile = (profile: Profile, entries: HaEntity[]): Match => {
  // Names from the firmware stay the same when someone renames an entity in Home Assistant.
  const byName = new Map<string, HaEntity>();
  for (const entry of entries) {
    const domain = entry.entity_id.split('.')[0];
    if (entry.unique_id) byName.set(`${domain}.${uniqueIdTail(entry.unique_id)}`, entry);
    if (entry.original_name) byName.set(`${domain}.${slug(entry.original_name)}`, entry);
  }
  const entities: Record<string, string> = {};
  const disabled: string[] = [];
  for (const [key, def] of Object.entries(profile.entities)) {
    if (!isUsed(key, def)) continue;
    const entry = byName.get(def.template.replace('${name}_', ''));
    if (!entry) continue;
    if (entry.disabled_by) disabled.push(key);
    else entities[key] = entry.entity_id;
  }
  return { profile, entities, disabled };
};

/**
 * Sensors are recognised by what they offer (target positions), not by brand,
 * so self-built boards that run the Everything Presence configuration work too.
 */
export const findSensors = (
  profiles: Profile[],
  devices: HaDevice[],
  registry: HaEntity[],
  areas: HaArea[],
): SensorInfo[] => {
  const byDevice = new Map<string, HaEntity[]>();
  for (const entry of registry) {
    if (!entry.device_id) continue;
    const entries = byDevice.get(entry.device_id);
    if (entries) entries.push(entry);
    else byDevice.set(entry.device_id, [entry]);
  }

  return devices.flatMap((device): SensorInfo[] => {
    const entries = byDevice.get(device.id);
    if (!entries || device.disabled_by) return [];
    const [best] = profiles
      .map((profile) => matchProfile(profile, entries))
      .filter((m) => m.entities.target1X && m.entities.target1Y)
      .sort((a, b) => Object.keys(b.entities).length - Object.keys(a.entities).length);
    if (!best) return [];
    const { profile, entities, disabled } = best;

    const settings = Object.entries(profile.entities).flatMap(([key, def]): SensorSetting[] => {
      const control = CONTROLS.find((c) => c === def.controlType);
      if (def.category !== 'setting' || !entities[key] || !control) return [];
      return [{ key, label: def.label ?? key, group: def.group ?? 'Other', control, description: def.description }];
    });
    return [
      {
        id: device.id,
        name: device.name_by_user ?? device.name ?? 'Sensor',
        area: areas.find((a) => a.area_id === device.area_id)?.name ?? null,
        model: device.model ?? profile.label,
        firmware: device.sw_version,
        fovDeg: profile.limits.fieldOfViewDegrees ?? 120,
        maxRangeMm: (profile.limits.maxRangeMeters ?? 6) * 1000,
        targets: profile.limits.maxTargets ?? 3,
        entities,
        disabled,
        settings,
      },
    ];
  });
};
