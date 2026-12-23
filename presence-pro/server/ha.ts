import { EventEmitter } from 'events';
import WebSocket from 'ws';
import type { EntityState } from '../shared/protocol';
import { log } from './log';

export interface HaDevice {
  id: string;
  name: string | null;
  name_by_user: string | null;
  model: string | null;
  sw_version: string | null;
  area_id: string | null;
  disabled_by: string | null;
}

export interface HaEntity {
  entity_id: string;
  device_id: string | null;
  disabled_by: string | null;
  original_name: string | null;
  unique_id: string | null;
}

export interface HaArea {
  area_id: string;
  name: string;
}

interface Pending {
  resolve: (result: unknown) => void;
  reject: (error: Error) => void;
  timer: NodeJS.Timeout;
}

/** Home Assistant's compressed state events (`subscribe_entities`). */
interface CompressedState {
  s?: string;
  a?: Record<string, unknown>;
}
interface EntitiesEvent {
  a?: Record<string, CompressedState>;
  c?: Record<string, { '+'?: CompressedState; '-'?: { a?: string[] } }>;
  r?: string[];
}

const REQUEST_TIMEOUT_MS = 15_000;
const RECONNECT_MS = 5_000;
const PING_MS = 30_000;

const pickAttributes = (a: Record<string, unknown>): Partial<EntityState> => {
  const out: Partial<EntityState> = {};
  if (typeof a.unit_of_measurement === 'string') out.unit = a.unit_of_measurement;
  if (typeof a.min === 'number') out.min = a.min;
  if (typeof a.max === 'number') out.max = a.max;
  if (typeof a.step === 'number') out.step = a.step;
  if (Array.isArray(a.options)) out.options = a.options.filter((o): o is string => typeof o === 'string');
  return out;
};

/**
 * Home Assistant WebSocket client. It keeps reconnecting by itself, so the app can start and stay up
 * while Home Assistant restarts. Emits `connected` (boolean) and `states` (changed entities).
 */
export class HaClient extends EventEmitter {
  connected = false;
  readonly states = new Map<string, EntityState>();
  private socket?: WebSocket;
  private nextId = 1;
  private pending = new Map<number, Pending>();
  private watched: string[] = [];
  private watchId?: number;
  private reconnectTimer?: NodeJS.Timeout;
  private pingTimer?: NodeJS.Timeout;
  private stopped = false;
  private subscribing: Promise<void> = Promise.resolve();

  constructor(
    private readonly url: string,
    private readonly token: string,
    private readonly reconnectMs = RECONNECT_MS,
  ) {
    super();
  }

  start(): void {
    const socket = new WebSocket(this.url, { handshakeTimeout: 10_000, maxPayload: 256 * 1024 * 1024 });
    this.socket = socket;
    socket.on('message', (raw) => {
      try {
        this.receive(socket, JSON.parse(String(raw)));
      } catch (error) {
        log.warn('Ignored a message from Home Assistant', error);
      }
    });
    socket.on('error', (error) => log.warn('Home Assistant connection failed', error));
    socket.on('close', () => {
      clearInterval(this.pingTimer);
      this.watchId = undefined;
      for (const [id, request] of this.pending) {
        clearTimeout(request.timer);
        this.pending.delete(id);
        request.reject(new Error('Lost the connection to Home Assistant'));
      }
      if (this.connected) {
        this.connected = false;
        log.warn('Disconnected from Home Assistant');
        this.emit('connected', false);
      }
      if (!this.stopped) this.reconnectTimer = setTimeout(() => this.start(), this.reconnectMs);
    });
  }

  stop(): void {
    this.stopped = true;
    clearTimeout(this.reconnectTimer);
    this.socket?.close();
  }

