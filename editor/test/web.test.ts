import { beforeAll, beforeEach, describe, expect, test } from 'bun:test';
import { coverageOf, inPolygon, labelPoint, rotate, selfIntersects, toFloor } from '../shared/geometry';
import { emptyFloor, parsePlan, type Floor, type Plan, type Room } from '../shared/plan';
import type { SensorInfo, ServerMessage } from '../shared/protocol';
import { setHass } from '../web/src/api';
import { canSee, fitSensor, nextPlace, placesOn, problemOf, type Spot } from '../web/src/calibrate';
import { changesBetween } from '../web/src/changes';
import { placeSensor } from '../web/src/create';
import { connectLive, lengthMm, liveStore, settingsToFix, targetsNow, targetsOf, type LiveState } from '../web/src/liveStore';
import * as ops from '../web/src/ops';
import { applyPlan, discardChanges, editFloor, keepMine, loadPlan, loadTheirs, planStore, saveNow, undo } from '../web/src/planStore';
import { settingChanges, showValue, valueOf } from '../web/src/settings';
import { snap } from '../web/src/snap';
import { canEdit, openItem, select, selectedIds, selectMany, setMode, toggleSelected, uiStore } from '../web/src/ui';

const room = (over: Partial<Room> = {}): Room => ({
  id: 'r1', name: 'Room', material: 'none', points: ops.rectangle({ x: 0, y: 0 }, { x: 4000, y: 3000 }),
  doors: [{ id: 'd1', segment: 2, position: 0.25, width: 800, style: 'single', swing: 'in', hinge: 'left', stairs: null }],
  areaId: null, offDelay: null, hold: null, ...over,
});
const floor = (over: Partial<Floor> = {}): Floor => ({
  ...emptyFloor('f', 'Home'),
  rooms: [room()],
  furniture: [
    { id: 'in', typeId: 'desk', x: 1000, y: 1000, width: 100, depth: 100, rotation: 0, mirrored: false },
    { id: 'out', typeId: 'desk', x: 9000, y: 1000, width: 100, depth: 100, rotation: 0, mirrored: false },
  ],
  sensors: [{ id: 's1', x: 0, y: 0, rotation: -45, settings: {} }],
  zones: [{ id: 'z1', name: 'Desk', type: 'regular', areaId: null, offDelay: null, sensorIds: null, points: ops.rectangle({ x: 500, y: 500 }, { x: 1500, y: 1500 }) }],
  ...over,
});
const planOf = (f: Floor, over: Partial<Plan> = {}): Plan => ({ version: 2, delays: { offDelay: 15, hold: 120 }, settings: {}, floors: [f], ...over });
const info = (id = 's1', over: Partial<SensorInfo> = {}): SensorInfo => ({
  id, name: id, area: null, model: '', firmware: null, fovDeg: 120, maxRangeMm: 6000, targets: 3, disabled: [], settings: [],
  entities: { target1X: 'x1', target1Y: 'y1', target1Active: 'a1' }, ...over,
});

