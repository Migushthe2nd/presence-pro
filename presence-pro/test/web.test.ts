import { describe, expect, test } from 'bun:test';
import { emptyFloor, parsePlan, type Floor, type Room } from '../shared/plan';
import type { SensorInfo } from '../shared/protocol';
import { diffSensor } from '../shared/zones';
import { addLegacyRooms } from '../web/src/legacy';
import { pullZones, placeSensor } from '../web/src/create';
import { lengthMm, liveStore, peopleNow, peopleOf, type LiveState } from '../web/src/liveStore';
import * as ops from '../web/src/ops';
import { editFloor, planStore, recordApplied, undo } from '../web/src/planStore';
import { snap } from '../web/src/snap';
import { needsAttention, syncOf } from '../web/src/sync';

const room = (over: Partial<Room> = {}): Room => ({
  id: 'r1', name: 'Room', material: 'none', points: ops.rectangle({ x: 0, y: 0 }, { x: 4000, y: 3000 }),
  doors: [{ id: 'd1', segment: 2, position: 0.25, width: 800, style: 'single', swing: 'in', hinge: 'left' }], ...over,
});
const floor = (over: Partial<Floor> = {}): Floor => ({
  ...emptyFloor('f', 'Home'),
  rooms: [room()],
  furniture: [
    { id: 'in', typeId: 'desk', x: 1000, y: 1000, width: 100, depth: 100, rotation: 0, mirrored: false },
    { id: 'out', typeId: 'desk', x: 9000, y: 1000, width: 100, depth: 100, rotation: 0, mirrored: false },
  ],
  sensors: [{ id: 's1', x: 0, y: 0, rotation: -45, zonesFollow: false, applied: {} }],
  zones: [{ id: 'z1', name: 'Desk', type: 'regular', sensorId: 's1', slot: 1, points: ops.rectangle({ x: 500, y: 500 }, { x: 1500, y: 1500 }) }],
  ...over,
});
const info = (id = 's1', over: Partial<SensorInfo> = {}): SensorInfo => ({
  id, name: id, area: null, model: '', firmware: null, fovDeg: 120, maxRangeMm: 6000, targets: 3, disabled: [], settings: [],
  entities: { target1X: 'x1', target1Y: 'y1', target1Active: 'a1', polygonZone1: 'p1', polygonZone2: 'p2' }, ...over,
});

describe('rooms', () => {
  test('a room moves with its furniture, sensor and zones, and nothing changes on the sensor', () => {
    const before = floor();
    const slots = [{ key: 'polygonZone1', state: '' }];
    const planned = (f: Floor) => diffSensor(f.sensors[0], f.zones, 12, slots)[0].planned;
    const contents = ops.contentsOf(before, before.rooms[0]);
    const moved = ops.moveRoom(before, 'r1', contents, { x: 250, y: -100 });
    expect(moved.furniture.map((f) => f.x)).toEqual([1250, 9000]);
    expect(moved.sensors[0]).toMatchObject({ x: 250, y: -100 });
    expect(planned(moved)).toBe(planned(before));
    const turned = ops.rotateRoom(before, 'r1', 90);
    expect(turned.sensors[0].rotation).toBe(45);
    expect(planned(turned)).toBe(planned(before));
  });
  test('a sensor on a shared wall belongs to the room it looks into', () => {
    const f = floor({ rooms: [room({ points: ops.rectangle({ x: -4000, y: 0 }, { x: 0, y: 3000 }), id: 'left' }), room()] });
    expect(ops.roomOfSensor(f, { ...f.sensors[0], x: 0, y: 1500, rotation: -90 })?.id).toBe('r1');
    expect(ops.roomOfSensor(f, { ...f.sensors[0], x: 0, y: 1500, rotation: 90 })?.id).toBe('left');
  });
  test('doors stay in place when corners are added or removed', () => {
    const r = room();
    const before = ops.doorCentre(r, r.doors[0]);
    const more = ops.reshapeRoom(r, ops.insertPoint(ops.insertPoint(r.points, 0, { x: 2000, y: 0 }), 3, { x: 3500, y: 3000 }));
    expect(ops.doorCentre(more, more.doors[0]).x).toBeCloseTo(before.x);
    const less = ops.reshapeRoom(more, ops.removePoint(more.points, 1));
    expect(ops.doorCentre(less, less.doors[0])).toEqual(before);
  });
  test('a wall length keeps a rectangle rectangular', () => {
    expect(ops.setWallLength(room().points, 0, 5000)).toEqual(ops.rectangle({ x: 0, y: 0 }, { x: 5000, y: 3000 }));
    expect(ops.setWallLength(room().points, 3, 2000)).toEqual([{ x: 0, y: 1000 }, { x: 4000, y: 1000 }, { x: 4000, y: 3000 }, { x: 0, y: 3000 }]);
  });
  test('a wall only moves sideways', () => {
    expect(ops.moveWall(room().points, 1, { x: 300, y: 999 })[1]).toEqual({ x: 4300, y: 0 });
  });
  test('a door slides to the nearest wall and never sticks out', () => {
    const f = ops.placeDoor(floor(), { ...room().doors[0] }, { x: 3950, y: 20 }, 500)!;
    expect(f.rooms[0].doors).toHaveLength(1);
    expect(f.rooms[0].doors[0]).toMatchObject({ segment: 0, position: 0.9 });
    expect(ops.placeDoor(floor(), room().doors[0], { x: 2000, y: 1500 }, 500)).toBeNull();
  });
});