  private receive(socket: WebSocket, message: Record<string, any>): void {
    switch (message.type) {
      case 'auth_required':
        socket.send(JSON.stringify({ type: 'auth', access_token: this.token }));
        return;
      case 'auth_invalid':
        log.error('Home Assistant refused the access token', message.message);
        return;
      case 'auth_ok':
        this.connected = true;
        log.info('Connected to Home Assistant');
        this.pingTimer = setInterval(() => {
          // A half-open connection never closes by itself.
          this.call({ type: 'ping' }).catch(() => socket.terminate());
        }, PING_MS);
        void this.subscribe();
        this.emit('connected', true);
        return;
      case 'event':
        if (message.id === this.watchId) this.applyEvent(message.event);
        return;
    }
    const request = this.pending.get(message.id);
    if (!request) return;
    this.pending.delete(message.id);
    clearTimeout(request.timer);
    if (message.type === 'pong' || message.success) request.resolve(message.result);
    else request.reject(new Error(message.error?.message ?? 'Home Assistant refused the request'));
  }

  call<T = unknown>(command: { type: string; [key: string]: unknown }): Promise<T> {
    return this.send<T>(this.nextId++, command);
  }

  private send<T>(id: number, command: { type: string; [key: string]: unknown }): Promise<T> {
    if (!this.connected || this.socket?.readyState !== WebSocket.OPEN) {
      return Promise.reject(new Error('Not connected to Home Assistant'));
    }
    return new Promise<T>((resolve, reject) => {
      const timer = setTimeout(() => {
        this.pending.delete(id);
        reject(new Error('Home Assistant did not answer in time'));
      }, REQUEST_TIMEOUT_MS);
      this.pending.set(id, { resolve: resolve as (r: unknown) => void, reject, timer });
      this.socket!.send(JSON.stringify({ id, ...command }));
    });
  }

  /** Follow exactly these entities. `states` holds their latest values. */
  watch(entityIds: string[]): void {
    const next = [...new Set(entityIds)].sort();
    if (next.join() === this.watched.join()) return;
    this.watched = next;
    for (const id of this.states.keys()) if (!next.includes(id)) this.states.delete(id);
    void this.subscribe();
  }

  /** One at a time, so quick changes cannot leave a second subscription behind. */
  private subscribe(): Promise<void> {
    this.subscribing = this.subscribing.then(() => this.resubscribe());
    return this.subscribing;
  }

  private async resubscribe(): Promise<void> {
    if (!this.connected) return;
    const previous = this.watchId;
    this.watchId = undefined;
    try {
      // Its events are ignored from here on, so a slow answer must not hold up the new subscription.
      if (previous !== undefined) this.call({ type: 'unsubscribe_events', subscription: previous }).catch(() => {});
      // An empty list would subscribe to every entity in the house.
      if (this.watched.length === 0) return;
      // The first event can arrive together with the result, so the id is known beforehand.
      const id = this.nextId++;
      this.watchId = id;
      await this.send(id, { type: 'subscribe_entities', entity_ids: this.watched });
    } catch (error) {
      log.warn('Could not follow the sensors', error);
      this.watchId = undefined;
      if (this.connected) setTimeout(() => void this.subscribe(), this.reconnectMs);
    }
  }

  private applyEvent(event: EntitiesEvent): void {
    const changed: Record<string, EntityState> = {};
    for (const [id, value] of Object.entries(event.a ?? {})) {
      changed[id] = { ...pickAttributes(value.a ?? {}), state: value.s ?? 'unknown' };
    }
    for (const [id, diff] of Object.entries(event.c ?? {})) {
      const plus = diff['+'] ?? {};
      const before = changed[id] ?? this.states.get(id) ?? { state: 'unknown' };
      changed[id] = { ...before, ...pickAttributes(plus.a ?? {}), state: plus.s ?? before.state };
    }
    for (const id of event.r ?? []) changed[id] = { state: 'unavailable' };
    for (const [id, state] of Object.entries(changed)) this.states.set(id, state);
    if (Object.keys(changed).length > 0) this.emit('states', changed);
  }

  callService(domain: string, service: string, entityId: string, data: Record<string, unknown> = {}): Promise<unknown> {
    return this.call({ type: 'call_service', domain, service, service_data: data, target: { entity_id: entityId } });
  }

  listDevices = () => this.call<HaDevice[]>({ type: 'config/device_registry/list' });
  listEntities = () => this.call<HaEntity[]>({ type: 'config/entity_registry/list' });
  listAreas = () => this.call<HaArea[]>({ type: 'config/area_registry/list' });
}
