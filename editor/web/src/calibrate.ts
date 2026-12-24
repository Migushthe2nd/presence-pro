import { useMemo } from 'react';
import { add, dist, facing, nearestOnSegment, normalizeAngle, rotate, sub } from '../../shared/geometry';
import type { Floor, PlacedSensor, Pt } from '../../shared/plan';
import { furnitureLabel } from './furniture/catalog';
import { angleOf, isOffline, liveStore, rangeMm, targetsNow, type LiveState } from './liveStore';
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
  /** It hangs the way it is drawn, as far as anyone can tell. */
  kept: boolean;
  /** One spot is not enough to turn a sensor far: it can have seen a mirror image. */
  sure: boolean;
  /** Whether one spot was left out because it cannot be right. */
  odd: boolean;
  /** How much larger the sensor measures it than it is drawn, along both axes. 1 when nobody can tell. */
  stretch: Pt;
}

/** Somewhere to stand that anyone can find in the real room and on the map, without measuring. */
export interface Place {
  id: string;
  at: Pt;
  /** What to do there. */
  name: string;
  rooms: string[];
  /** Harder to find exactly, or only as right as the furniture is drawn. */
  rough: boolean;
}

/** What is shown and measured while the tool is in use. */
export interface Calibration {
  spots: Spot[];
  busy: Pt | null;
  /** The place someone chose on the map instead of the suggested one. */
  picked: string | null;
  skipped: string[];
  /** Pointing out any spot, by moving the map under a cross. */
  cross: boolean;
  /** Someone said that the rooms are drawn in the right size. */
  checked: boolean;
}
export const NOTHING_YET: Calibration = { spots: [], busy: null, picked: null, skipped: [], cross: false, checked: false };
export const calibrationStore = createStore<Calibration>(NOTHING_YET);

/** Farther to the side, radars show people mirrored. */
const WIDEST_DEG = 55;
/**
 * From about 38 degrees to the side, a real sensor in a small room was 10 degrees off: 75 cm at a door 3.7 m away.
 * Up to 35 degrees it was right within a few centimetres. So nobody is sent there, and what it says there does not count.
 */
const CLEAR_DEG = 36;
const EDGE_DEG = 42;
const WALL_THICK_MM = 250;
const angleOff = (p: Pt): number => Math.abs((Math.atan2(p.x, p.y) * 180) / Math.PI);