describe('sensors and zones', () => {
  test('mounts on a wall looking into the room, and diagonally in a corner', () => {
    expect(ops.mountSensor([room()], { x: 2000, y: 100 }, 400)).toEqual({ x: 2000, y: 0, rotation: 0 });
    expect(ops.mountSensor([room()], { x: 3900, y: 1500 }, 400)).toMatchObject({ x: 4000, rotation: 90 });
    expect(ops.mountSensor([room()], { x: 100, y: 100 }, 400)).toEqual({ x: 0, y: 0, rotation: -45 });
    expect(ops.mountSensor([room({ points: [...room().points].reverse() })], { x: 2000, y: 100 }, 400)!.rotation).toBeCloseTo(0);
    expect(ops.mountSensor([room()], { x: 2000, y: 1500 }, 400)).toBeNull();
  });
  test('zones stay on the floor when the sensor moves, unless they follow it', () => {
    const pose = { x: 100, y: 0, rotation: 0 };
    expect(ops.poseSensor(floor(), 's1', pose).zones).toEqual(floor().zones);
    const f = floor({ sensors: [{ ...floor().sensors[0], zonesFollow: true }] });
    const texts = (g: Floor) => diffSensor(g.sensors[0], g.zones, 0, [{ key: 'polygonZone1', state: '' }])[0].planned;
    expect(texts(ops.poseSensor(f, 's1', pose))).toBe(texts(f));
  });
  test('a new zone goes to the sensor that sees it and has a free slot', () => {
    const f = floor({ sensors: [...floor().sensors, { id: 's2', x: 4000, y: 3000, rotation: 135, zonesFollow: false, applied: {} }] });
    const near = ops.rectangle({ x: 3000, y: 2000 }, { x: 3800, y: 2800 });
    const range = () => 6000;
    expect(ops.bestSensor(f, [info(), info('s2')], near, 'regular', range)).toEqual({ sensorId: 's2', slot: 1 });
    expect(ops.bestSensor(f, [info(), info('s2', { entities: {} })], near, 'regular', range)).toEqual({ sensorId: 's1', slot: 2 });
    expect(ops.bestSensor(f, [info()], ops.rectangle({ x: 20000, y: 0 }, { x: 21000, y: 1000 }), 'regular', range)).toBeNull();
  });
  test('reads positions in any unit and skips nobody', () => {
    const states: Record<string, any> = { x1: { state: '1.5', unit: 'm' }, y1: { state: '200', unit: 'cm' }, a1: { state: 'on' } };
    const people = () => peopleOf({ ...floor().sensors[0], rotation: 0 }, info(), 0, (id) => states[id]);
    expect(people()[0].at).toEqual({ x: 1500, y: 2000 });
    states.a1 = { state: 'off' };
    expect(people()).toEqual([]);
    states.a1 = { state: 'on' };
    states.x1 = states.y1 = { state: '0', unit: 'mm' };
    expect(people()).toEqual([]);
    expect(lengthMm({ state: 'unknown' })).toBeNull();
    expect(lengthMm({ state: '' })).toBeNull();
  });
});

test('snapping lines up each direction on its own, else uses the grid', () => {
  const s = snap([{ x: 1012, y: 333 }], { xs: [1000, 5000], ys: [900] }, 30, 50);
  expect(s).toEqual({ delta: { x: -12, y: 17 }, x: 1000, y: null });
});

test('imported rooms do not overlap, keep their contents, and make a valid plan', () => {
  const legacy = {
    name: 'A', deviceId: 's1', material: 'none', labels: {}, placement: { x: 0, y: 0, rotation: -45 },
    points: ops.rectangle({ x: -2000, y: 0 }, { x: 0, y: 3000 }),
    furniture: [{ typeId: 'desk', x: -1000, y: 1000, width: 500, depth: 500, rotation: 0 }],
    doors: [{ segment: 9, position: 0.5, width: 800, style: 'single', swing: 'in', hinge: 'left' }],
  };
  const f = addLegacyRooms(emptyFloor('f', 'Home'), [legacy, { ...legacy, name: 'B' }], new Set());
  expect(f.rooms.map((r) => r.points[0].x)).toEqual([0, 3000]);
  expect(f.furniture.map((x) => x.x)).toEqual([1000, 4000]);
  expect(f.sensors).toHaveLength(1);
  expect(f.rooms[0].doors).toEqual([]);
  expect(() => parsePlan(JSON.parse(JSON.stringify({ version: 1, floors: [f] })))).not.toThrow();
});

