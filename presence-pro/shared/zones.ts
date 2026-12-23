import { toFloor, toSensor } from './geometry';
import type { PlacedSensor, Pt, Zone, ZoneType } from './plan';

/** What the firmware accepts per zone: 20 corners, in a Home Assistant text entity of 255 characters. */
export const MAX_ZONE_POINTS = 20;
export const MAX_ZONE_TEXT = 255;

const KEY_PREFIX: Record<ZoneType, string> = {
  regular: 'polygonZone',
  exclusion: 'polygonExclusion',
  entry: 'polygonEntry',
};

export const slotKey = (type: ZoneType, slot: number): string => `${KEY_PREFIX[type]}${slot}`;

export const parseSlotKey = (key: string): { type: ZoneType; slot: number } | null => {
  const match = /^polygon(Zone|Exclusion|Entry)([1-9]\d?)$/.exec(key);
  if (!match) return null;
  const type = match[1] === 'Zone' ? 'regular' : match[1] === 'Exclusion' ? 'exclusion' : 'entry';
  return { type, slot: Number(match[2]) };
};

/** Firmware format: "x:y;x:y;..." in whole millimetres, seen from the sensor. */
export const encodeZone = (points: Pt[]): string =>
  // "+ 0" turns -0 into 0, which would otherwise print as "-0" in some engines and never match the sensor.
  points.map((p) => `${Math.round(p.x) + 0}:${Math.round(p.y) + 0}`).join(';');

/** Corners from a text entity's state. Empty for unset, unavailable or unusable values, like the firmware. */
export const decodeZone = (state: string | undefined): Pt[] => {
  const points: Pt[] = [];
  for (const pair of (state ?? '').split(';')) {
    const match = /^\s*(-?\d+):(-?\d+)\s*$/.exec(pair);
    if (!match || points.length === MAX_ZONE_POINTS) break;
    points.push({ x: Number(match[1]), y: Number(match[2]) });
  }
  return points.length >= 3 ? points : [];
};

/** Error text, or null when the value can be sent to a sensor. Empty clears the slot. */
export const zoneTextProblem = (value: string): string | null => {
  if (value === '') return null;
  if (!/^-?\d{1,6}:-?\d{1,6}(;-?\d{1,6}:-?\d{1,6})*$/.test(value)) return 'The zone has an invalid shape';
  if (value.split(';').length < 3) return 'A zone needs at least 3 corners';
  if (value.split(';').length > MAX_ZONE_POINTS) return `A zone can have at most ${MAX_ZONE_POINTS} corners`;
  if (value.length > MAX_ZONE_TEXT) return 'The zone has too many corners for the sensor. Remove a few';
  return null;
};

export const zoneToText = (zone: Pick<Zone, 'points'>, sensor: PlacedSensor, installationAngle: number): string =>
  encodeZone(zone.points.map((p) => toSensor(sensor, installationAngle, p)));

export const textToFloor = (value: string, sensor: PlacedSensor, installationAngle: number): Pt[] =>
  decodeZone(value).map((p) => {
    const q = toFloor(sensor, installationAngle, p);
    // 0.1 mm keeps the saved plan readable and still rounds back to the same whole millimetres.
    return { x: Math.round(q.x * 10) / 10, y: Math.round(q.y * 10) / 10 };
  });

export interface SlotDiff {
  key: string;
  type: ZoneType;
  slot: number;
  zone: Zone | null;
  /** What the plan wants on the sensor. */
  planned: string;
  /** What is on the sensor now. */
  device: string;
  /**
   * synced: equal. push: the plan changed, the sensor did not. external: the sensor's zone was changed
   * outside Presence Pro, so overwriting it needs a decision.
   */
  status: 'synced' | 'push' | 'external';
}

/** Compare the plan with the sensor for every slot the sensor offers. */
export const diffSensor = (
  sensor: PlacedSensor,
  zones: Zone[],
  installationAngle: number,
  slots: Array<{ key: string; state: string | undefined }>,
): SlotDiff[] =>
  slots.flatMap(({ key, state }) => {
    const parsed = parseSlotKey(key);
    if (!parsed) return [];
    const zone =
      zones.find((z) => z.sensorId === sensor.id && z.type === parsed.type && z.slot === parsed.slot) ?? null;
    const planned = zone ? zoneToText(zone, sensor, installationAngle) : '';
    const device = encodeZone(decodeZone(state));
    const status = planned === device ? 'synced' : device === (sensor.applied[key] ?? '') ? 'push' : 'external';
    return [{ key, ...parsed, zone, planned, device, status }];
  });
