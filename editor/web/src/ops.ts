import {
  add,
  bounds,
  dist,
  facing,
  inPolygon,
  nearestOnSegment,
  normalizeAngle,
  rotateAround,
  sample,
  signedArea,
} from '../../shared/geometry';
import type { Door, Floor, Furniture, PlacedSensor, Plan, Pt, Room, Zone, ZoneType } from '../../shared/plan';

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

/** What can be selected and moved with others of its kind. */
export type Many = 'furniture' | 'zone';

export const moveItems = (floor: Floor, kind: Many, ids: readonly string[], delta: Pt): Floor =>
  kind === 'furniture'
    ? { ...floor, furniture: floor.furniture.map((f) => (ids.includes(f.id) ? { ...f, ...add(f, delta) } : f)) }
    : { ...floor, zones: floor.zones.map((z) => (ids.includes(z.id) ? { ...z, points: z.points.map((p) => add(p, delta)) } : z)) };

/** Everything with its middle inside a box. */
export const itemsIn = (floor: Floor, kind: Many, a: Pt, b: Pt): string[] => {
  const box = bounds([a, b]);
  const middleOf = (points: Pt[]): Pt => {
    const { minX, minY, maxX, maxY } = bounds(points);
    return { x: (minX + maxX) / 2, y: (minY + maxY) / 2 };
  };
  const items = kind === 'furniture' ? floor.furniture.map((f) => ({ id: f.id, at: f as Pt })) : floor.zones.map((z) => ({ id: z.id, at: middleOf(z.points) }));
  return items.filter(({ at }) => at.x >= box.minX && at.x <= box.maxX && at.y >= box.minY && at.y <= box.maxY).map((i) => i.id);
};

// Doors

/** Join two doors on different floors with stairs, or take the stairs of a door away. A door has one staircase. */
export const linkStairs = (plan: Plan, door: string, other: string | null): Plan => {
  const ends = [door, other];
  const stairsOf = (d: Door): string | null => {
    if (ends.includes(d.id)) return d.id === door ? other : door;
    return ends.includes(d.stairs) ? null : d.stairs;
  };
  return {
    ...plan,
    floors: plan.floors.map((f) => ({ ...f, rooms: f.rooms.map((r) => ({ ...r, doors: r.doors.map((d) => ({ ...d, stairs: stairsOf(d) })) })) })),
  };
};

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

/** Smallest first: a small room drawn over a large one is a room of its own, like in Home Assistant. */
const bySize = (rooms: Room[]): Room[] => rooms.toSorted((a, b) => Math.abs(signedArea(a.points)) - Math.abs(signedArea(b.points)));

/** A small room drawn over a large one is a room of its own. */
export const roomAt = (floor: Floor, p: Pt): Room | undefined => bySize(floor.rooms).find((r) => inPolygon(p, r.points));

/** The room a sensor looks into. Sensors hang on walls, so test a point just in front of it. */
export const roomOfSensor = (floor: Floor, sensor: PlacedSensor): Room | undefined => {
  const ahead = facing(sensor.rotation);
  return roomAt(floor, { x: sensor.x + ahead.x * 300, y: sensor.y + ahead.y * 300 });
};

export interface RoomContents {
  furniture: Set<string>;
  sensors: Set<string>;
  zones: Set<string>;
}

/** The room that holds most of a zone, like in Home Assistant. Zones are often drawn a little over the walls. */
export const roomOfZone = (floor: Floor, zone: Zone): Room | undefined => {
  const points = sample(zone.points);
  let best: Room | undefined;
  let most = 0;
  for (const room of bySize(floor.rooms)) {
    const inside = points.filter((p) => inPolygon(p, room.points)).length;
    if (inside > most) [best, most] = [room, inside];
  }
  return best;
};

export const contentsOf = (floor: Floor, room: Room): RoomContents => ({
  furniture: new Set(floor.furniture.filter((f) => inPolygon(f, room.points)).map((f) => f.id)),
  sensors: new Set(floor.sensors.filter((s) => roomOfSensor(floor, s)?.id === room.id).map((s) => s.id)),
  zones: new Set(floor.zones.filter((z) => roomOfZone(floor, z)?.id === room.id).map((z) => z.id)),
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
  zones: floor.zones.map((z) => (contents.zones.has(z.id) ? { ...z, points: z.points.map(move) } : z)),
});

export const moveRoom = (floor: Floor, roomId: string, contents: RoomContents, delta: Pt): Floor =>
  mapRoomAndContents(floor, roomId, contents, (p) => ({ x: p.x + delta.x, y: p.y + delta.y }), 0);

const BESIDE_MM = 1000;

/**
 * Add rooms that each have their own coordinates, side by side. How they fit together is for the user to say.
 * A sensor hangs in one place, so when it is already on the plan the room comes without it and its zones.
 */
export const addBeside = (floor: Floor, rooms: Floor[], placed: Set<string>): Floor => {
  const taken = new Set(placed);
  return rooms.reduce((to, from) => {
    const [room] = from.rooms;
    const all = bounds(to.rooms.length > 0 ? to.rooms.flatMap((r) => r.points) : [{ x: -BESIDE_MM, y: 0 }]);
    const own = bounds(room.points);
    const everything = { furniture: new Set(from.furniture.map((f) => f.id)), sensors: new Set(from.sensors.map((s) => s.id)), zones: new Set(from.zones.map((z) => z.id)) };
    const moved = moveRoom(from, room.id, everything, { x: all.maxX + BESIDE_MM - own.minX, y: all.minY - own.minY });
    const known = moved.sensors.some((s) => taken.has(s.id));
    moved.sensors.forEach((s) => taken.add(s.id));
    return {
      ...to,
      rooms: [...to.rooms, ...moved.rooms],
      furniture: [...to.furniture, ...moved.furniture],
      sensors: known ? to.sensors : [...to.sensors, ...moved.sensors],
      zones: known ? to.zones : [...to.zones, ...moved.zones],
    };
  }, floor);
};

export const rotateRoom = (floor: Floor, roomId: string, degrees: number): Floor => {
  const room = floor.rooms.find((r) => r.id === roomId);
  if (!room) return floor;
  const box = bounds(room.points);
  const centre = { x: (box.minX + box.maxX) / 2, y: (box.minY + box.maxY) / 2 };
  const round = (p: Pt) => ({ x: Math.round(p.x * 10) / 10, y: Math.round(p.y * 10) / 10 });
  return mapRoomAndContents(floor, roomId, contentsOf(floor, room), (p) => round(rotateAround(p, centre, degrees)), degrees);
};

// Sensors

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

// Zones

const TYPE_LABEL: Record<ZoneType, string> = { regular: 'Zone', exclusion: 'Exclusion' };
export const zoneTypeLabel = (type: ZoneType): string => TYPE_LABEL[type];
