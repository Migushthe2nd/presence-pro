import { WebSocketServer, type WebSocket } from 'ws';
import { inCoverage, inPolygon, toFloor, toSensor } from '../shared/geometry';
import type { Pt } from '../shared/plan';
import { decodeZone } from '../shared/zones';
import { SENSORS, WALKS, type FakeSensor } from './house';

interface FakeEntity {
  state: string;
  attributes: Record<string, unknown>;
}

/**
 * A stand-in for Home Assistant with three sensors running the zone logic of the Everything Presence Lite
 * firmware (exclusions first, then zones, occupancy with an off delay). Lets the app be used and tested
 * without real hardware.
 */
export class FakeHa {
  readonly entities = new Map<string, FakeEntity>();
  readonly names = new Map<string, string | null>();
  /** People on the floor. Tests move them by hand; `walk` moves them along their paths. */
  people: Pt[] = [];
  /** Off delays in seconds, short so tests do not have to wait. */
  offDelay = 0.4;
  /** Drop writes to these entities, like a sensor that is offline. */
  readonly deaf = new Set<string>();
  /** Answer this many unsubscribe requests never. */
  ignoreUnsubscribes = 0;
  private readonly unplugged = new Set<string>();
  private readonly server: WebSocketServer;
  private readonly watchers = new Set<{ socket: WebSocket; id: number; ids: Set<string> }>();
  private readonly history = new Map<string, Array<{ s: string; lu: number }>>();
  private readonly lastSeen = new Map<string, number>();
  private readonly timers: NodeJS.Timeout[] = [];

  constructor(readonly port: number) {
    for (const sensor of SENSORS) this.addSensor(sensor);
    this.server = new WebSocketServer({ port });
    this.server.on('connection', (socket) => {
      socket.send(JSON.stringify({ type: 'auth_required' }));
      socket.on('message', (raw) => this.receive(socket, JSON.parse(String(raw))));
      socket.on('close', () => {
        for (const w of this.watchers) if (w.socket === socket) this.watchers.delete(w);
      });
    });
    this.timers.push(setInterval(() => this.sense(), 150));
  }

  stop(): void {
    this.timers.forEach(clearInterval);
    for (const client of this.server.clients) client.terminate();
    this.server.close();
  }

  walk(): void {
    const start = Date.now();
    this.timers.push(
      setInterval(() => {
        const t = (Date.now() - start) / 1000;
        this.people = WALKS.map(({ speed, path }) => {
          const legs = path.map((p, i) => ({ from: p, to: path[(i + 1) % path.length] }));
          const lengths = legs.map((l) => Math.hypot(l.to.x - l.from.x, l.to.y - l.from.y));
          let d = (t * speed) % lengths.reduce((a, b) => a + b, 0);
          const i = lengths.findIndex((len) => (d < len ? true : ((d -= len), false)));
          const { from, to } = legs[i];
          const k = d / lengths[i];
          return { x: from.x + (to.x - from.x) * k, y: from.y + (to.y - from.y) * k };
        });
      }, 100),
    );
  }

  /** Like pulling the plug: every entity of the sensor becomes unavailable. */
  unplug(slug: string): void {
    this.unplugged.add(slug);
    for (const id of this.entities.keys()) if (id.split('.')[1].startsWith(slug)) this.set(id, 'unavailable');
  }

  set(id: string, state: string, attributes?: Record<string, unknown>): void {
    const before = this.entities.get(id);
    if (before && before.state === state && !attributes) return;
    const entity = { state, attributes: attributes ?? before?.attributes ?? {} };
    this.entities.set(id, entity);
    const rows = this.history.get(id) ?? [];
    rows.push({ s: state, lu: Date.now() / 1000 });
    this.history.set(id, rows.slice(-20_000));
    for (const w of this.watchers) {
      if (w.ids.has(id)) this.send(w.socket, { id: w.id, type: 'event', event: { c: { [id]: { '+': { s: state } } } } });
    }
  }

