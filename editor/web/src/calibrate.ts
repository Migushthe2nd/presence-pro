import { add, dist, facing, nearestOnSegment, normalizeAngle, rotate, sub } from '../../shared/geometry';
import type { Floor, PlacedSensor, Pt } from '../../shared/plan';
import { liveStore, targetsNow } from './liveStore';
import * as ops from './ops';
import { createStore } from './store';

/**
 * Finds out how the sensors really hang. Someone stands on spots they can point out on the map, and every sensor that
 * can see them there compares that with what it reports.
 */

export interface Spot {
  at: Pt;
  /** Per sensor: where it saw someone, from its own point of view (0 degrees is straight ahead). */
  seen: Record<string, Pt>;
}

export interface Fit {
  x: number;
  y: number;
  rotation: number;
  /** How far the spots are off after this, in millimetres. */
  error: number;
  spots: number;
  /** One spot is not enough to turn a sensor far: it can have seen a mirror image. */
  sure: boolean;
}

/** What is shown and measured while the tool is in use. */
export const calibrationStore = createStore<{ spots: Spot[]; busy: Pt | null }>({ spots: [], busy: null });

/** Farther to the side, radars show people mirrored. */
const WIDEST_DEG = 55;
const angleOff = (p: Pt): number => Math.abs((Math.atan2(p.x, p.y) * 180) / Math.PI);

/** Whether a sensor really sees a spot, and not someone behind it or behind a wall. Those show up in the wrong place. */
export const canSee = (floor: Floor, sensor: PlacedSensor, p: Pt): boolean => {
  if (angleOff(rotate(sub(p, sensor), -sensor.rotation)) > WIDEST_DEG) return false;
  const ahead = facing(sensor.rotation);
  const from = add(sensor, { x: ahead.x * 50, y: ahead.y * 50 });
  const doors = floor.rooms.flatMap((r) => r.doors.map((d) => ({ at: ops.doorCentre(r, d), half: d.width / 2 + 100 })));
  return floor.rooms.every((room) =>
    room.points.every((a, i) => {
      const hit = crossing(from, p, a, room.points[(i + 1) % room.points.length]);
      // A spot in a doorway lies on the wall itself.
      return !hit || dist(hit, p) < 50 || doors.some((d) => dist(d.at, hit) <= d.half);
    }),
  );
};

const crossing = (a: Pt, b: Pt, c: Pt, d: Pt): Pt | null => {
  const r = sub(b, a);
  const s = sub(d, c);
  const cross = r.x * s.y - r.y * s.x;
  if (Math.abs(cross) < 1e-9) return null;
  const t = ((c.x - a.x) * s.y - (c.y - a.y) * s.x) / cross;
  const u = ((c.x - a.x) * r.y - (c.y - a.y) * r.x) / cross;
  return t > 0 && t < 1 && u >= 0 && u <= 1 ? { x: a.x + r.x * t, y: a.y + r.y * t } : null;
};

interface Pair {
  from: Pt;
  to: Pt;
  weight: number;
}

/** The turn and shift that bring the points closest together. */
const match = (pairs: Pair[], fixed?: Pt): { x: number; y: number; rotation: number } => {
  const total = pairs.reduce((sum, p) => sum + p.weight, 0);
  const mean = (pick: (p: Pair) => Pt): Pt => ({
    x: pairs.reduce((sum, p) => sum + p.weight * pick(p).x, 0) / total,
    y: pairs.reduce((sum, p) => sum + p.weight * pick(p).y, 0) / total,
  });
  const from = fixed ? { x: 0, y: 0 } : mean((p) => p.from);
  const to = fixed ?? mean((p) => p.to);
  let along = 0;
  let across = 0;
  for (const p of pairs) {
    const a = sub(p.from, from);
    const b = sub(p.to, to);
    along += p.weight * (a.x * b.x + a.y * b.y);
    across += p.weight * (a.x * b.y - a.y * b.x);
  }
  const rotation = (Math.atan2(across, along) * 180) / Math.PI;
  return { ...sub(to, rotate(from, rotation)), rotation };
};

/** How wrong a reading can be. Radars are worst at the edge of their view. */
const spread = (p: Pt): number => 100 + 0.04 * Math.hypot(p.x, p.y) + 12 * Math.max(0, angleOff(p) - 30);
const DRAWN_MM = 150;
const ON_WALL_MM = 60;
const WALL_REACH_MM = 500;
const WRONG_MM = 900;
const FAR_TURN_DEG = 45;

