import {
  add,
  bounds,
  coverageOf,
  dist,
  facing,
  inPolygon,
  labelPoint,
  nearestOnSegment,
  normalizeAngle,
  rotateAround,
  signedArea,
  sub,
} from '../../shared/geometry';
import type { Door, Floor, Furniture, PlacedSensor, Pt, Room, Zone, ZoneType } from '../../shared/plan';
import type { SensorInfo } from '../../shared/protocol';
import { slotKey } from '../../shared/zones';

/** Pure changes to a floor. Each returns a new floor and leaves the old one untouched. */

export const updateRoom = (floor: Floor, id: string, change: (room: Room) => Room): Floor => ({
  ...floor,
  rooms: floor.rooms.map((r) => (r.id === id ? change(r) : r)),
});
export const updateZone = (floor: Floor, id: string, change: Partial<Zone>): Floor => ({
  ...floor,
  zones: floor.zones.map((z) => (z.id === id ? { ...z, ...change } : z)),
});
export const updateSensor = (floor: Floor, id: string, change: Partial<PlacedSensor>): Floor => ({
  ...floor,
  sensors: floor.sensors.map((s) => (s.id === id ? { ...s, ...change } : s)),
});
export const updateFurniture = (floor: Floor, id: string, change: Partial<Furniture>): Floor => ({
  ...floor,
  furniture: floor.furniture.map((f) => (f.id === id ? { ...f, ...change } : f)),
});
export const updateDoor = (floor: Floor, id: string, change: Partial<Door>): Floor => ({
  ...floor,
  rooms: floor.rooms.map((r) => ({ ...r, doors: r.doors.map((d) => (d.id === id ? { ...d, ...change } : d)) })),
});

// Doors

export const wallOf = (room: Room, segment: number): { a: Pt; b: Pt; length: number } => {
  const a = room.points[segment];
  const b = room.points[(segment + 1) % room.points.length];
  return { a, b, length: dist(a, b) };
};

/** Keep the whole opening on its wall. */
export const clampDoor = (position: number, width: number, wallLength: number): number => {
  const half = wallLength > 0 ? width / wallLength / 2 : 1;
  return half >= 0.5 ? 0.5 : Math.min(1 - half, Math.max(half, position));
};

export const doorCentre = (room: Room, door: Door): Pt => {
  const { a, b } = wallOf(room, door.segment);
  return { x: a.x + (b.x - a.x) * door.position, y: a.y + (b.y - a.y) * door.position };
};

/** Where rooms share a wall, `prefer` decides which room it counts for, and otherwise the side `p` is on. */
export const nearestWall = (
  rooms: Room[],
  p: Pt,
  prefer?: string,
): { room: Room; segment: number; position: number; point: Pt; distance: number } | null => {
  let best: ReturnType<typeof nearestWall> = null;
  const rank = (room: Room) => (room.id === prefer ? 2 : inPolygon(p, room.points) ? 1 : 0);
  for (const room of [...rooms].sort((a, b) => rank(b) - rank(a))) {
    room.points.forEach((_, segment) => {
      const { a, b } = wallOf(room, segment);
      const near = nearestOnSegment(p, a, b);
      if (!best || near.distance < best.distance - 1) {
        best = { room, segment, position: near.t, point: near.point, distance: near.distance };
      }
    });
  }
  return best;
};

export const placeDoor = (floor: Floor, door: Omit<Door, 'segment' | 'position'>, at: Pt, reach: number): Floor | null => {
  const owner = floor.rooms.find((r) => r.doors.some((d) => d.id === door.id));
  const wall = nearestWall(floor.rooms, at, owner?.id);
  if (!wall || wall.distance > reach) return null;
  const { length } = wallOf(wall.room, wall.segment);
  const placed: Door = { ...door, segment: wall.segment, position: clampDoor(wall.position, door.width, length) };
  return {
    ...floor,
    rooms: floor.rooms.map((r) => {
      const others = r.doors.filter((d) => d.id !== door.id);
      return r.id === wall.room.id ? { ...r, doors: [...others, placed] } : { ...r, doors: others };
    }),
  };
};

