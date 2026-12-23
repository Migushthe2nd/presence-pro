import type { Plan, Pt } from './plan';

export interface SensorSetting {
  key: string;
  label: string;
  group: string;
  control: 'number' | 'switch' | 'select' | 'light' | 'button';
  description?: string;
}

/** An Everything Presence sensor (or compatible ESPHome device) found in Home Assistant. */
export interface SensorInfo {
  id: string;
  name: string;
  area: string | null;
  model: string;
  firmware: string | null;
  fovDeg: number;
  maxRangeMm: number;
  targets: number;
  /** Profile key to entity id, enabled entities only. */
  entities: Record<string, string>;
  /** Keys that exist on the device but are disabled in Home Assistant. */
  disabled: string[];
  settings: SensorSetting[];
}

export interface EntityState {
  state: string;
  unit?: string;
  min?: number;
  max?: number;
  step?: number;
  options?: string[];
}

export type ServerMessage =
  | { type: 'init'; connected: boolean; sensors: SensorInfo[]; states: Record<string, EntityState> }
  | { type: 'states'; states: Record<string, EntityState> }
  | { type: 'connected'; connected: boolean };

export interface PlanResponse {
  plan: Plan;
  revision: number;
}

export interface ApplyRequest {
  /** Slot key to zone text; empty clears the slot. */
  zones: Record<string, string>;
  /** Slot key to zone name, to rename the zone's entities. Null restores the default name. */
  names?: Record<string, string | null>;
}

export interface ApplyResponse {
  results: Array<{ key: string; ok: boolean; error?: string }>;
  renameErrors: string[];
}

/** Rooms from the Everything Presence Zone Configurator, as stored there (read only). */
export interface LegacyRoom {
  name: string;
  deviceId: string | null;
  points: Pt[];
  material: string;
  placement: { x: number; y: number; rotation: number } | null;
  furniture: Array<{ typeId: string; x: number; y: number; width: number; depth: number; rotation: number }>;
  doors: Array<{ segment: number; position: number; width: number; style: string; swing: string; hinge: string }>;
  /** Zone names, for example { "Zone 1": "Desk" }. */
  labels: Record<string, string>;
}

/** Entity id to [seconds since epoch, state] pairs, oldest first. */
export type HistoryResponse = Record<string, Array<[number, string]>>;
