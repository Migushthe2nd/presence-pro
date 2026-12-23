import type { Plan } from '../../shared/plan';
import type { HistoryResponse, ImportedRoom, PlanResponse, SensorInfo, SensorSetting, ServerMessage } from '../../shared/protocol';

/** The part of Home Assistant's own connection this editor uses. */
export interface Connection {
  sendMessagePromise: <T>(message: Record<string, unknown>) => Promise<T>;
  subscribeMessage: <T>(
    callback: (message: T) => void,
    message: Record<string, unknown>,
    options: { resubscribe: boolean },
  ) => Promise<() => Promise<void>>;
  addEventListener: (event: 'ready' | 'disconnected', callback: () => void) => void;
}

/** What Home Assistant hands to a panel, again on every change. */
export interface Hass {
  connection: Connection;
  themes?: { darkMode?: boolean };
  dockedSidebar?: string;
  states: Record<string, { attributes: { friendly_name?: string } }>;
}

let hass: Hass | null = null;
let connected: (connection: Connection) => void;
const connection = new Promise<Connection>((resolve) => (connected = resolve));

export const setHass = (next: Hass): void => {
  if (!hass) connected(next.connection);
  hass = next;
};

export const friendlyName = (entityId: string): string => hass?.states[entityId]?.attributes.friendly_name ?? entityId;

export class ApiError extends Error {
  constructor(
    message: string,
    readonly code: string,
  ) {
    super(message);
  }
}

const asError = (error: unknown): ApiError => {
  const { message, code } = (error ?? {}) as { message?: string; code?: string };
  // Home Assistant answers before all integrations have started.
  if (code === 'unknown_command' || code === 'not_found') return new ApiError('Presence Pro is not running yet', code);
  // A refused command always says why. Without a reason there was no answer at all.
  if (!message || typeof code !== 'string') return new ApiError('The connection to Home Assistant was lost', 'connection');
  return new ApiError(message, code);
};

const call = async <T>(type: string, data: Record<string, unknown> = {}): Promise<T> => {
  try {
    // Without waiting when possible: the last save has to be on its way before this page is gone.
    return await (hass?.connection ?? (await connection)).sendMessagePromise<T>({ type, ...data });
  } catch (error) {
    throw asError(error);
  }
};

const service = (domain: string, name: string, entityId: string, data: Record<string, unknown> = {}) =>
  call('call_service', { domain, service: name, service_data: data, target: { entity_id: entityId } });

type Rows = Record<string, Array<{ s: string; lu: number; lc?: number }>>;

export const api = {
  onConnection: async (event: 'ready' | 'disconnected', callback: () => void): Promise<void> =>
    (await connection).addEventListener(event, callback),
  /** Has to be called again after a lost connection. */
  subscribe: async (callback: (message: ServerMessage) => void): Promise<void> => {
    try {
      await (await connection).subscribeMessage(callback, { type: 'presence_pro/subscribe' }, { resubscribe: false });
    } catch (error) {
      throw asError(error);
    }
  },
  getPlan: () => call<PlanResponse>('presence_pro/plan/get'),
  savePlan: (plan: Plan, revision: number, replace = false) => call<{ revision: number }>('presence_pro/plan/save', { plan, revision, replace }),
  applyPlan: (revision: number) => call<null>('presence_pro/plan/apply', { revision }),
  importable: () => call<ImportedRoom[]>('presence_pro/import'),
  areas: () => call<Array<{ area_id: string; name: string }>>('config/area_registry/list'),
  /** Automations, scripts and the like that use an entity. */
  usedBy: async (entityId: string): Promise<string[]> => {
    const related = await call<Record<string, string[]>>('search/related', { item_type: 'entity', item_id: entityId });
    return ['automation', 'script', 'scene', 'group'].flatMap((kind) => related[kind] ?? []);
  },
  changeSetting: (info: SensorInfo, setting: SensorSetting, value: number | string | boolean) => {
    const id = info.entities[setting.key];
    switch (setting.control) {
      case 'number':
        return service('number', 'set_value', id, { value });
      case 'select':
        return service('select', 'select_option', id, { option: value });
      case 'button':
        return service('button', 'press', id);
      default:
        return service(setting.control, value ? 'turn_on' : 'turn_off', id);
    }
  },
  history: async (entities: string[], start: number, end: number): Promise<HistoryResponse> => {
    const rows = await call<Rows>('history/history_during_period', {
      start_time: new Date(start).toISOString(),
      end_time: new Date(end).toISOString(),
      entity_ids: entities,
      include_start_time_state: true,
      significant_changes_only: false,
      minimal_response: true,
      no_attributes: true,
    });
    return Object.fromEntries(Object.entries(rows).map(([id, list]) => [id, list.map((row) => [row.lc ?? row.lu, row.s])]));
  },
};
