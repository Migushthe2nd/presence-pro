import { WebSocket, type WebSocketServer } from 'ws';
import type { EntityState, SensorInfo, ServerMessage } from '../shared/protocol';
import type { HaClient } from './ha';
import { log } from './log';
import { findSensors, type Profile } from './sensors';

const REFRESH_MS = 30_000;
/** Positions change several times per second per sensor; browsers get them in bundles. */
const BUNDLE_MS = 60;

/** Keeps the list of sensors and their live values, and passes both on to every open browser window. */
export class Hub {
  sensors: SensorInfo[] = [];
  private changed: Record<string, EntityState> = {};
  private flushTimer?: NodeJS.Timeout;
  private refreshing?: Promise<void>;

  constructor(
    private readonly ha: HaClient,
    private readonly profiles: Profile[],
    private readonly clients: WebSocketServer,
  ) {
    ha.on('states', (states: Record<string, EntityState>) => {
      Object.assign(this.changed, states);
      this.flushTimer ??= setTimeout(() => {
        this.flushTimer = undefined;
        this.broadcast({ type: 'states', states: this.changed });
        this.changed = {};
      }, BUNDLE_MS);
    });
    ha.on('connected', (connected: boolean) => {
      this.broadcast({ type: 'connected', connected });
      if (connected) void this.refresh();
    });
    clients.on('connection', (socket) => {
      socket.on('error', (error) => log.warn('Browser connection failed', error));
      this.send(socket, this.init());
    });
    setInterval(() => void this.refresh(), REFRESH_MS).unref();
  }

  private init(): ServerMessage {
    return {
      type: 'init',
      connected: this.ha.connected,
      sensors: this.sensors,
      states: Object.fromEntries(this.ha.states),
    };
  }

  private send(socket: WebSocket, message: ServerMessage): void {
    if (socket.readyState === WebSocket.OPEN) socket.send(JSON.stringify(message));
  }

  private broadcast(message: ServerMessage): void {
    for (const socket of this.clients.clients) this.send(socket, message);
  }

  /** Read devices and entities again, so new, renamed and removed sensors show up without a restart. */
  refresh(): Promise<void> {
    this.refreshing ??= this.load().finally(() => {
      this.refreshing = undefined;
    });
    return this.refreshing;
  }

  private async load(): Promise<void> {
    if (!this.ha.connected) return;
    try {
      const [devices, entities, areas] = await Promise.all([
        this.ha.listDevices(),
        this.ha.listEntities(),
        this.ha.listAreas(),
      ]);
      const sensors = findSensors(this.profiles, devices, entities, areas);
      if (JSON.stringify(sensors) === JSON.stringify(this.sensors)) return;
      this.sensors = sensors;
      log.info(`Found ${sensors.length} sensor(s)`, sensors.map((s) => s.name));
      this.ha.watch(sensors.flatMap((s) => Object.values(s.entities)));
      this.broadcast(this.init());
    } catch (error) {
      log.warn('Could not read the sensors from Home Assistant', error);
    }
  }
}