/** Give a room a new outline. Doors stay where they are on the floor when corners are added or removed. */
export const reshapeRoom = (room: Room, points: Pt[]): Room => {
  const next = { ...room, points };
  const sameCorners = points.length === room.points.length;
  return {
    ...next,
    doors: room.doors.map((door) => {
      const at = sameCorners ? { segment: door.segment, position: door.position } : nearestWall([next], doorCentre(room, door))!;
      const { length } = wallOf(next, at.segment);
      return { ...door, segment: at.segment, position: clampDoor(at.position, door.width, length) };
    }),
  };
};

// Outlines

export const insertPoint = (points: Pt[], after: number, p: Pt): Pt[] => [...points.slice(0, after + 1), p, ...points.slice(after + 1)];

export const removePoint = (points: Pt[], index: number): Pt[] =>
  points.length <= 3 ? points : points.filter((_, i) => i !== index);

const unit = (a: Pt, b: Pt): Pt => {
  const length = dist(a, b) || 1;
  return { x: (b.x - a.x) / length, y: (b.y - a.y) / length };
};

/** Move a wall sideways; along its own direction nothing changes. */
export const moveWall = (points: Pt[], segment: number, delta: Pt): Pt[] => {
  const j = (segment + 1) % points.length;
  const u = unit(points[segment], points[j]);
  const amount = delta.x * -u.y + delta.y * u.x;
  const shift = { x: -u.y * amount, y: u.x * amount };
  return points.map((p, i) => (i === segment || i === j ? add(p, shift) : p));
};

/** Make a wall longer or shorter. The next wall moves along, so square corners stay square. */
export const setWallLength = (points: Pt[], segment: number, length: number): Pt[] => {
  const n = points.length;
  const j = (segment + 1) % n;
  const k = (segment + 2) % n;
  const u = unit(points[segment], points[j]);
  const extra = length - dist(points[segment], points[j]);
  const shift = { x: u.x * extra, y: u.y * extra };
  const next = unit(points[j], points[k]);
  const square = Math.abs(u.x * next.x + u.y * next.y) < 0.01;
  return points.map((p, i) => (i === j || (square && n > 3 && i === k) ? add(p, shift) : p));
};

export const rectangle = (a: Pt, b: Pt): Pt[] => {
  const box = bounds([a, b]);
  return [
    { x: box.minX, y: box.minY },
    { x: box.maxX, y: box.minY },
    { x: box.maxX, y: box.maxY },
    { x: box.minX, y: box.maxY },
  ];
};

// Rooms and what is in them

/** The room a sensor looks into. Sensors hang on walls, so test a point just in front of it. */
export const roomOfSensor = (floor: Floor, sensor: PlacedSensor): Room | undefined => {
  const ahead = facing(sensor.rotation);
  const probe = { x: sensor.x + ahead.x * 300, y: sensor.y + ahead.y * 300 };
  return floor.rooms.find((r) => inPolygon(probe, r.points));
};

export interface RoomContents {
  furniture: Set<string>;
  sensors: Set<string>;
}

export const contentsOf = (floor: Floor, room: Room): RoomContents => ({
  furniture: new Set(floor.furniture.filter((f) => inPolygon(f, room.points)).map((f) => f.id)),
  sensors: new Set(floor.sensors.filter((s) => roomOfSensor(floor, s)?.id === room.id).map((s) => s.id)),
});

const mapRoomAndContents = (
  floor: Floor,
  roomId: string,
  contents: RoomContents,
  move: (p: Pt) => Pt,
  turn: number,
): Floor => ({
  ...floor,
  rooms: floor.rooms.map((r) => (r.id === roomId ? { ...r, points: r.points.map(move) } : r)),
  furniture: floor.furniture.map((f) =>
    contents.furniture.has(f.id) ? { ...f, ...move(f), rotation: normalizeAngle(f.rotation + turn) } : f,
  ),
  sensors: floor.sensors.map((s) =>
    contents.sensors.has(s.id) ? { ...s, ...move(s), rotation: normalizeAngle(s.rotation + turn) } : s,
  ),
  // The sensor and its zones move as one, so nothing changes on the sensor itself.
  zones: floor.zones.map((z) => (z.sensorId && contents.sensors.has(z.sensorId) ? { ...z, points: z.points.map(move) } : z)),
});

export const moveRoom = (floor: Floor, roomId: string, contents: RoomContents, delta: Pt): Floor =>
  mapRoomAndContents(floor, roomId, contents, (p) => ({ x: p.x + delta.x, y: p.y + delta.y }), 0);