/** Where a sensor hangs according to the spots, or null when it saw none of them. */
export const fitSensor = (floor: Floor, sensor: PlacedSensor, spots: Spot[]): Fit | null => {
  let pairs = spots.flatMap((s): Pair[] => (s.seen[sensor.id] ? [{ from: s.seen[sensor.id], to: s.at, weight: spread(s.seen[sensor.id]) ** -2 }] : []));
  if (pairs.length === 0) return null;
  const errorOf = (pose: { x: number; y: number; rotation: number }, p: Pair) => dist(add(rotate(p.from, pose.rotation), pose), p.to);
  // Where it was drawn is about as good as one spot, until the others agree that it is wrong.
  const drawn: Pair = { from: { x: 0, y: 0 }, to: { x: sensor.x, y: sensor.y }, weight: DRAWN_MM ** -2 };
  const solve = () => {
    let pose = match([...pairs, drawn]);
    for (let i = 0; pairs.length >= 3 && i < 10; i++) {
      const off = dist(match(pairs), sensor);
      pose = match([...pairs, { ...drawn, weight: drawn.weight / (1 + (off / (1.5 * DRAWN_MM)) ** 4) }]);
    }
    return pose;
  };
  let pose = solve();
  // Someone else walked by, or the wrong place was pointed out.
  const worst = pairs.toSorted((a, b) => errorOf(pose, b) - errorOf(pose, a))[0];
  if (pairs.length >= 3 && errorOf(pose, worst) > WRONG_MM) {
    pairs = pairs.filter((p) => p !== worst);
    pose = solve();
  }
  // A sensor on a wall stays on that wall.
  const wall = ops.nearestWall(floor.rooms, sensor);
  if (wall && wall.distance <= ON_WALL_MM) {
    const { a, b } = ops.wallOf(wall.room, wall.segment);
    const near = nearestOnSegment(pose, a, b);
    if (near.distance <= WALL_REACH_MM) pose = match(pairs, near.point);
  }
  const error = Math.sqrt(pairs.reduce((sum, p) => sum + errorOf(pose, p) ** 2, 0) / pairs.length);
  return {
    x: Math.round(pose.x),
    y: Math.round(pose.y),
    rotation: Math.round(normalizeAngle(pose.rotation) * 10) / 10,
    error,
    spots: pairs.length,
    sure: pairs.length > 1 || Math.abs(normalizeAngle(pose.rotation - sensor.rotation)) <= FAR_TURN_DEG,
  };
};

/** Spots are easy to point out in a doorway, so a click close to one means that. */
export const snapToDoor = (floor: Floor, p: Pt, reach: number): Pt => {
  const doors = floor.rooms.flatMap((r) => r.doors.map((d) => ops.doorCentre(r, d)));
  const near = doors.toSorted((a, b) => dist(a, p) - dist(b, p))[0];
  return near && dist(near, p) <= reach ? near : p;
};

const SETTLE_MS = 1500;
const MEASURE_MS = 3000;
const EVERY_MS = 100;
const STILL_MM = 400;

export type Measured = 'ok' | 'nobody' | 'moved' | 'stopped';

/** Listen to all sensors for a moment while someone stands still at `at`. */
export const measure = async (floor: Floor, at: Pt): Promise<Measured> => {
  calibrationStore.set({ busy: at });
  const samples: Record<string, Pt[]> = {};
  const end = Date.now() + SETTLE_MS + MEASURE_MS;
  while (Date.now() < end) {
    await new Promise((resolve) => setTimeout(resolve, EVERY_MS));
    if (calibrationStore.get().busy !== at) return 'stopped';
    if (Date.now() < end - MEASURE_MS) continue;
    for (const sensor of floor.sensors) {
      const targets = targetsNow([sensor], liveStore.get());
      if (targets.length === 1 && canSee(floor, sensor, at)) (samples[sensor.id] ??= []).push(rotate(sub(targets[0].at, sensor), -sensor.rotation));
    }
  }
  calibrationStore.set({ busy: null });
  const middle = (list: number[]) => list.toSorted((a, b) => a - b)[list.length >> 1];
  const seen: Record<string, Pt> = {};
  let moved = false;
  for (const [id, list] of Object.entries(samples)) {
    // Seen for less than half of the time is not someone who stands there.
    if (list.length < MEASURE_MS / EVERY_MS / 2) continue;
    const at = { x: middle(list.map((p) => p.x)), y: middle(list.map((p) => p.y)) };
    if (list.filter((p) => dist(p, at) > STILL_MM).length > list.length / 4) moved = true;
    else seen[id] = at;
  }
  if (Object.keys(seen).length === 0) return moved ? 'moved' : 'nobody';
  calibrationStore.set({ spots: [...calibrationStore.get().spots, { at, seen }] });
  return 'ok';
};
