/** The saved floor plan. All coordinates are millimetres on the floor, x to the right and y down. */

export interface Pt {
  x: number;
  y: number;
}

export const ZONE_TYPES = ['regular', 'exclusion'] as const;
export type ZoneType = (typeof ZONE_TYPES)[number];

export const DOOR_STYLES = ['single', 'double', 'sliding', 'opening'] as const;
export type DoorStyle = (typeof DOOR_STYLES)[number];

export interface Door {
  id: string;
  /** Wall `points[segment] -> points[segment + 1]` of the room that owns the door. */
  segment: number;
  /** Centre of the opening along that wall, 0..1. */
  position: number;
  width: number;
  style: DoorStyle;
  swing: 'in' | 'out';
  hinge: 'left' | 'right';
}

export interface Room {
  id: string;
  name: string;
  points: Pt[];
  material: string;
  doors: Door[];
  /** Home Assistant area for its device, or null to leave that alone. */
  areaId: string | null;
  /** Seconds to stay occupied after someone was lost there. */
  offDelay: number;
  /** Minutes to keep someone who was lost while sitting still, and was not seen leaving. */
  hold: number;
}

export interface Furniture {
  id: string;
  typeId: string;
  /** Centre. */
  x: number;
  y: number;
  width: number;
  depth: number;
  rotation: number;
  mirrored: boolean;
}

export interface PlacedSensor {
  /** Home Assistant device id. */
  id: string;
  x: number;
  y: number;
  /** Degrees clockwise; 0 looks down the page (+y). */
  rotation: number;
}

export interface Zone {
  id: string;
  name: string;
  type: ZoneType;
  points: Pt[];
  areaId: string | null;
  offDelay: number;
  /** Exclusions only: the sensors that ignore this area, or null for all of them. */
  sensorIds: string[] | null;
}

export interface Floor {
  id: string;
  name: string;
  rooms: Room[];
  furniture: Furniture[];
  sensors: PlacedSensor[];
  zones: Zone[];
}

export interface Plan {
  version: 2;
  floors: Floor[];
}

export const emptyFloor = (id: string, name: string): Floor => ({
  id,
  name,
  rooms: [],
  furniture: [],
  sensors: [],
  zones: [],
});

export class PlanError extends Error {}

export const MAX_POINTS = 100;
export const DEFAULT_OFF_DELAY = 15;
export const MAX_OFF_DELAY = 3600;
export const DEFAULT_HOLD = 120;
export const MAX_HOLD = 720;

const LIMIT_MM = 1_000_000;

const fail = (path: string, problem: string): never => {
  throw new PlanError(`${path} ${problem}`);
};

const obj = (value: unknown, path: string): Record<string, unknown> =>
  value !== null && typeof value === 'object' && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : fail(path, 'must be an object');

const list = <T>(value: unknown, path: string, max: number, item: (v: unknown, path: string) => T): T[] => {
  if (!Array.isArray(value)) return fail(path, 'must be a list');
  if (value.length > max) return fail(path, `has more than ${max} items`);
  return value.map((v, i) => item(v, `${path}[${i}]`));
};

const text = (value: unknown, path: string, max = 100): string =>
  typeof value === 'string' && value.length <= max ? value : fail(path, `must be text of at most ${max} characters`);

const id = (value: unknown, path: string): string => text(value, path) || fail(path, 'must not be empty');

const num = (value: unknown, path: string, min = -LIMIT_MM, max = LIMIT_MM): number =>
  typeof value === 'number' && Number.isFinite(value) && value >= min && value <= max
    ? value
    : fail(path, `must be a number between ${min} and ${max}`);

const oneOf = <T extends string>(value: unknown, path: string, options: readonly T[]): T =>
  options.includes(value as T) ? (value as T) : fail(path, `must be one of ${options.join(', ')}`);

const point = (value: unknown, path: string): Pt => {
  const p = obj(value, path);
  return { x: num(p.x, `${path}.x`), y: num(p.y, `${path}.y`) };
};

const outline = (value: unknown, path: string, max: number): Pt[] => {
  const points = list(value, path, max, point);
  return points.length >= 3 ? points : fail(path, 'needs at least 3 points');
};