  private addSensor(sensor: FakeSensor): void {
    const { slug } = sensor;
    const num = (key: string, value: number, unit: string, min: number, max: number) =>
      this.set(`number.${slug}_${key}`, String(value), { unit_of_measurement: unit, min, max, step: 1 });
    num('max_distance', 600, 'cm', 0, 600);
    num('occupancy_off_delay', 15, 's', 0, 600);
    num('installation_angle', sensor.installationAngle, '°', -45, 45);
    num('installation_angle_vertical', 0, '°', 0, 45);
    for (let i = 1; i <= 4; i++) {
      this.set(`text.${slug}_polygon_zone_${i}`, sensor.zones[`polygon_zone_${i}`] ?? 'unknown', { min: 0, max: 255 });
      this.set(`binary_sensor.${slug}_zone_${i}_occupancy`, 'off');
      this.set(`sensor.${slug}_zone_${i}_target_count`, '0');
      num(`zone_${i}_occupancy_off_delay`, 15, 's', 0, 600);
    }
    for (const kind of ['exclusion', 'entry']) {
      for (let i = 1; i <= 2; i++) {
        this.set(`text.${slug}_polygon_${kind}_${i}`, sensor.zones[`polygon_${kind}_${i}`] ?? 'unknown', { min: 0, max: 255 });
      }
    }
    for (let i = 1; i <= 3; i++) {
      this.set(`sensor.${slug}_target_${i}_x`, '0', { unit_of_measurement: 'mm' });
      this.set(`sensor.${slug}_target_${i}_y`, '0', { unit_of_measurement: 'mm' });
      this.set(`binary_sensor.${slug}_target_${i}_active`, 'off');
    }
    this.set(`binary_sensor.${slug}_occupancy`, 'off');
    this.set(`switch.${slug}_entry_exit_enabled`, 'off');
    this.set(`switch.${slug}_upside_down_mounting`, 'off');
    this.set(`select.${slug}_update_speed`, 'Fast (0.2s)', { options: ['Fast (0.2s)', 'Normal (0.3s)'] });
  }

  /** One radar frame per sensor. */
  private sense(): void {
    const now = Date.now();
    for (const { slug, pose } of SENSORS) {
      if (this.unplugged.has(slug)) continue;
      const angle = Number(this.entities.get(`number.${slug}_installation_angle`)?.state ?? 0);
      const range = Number(this.entities.get(`number.${slug}_max_distance`)?.state ?? 600) * 10;
      const zone = (key: string) => decodeZone(this.entities.get(`text.${slug}_polygon_${key}`)?.state);
      const targets = this.people
        .filter((p) => inCoverage(p, pose, range, 120))
        .map((p) => toSensor(pose, angle, p))
        .slice(0, 3);
      const kept = targets.filter((p) => !inPolygon(p, zone('exclusion_1')) && !inPolygon(p, zone('exclusion_2')));
      for (let i = 0; i < 3; i++) {
        const p = kept[i];
        this.set(`sensor.${slug}_target_${i + 1}_x`, p ? String(Math.round(p.x)) : '0');
        this.set(`sensor.${slug}_target_${i + 1}_y`, p ? String(Math.round(p.y)) : '0');
        this.set(`binary_sensor.${slug}_target_${i + 1}_active`, p ? 'on' : 'off');
      }
      const occupancy = (id: string, present: boolean) => {
        if (present) this.lastSeen.set(id, now);
        this.set(id, now - (this.lastSeen.get(id) ?? 0) <= this.offDelay * 1000 ? 'on' : 'off');
      };
      for (let i = 1; i <= 4; i++) {
        const count = kept.filter((p) => inPolygon(p, zone(`zone_${i}`))).length;
        this.set(`sensor.${slug}_zone_${i}_target_count`, String(count));
        occupancy(`binary_sensor.${slug}_zone_${i}_occupancy`, count > 0);
      }
      occupancy(`binary_sensor.${slug}_occupancy`, kept.length > 0);
    }
  }

  /** Where the sensor thinks person `i` is, on the floor. */
  seen(sensorId: string, i = 1): Pt | null {
    const sensor = SENSORS.find((s) => s.id === sensorId)!;
    const value = (axis: string) => Number(this.entities.get(`sensor.${sensor.slug}_target_${i}_${axis}`)?.state);
    const angle = Number(this.entities.get(`number.${sensor.slug}_installation_angle`)?.state);
    const p = { x: value('x'), y: value('y') };
    return p.x === 0 && p.y === 0 ? null : toFloor(sensor.pose, angle, p);
  }

