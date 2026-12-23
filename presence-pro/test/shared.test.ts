import { describe, expect, test } from 'bun:test';
import { coverageOf, inPolygon, labelPoint, selfIntersects, toFloor, toSensor } from '../shared/geometry';
import { emptyFloor, parsePlan, type PlacedSensor, type Plan, type Zone } from '../shared/plan';
import { decodeZone, diffSensor, encodeZone, parseSlotKey, slotKey, textToFloor, zoneTextProblem, zoneToText } from '../shared/zones';

const sensor = (over: Partial<PlacedSensor> = {}): PlacedSensor => ({
  id: 's1', x: 1880, y: -1150, rotation: 45, zonesFollow: false, applied: {}, ...over,
});
const zone = (over: Partial<Zone> = {}): Zone => ({
  id: 'z1', name: 'Desk', type: 'regular', sensorId: 's1', slot: 1,
  points: [{ x: 0, y: 0 }, { x: 1000, y: 0 }, { x: 1000, y: 800 }, { x: 0, y: 800 }], ...over,
});

describe('sensor and floor coordinates', () => {
  test('a sensor turned 45 degrees with installation angle -45 only shifts positions', () => {
    const p = toFloor(sensor(), -45, { x: -1000, y: 300 });
    expect(p.x).toBeCloseTo(880);
    expect(p.y).toBeCloseTo(-850);
  });
  test('rotation 0 looks down the page, 90 looks left', () => {
    expect(toFloor({ x: 0, y: 0, rotation: 0 }, 0, { x: 0, y: 1000 })).toEqual({ x: 0, y: 1000 });
    expect(toFloor({ x: 0, y: 0, rotation: 90 }, 0, { x: 0, y: 1000 }).x).toBeCloseTo(-1000);
  });
  test('any zone text survives sensor -> floor -> sensor unchanged', () => {
    let seed = 7;
    const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647) * 2 - 1;
    for (let i = 0; i < 2000; i++) {
      const s = sensor({ x: rnd() * 20000, y: rnd() * 20000, rotation: rnd() * 180 });
      const angle = Math.round(rnd() * 45);
      const text = encodeZone(Array.from({ length: 5 }, () => ({ x: rnd() * 6000, y: rnd() * 6000 })));
      expect(zoneToText({ points: textToFloor(text, s, angle) }, s, angle)).toBe(text);
    }
  });
  test('toSensor undoes toFloor', () => {
    const p = toSensor(sensor(), 12, toFloor(sensor(), 12, { x: 321, y: 1234 }));
    expect(p.x).toBeCloseTo(321);
    expect(p.y).toBeCloseTo(1234);
  });
});

describe('zone text', () => {
  test('reads what the firmware reads', () => {
    expect(decodeZone('-1900:700;200:700;200:-500')).toHaveLength(3);
    for (const unset of [undefined, '', 'unknown', 'unavailable', '1:2;3:4']) expect(decodeZone(unset)).toEqual([]);
  });
  test('never writes "-0"', () => expect(encodeZone([{ x: -0.2, y: 0 }])).toBe('0:0'));
  test('refuses what the sensor cannot hold', () => {
    expect(zoneTextProblem('')).toBeNull();
    expect(zoneTextProblem('0:0;1:0;1:1')).toBeNull();
    expect(zoneTextProblem('0:0;1:0')).toContain('3 corners');
    expect(zoneTextProblem('0:0;1:0;x')).toContain('invalid');
    expect(zoneTextProblem(Array(21).fill('1:1').join(';'))).toContain('20');
    expect(zoneTextProblem(Array(20).fill('-12345:-12345').join(';'))).toContain('too many');
  });
  test('slot keys', () => {
    expect(slotKey('exclusion', 2)).toBe('polygonExclusion2');
    expect(parseSlotKey('polygonEntry1')).toEqual({ type: 'entry', slot: 1 });
    expect(parseSlotKey('polygonZonesEnabled')).toBeNull();
    expect(parseSlotKey('polygonZone0')).toBeNull();
  });
});

describe('plan against sensor', () => {
  const text = zoneToText(zone(), sensor(), -45);
  const status = (applied: Record<string, string>, zones: Zone[], state: string) =>
    diffSensor(sensor({ applied }), zones, -45, [{ key: 'polygonZone1', state }])[0].status;
  test('equal is synced, even when never applied from here', () => expect(status({}, [zone()], text)).toBe('synced'));
  test('a plan edit waits to be pushed', () => {
    expect(status({ polygonZone1: '1:1;2:1;2:2' }, [zone()], '1:1;2:1;2:2')).toBe('push');
    expect(status({}, [zone()], 'unknown')).toBe('push');
  });
  test('deleting a zone here waits to clear the slot', () => expect(status({ polygonZone1: text }, [], text)).toBe('push'));
  test('a zone changed by something else is never silently overwritten', () => {
    expect(status({ polygonZone1: text }, [zone()], '1:1;2:1;2:2')).toBe('external');
    expect(status({}, [], '1:1;2:1;2:2')).toBe('external');
  });
});

describe('shapes', () => {
  const l = [{ x: 0, y: 0 }, { x: 4, y: 0 }, { x: 4, y: 1 }, { x: 1, y: 1 }, { x: 1, y: 4 }, { x: 0, y: 4 }];
  test('the label of an L shape lies inside it', () => expect(inPolygon(labelPoint(l), l)).toBe(true));
  test('crossing walls', () => {
    expect(selfIntersects(l)).toBe(false);
    expect(selfIntersects([{ x: 0, y: 0 }, { x: 2, y: 2 }, { x: 2, y: 0 }, { x: 0, y: 2 }])).toBe(true);
  });
  test('coverage', () => {
    const pose = { x: 0, y: 0, rotation: 0 };
    const ahead = [{ x: -500, y: 1500 }, { x: 500, y: 1500 }, { x: 500, y: 2500 }, { x: -500, y: 2500 }];
    expect(coverageOf(ahead, pose, 6000, 120)).toBe(1);
    expect(coverageOf(ahead.map((p) => ({ x: p.x, y: -p.y })), pose, 6000, 120)).toBe(0);
  });
});

describe('parsePlan', () => {
  const plan = (): Plan => ({
    version: 1,
    floors: [{ ...emptyFloor('f', 'Home'), sensors: [sensor()], zones: [zone(), zone({ id: 'z2', name: 'Bed', slot: 2 })] }],
  });
  test('keeps a valid plan as it is', () => expect(parsePlan(JSON.parse(JSON.stringify(plan())))).toEqual(plan()));
  test('names the problem', () => {
    const bad = plan() as any;
    bad.floors[0].zones[1].points[0].x = 'left';
    expect(() => parsePlan(bad)).toThrow('plan.floors[0].zones[1].points[0].x must be a number');
    expect(() => parsePlan(null)).toThrow('plan must be an object');
  });
  test('two zones can not share a slot, and zones of absent sensors become drafts', () => {
    const p = plan();
    p.floors[0].zones[1].slot = 1;
    p.floors[0].zones.push(zone({ id: 'z3', sensorId: 'gone' }));
    expect(parsePlan(p).floors[0].zones.map((z) => [z.sensorId, z.slot])).toEqual([['s1', 1], [null, null], [null, null]]);
  });
  test('duplicate ids and sensors placed twice are refused', () => {
    const p = plan();
    p.floors.push({ ...emptyFloor('f2', 'Up'), sensors: [sensor()] });
    expect(() => parsePlan(p)).toThrow('placed twice');
  });
});