const inArea = (value: Record<string, unknown>, path: string) => ({
  areaId: value.areaId == null ? null : text(value.areaId, `${path}.areaId`),
  offDelay: value.offDelay === undefined ? DEFAULT_OFF_DELAY : num(value.offDelay, `${path}.offDelay`, 0, MAX_OFF_DELAY),
});

/** Check a plan from a file and return only known fields. Throws PlanError with a readable path. */
export const parsePlan = (value: unknown): Plan => {
  const root = obj(value, 'plan');
  if (root.version !== 2) fail('plan.version', 'must be 2');
  const ids = new Set<string>();
  const sensorIds = new Set<string>();
  const unique = (v: unknown, path: string): string => {
    const key = id(v, path);
    if (ids.has(key)) fail(path, 'is used twice');
    ids.add(key);
    return key;
  };

  const floors = list(root.floors, 'plan.floors', 50, (f, path): Floor => {
    const floor = obj(f, path);
    const sensors = list(floor.sensors, `${path}.sensors`, 100, (s, p): PlacedSensor => {
      const sensor = obj(s, p);
      const sensorId = id(sensor.id, `${p}.id`);
      if (sensorIds.has(sensorId)) fail(`${p}.id`, 'is placed twice');
      sensorIds.add(sensorId);
      return {
        id: sensorId,
        x: num(sensor.x, `${p}.x`),
        y: num(sensor.y, `${p}.y`),
        rotation: num(sensor.rotation, `${p}.rotation`, -360, 360),
      };
    });
    return {
      id: unique(floor.id, `${path}.id`),
      name: text(floor.name, `${path}.name`),
      rooms: list(floor.rooms, `${path}.rooms`, 200, (r, p): Room => {
        const room = obj(r, p);
        const points = outline(room.points, `${p}.points`, MAX_POINTS);
        return {
          id: unique(room.id, `${p}.id`),
          name: text(room.name, `${p}.name`),
          points,
          material: text(room.material, `${p}.material`),
          doors: list(room.doors, `${p}.doors`, 100, (d, q): Door => {
            const door = obj(d, q);
            const segment = num(door.segment, `${q}.segment`, 0, points.length - 1);
            if (!Number.isInteger(segment)) fail(`${q}.segment`, 'must be a whole number');
            return {
              id: unique(door.id, `${q}.id`),
              segment,
              position: num(door.position, `${q}.position`, 0, 1),
              width: num(door.width, `${q}.width`, 100, 20_000),
              style: oneOf(door.style, `${q}.style`, DOOR_STYLES),
              swing: oneOf(door.swing, `${q}.swing`, ['in', 'out'] as const),
              hinge: oneOf(door.hinge, `${q}.hinge`, ['left', 'right'] as const),
            };
          }),
          hold: room.hold === undefined ? DEFAULT_HOLD : num(room.hold, `${p}.hold`, 0, MAX_HOLD),
          ...inArea(room, p),
        };
      }),
      furniture: list(floor.furniture, `${path}.furniture`, 1000, (v, p): Furniture => {
        const item = obj(v, p);
        return {
          id: unique(item.id, `${p}.id`),
          typeId: text(item.typeId, `${p}.typeId`),
          x: num(item.x, `${p}.x`),
          y: num(item.y, `${p}.y`),
          width: num(item.width, `${p}.width`, 10, 50_000),
          depth: num(item.depth, `${p}.depth`, 10, 50_000),
          rotation: num(item.rotation, `${p}.rotation`, -360, 360),
          mirrored: item.mirrored === true,
        };
      }),
      sensors,
      zones: list(floor.zones, `${path}.zones`, 1000, (z, p): Zone => {
        const zone = obj(z, p);
        return {
          id: unique(zone.id, `${p}.id`),
          name: text(zone.name, `${p}.name`),
          type: oneOf(zone.type, `${p}.type`, ZONE_TYPES),
          points: outline(zone.points, `${p}.points`, MAX_POINTS),
          sensorIds: zone.sensorIds == null ? null : list(zone.sensorIds, `${p}.sensorIds`, 100, id),
          ...inArea(zone, p),
        };
      }),
    };
  });
  return { version: 2, floors };
};
