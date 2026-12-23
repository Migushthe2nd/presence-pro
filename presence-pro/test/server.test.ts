import { afterAll, beforeAll, describe, expect, test } from 'bun:test';
import fs from 'fs';
import net, { type AddressInfo } from 'net';
import os from 'os';
import path from 'path';
import WebSocket from 'ws';
import { FakeHa } from '../dev/fake-ha';
import { LEGACY_LABELS, LEGACY_ROOMS } from '../dev/house';
import { createApp, readProfiles } from '../server/app';
import { HaClient, type HaDevice, type HaEntity } from '../server/ha';
import { findSensors } from '../server/sensors';
import { PlanStore, RevisionConflict } from '../server/store';
import { emptyFloor, type Plan } from '../shared/plan';
import type { ServerMessage } from '../shared/protocol';

const root = path.join(import.meta.dir, '..');
const profiles = readProfiles(path.join(root, 'profiles'));
const tempDir = () => fs.mkdtempSync(path.join(os.tmpdir(), 'presence-pro-'));
const until = async (condition: () => unknown, ms = 5000) => {
  const end = Date.now() + ms;
  while (!condition()) {
    if (Date.now() > end) throw new Error('Timed out waiting');
    await Bun.sleep(20);
  }
};

describe('findSensors', () => {
  const device = (over: Partial<HaDevice> = {}): HaDevice => ({
    id: 'd', name: 'Bedroom', name_by_user: null, model: 'Everything Presence Lite', sw_version: '1.6.0', area_id: 'a', disabled_by: null, ...over,
  });
  const entity = (entity_id: string, original_name: string | null, unique_id: string, disabled_by: string | null = null): HaEntity => ({
    entity_id, device_id: 'd', disabled_by, original_name, unique_id,
  });
  const positions = [
    entity('sensor.bedroom_target_1_x', 'Target 1 X', 'AA:BB-sensor-target_1_x'),
    entity('sensor.bedroom_target_1_y', 'Target 1 Y', 'AA:BB-sensor-target_1_y'),
  ];
  const find = (entries: HaEntity[], d = device()) => findSensors(profiles, [d], [...positions, ...entries], [{ area_id: 'a', name: 'Bedroom' }]);

  test('finds renamed entities, with old and new ESPHome unique ids', () => {
    const [s] = find([
      entity('text.my_bed_zone', null, 'AA:BB-text_info-polygon_zone_1'),
      entity('text.whatever', null, 'AA:BB/0/text/Polygon Zone 2'),
      entity('binary_sensor.someone_in_bed', 'Zone 1 Occupancy', 'x'),
    ]);
    expect(s.entities.polygonZone1).toBe('text.my_bed_zone');
    expect(s.entities.polygonZone2).toBe('text.whatever');
    expect(s.entities.zone1Occupancy).toBe('binary_sensor.someone_in_bed');
    expect(s.area).toBe('Bedroom');
  });
  test('an entry zone is not mistaken for a normal zone', () => {
    const [s] = find([entity('text.a', 'Polygon Entry 1', 'AA:BB-text_info-polygon_entry_1')]);
    expect(s.entities.polygonZone1).toBeUndefined();
    expect(s.entities.polygonEntry1).toBe('text.a');
  });
  test('disabled entities are reported, not used', () => {
    const [s] = find([entity('text.z3', 'Polygon Zone 3', 'AA:BB-text_info-polygon_zone_3', 'user')]);
    expect(s.entities.polygonZone3).toBeUndefined();
    expect(s.disabled).toContain('polygonZone3');
  });
  test('other devices are ignored', () => {
    expect(findSensors(profiles, [device()], [entity('light.lamp', 'Lamp', 'x')], [])).toEqual([]);
    expect(find([], device({ disabled_by: 'user' }))).toEqual([]);
  });
});