export const rotateRoom = (floor: Floor, roomId: string, degrees: number): Floor => {
  const room = floor.rooms.find((r) => r.id === roomId);
  if (!room) return floor;
  const box = bounds(room.points);
  const centre = { x: (box.minX + box.maxX) / 2, y: (box.minY + box.maxY) / 2 };
  const round = (p: Pt) => ({ x: Math.round(p.x * 10) / 10, y: Math.round(p.y * 10) / 10 });
  return mapRoomAndContents(floor, roomId, contentsOf(floor, room), (p) => round(rotateAround(p, centre, degrees)), degrees);
};

// Sensors

/** Move or turn a sensor. With `zonesFollow` its zones keep their place relative to the sensor. */
export const poseSensor = (floor: Floor, id: string, pose: { x: number; y: number; rotation: number }): Floor => {
  const before = floor.sensors.find((s) => s.id === id);
  if (!before) return floor;
  const next = updateSensor(floor, id, pose);
  if (!before.zonesFollow) return next;
  const move = (p: Pt) => add(rotateAround(sub(p, before), { x: 0, y: 0 }, pose.rotation - before.rotation), pose);
  return { ...next, zones: next.zones.map((z) => (z.sensorId === id ? { ...z, points: z.points.map(move) } : z)) };
};

/**
 * Where a sensor hangs when dropped at `p`: on the wall next to it, looking into the room,
 * or diagonally when it lands in a corner.
 */
export const mountSensor = (rooms: Room[], p: Pt, reach: number): { x: number; y: number; rotation: number } | null => {
  const wall = nearestWall(rooms, p);
  if (!wall || wall.distance > reach) return null;
  const { room, segment } = wall;
  const inward = signedArea(room.points) > 0 ? 1 : -1;
  const n = room.points.length;
  const normal = (s: number): Pt => {
    const { a, b } = wallOf(room, s);
    const u = unit(a, b);
    return { x: -u.y * inward, y: u.x * inward };
  };
  const corner = [segment, (segment + 1) % n].find((i) => dist(room.points[i], wall.point) <= reach);
  const at = corner === undefined ? wall.point : room.points[corner];
  const look = corner === undefined ? normal(segment) : add(normal((corner + n - 1) % n), normal(corner));
  return { x: at.x, y: at.y, rotation: normalizeAngle((Math.atan2(-look.x, look.y) * 180) / Math.PI) };
};

export const removeSensor = (floor: Floor, id: string): Floor => ({
  ...floor,
  sensors: floor.sensors.filter((s) => s.id !== id),
  zones: floor.zones.filter((z) => z.sensorId !== id),
});

// Zones

const TYPE_LABEL: Record<ZoneType, string> = { regular: 'Zone', exclusion: 'Exclusion', entry: 'Entry' };
export const zoneTypeLabel = (type: ZoneType): string => TYPE_LABEL[type];

export const slotsOf = (info: SensorInfo, type: ZoneType): number[] =>
  Array.from({ length: 20 }, (_, i) => i + 1).filter((slot) => info.entities[slotKey(type, slot)]);

export const freeSlots = (floor: Floor, info: SensorInfo, type: ZoneType, exceptZone?: string): number[] => {
  const used = new Set(
    floor.zones.filter((z) => z.sensorId === info.id && z.type === type && z.id !== exceptZone).map((z) => z.slot),
  );
  return slotsOf(info, type).filter((slot) => !used.has(slot));
};

export const rangeOf = (info: SensorInfo, configuredMm: number | null): number => configuredMm ?? info.maxRangeMm;

/** The sensor that sees most of this shape and still has room for a zone of this type. */
export const bestSensor = (
  floor: Floor,
  infos: SensorInfo[],
  points: Pt[],
  type: ZoneType,
  range: (info: SensorInfo) => number,
): { sensorId: string; slot: number } | null => {
  const options = floor.sensors.flatMap((s) => {
    const info = infos.find((i) => i.id === s.id);
    const [slot] = info ? freeSlots(floor, info, type) : [];
    if (!info || slot === undefined) return [];
    const seen = coverageOf(points, s, range(info), info.fovDeg);
    return seen > 0 ? [{ sensorId: s.id, slot, seen, away: dist(s, labelPoint(points)) }] : [];
  });
  // Between sensors that see it equally well, the nearest one tracks best.
  options.sort((a, b) => b.seen - a.seen || a.away - b.away);
  return options[0] ? { sensorId: options[0].sensorId, slot: options[0].slot } : null;
};