  private send(socket: WebSocket, message: unknown): void {
    socket.send(JSON.stringify(message));
  }

  private receive(socket: WebSocket, m: Record<string, any>): void {
    const ok = (result: unknown = null) => this.send(socket, { id: m.id, type: 'result', success: true, result });
    const refuse = (message: string) =>
      this.send(socket, { id: m.id, type: 'result', success: false, error: { code: 'error', message } });
    switch (m.type) {
      case 'auth':
        this.send(socket, { type: m.access_token === 'test-token' ? 'auth_ok' : 'auth_invalid' });
        return;
      case 'ping':
        this.send(socket, { id: m.id, type: 'pong' });
        return;
      case 'config/device_registry/list':
        ok([
          { id: 'other', name: 'Some lamp', name_by_user: null, model: 'Lamp', sw_version: null, area_id: null, disabled_by: null },
          ...SENSORS.map((s) => ({
            id: s.id,
            name: s.name,
            name_by_user: null,
            model: 'Everything Presence Lite',
            sw_version: '1.6.0 (ESPHome 2026.12.0)',
            area_id: s.id,
            disabled_by: null,
          })),
        ]);
        return;
      case 'config/area_registry/list':
        ok(SENSORS.map((s) => ({ area_id: s.id, name: s.area })));
        return;
      case 'config/entity_registry/list':
        ok([
          { entity_id: 'light.lamp', device_id: 'other', disabled_by: null, original_name: 'Lamp', unique_id: 'x' },
          ...[...this.entities.keys()].map((id) => {
            const [domain, object] = id.split('.');
            const s = SENSORS.find((x) => object.startsWith(x.slug))!;
            const key = object.slice(s.slug.length + 1);
            return {
              entity_id: id,
              device_id: s.id,
              disabled_by: s.disabled.includes(key) ? 'user' : null,
              original_name: key.replace(/_/g, ' ').replace(/^./, (c) => c.toUpperCase()),
              unique_id: `AA:BB:CC-${domain}-${key}`,
            };
          }),
        ]);
        return;
      case 'config/entity_registry/update':
        this.names.set(m.entity_id, m.name);
        ok();
        return;
      case 'subscribe_entities': {
        const ids = new Set<string>(m.entity_ids);
        this.watchers.add({ socket, id: m.id, ids });
        ok();
        const a = Object.fromEntries(
          [...ids].flatMap((id) => {
            const e = this.entities.get(id);
            return e ? [[id, { s: e.state, a: e.attributes }]] : [];
          }),
        );
        this.send(socket, { id: m.id, type: 'event', event: { a } });
        return;
      }
      case 'unsubscribe_events':
        for (const w of this.watchers) if (w.socket === socket && w.id === m.subscription) this.watchers.delete(w);
        if (this.ignoreUnsubscribes-- > 0) return;
        ok();
        return;
      case 'call_service': {
        const id = m.target.entity_id as string;
        if (!this.entities.has(id)) return refuse(`Entity ${id} not found`);
        ok({ context: {} });
        // Home Assistant reports success for entities that are not available, too.
        if (this.deaf.has(id) || this.entities.get(id)!.state === 'unavailable') return;
        const data = m.service_data;
        const value = data.value ?? data.option ?? (m.service === 'turn_on' ? 'on' : 'off');
        setTimeout(() => this.set(id, String(value)), 40);
        return;
      }
      case 'history/history_during_period': {
        const from = Date.parse(m.start_time) / 1000;
        const to = Date.parse(m.end_time) / 1000;
        ok(
          Object.fromEntries(
            (m.entity_ids as string[]).map((id) => {
              const rows = this.history.get(id) ?? [];
              const before = rows.filter((r) => r.lu < from).at(-1);
              return [id, [...(before ? [{ ...before, lu: from }] : []), ...rows.filter((r) => r.lu >= from && r.lu <= to)]];
            }),
          ),
        );
        return;
      }
      default:
        refuse(`Unknown command ${m.type}`);
    }
  }
}