describe('PlanStore', () => {
  const plan = (name: string): Plan => ({ version: 1, floors: [emptyFloor('f', name)] });
  test('refuses to overwrite a newer version', () => {
    const store = new PlanStore(tempDir());
    store.save(plan('one'), 0);
    expect(() => store.save(plan('two'), 0)).toThrow(RevisionConflict);
    expect(store.get().plan.floors[0].name).toBe('one');
  });
  test('survives a restart, and a damaged file falls back to the backup without losing it', () => {
    const dir = tempDir();
    const store = new PlanStore(dir);
    store.save(plan('one'), 0);
    store.save(plan('two'), 1);
    expect(new PlanStore(dir).get()).toEqual({ plan: plan('two'), revision: 2 });
    fs.writeFileSync(path.join(dir, 'plan.json'), '{"plan": {"versi');
    expect(new PlanStore(dir).get().plan.floors[0].name).toBe('one');
    expect(fs.readdirSync(path.join(dir, 'backups')).some((f) => f.startsWith('unreadable-'))).toBe(true);
  });
  test('stops instead of starting empty when nothing can be read', () => {
    const dir = tempDir();
    fs.writeFileSync(path.join(dir, 'plan.json'), 'broken');
    expect(() => new PlanStore(dir)).toThrow('unreadable');
    expect(fs.readFileSync(path.join(dir, 'plan.json'), 'utf8')).toBe('broken');
    expect(fs.readdirSync(path.join(dir, 'backups'))).toEqual([]);
  });
  test('replacing the plan of another window always backs that one up', () => {
    const dir = tempDir();
    const store = new PlanStore(dir);
    ['start', 'small edit', 'other window'].forEach((name, i) => store.save(plan(name), i));
    store.save(plan('mine'), 3, true);
    const names = fs.readdirSync(path.join(dir, 'backups')).map((f) => JSON.parse(fs.readFileSync(path.join(dir, 'backups', f), 'utf8')).plan.floors[0].name);
    expect(names).toContain('other window');
  });
});