/** Whether a sensor really sees a spot, and not someone behind it or behind a wall. Those show up in the wrong place. */
export const canSee = (floor: Floor, sensor: PlacedSensor, p: Pt, doorsClosed = false): boolean => {
  if (angleOff(rotate(sub(p, sensor), -sensor.rotation)) > WIDEST_DEG) return false;
  const ahead = facing(sensor.rotation);
  const from = add(sensor, { x: ahead.x * 50, y: ahead.y * 50 });
  const doors = floor.rooms.flatMap((r) =>
    r.doors
      .filter((d) => !doorsClosed || d.style === 'opening')
      .map((d) => {
        const { a, b, length } = ops.wallOf(r, d.segment);
        return { at: ops.doorCentre(r, d), half: d.width / 2 + 100, along: { x: (b.x - a.x) / (length || 1), y: (b.y - a.y) / (length || 1) } };
      }),
  );
  /** Through a door in this wall, and not one around the corner. Rooms can be drawn a little apart. */
  const isOpen = (hit: Pt, wall: Pt): boolean =>
    doors.some(({ at, half, along }) => {
      const off = sub(hit, at);
      const parallel = Math.abs(wall.x * along.y - wall.y * along.x) < 0.3 * Math.hypot(wall.x, wall.y);
      return parallel && Math.abs(off.x * along.x + off.y * along.y) <= half && Math.abs(off.x * along.y - off.y * along.x) < WALL_THICK_MM;
    });
  return floor.rooms.every((room) =>
    room.points.every((a, i) => {
      const b = room.points[(i + 1) % room.points.length];
      const hit = crossing(from, p, a, b);
      // A spot in a doorway lies on the wall itself.
      return !hit || dist(hit, p) < 50 || isOpen(hit, sub(b, a));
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
/** How many times that before the drawing counts for less. */
const DRAWN_TRUST = 3;
/**
 * A radar gives one point for a whole body: the chest, the head or an arm with a phone. That is no reason to move a
 * sensor. In simulated rooms, one that was drawn right stayed where it was, and one that was 5 to 10 degrees wrong
 * came within 1 degree.
 */
const BODY_MM = 150;
const PROOF = 6;
const ON_WALL_MM = 60;
const WALL_REACH_MM = 500;
const WRONG_MM = 900;
const FAR_TURN_DEG = 45;
/** The spots have to be this far around their middle to say something about size. */
const WIDE_MM = 600;

const stretchOf = (pose: { x: number; y: number; rotation: number }, pairs: Pair[]): Pt => {
  const got = pairs.map((p) => add(rotate(p.from, pose.rotation), pose));
  const along = (axis: 'x' | 'y'): number => {
    const mean = (list: Pt[]) => list.reduce((sum, p) => sum + p[axis], 0) / list.length;
    const [drawn, seen] = [mean(pairs.map((p) => p.to)), mean(got)];
    const spread = pairs.reduce((sum, p) => sum + (p.to[axis] - drawn) ** 2, 0);
    if (pairs.length < 3 || Math.sqrt(spread / pairs.length) < WIDE_MM) return 1;
    return pairs.reduce((sum, p, i) => sum + (p.to[axis] - drawn) * (got[i][axis] - seen), 0) / spread;
  };
  return { x: along('x'), y: along('y') };
};

/** Radar is not a tape measure: with less than this, simulated rooms of the right size also gave a warning. */
const TOO_LARGE = 1.2;
const TOO_SMALL = 0.83;

const POOR_MM = 400;

/** What does not add up according to a sensor, or null. */
export const problemOf = ({ stretch, odd, spots, error }: Fit): string | null => {
  const wrong = (['x', 'y'] as const).filter((axis) => stretch[axis] > TOO_LARGE || stretch[axis] < TOO_SMALL);
  if (wrong.length === 0) {
    if (odd) return 'One place does not fit the others. Was it the right one, and is the room drawn in the right size?';
    return spots > 1 && error > POOR_MM ? `The places do not fit together, ${(error / 10).toFixed(0)} cm off. Were they the right ones, and is the room drawn in the right size?` : null;
  }
  const what = wrong.map((axis) => {
    const percent = Math.round(Math.abs(stretch[axis] - 1) * 20) * 5;
    return `${percent}% ${stretch[axis] > 1 ? 'larger' : 'smaller'} from ${axis === 'x' ? 'left to right' : 'top to bottom'}`;
  });
  return `This looks about ${what.join(' and ')} than you drew it. Check the wall lengths in Layout.`;
};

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
      pose = match([...pairs, { ...drawn, weight: drawn.weight / (1 + (off / (DRAWN_TRUST * DRAWN_MM)) ** 4) }]);
    }
    return pose;
  };
  let pose = solve();
  let odd = false;
  // Someone else walked by, or the wrong place was pointed out.
  const worst = pairs.toSorted((a, b) => errorOf(pose, b) - errorOf(pose, a))[0];
  if (pairs.length >= 3 && errorOf(pose, worst) > WRONG_MM) {
    pairs = pairs.filter((p) => p !== worst);
    odd = true;
    pose = solve();
  }
  // A sensor on a wall stays on that wall.
  const wall = ops.nearestWall(floor.rooms, sensor);
  if (wall && wall.distance <= ON_WALL_MM) {
    const { a, b } = ops.wallOf(wall.room, wall.segment);
    const near = nearestOnSegment(pose, a, b);
    if (near.distance <= WALL_REACH_MM) pose = match(pairs, near.point);
  }
  const cost = (at: { x: number; y: number; rotation: number }) => pairs.reduce((sum, p) => sum + (errorOf(at, p) / BODY_MM) ** 2, 0);
  const kept = cost(sensor) - cost(pose) < PROOF;
  if (kept) pose = { x: sensor.x, y: sensor.y, rotation: sensor.rotation };
  const error = Math.sqrt(pairs.reduce((sum, p) => sum + errorOf(pose, p) ** 2, 0) / pairs.length);
  return {
    ...(kept ? pose : { x: Math.round(pose.x), y: Math.round(pose.y), rotation: Math.round(normalizeAngle(pose.rotation) * 10) / 10 }),
    kept,
    error,
    spots: pairs.length,
    sure: pairs.length > 1 || Math.abs(normalizeAngle(pose.rotation - sensor.rotation)) <= FAR_TURN_DEG,
    odd,
    stretch: stretchOf(pose, pairs),
  };
};

/** Where the middle of someone is who stands with their back in a corner. */
const FROM_WALL_MM = 300;
const SHORT_WALL_MM = 600;
/** Closer together, two places are one. Neighbouring rooms often both have the door between them. */
const SAME_PLACE_MM = 500;
/** Without a wall this close to it, a corner on the map is no corner to stand in. */
const CORNER_MM = 400;
/** The middle of anything wider cannot be found without measuring. */
const WIDEST_DOOR_MM = 1500;
const LONG_WALL_MM = 1500;
/** Furniture that stays in its place, with one obvious spot to sit. */
const SEATS = /^(bed-(single|double|queen|king|super-king)|sofa-[23]seat|armchair|recliner|toilet)$/;

/** Doorways and free corners. Then the middle of a free wall, and furniture to sit on. */
export const placesOn = (floor: Floor): Place[] => {
  const places: Place[] = [];
  const openings = floor.rooms.flatMap((r) =>
    r.doors.map((d) => {
      const { a, b, length } = ops.wallOf(r, d.segment);
      const at = ops.doorCentre(r, d);
      const half = { x: ((b.x - a.x) / (length || 1)) * (d.width / 2), y: ((b.y - a.y) / (length || 1)) * (d.width / 2) };
      return [sub(at, half), add(at, half)] as const;
    }),
  );
  const offer = (place: Place) => places.every((p) => dist(p.at, place.at) >= SAME_PLACE_MM) && places.push(place);
  for (const room of floor.rooms) {
    for (const door of room.doors) {
      if (door.width > WIDEST_DOOR_MM) continue;
      const at = ops.doorCentre(room, door);
      const beside = floor.rooms.filter((r) => r === room || r.points.some((_, i) => nearestOnSegment(at, ops.wallOf(r, i).a, ops.wallOf(r, i).b).distance < WALL_THICK_MM));
      const names = beside.length > 1 ? `between ${beside[0].name} and ${beside[1].name}` : `of ${room.name}`;
      offer({ id: door.id, at, name: `Stand in the middle of the doorway ${names}`, rooms: beside.map((r) => r.id), rough: false });
    }
  }
  const taken = (at: Pt): boolean =>
    floor.furniture.some((f) => {
      const p = rotate(sub(at, f), -f.rotation);
      return !f.typeId.startsWith('rug') && Math.abs(p.x) < f.width / 2 + 200 && Math.abs(p.y) < f.depth / 2 + 200;
    });
  for (const room of floor.rooms) {
    room.points.forEach((corner, i) => {
      const along = [room.points.at(i - 1)!, room.points[(i + 1) % room.points.length]].map((p) => ({ length: dist(p, corner), to: sub(p, corner) }));
      if (along.some((w) => w.length < SHORT_WALL_MM) || openings.some(([p, q]) => nearestOnSegment(corner, p, q).distance < CORNER_MM)) return;
      const [a, b] = along.map((w) => ({ x: w.to.x / w.length, y: w.to.y / w.length }));
      // Only square corners: in others nobody knows how far they are from it.
      if (Math.abs(a.x * b.x + a.y * b.y) > 0.3) return;
      const at = { x: corner.x + (a.x + b.x) * FROM_WALL_MM, y: corner.y + (a.y + b.y) * FROM_WALL_MM };
      if (!taken(at) && ops.roomAt(floor, at) === room) offer({ id: `${room.id}/${i}`, at, name: `Stand with your back in the marked corner of ${room.name}`, rooms: [room.id], rough: false });
    });
  }
  for (const room of floor.rooms) {
    room.points.forEach((_, i) => {
      const { a, b, length } = ops.wallOf(room, i);
      const middle = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
      if (length < LONG_WALL_MM || openings.some(([p, q]) => nearestOnSegment(middle, p, q).distance < CORNER_MM)) return;
      const aside = { x: ((a.y - b.y) / length) * FROM_WALL_MM, y: ((b.x - a.x) / length) * FROM_WALL_MM };
      const at = [add(middle, aside), sub(middle, aside)].find((p) => ops.roomAt(floor, p) === room);
      if (at && !taken(at)) offer({ id: `${room.id}/wall${i}`, at, name: `Stand with your back against the middle of the marked wall of ${room.name}`, rooms: [room.id], rough: true });
    });
  }
  for (const item of floor.furniture) {
    const room = SEATS.test(item.typeId) && ops.roomAt(floor, item);
    if (room) offer({ id: item.id, at: { x: item.x, y: item.y }, name: `Sit in the middle of the marked ${furnitureLabel(item.typeId).toLowerCase()} in ${room.name}`, rooms: [room.id], rough: true });
  }
  return places;
};

const ENOUGH_SPOTS = 4;
/** Radar is about 10 cm off, which says little about the direction from here. */
const TOO_CLOSE_MM = 700;
const FAR_APART_MM = 3000;
type Reach = (sensor: PlacedSensor) => number;

/** Whether a sensor can say something about this spot. */
export const usable = (floor: Floor, sensor: PlacedSensor, at: Pt, reach: Reach): boolean => {
  const far = dist(sensor, at);
  return far >= TOO_CLOSE_MM && far <= reach(sensor) && canSee(floor, sensor, at);
};

const clear = (floor: Floor, sensor: PlacedSensor, at: Pt, reach: Reach): boolean =>
  usable(floor, sensor, at, reach) && canSee(floor, sensor, at, true) && angleOff(rotate(sub(at, sensor), -sensor.rotation)) <= CLEAR_DEG;

/** The places at least one of these sensors sees well. */
export const placesFor = (floor: Floor, sensors: PlacedSensor[], reach: Reach): Place[] => placesOn(floor).filter((p) => sensors.some((s) => clear(floor, s, p.at, reach)));

/** The place that tells the most now: for sensors with few spots, and far from the spots they have. */
export const nextPlace = (floor: Floor, sensors: PlacedSensor[], { spots, skipped }: Pick<Calibration, 'spots' | 'skipped'>, reach: Reach): Place | null => {
  const last = spots.at(-1)?.at;
  let best: Place | null = null;
  let most = 0.15;
  const places = placesOn(floor);
  const here = places.find((p) => last && dist(p.at, last) < SAME_PLACE_MM)?.rooms ?? [];
  for (const place of places) {
    if (skipped.includes(place.id) || spots.some((s) => dist(s.at, place.at) < SAME_PLACE_MM)) continue;
    const gain = sensors.reduce((sum, sensor) => {
      const seen = spots.filter((s) => s.seen[sensor.id]);
      if (seen.length >= ENOUGH_SPOTS || !clear(floor, sensor, place.at, reach)) return sum;
      const apart = Math.min(FAR_APART_MM, ...seen.map((s) => dist(s.at, place.at))) / FAR_APART_MM;
      return sum + (apart * 3) / (2 + seen.length);
    }, 0);
    // Not back and forth between rooms.
    const score = gain * (place.rooms.some((r) => here.includes(r)) ? 1.3 : 1) * (place.rough ? 0.6 : 1);
    if (score > most) [best, most] = [place, score];
  }
  return best;
};

/** Those that are calibrated: one, or all on the floor. */
export const chosenSensors = (floor: Floor, sensorId: string | null): PlacedSensor[] => (sensorId ? floor.sensors.filter((s) => s.id === sensorId) : floor.sensors);

/** Of those, the ones that say where someone is right now. */
export const workingSensors = (floor: Floor, sensorId: string | null, live: LiveState = liveStore.get()): PlacedSensor[] =>
  chosenSensors(floor, sensorId).filter((s) => {
    const info = live.sensors?.find((i) => i.id === s.id);
    return info && !isOffline(live, info) && angleOf(live.states, info) !== null;
  });

/** Where to stand now, and where else someone can stand. */
export const usePlaces = (floor: Floor, sensorId: string | null): { next: Place | null; places: Place[]; sensors: PlacedSensor[] } => {
  const { spots, skipped, picked } = calibrationStore.use((s) => s);
  const working = liveStore.use((s) => workingSensors(floor, sensorId, s).map((w) => w.id).join());
  return useMemo(() => {
    const sensors = workingSensors(floor, sensorId);
    const places = placesFor(floor, sensors, reachOf);
    return { next: places.find((p) => p.id === picked) ?? nextPlace(floor, sensors, { spots, skipped }, reachOf), places, sensors };
  }, [floor, sensorId, working, spots, skipped, picked]);
};

export const removeLastSpot = (): void => {
  const { spots, busy } = calibrationStore.get();
  if (!busy) calibrationStore.set({ spots: spots.slice(0, -1) });
};

/** How far a sensor looks. Farther away it sees nobody. */
export const reachOf = (sensor: PlacedSensor): number => {
  const { sensors, states } = liveStore.get();
  const info = sensors?.find((i) => i.id === sensor.id);
  return info ? rangeMm(states, info) : 6000;
};

const SETTLE_MS = 1500;
const MEASURE_MS = 3000;
const EVERY_MS = 100;
const STILL_MM = 400;

export type Measured = 'ok' | 'nobody' | 'moved' | 'edge' | 'stopped';

/** Listen to sensors for a moment while someone stands still at `at`. */
export const measure = async (floor: Floor, at: Pt, sensors = floor.sensors): Promise<Measured> => {
  calibrationStore.set({ busy: at });
  const samples: Record<string, Pt[]> = {};
  const end = Date.now() + SETTLE_MS + MEASURE_MS;
  while (Date.now() < end) {
    await new Promise((resolve) => setTimeout(resolve, EVERY_MS));
    if (calibrationStore.get().busy !== at) return 'stopped';
    if (Date.now() < end - MEASURE_MS) continue;
    for (const sensor of sensors) {
      const targets = targetsNow([sensor], liveStore.get());
      if (targets.length === 1 && dist(sensor, at) >= TOO_CLOSE_MM && canSee(floor, sensor, at)) (samples[sensor.id] ??= []).push(rotate(sub(targets[0].at, sensor), -sensor.rotation));
    }
  }
  calibrationStore.set({ busy: null });
  const middle = (list: number[]) => list.toSorted((a, b) => a - b)[list.length >> 1];
  const seen: Record<string, Pt> = {};
  let moved = false;
  let edge = false;
  for (const [id, list] of Object.entries(samples)) {
    // Seen for less than half of the time is not someone who stands there.
    if (list.length < MEASURE_MS / EVERY_MS / 2) continue;
    const at = { x: middle(list.map((p) => p.x)), y: middle(list.map((p) => p.y)) };
    if (list.filter((p) => dist(p, at) > STILL_MM).length > list.length / 4) moved = true;
    else if (angleOff(at) > EDGE_DEG) edge = true;
    else seen[id] = at;
  }
  if (Object.keys(seen).length === 0) return moved ? 'moved' : edge ? 'edge' : 'nobody';
  calibrationStore.set({ spots: [...calibrationStore.get().spots, { at, seen }] });
  return 'ok';
};