describe('rooms', () => {
  test('a room moves with its furniture, sensor and zones', () => {
    const outside = { ...floor().zones[0], id: 'z2', points: ops.rectangle({ x: 5000, y: 0 }, { x: 6000, y: 1000 }) };
    const over = { ...floor().zones[0], id: 'z3', points: ops.rectangle({ x: 3000, y: 0 }, { x: 4500, y: 1000 }) };
    const before = floor({ zones: [floor().zones[0], outside, over] });
    const moved = ops.moveRoom(before, 'r1', ops.contentsOf(before, before.rooms[0]), { x: 250, y: -100 });
    expect(moved.furniture.map((f) => f.x)).toEqual([1250, 9000]);
    expect(moved.sensors[0]).toMatchObject({ x: 250, y: -100 });
    expect(moved.zones.map((z) => z.points[0].x)).toEqual([750, 5000, 3250]);
    expect(ops.rotateRoom(before, 'r1', 90).sensors[0].rotation).toBe(45);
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

test('imported rooms are put side by side with everything in them, and a sensor only once', () => {
  const at = (id: string, x: number, sensor: string): Floor => ({
    ...emptyFloor(id, id),
    rooms: [room({ id: `${id}-room`, points: ops.rectangle({ x, y: 500 }, { x: x + 2000, y: 3500 }), doors: [] })],
    furniture: [{ ...floor().furniture[0], id: `${id}-desk`, x: x + 5000 }],
    sensors: [{ id: sensor, x, y: 500, rotation: -45, settings: {} }],
    zones: [{ ...floor().zones[0], id: `${id}-zone`, points: ops.rectangle({ x: x - 300, y: 500 }, { x: x + 700, y: 1500 }) }],
  });
  const alone = ops.addBeside(emptyFloor('f', 'Home'), [at('a', -2000, 's1'), at('b', 700, 's1')], new Set());
  expect(alone.rooms.map((r) => r.points[0])).toEqual([{ x: 0, y: 0 }, { x: 3000, y: 0 }]);
  expect(alone.furniture.map((f) => f.x)).toEqual([5000, 8000]);
  expect(alone.sensors).toEqual([{ id: 's1', x: 0, y: 0, rotation: -45, settings: {} }]);
  expect(alone.zones.map((z) => [z.id, z.points[0].x])).toEqual([['a-zone', -300]]);
  const more = ops.addBeside(floor(), [at('a', -2000, 's1'), at('b', 0, 's2')], new Set(['s1']));
  expect(more.rooms.map((r) => r.points[0].x)).toEqual([0, 5000, 8000]);
  expect(more.sensors.map((s) => s.id)).toEqual(['s1', 's2']);
  expect(() => parsePlan(planOf(more))).not.toThrow();
});

describe('sensors and zones', () => {
  test('mounts on a wall looking into the room, and diagonally in a corner', () => {
    expect(ops.mountSensor([room()], { x: 2000, y: 100 }, 400)).toEqual({ x: 2000, y: 0, rotation: 0 });
    expect(ops.mountSensor([room()], { x: 3900, y: 1500 }, 400)).toMatchObject({ x: 4000, rotation: 90 });
    expect(ops.mountSensor([room()], { x: 100, y: 100 }, 400)).toEqual({ x: 0, y: 0, rotation: -45 });
    expect(ops.mountSensor([room({ points: [...room().points].reverse() })], { x: 2000, y: 100 }, 400)!.rotation).toBeCloseTo(0);
    expect(ops.mountSensor([room()], { x: 2000, y: 1500 }, 400)).toBeNull();
  });
  test('a zone over a wall belongs to the room with most of it', () => {
    const f = floor({ rooms: [room(), room({ id: 'r2', points: ops.rectangle({ x: 4000, y: 0 }, { x: 8000, y: 3000 }), doors: [] })] });
    const zone = (x: number) => ({ ...f.zones[0], points: ops.rectangle({ x, y: 0 }, { x: x + 1000, y: 1000 }) });
    expect(ops.roomOfZone(f, zone(3300))?.id).toBe('r1');
    expect(ops.roomOfZone(f, zone(3700))?.id).toBe('r2');
    expect(ops.roomOfZone(f, zone(9000))).toBeUndefined();
    const inner = floor({ rooms: [room(), room({ id: 'small', points: ops.rectangle({ x: 0, y: 0 }, { x: 1500, y: 1500 }), doors: [] })] });
    expect(ops.roomOfZone(inner, inner.zones[0])?.id).toBe('small');
    expect(ops.roomOfSensor(inner, inner.sensors[0])?.id).toBe('small');
  });
  test('a sensor cannot be placed twice', () => {
    planStore.set({ plan: planOf(floor()) });
    placeSensor(floor({ sensors: [] }), 's1', { x: 1000, y: 0 }, 400);
    expect(planStore.get().plan!.floors[0].sensors).toHaveLength(1);
  });
  test('nothing is shown while there is no connection', () => {
    const states = { x1: { state: '100' }, y1: { state: '900' }, a1: { state: 'on' } };
    const live: LiveState = { ...liveStore.get(), online: true, sensors: [info()], states };
    expect(targetsNow(floor().sensors, live)).toHaveLength(1);
    expect(targetsNow(floor().sensors, { ...live, online: false })).toEqual([]);
  });
  test('reads positions in any unit and skips nobody', () => {
    const states: Record<string, any> = { x1: { state: '1.5', unit: 'm' }, y1: { state: '200', unit: 'cm' }, a1: { state: 'on' } };
    const people = () => targetsOf({ ...floor().sensors[0], rotation: 0 }, info(), 0, (id) => states[id]);
    expect(people()[0].at).toEqual({ x: 1500, y: 2000 });
    // At the lower tracking levels this is always off.
    states.a1 = { state: 'off' };
    expect(people()).toHaveLength(1);
    states.x1 = states.y1 = { state: '0', unit: 'mm' };
    expect(people()).toEqual([]);
    expect(lengthMm({ state: 'unknown' })).toBeNull();
    expect(lengthMm({ state: '' })).toBeNull();
  });
  test('only asks to change settings that make following people impossible', () => {
    const select = (key: string) => ({ key, label: key, group: '', control: 'select' as const, description: null });
    const sensor = info('s1', { entities: { targetUpdateRate: 'r', updateSpeed: 'v', trackingBehaviour: 'b' }, settings: ['targetUpdateRate', 'updateSpeed', 'trackingBehaviour'].map(select) });
    const fixes = (r: string, v: string, b: string) =>
      settingsToFix({ r: { state: r, options: ['Every update', 'Every 2 updates'] }, v: { state: v }, b: { state: b, options: ['None', 'Targets Position ', 'Above + Zone count'] } }, sensor).map((f) => `${f.setting.key}=${f.value}`);
    expect(fixes('Every update', 'Slower (0.5s)', 'Targets Position')).toEqual([]);
    expect(fixes('Every 5 updates', 'Faster (0.1s)', 'Above + Zone count')).toEqual([]);
    expect(fixes('Every 2 updates', 'Slower (0.5s)', 'None')).toEqual(['trackingBehaviour=Targets Position ', 'targetUpdateRate=Every update']);
    expect(settingsToFix({}, info())).toEqual([]);
  });
});

test('tells what Apply changes on a sensor', () => {
  const setting = (key: string, control: 'select' | 'switch' | 'number') => ({ key, label: key, group: '', control, description: null });
  const sensor = info('s1', {
    entities: { updateSpeed: 'v', staleTargetReset: 's', staleTargetResetTimeout: 't', maxDistance: 'd' },
    settings: [setting('updateSpeed', 'select'), setting('staleTargetReset', 'switch'), setting('staleTargetResetTimeout', 'number'), setting('maxDistance', 'number')],
  });
  const states = { v: { state: 'Fast', options: ['Fast', 'Slow'] }, s: { state: 'off' }, t: { state: '5.0', unit: 's' }, d: { state: '600' } };
  const changes = (settings: Plan['settings'], own: Plan['settings'] = {}, now: typeof states = states) =>
    settingChanges(planOf(floor(), { settings }), { ...floor().sensors[0], settings: own }, sensor, now).map((c) => `${c.key}: ${c.from === null ? '?' : showValue(c.from, c.unit)} > ${showValue(c.to, c.unit)}`);
  expect(changes({})).toEqual([]);
  expect(changes({ updateSpeed: 'Fast', staleTargetReset: false, staleTargetResetTimeout: 5 })).toEqual([]);
  expect(changes({ updateSpeed: 'Slow', staleTargetReset: true, staleTargetResetTimeout: 7 })).toEqual(['updateSpeed: Fast > Slow', 'staleTargetReset: Off > On', 'staleTargetResetTimeout: 5 s > 7 s']);
  expect(changes({ updateSpeed: 'Slow', staleTargetReset: true }, { updateSpeed: 'Fast' })).toEqual(['staleTargetReset: Off > On']);
  expect(['light', 'switch'].map((control) => valueOf({ ...setting('led', 'switch'), control: control as 'light' }, { state: 'on' }))).toEqual([true, true]);
  // Not offered by this model, and offline.
  expect(changes({ updateSpeed: 'Warp' })).toEqual([]);
  expect(changes({ updateSpeed: 'Slow' }, {}, { ...states, v: { state: 'unavailable', options: ['Fast', 'Slow'] } })).toEqual(['updateSpeed: ? > Slow']);
  // The same as Home Assistant sends: within the limits, and not for a difference that cannot be set.
  const timeout = (wanted: number) => changes({ staleTargetResetTimeout: wanted }, {}, { ...states, t: { state: '5.0', unit: 's', min: 1, max: 60, step: 1 } as (typeof states)['t'] });
  expect([timeout(5.3), timeout(90)]).toEqual([[], ['staleTargetResetTimeout: 5 s > 60 s']]);
});

test('snapping lines up each direction on its own, else uses the grid', () => {
  const s = snap([{ x: 1012, y: 333 }], { xs: [1000, 5000], ys: [900] }, 30, 50);
  expect(s).toEqual({ delta: { x: -12, y: 17 }, x: 1000, y: null });
});

describe('geometry', () => {
  test('rotation 0 looks down the page, 90 looks left, and the installation angle is undone', () => {
    expect(toFloor({ x: 0, y: 0, rotation: 0 }, 0, { x: 0, y: 1000 })).toEqual({ x: 0, y: 1000 });
    expect(toFloor({ x: 0, y: 0, rotation: 90 }, 0, { x: 0, y: 1000 }).x).toBeCloseTo(-1000);
    expect(toFloor({ x: 1880, y: -1150, rotation: 45 }, -45, { x: -1000, y: 300 }).x).toBeCloseTo(880);
  });
  test('labels, crossing edges and coverage', () => {
    const l = [{ x: 0, y: 0 }, { x: 3000, y: 0 }, { x: 3000, y: 300 }, { x: 300, y: 300 }, { x: 300, y: 3000 }, { x: 0, y: 3000 }];
    expect(inPolygon(labelPoint(l), l)).toBe(true);
    expect(selfIntersects(l)).toBe(false);
    expect(selfIntersects([{ x: 0, y: 0 }, { x: 10, y: 10 }, { x: 10, y: 0 }, { x: 0, y: 10 }])).toBe(true);
    const ahead = ops.rectangle({ x: -500, y: 1000 }, { x: 500, y: 2000 });
    expect(coverageOf(ahead, { x: 0, y: 0, rotation: 0 }, 6000, 120)).toBe(1);
    expect(coverageOf(ahead, { x: 0, y: 0, rotation: 180 }, 6000, 120)).toBe(0);
  });
});

describe('a plan from a file', () => {
  const plan = (): Plan => planOf(floor());
  test('comes back the same, with defaults for what is missing', () => {
    expect(parsePlan(JSON.parse(JSON.stringify(plan())))).toEqual(plan());
    const bare = JSON.parse(JSON.stringify(plan()));
    delete bare.floors[0].rooms[0].offDelay;
    delete bare.floors[0].rooms[0].hold;
    delete bare.floors[0].zones[0].sensorIds;
    expect(parsePlan(bare)).toEqual(plan());
  });
  test('from before delays were shared keeps working the same', () => {
    const { delays, settings, ...old } = JSON.parse(JSON.stringify(planOf(floor({ rooms: [room({ offDelay: 15, hold: 0 })], zones: [{ ...floor().zones[0], offDelay: 60 }] }))));
    expect(parsePlan(old)).toEqual(planOf(floor({ rooms: [room({ hold: 0 })], zones: [{ ...floor().zones[0], offDelay: 60 }] })));
    // The same number, but now someone chose it.
    const chosen = planOf(floor({ rooms: [room({ offDelay: 15 })] }), { delays: { offDelay: 30, hold: 60 }, settings: { updateSpeed: 'Position ', staleTargetReset: false } });
    expect(parsePlan(JSON.parse(JSON.stringify(chosen)))).toEqual(chosen);
    expect(parsePlan({ ...chosen, settings: { maxDistance: 1 } }).settings).toEqual({});
    expect(() => parsePlan({ ...chosen, settings: { updateSpeed: [] } })).toThrow('text');
  });
  test('is refused when something is wrong', () => {
    const broken = (change: (p: any) => void) => () => {
      const p = JSON.parse(JSON.stringify(plan()));
      change(p);
      return parsePlan(p);
    };
    expect(broken((p) => (p.version = 1))).toThrow('must be 2');
    expect(broken((p) => (p.floors[0].zones[0].id = 'r1'))).toThrow('twice');
    expect(broken((p) => p.floors[0].rooms[0].points.splice(2))).toThrow('3 points');
    expect(broken((p) => (p.floors[0].sensors[0].x = null))).toThrow('number');
  });
});

describe('what Apply would change', () => {
  const plan = planOf;
  test('only things that matter to Home Assistant', () => {
    const f = floor();
    const cosmetic = { ...f, furniture: [], rooms: [{ ...f.rooms[0], material: 'tile', doors: [{ ...f.rooms[0].doors[0], swing: 'out' as const }] }] };
    expect(changesBetween(plan(f), plan(cosmetic))).toEqual([]);
  });
  test('a floor matters as soon as there is something on it', () => {
    const f = floor();
    expect(changesBetween(plan(f), plan({ ...f, name: 'New' }))).toEqual([{ kind: 'floor', id: 'f', name: 'New', what: 'change', how: ['name'] }]);
    expect(changesBetween(plan(emptyFloor('f', 'Home')), plan(emptyFloor('f', 'New')))).toEqual([]);
    expect(changesBetween(plan(emptyFloor('f', 'Home')), plan({ ...f, sensors: [], zones: [] })).map((c) => [c.what, c.kind])).toEqual([['add', 'floor'], ['add', 'room']]);
  });
  test('a shared value only counts for those without their own', () => {
    const f = floor({ rooms: [room(), room({ id: 'r2', offDelay: 15, doors: [] })], zones: [], sensors: [...floor().sensors, { ...floor().sensors[0], id: 's2', settings: { updateSpeed: 'Slow' } }] });
    const later = plan(f, { delays: { offDelay: 20, hold: 120 }, settings: { updateSpeed: 'Fast' } });
    expect(changesBetween(plan(f), later).map((c) => [c.kind, c.id, ...c.how])).toEqual([['room', 'r1', 'delay'], ['sensor', 's1', 'settings']]);
  });
  test('names what is new, different and gone', () => {
    const f = floor();
    const next = floor({
      rooms: [{ ...f.rooms[0], name: 'Lounge', areaId: 'a' }],
      zones: [{ ...f.zones[0], id: 'z9', type: 'exclusion' }],
      sensors: [{ ...f.sensors[0], rotation: 0 }],
    });
    expect(changesBetween(plan(f), plan(next)).map((c) => [c.what, c.kind, c.name, ...c.how])).toEqual([
      ['change', 'room', 'Lounge', 'name', 'area'],
      ['add', 'exclusion', 'Desk'],
      ['change', 'sensor', null, 'direction'],
      ['remove', 'zone', 'Desk'],
    ]);
  });
});

describe('with Home Assistant', () => {
  /** What the integration does, as far as the editor can tell. */
  const server = { plan: planOf(floor()), applied: planOf(floor()), revision: 3, down: false };
  let send: (message: ServerMessage) => void;
  const listeners: Record<string, () => void> = {};
  const answer = (m: any): unknown => {
    if (server.down) throw 3;
    switch (m.type) {
      case 'presence_pro/plan/get':
        return { plan: server.plan, applied: server.applied, revision: server.revision };
      case 'presence_pro/plan/save':
        if (m.revision !== server.revision) throw { code: 'conflict', message: 'The plan was changed in another window' };
        server.plan = m.plan;
        return { revision: ++server.revision };
      case 'presence_pro/plan/apply':
        if (m.revision !== server.revision) throw { code: 'conflict', message: 'The plan was changed in another window' };
        server.applied = server.plan;
        return null;
      default:
        throw { code: 'unknown_command' };
    }
  };
  beforeAll(() =>
    setHass({
      states: {},
      connection: {
        sendMessagePromise: async <T,>(m: Record<string, unknown>) => answer(m) as T,
        subscribeMessage: async <T,>(callback: (message: T) => void) => {
          send = callback as unknown as typeof send;
          return async () => {};
        },
        addEventListener: (event, callback) => (listeners[event] = callback),
      },
    }),
  );
  const kept = new Map<string, string>();
  beforeEach(async () => {
    globalThis.localStorage = { getItem: (k: string) => kept.get(k) ?? null, setItem: (k: string, v: string) => kept.set(k, v), removeItem: (k: string) => kept.delete(k) } as unknown as Storage;
    kept.clear();
    server.down = false;
    await loadPlan();
  });
  const rename = (name: string) => editFloor('f', (f) => ops.updateRoom(f, 'r1', (r) => ({ ...r, name })));

  test('saves, and applies what is on the screen', async () => {
    rename('Study');
    await applyPlan();
    expect(server.applied.floors[0].rooms[0].name).toBe('Study');
    expect(planStore.get().applied).toBe(planStore.get().plan);
    undo();
    await saveNow();
    expect(server.plan.floors[0].rooms[0].name).toBe('Room');
    expect(server.applied.floors[0].rooms[0].name).toBe('Study');
  });
  test('discarding goes back to the last Apply, and undo takes that back', async () => {
    rename('Study');
    await applyPlan();
    rename('Mistake');
    editFloor('f', (f) => ({ ...f, zones: [] }));
    discardChanges();
    await saveNow();
    expect(planStore.get().plan).toBe(planStore.get().applied);
    expect(server.plan).toEqual(server.applied);
    undo();
    await saveNow();
    expect(server.plan.floors[0].rooms[0].name).toBe('Mistake');
    expect(server.applied.floors[0].rooms[0].name).toBe('Study');
  });
  test('two windows: one has to choose', async () => {
    server.revision++;
    rename('Mine');
    await saveNow();
    expect(planStore.get().save).toBe('conflict');
    await expect(applyPlan()).rejects.toThrow('another window');
    await keepMine();
    expect(planStore.get().save).toBe('saved');
    expect(server.plan.floors[0].rooms[0].name).toBe('Mine');
  });
  test('a lost connection is not a conflict, and nothing is applied', async () => {
    server.down = true;
    rename('Offline');
    await expect(applyPlan()).rejects.toThrow('connection');
    expect(planStore.get().save).toBe('failed');
    server.down = false;
    await saveNow();
    expect(server.plan.floors[0].rooms[0].name).toBe('Offline');
  });
  test('Apply after another window changed the plan asks which one to keep', async () => {
    server.plan = planOf(floor({ name: 'Theirs' }));
    server.revision++;
    await expect(applyPlan()).rejects.toThrow('another window');
    expect(planStore.get().save).toBe('conflict');
    await loadTheirs();
    expect(planStore.get()).toMatchObject({ save: 'saved', plan: { floors: [{ name: 'Theirs' }] } });
    server.revision++;
    await expect(applyPlan()).rejects.toThrow('another window');
    await keepMine();
    expect(planStore.get().save).toBe('saved');
  });
  test('undoing an edit that could not be saved clears the warning', async () => {
    server.down = true;
    rename('Never');
    await saveNow();
    expect(planStore.get().save).toBe('failed');
    undo();
    await saveNow();
    expect(planStore.get().save).toBe('saved');
  });
  test('what could not be saved survives a rebuilt page', async () => {
    server.down = true;
    rename('Kept');
    await saveNow();
    server.down = false;
    // A new page only has what the server and the browser stored.
    await loadPlan();
    expect(planStore.get().plan!.floors[0].rooms[0].name).toBe('Kept');
    await saveNow();
    expect(server.plan.floors[0].rooms[0].name).toBe('Kept');
    expect(kept.size).toBe(0);
    // Changed by another window meanwhile: ask.
    server.down = true;
    rename('Mine');
    await saveNow();
    server.down = false;
    server.revision++;
    await loadPlan();
    expect(planStore.get()).toMatchObject({ save: 'conflict', plan: { floors: [{ rooms: [{ name: 'Mine' }] }] } });
    await loadTheirs();
    expect(planStore.get()).toMatchObject({ save: 'saved', plan: { floors: [{ rooms: [{ name: 'Kept' }] }] } });
  });
  test('the last save is sent before the page is gone', () => {
    const before = server.revision;
    rename('Last');
    void saveNow();
    expect(server.revision).toBe(before + 1);
  });
  test('follows live messages and an Apply in another window', async () => {
    const first: ServerMessage = { type: 'init', sensors: [info()], states: {}, live: { people: [], ghosts: [], areas: {} }, entities: {} };
    await connectLive();
    send({ type: 'init', sensors: [info()], states: { x1: { state: '1' }, y1: { state: '2' } }, live: { people: [], ghosts: [], areas: { r1: 1 } }, entities: {} });
    send({ type: 'states', states: { x1: { state: '5' }, y1: null } });
    expect(liveStore.get()).toMatchObject({ online: true, states: { x1: { state: '5' } }, tracking: { areas: { r1: 1 } } });
    expect(liveStore.get().states.y1).toBeUndefined();
    const other = planOf(floor({ rooms: [] }));
    send({ type: 'applied', plan: other });
    expect(planStore.get().applied).toBe(other);
    const old = send;
    listeners.disconnected();
    expect(liveStore.get().online).toBe(false);
    // Back after a restart: it subscribes again, also when another window changed the plan meanwhile.
    server.plan = planOf(floor({ name: 'Elsewhere' }));
    server.revision++;
    listeners.ready();
    await Bun.sleep(5);
    expect(send).not.toBe(old);
    old({ ...first, entities: { old: 'x' } });
    expect(liveStore.get().online).toBe(false);
    send(first);
    expect(liveStore.get().online).toBe(true);
    // The integration was reloaded.
    const reloaded = send;
    send({ type: 'stopped' });
    expect(liveStore.get().online).toBe(false);
    await Bun.sleep(5);
    expect(send).not.toBe(reloaded);
    expect(planStore.get().plan!.floors[0].name).toBe('Elsewhere');
  });
});

test('every tab changes only its own things', () => {
  const kinds = ['room', 'door', 'furniture', 'sensor', 'zone', null];
  const editable = (['live', 'layout', 'sensors', 'zones'] as const).map((mode) => (setMode(mode), kinds.filter(canEdit)));
  expect(editable).toEqual([[], ['room', 'door', 'furniture'], ['sensor'], ['zone']]);
  // From the list in Live, everything opens where it can be changed.
  const opened = (['room', 'sensor', 'zone'] as const).map((kind) => (setMode('live'), openItem(kind, 'x'), [uiStore.get().mode, uiStore.get().selection?.kind]));
  expect(opened).toEqual([['layout', 'room'], ['sensors', 'sensor'], ['zones', 'zone']]);
});

test('on a wall shared by two rooms, the side you click on counts', () => {
  const a = room({ id: 'a', points: ops.rectangle({ x: 0, y: 0 }, { x: 4000, y: 3000 }) });
  const b = room({ id: 'b', points: ops.rectangle({ x: 4000, y: 0 }, { x: 8000, y: 3000 }), doors: [{ ...room().doors[0], id: 'd2', segment: 3 }] });
  expect(ops.mountSensor([a, b], { x: 4100, y: 1500 }, 400)?.rotation).toBeCloseTo(-90);
  expect(ops.mountSensor([a, b], { x: 3900, y: 1500 }, 400)?.rotation).toBeCloseTo(90);
  const moved = ops.placeDoor(floor({ rooms: [a, b] }), b.doors[0], { x: 3900, y: 1000 }, 500)!;
  expect(moved.rooms.map((r) => r.doors.map((d) => d.id))).toEqual([['d1'], ['d2']]);
});

describe('calibration', () => {
  const home = floor({ rooms: [room(), room({ id: 'r2', points: ops.rectangle({ x: 0, y: 3000 }, { x: 4000, y: 5000 }), doors: [] })], furniture: [], zones: [] });
  /** What a sensor that really hangs at `real` reports, with the mistakes radars make. */
  const spotsFor = (real: Floor['sensors'][0], places: Array<[number, number]>, noise = 0, random = () => 0.5): Spot[] =>
    places.map(([x, y]) => {
      const p = rotate({ x: x - real.x, y: y - real.y }, -real.rotation);
      const off = (Math.atan2(p.x, p.y) * 180) / Math.PI;
      const wide = Math.sign(off) * Math.max(0, Math.abs(off) - 30) * 0.3;
      const q = rotate(p, -wide);
      return { at: { x, y }, seen: { [real.id]: { x: q.x + (random() - 0.5) * noise, y: q.y + (random() - 0.5) * noise } } };
    });
  const real = { id: 's1', x: 1500, y: 0, rotation: 12, settings: {} };
  test('finds the direction and the place on the wall', () => {
    const drawn = { ...real, x: 1350, rotation: 0 };
    const fit = fitSensor(home, drawn, spotsFor(real, [[1000, 3000], [2500, 2000], [600, 1500], [1600, 2600]]))!;
    expect(fit.y).toBe(0);
    expect(Math.abs(fit.x - 1500)).toBeLessThan(150);
    expect(Math.abs(fit.rotation - 12)).toBeLessThan(3);
    expect(fit.error).toBeLessThan(150);
  });
  test('leaves a sensor alone when the difference can be a body, and not when it is drawn wrong', () => {
    const places: Array<[number, number]> = [[1000, 3000], [2500, 2000], [600, 1500]];
    // The chest, the head, a phone in an outstretched hand.
    const spots = spotsFor(real, places).map((s, i) => ({ ...s, at: { x: s.at.x + [120, -100, 60][i], y: s.at.y + [80, 90, -130][i] } }));
    expect(fitSensor(home, real, spots)).toMatchObject({ kept: true, x: 1500, y: 0, rotation: 12 });
    const wrong = fitSensor(home, { ...real, rotation: 3 }, spots)!;
    expect(wrong.kept).toBe(false);
    expect(Math.abs(wrong.rotation - 12)).toBeLessThan(4);
  });
  test('one spot only turns it', () => {
    const fit = fitSensor(home, { ...real, rotation: 0 }, spotsFor(real, [[1500, 2500]]))!;
    expect(fit.x).toBeCloseTo(1500, -2);
    expect(Math.abs(fit.rotation - 12)).toBeLessThan(1);
    expect(fitSensor(home, { ...real, id: 'other' }, spotsFor(real, [[1500, 2500]]))).toBeNull();
  });
  test('one spot at the edge of its view does not turn it around', () => {
    const mirrored = [{ at: { x: 3500, y: 1500 }, seen: { s1: { x: -1800, y: 1300 } } }];
    expect(fitSensor(home, real, mirrored)!.sure).toBe(false);
    expect(fitSensor(home, { ...real, rotation: 100 }, spotsFor(real, [[1000, 3000], [2500, 2000]]))).toMatchObject({ sure: true, spots: 2 });
    expect(canSee(home, { ...real, rotation: 0 }, { x: 3500, y: 500 })).toBe(false);
  });
  test('a spot that cannot be right is left out', () => {
    const spots = spotsFor(real, [[1000, 3000], [2500, 2000], [600, 1500], [1600, 2600]]);
    const fit = fitSensor(home, real, [...spots, { at: { x: 3500, y: 500 }, seen: { s1: { x: 900, y: 3000 } } }])!;
    expect(fit.spots).toBe(4);
    expect(Math.abs(fit.rotation - 12)).toBeLessThan(2);
  });
  test('is close enough in many simulated rooms', () => {
    let seed = 1;
    const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const errors = Array.from({ length: 200 }, () => {
      const hangs = { id: 's1', x: 500 + random() * 3000, y: 0, rotation: random() * 40 - 20, settings: {} };
      const drawn = { ...hangs, x: hangs.x + (random() - 0.5) * 300, rotation: hangs.rotation + (random() - 0.5) * 30 };
      const places: Array<[number, number]> = [];
      while (places.length < 4) {
        const p = { x: 300 + random() * 3400, y: 600 + random() * 2300 };
        if (Math.abs((Math.atan2(-(p.x - hangs.x), p.y) * 180) / Math.PI - hangs.rotation) < 55) places.push([p.x, p.y]);
      }
      const fit = fitSensor(home, drawn, spotsFor(hangs, places, 200, random))!;
      return { place: Math.abs(fit.x - hangs.x), turn: Math.abs(fit.rotation - hangs.rotation) };
    });
    const nine = (list: number[]) => list.toSorted((a, b) => a - b)[180];
    expect(nine(errors.map((e) => e.place))).toBeLessThan(200);
    expect(nine(errors.map((e) => e.turn))).toBeLessThan(6);
  });
  test('only sensors that really see a spot count', () => {
    const sensor = { id: 's1', x: 1500, y: 3000, rotation: 0, settings: {} };
    // Behind it, where it shows people mirrored in the other room.
    expect(canSee(home, sensor, { x: 1500, y: 1500 })).toBe(false);
    expect(canSee(home, sensor, { x: 1500, y: 4500 })).toBe(true);
    const upper = { id: 's2', x: 3000, y: 0, rotation: 0, settings: {} };
    expect(canSee(home, upper, { x: 1000, y: 4500 })).toBe(false);
    // Through the door, and in the doorway itself.
    expect(canSee(home, upper, { x: 3000, y: 4500 })).toBe(true);
    expect(canSee(home, upper, { x: 3000, y: 3000 })).toBe(true);
  });
  test('names places anyone can find: doorways, and corners without furniture', () => {
    const desk = { id: 'desk', typeId: 'desk', x: 3600, y: 400, width: 800, depth: 800, rotation: 0, mirrored: false };
    const both = [room(), room({ id: 'r2', name: 'Hall', points: home.rooms[1].points, doors: [{ ...room().doors[0], id: 'same', segment: 0, position: 0.7 }] })];
    const places = placesOn({ ...home, rooms: both, furniture: [desk] });
    expect(places.filter((p) => !p.rough).map((p) => [p.id, p.at.x, p.at.y])).toEqual([
      ['d1', 3000, 3000],
      ['r1/0', 300, 300], ['r1/2', 3700, 2700], ['r1/3', 300, 2700],
      ['r2/0', 300, 3300], ['r2/1', 3700, 3300], ['r2/2', 3700, 4700], ['r2/3', 300, 4700],
    ]);
    expect(places[0].name).toBe('Stand in the middle of the doorway between Room and Hall');
    // Where nobody has to measure either, but less exactly.
    const bed = { ...desk, id: 'bed', typeId: 'bed-double', x: 2000, y: 1000 };
    const rough = placesOn({ ...home, furniture: [desk, bed] }).filter((p) => p.rough);
    expect(rough.map((p) => p.id)).toEqual(['r1/wall0', 'r1/wall1', 'r1/wall2', 'r1/wall3', 'r2/wall0', 'r2/wall1', 'r2/wall2', 'r2/wall3', 'bed']);
    expect(rough[1].at).toEqual({ x: 3700, y: 1500 });
    expect(rough.at(-1)).toMatchObject({ at: { x: 2000, y: 1000 }, name: 'Sit in the middle of the marked double bed in Room' });
    // Open plan: no wall between the rooms, so no corners there either. The other room has the opening.
    const wide = { ...room().doors[0], segment: 2, position: 0.5, width: 4000, style: 'opening' as const };
    const open = placesOn({ ...home, rooms: [room({ doors: [wide] }), home.rooms[1]] });
    expect(open.filter((p) => !p.rough).map((p) => p.id)).toEqual(['r1/0', 'r1/1', 'r2/2', 'r2/3']);
    // A small room drawn over a corner of a large one.
    const small = room({ id: 'bath', name: 'Bath', points: ops.rectangle({ x: 0, y: 0 }, { x: 1500, y: 1500 }), doors: [] });
    expect(placesOn({ ...home, rooms: [room({ doors: [] }), small] }).filter((p) => p.at.x < 500 && p.at.y < 500).map((p) => p.id)).toEqual(['bath/0']);
  });
  test('sends someone to places far apart that the sensor can see, and then stops', () => {
    const upperLeft = { id: 's3', x: 3000, y: 0, rotation: 0, settings: {} };
    const sensor = { id: 's1', x: 100, y: 100, rotation: -45, settings: {} };
    const route = (sensors: Floor['sensors'], reach = 6000, skipped: string[] = []): string[] => {
      const spots: Spot[] = [];
      for (;;) {
        const next = nextPlace(home, sensors, { spots, skipped }, () => reach);
        if (!next) return spots.map((s) => placesOn(home).find((p) => p.at.x === s.at.x && p.at.y === s.at.y)!.id);
        spots.push({ at: next.at, seen: Object.fromEntries(sensors.filter((s) => canSee(home, s, next.at)).map((s) => [s.id, { x: 0, y: 0 }])) });
      }
    };
    const one = route([sensor]);
    expect(one).toHaveLength(4);
    // Not to the near corners: they are at the edge of its view.
    expect(one).toEqual(['d1', 'r1/wall1', 'r1/2', 'r1/wall2']);
    expect(route([sensor], 3000)).toEqual([]);
    // Nobody is sent to another room for it, because the door can be closed.
    expect(canSee(home, upperLeft, { x: 3000, y: 4500 })).toBe(true);
    expect(canSee(home, upperLeft, { x: 3000, y: 4500 }, true)).toBe(false);
    // An opening right around the corner does not open the wall that is crossed.
    const corner = { ...home, rooms: [room({ doors: [] }), room({ id: 'r2', points: ops.rectangle({ x: 0, y: 3000 }, { x: 2000, y: 5000 }), doors: [{ ...room().doors[0], segment: 1, position: 0.2, width: 700, style: 'opening' }] })] };
    expect(canSee(corner, { ...upperLeft, x: 1900 }, { x: 1900, y: 4500 })).toBe(false);
    expect(route([sensor], 6000, ['d1'])).not.toContain('d1');
    const across = { id: 's2', x: 3900, y: 4900, rotation: 135, settings: {} };
    expect(route([sensor, across]).some((id) => id.startsWith('r2'))).toBe(true);
  });
  test('notices a room that is drawn far too small, but not one that is right', () => {
    const drawn = (scale: number) => {
      const places: Array<[number, number]> = [[300, 2700], [3700, 300], [3000, 3000], [3700, 2700]];
      const hangs = { id: 's1', x: 80, y: 80, rotation: -45, settings: {} };
      const spots = spotsFor(hangs, places).map((s) => ({ ...s, at: { x: s.at.x, y: s.at.y * scale } }));
      const squeezed = { ...home, rooms: [room({ points: ops.rectangle({ x: 0, y: 0 }, { x: 4000, y: 3000 * scale }) })] };
      return problemOf(fitSensor(squeezed, hangs, spots)!);
    };
    expect(drawn(1)).toBeNull();
    expect(drawn(0.7)).toContain('larger from top to bottom');
    expect(drawn(1.4)).toContain('smaller from top to bottom');
  });
});

test('stairs join two doors on different floors', () => {
  const door = (id: string) => ({ ...room().doors[0], id });
  const on = (id: string, doors: string[]) => floor({ id, rooms: [room({ id: `room-${id}`, doors: doors.map(door) })], zones: [], sensors: [], furniture: [] });
  const plan = { version: 2, delays: { offDelay: 15, hold: 120 }, settings: {}, floors: [on('f0', ['a', 'b']), on('f1', ['c']), on('f2', ['d'])] } as Plan;
  const stairs = (p: Plan) => Object.fromEntries(p.floors.flatMap((f) => f.rooms.flatMap((r) => r.doors.map((d) => [d.id, d.stairs]))));

  const linked = ops.linkStairs(plan, 'a', 'c');
  expect(stairs(linked)).toEqual({ a: 'c', b: null, c: 'a', d: null });
  // A door has one staircase, so the old one goes on both sides.
  expect(stairs(ops.linkStairs(linked, 'd', 'c'))).toEqual({ a: null, b: null, c: 'd', d: 'c' });
  expect(stairs(ops.linkStairs(linked, 'c', null))).toEqual({ a: null, b: null, c: null, d: null });

  expect(stairs(parsePlan(linked))).toEqual(stairs(linked));
  expect(changesBetween(plan, linked).map((c) => c.how)).toEqual([['doors'], ['doors']]);
  // Without the other end there are no stairs, and never to the same floor.
  expect(stairs(parsePlan({ ...linked, floors: [linked.floors[0], linked.floors[2]] })).a).toBeNull();
  expect(stairs(parsePlan(ops.linkStairs(plan, 'a', 'b')))).toEqual({ a: null, b: null, c: null, d: null });
});

describe('several at once', () => {
  const chair = (id: string, x: number, y: number) => ({ id, typeId: 'chair-dining', x, y, width: 450, depth: 500, rotation: 0, mirrored: false });
  const zone = (id: string, x: number) => ({ id, name: id, type: 'regular' as const, points: ops.rectangle({ x, y: 0 }, { x: x + 1000, y: 1000 }), areaId: null, offDelay: null, sensorIds: null });
  const full = floor({ furniture: [chair('table', 1000, 1000), chair('c1', 500, 1000), chair('c2', 1500, 1000), chair('far', 3500, 2500)], zones: [zone('z1', 0), zone('z2', 2000)] });

  test('they move together and nothing else does', () => {
    const at = (f: Floor) => f.furniture.map((i) => [i.id, i.x, i.y]);
    expect(at(ops.moveItems(full, 'furniture', ['table', 'c1', 'gone'], { x: 100, y: -50 }))).toEqual([['table', 1100, 950], ['c1', 600, 950], ['c2', 1500, 1000], ['far', 3500, 2500]]);
    const zones = ops.moveItems(full, 'zone', ['z2'], { x: 10, y: 20 }).zones;
    expect(zones[0]).toEqual(full.zones[0]);
    expect(zones[1].points[0]).toEqual({ x: 2010, y: 20 });
  });

  test('a box takes what has its middle inside, whichever way it is drawn', () => {
    expect(ops.itemsIn(full, 'furniture', { x: 1600, y: 1200 }, { x: 400, y: 800 })).toEqual(['table', 'c1', 'c2']);
    expect(ops.itemsIn(full, 'zone', { x: 0, y: 0 }, { x: 2400, y: 1000 })).toEqual(['z1']);
  });

  test('selecting', () => {
    setMode('layout');
    toggleSelected('furniture', 'table');
    toggleSelected('furniture', 'c1');
    expect(selectedIds('furniture')).toEqual(['table', 'c1']);
    expect(selectedIds('zone')).toEqual([]);
    // Taking the first one away leaves the others.
    toggleSelected('furniture', 'table');
    expect(selectedIds('furniture')).toEqual(['c1']);
    toggleSelected('furniture', 'c1');
    expect(uiStore.get().selection).toBeNull();
    // Another kind starts over, and so does a normal click or another tab.
    select('room', 'r1');
    toggleSelected('furniture', 'c1');
    expect(selectedIds('furniture')).toEqual(['c1']);
    for (const reset of [() => select('furniture', 'c2'), () => setMode('zones')]) {
      selectMany('furniture', ['table', 'c1', 'c2']);
      reset();
      expect(uiStore.get().also).toEqual([]);
    }
  });
});
