import type { Floor, Plan } from './plan';

export interface SensorSetting {
  key: string;
  label: string;
  group: string;
  control: 'number' | 'switch' | 'select' | 'light' | 'button';
  description: string | null;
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
  /** Key to entity id, enabled entities only. */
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

/** Someone on the applied plan, put together from all sensors. */
export interface LivePerson {
  id: string;
  floor: string;
  x: number;
  y: number;
  room: string | null;
  zones: string[];
  sensors: string[];
  /** No sensor sees them right now, but they were not seen leaving either. */
  waits: boolean;
}

export interface Tracking {
  people: LivePerson[];
  /** Readings that turned out to be someone elsewhere, seen through a wall. */
  ghosts: Array<{ floor: string; sensor: string; x: number; y: number }>;
  /** People per floor, room and zone, or null when no sensor can tell. */
  areas: Record<string, number | null>;
}

export type ServerMessage =
  | { type: 'init'; sensors: SensorInfo[]; states: Record<string, EntityState>; live: Tracking; entities: Record<string, string> }
  | { type: 'states'; states: Record<string, EntityState | null> }
  | ({ type: 'live' } & Tracking)
  | { type: 'applied'; plan: Plan }
  | { type: 'stopped' };

export interface PlanResponse {
  /** The plan in the editor. */
  plan: Plan;
  /** The plan Home Assistant uses since the last Apply. */
  applied: Plan;
  revision: number;
}

/** A room of the Everything Presence Zone Configurator, as a floor of its own. */
export interface ImportedRoom {
  floor: Floor;
  /** Offline: its zones could not be read. Ceiling: its sensor cannot be used. */
  problem: 'offline' | 'ceiling' | null;
}

/** Entity id to [seconds since epoch, state] pairs, oldest first. */
export type HistoryResponse = Record<string, Array<[number, string]>>;