describe('what still has to reach the sensors', () => {
  const slot = { state: '0:500;2000:500;2000:2000;0:2000' };
  const live = (over: Partial<LiveState> = {}, entities: Record<string, string> = {}, states: LiveState['states'] = {}): LiveState => ({
    online: true, connected: true, sensors: [info('s1', { entities: { ...info().entities, presence: 'b', ...entities } })],
    states: { b: { state: 'off' }, p1: { state: '' }, p2: { state: '' }, ...states }, ...over,
  });
  const load = (f: Floor) => planStore.set({ plan: { version: 1, floors: [f] }, past: [], future: [] });
  const sync = (l: LiveState) => syncOf(planStore.get().plan!, l)[0];

  test('undoing "load zones from the sensor" asks again what to do with them', () => {
    const l = live({}, {}, { p1: slot });
    liveStore.set(l);
    load(floor({ zones: [] }));
    expect(sync(l).open.map((d) => d.status)).toEqual(['external']);
    editFloor('f', (f) => pullZones(f, 's1', l.sensors![0]).floor);
    expect(sync(l).open).toEqual([]);
    undo();
    expect(sync(l).open.map((d) => d.status)).toEqual(['external']);
  });
  test('undo after applying knows what is on the sensor', () => {
    load(floor({ zones: [] }));
    editFloor('f', () => floor());
    const { planned } = sync(live()).open[0];
    recordApplied('s1', { polygonZone1: planned });
    undo();
    expect(sync(live({}, {}, { p1: { state: planned } })).open.map((d) => [d.status, d.planned])).toEqual([['push', '']]);
  });
  test('says when a sensor cannot be checked', () => {
    load(floor());
    for (const l of [live({ connected: false }), live({ online: false }), live({}, {}, { b: { state: 'unavailable' } }), live({ sensors: [] })]) {
      expect(sync(l)).toMatchObject({ problem: 'offline', open: [] });
      expect(needsAttention(sync(l))).toBe(true);
    }
    const noAngle = live();
    noAngle.sensors![0].disabled = ['installationAngle'];
    expect(sync(noAngle).problem).toBe('angle');
  });
  test('says when a used slot has no entity', () => {
    load(floor({ zones: [{ ...floor().zones[0], slot: 3 }] }));
    expect(sync(live()).blocked).toEqual(['polygonZone3']);
    expect(needsAttention(sync(live()))).toBe(true);
  });
  test('zones on a sensor that does not use polygons yet are not applied yet', () => {
    load(floor());
    const { planned } = sync(live()).open[0];
    const states = { p1: { state: planned } };
    expect(sync(live({}, { polygonZonesEnabled: 'sw' }, { ...states, sw: { state: 'off' } })).open.map((d) => d.status)).toEqual(['push']);
    expect(sync(live({}, { polygonZonesEnabled: 'sw' }, { ...states, sw: { state: 'on' } })).open).toEqual([]);
  });
  test('nobody is shown while there is no connection', () => {
    const states = { x1: { state: '100' }, y1: { state: '900' }, a1: { state: 'on' } };
    expect(peopleNow(floor().sensors, live({}, {}, states))).toHaveLength(1);
    expect(peopleNow(floor().sensors, live({ connected: false }, {}, states))).toEqual([]);
  });
  test('a sensor cannot be placed twice', () => {
    load(floor());
    placeSensor(floor({ sensors: [] }), 's1', { x: 1000, y: 0 }, 400);
    expect(planStore.get().plan!.floors[0].sensors).toHaveLength(1);
  });
});

test('on a wall shared by two rooms, the side you click on counts', () => {
  const a = room({ id: 'a', points: ops.rectangle({ x: 0, y: 0 }, { x: 4000, y: 3000 }) });
  const b = room({ id: 'b', points: ops.rectangle({ x: 4000, y: 0 }, { x: 8000, y: 3000 }), doors: [{ ...room().doors[0], id: 'd2', segment: 3 }] });
  expect(ops.mountSensor([a, b], { x: 4100, y: 1500 }, 400)?.rotation).toBeCloseTo(-90);
  expect(ops.mountSensor([a, b], { x: 3900, y: 1500 }, 400)?.rotation).toBeCloseTo(90);
  const moved = ops.placeDoor(floor({ rooms: [a, b] }), b.doors[0], { x: 3900, y: 1000 }, 500)!;
  expect(moved.rooms.map((r) => r.doors.map((d) => d.id))).toEqual([['d1'], ['d2']]);
});