describe('the app against a simulated Home Assistant', () => {
  let fake: FakeHa;
  let ha: HaClient;
  let server: ReturnType<typeof createApp>;
  let base: string;
  let live: WebSocket;
  let init: Extract<ServerMessage, { type: 'init' }> | undefined;
  const states: Record<string, { state: string }> = {};
  const data = tempDir();

  /** A new window makes the server look for new sensors and entities. */
  const hubRefresh = async () => {
    const before = init;
    ha.emit('connected', true);
    await until(() => init !== before);
    await Bun.sleep(100);
  };

  const post = async (url: string, body: unknown, method = 'POST') => {
    const res = await fetch(base + url, { method, headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) });
    return { status: res.status, body: (await res.json()) as any };
  };

  beforeAll(async () => {
    const legacy = path.join(data, 'legacy');
    fs.mkdirSync(path.join(legacy, 'devices'), { recursive: true });
    fs.writeFileSync(path.join(legacy, 'rooms.json'), JSON.stringify(LEGACY_ROOMS));
    fs.writeFileSync(path.join(legacy, 'devices/dev-living.json'), JSON.stringify({ zoneLabels: LEGACY_LABELS['dev-living'] }));
    // The app comes up first; Home Assistant follows later.
    ha = new HaClient('ws://localhost:18124', 'test-token', 200);
    server = createApp({ ha, profiles, dataDir: data, legacyDir: legacy, webDir: path.join(root, 'dist/web') });
    await new Promise<void>((resolve) => server.listen(0, resolve));
    base = `http://localhost:${(server.address() as AddressInfo).port}`;
    ha.start();
  });
  afterAll(() => {
    live?.close();
    ha.stop();
    fake?.stop();
    server.close();
  });

  test('answers while Home Assistant is down, and connects when it is back', async () => {
    expect(await (await fetch(`${base}/api/health`)).json()).toEqual({ ok: true, homeAssistant: false });
    fake = new FakeHa(18124);
    live = new WebSocket(`${base.replace('http', 'ws')}/api/live`);
    live.on('message', (raw) => {
      const m = JSON.parse(String(raw)) as ServerMessage;
      if (m.type === 'init') init = m;
      if (m.type !== 'connected') Object.assign(states, m.states);
    });
    await until(() => init?.sensors.length === 3 && states['number.living_room_sensor_max_distance']);
    expect(init!.connected).toBe(true);
    expect(init!.sensors.find((s) => s.id === 'dev-hall')!.disabled).toContain('polygonZone3');
  });

  test('live positions reach the browser', async () => {
    fake.people = [{ x: 1500, y: 1800 }];
    await until(() => states['binary_sensor.living_room_sensor_zone_1_occupancy']?.state === 'on');
    expect(states['sensor.living_room_sensor_target_1_x'].state).toBe('1400');
    fake.people = [];
  });

  test('writes a zone, and the simulated firmware then uses it', async () => {
    const r = await post('/api/sensors/dev-kitchen/zones', {
      zones: { polygonZone2: '-500:500;500:500;500:1500;-500:1500' },
      names: { polygonZone2: 'Stove' },
    });
    expect(r.body).toEqual({ results: [{ key: 'polygonZone2', ok: true }], renameErrors: [] });
    expect(fake.names.get('binary_sensor.kitchen_sensor_zone_2_occupancy')).toBe('Stove Occupancy');
    fake.people = [{ x: 8900 - 700, y: 100 + 700 }];
    await until(() => states['binary_sensor.kitchen_sensor_zone_2_occupancy']?.state === 'on');
    fake.people = [];
  });

  test('clears a zone', async () => {
    const r = await post('/api/sensors/dev-kitchen/zones', { zones: { polygonZone2: '' } });
    expect(r.body.results).toEqual([{ key: 'polygonZone2', ok: true }]);
    expect(fake.entities.get('text.kitchen_sensor_polygon_zone_2')!.state).toBe('');
  });

  test('says so when the sensor does not take the value', async () => {
    fake.deaf.add('text.kitchen_sensor_polygon_zone_1');
    const r = await post('/api/sensors/dev-kitchen/zones', { zones: { polygonZone1: '0:0;9:0;9:9' } });
    expect(r.body.results[0].ok).toBe(false);
    expect(r.body.results[0].error).toContain('did not confirm');
    expect(fake.names.has('binary_sensor.kitchen_sensor_zone_1_occupancy')).toBe(false);
  }, 10_000);

  test('polygon zones count as applied only once the sensor uses them', async () => {
    const id = 'switch.living_room_sensor_polygon_zones';
    fake.set(id, 'off');
    await ha.call({ type: 'ping' });
    await hubRefresh();
    const zones = { polygonZone3: '0:1000;900:1000;900:2000' };
    fake.deaf.add(id);
    const refused = await post('/api/sensors/dev-living/zones', { zones });
    expect(refused.body.results[0]).toMatchObject({ ok: false });
    expect(refused.body.results[0].error).toContain('did not turn on');
    fake.deaf.delete(id);
    expect((await post('/api/sensors/dev-living/zones', { zones })).body.results[0]).toEqual({ key: 'polygonZone3', ok: true });
    expect(fake.entities.get(id)!.state).toBe('on');
  }, 15_000);

  test('live values go on when Home Assistant never answers an unsubscribe', async () => {
    fake.ignoreUnsubscribes = 1;
    fake.set('switch.kitchen_sensor_stale_target_reset', 'off');
    await hubRefresh();
    fake.people = [{ x: 1500, y: 1800 }];
    states['sensor.living_room_sensor_target_1_x'] = { state: 'old' };
    await until(() => states['sensor.living_room_sensor_target_1_x'].state === '1400');
    fake.people = [];
  });

  test('a broken WebSocket address does not stop the server', async () => {
    const socket = net.connect((server.address() as AddressInfo).port, 'localhost');
    socket.on('error', () => {});
    socket.write('GET // HTTP/1.1\r\nHost: x\r\nConnection: Upgrade\r\nUpgrade: websocket\r\nSec-WebSocket-Key: dGVzdHRlc3R0ZXN0dGVzdA==\r\nSec-WebSocket-Version: 13\r\n\r\n');
    await new Promise((resolve) => socket.on('close', resolve));
    expect((await fetch(`${base}/api/health`)).status).toBe(200);
  });

  test('refuses bad zone requests before writing anything', async () => {
    const url = '/api/sensors/dev-hall/zones';
    expect((await post(url, { zones: { polygonZone1: '', polygonZone3: '' } })).status).toBe(400);
    expect((await post(url, { zones: { maxDistance: '' } })).status).toBe(400);
    expect((await post(url, { zones: { polygonZone1: 'DROP' } })).status).toBe(400);
    expect((await post('/api/sensors/nope/zones', { zones: {} })).status).toBe(400);
    expect(fake.entities.get('text.hallway_sensor_polygon_zone_1')!.state).toContain('-1500');
  });

  test('changes settings, with the right type only', async () => {
    const url = '/api/sensors/dev-kitchen/settings';
    expect((await post(url, { key: 'maxDistance', value: 450 })).status).toBe(200);
    await until(() => states['number.kitchen_sensor_max_distance']?.state === '450');
    expect((await post(url, { key: 'maxDistance', value: 'far' })).status).toBe(400);
    expect((await post(url, { key: 'presence', value: true })).status).toBe(400);
  });

  test('reads history of sensor entities only', async () => {
    const end = Date.now();
    const id = 'binary_sensor.living_room_sensor_zone_1_occupancy';
    const r = await post('/api/history', { entities: [id], start: end - 60_000, end });
    expect(r.body[id].map((row: [number, string]) => row[1])).toContain('on');
    expect((await post('/api/history', { entities: ['lock.front_door'], start: end - 1000, end })).status).toBe(400);
    expect((await post('/api/history', { entities: [id], start: 0, end })).status).toBe(400);
  });

  test('saves the plan and reports a conflict', async () => {
    const plan = { version: 1, floors: [emptyFloor('f', 'Home')] };
    expect((await post('/api/plan', { plan, revision: 0 }, 'PUT')).body).toEqual({ revision: 1 });
    expect((await post('/api/plan', { plan, revision: 0 }, 'PUT')).status).toBe(409);
    expect((await post('/api/plan', { plan: { version: 2 }, revision: 1 }, 'PUT')).status).toBe(400);
  });

  test('offers the rooms of the old configurator', async () => {
    const { rooms } = (await (await fetch(`${base}/api/legacy-rooms`)).json()) as any;
    expect(rooms.map((r: any) => r.name)).toEqual(['Living room', 'Hallway']);
    expect(rooms[0].labels).toEqual({ 'Zone 1': 'Sofa', 'Zone 2': 'Table' });
  });

  test('clearing a zone on an unplugged sensor is not reported as done', async () => {
    const slot = 'text.hallway_sensor_polygon_zone_1';
    fake.deaf.add(slot);
    const during = post('/api/sensors/dev-hall/zones', { zones: { polygonZone1: '' } });
    await Bun.sleep(200);
    fake.unplug('hallway_sensor');
    expect((await during).body.results[0].ok).toBe(false);
    expect((await post('/api/sensors/dev-hall/zones', { zones: { polygonZone1: '' } })).body.results[0]).toEqual({
      key: 'polygonZone1', ok: false, error: 'The sensor is offline',
    });
  }, 10_000);

  test('recovers after Home Assistant restarts', async () => {
    fake.stop();
    await until(() => !ha.connected);
    fake = new FakeHa(18124);
    await until(() => ha.connected);
    fake.people = [{ x: 1500, y: 1800 }];
    states['sensor.living_room_sensor_target_1_x'] = { state: 'old' };
    await until(() => states['sensor.living_room_sensor_target_1_x'].state === '1400');
  }, 10_000);
});
