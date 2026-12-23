import type { EntityState, LivePerson, SensorInfo, SensorSetting, ServerMessage, Tracking } from '../../shared/protocol';
import type { PlacedSensor, Pt } from '../../shared/plan';
import { toFloor } from '../../shared/geometry';
import { api } from './api';
import { refreshPlan, setApplied } from './planStore';
import { createStore } from './store';

export interface LiveState {
  /** Whether live values come in. */
  online: boolean;
  error: string | null;
  /** Null until the first answer. */
  sensors: SensorInfo[] | null;
  states: Record<string, EntityState>;
  tracking: Tracking;
  /** Entity ids of rooms and zones: "<id>-occupancy" and "<id>-people". */
  entities: Record<string, string>;
}

const RETRY_MS = 3000;
const NOBODY: Tracking = { people: [], ghosts: [], areas: {} };

export const liveStore = createStore<LiveState>({ online: false, error: null, sensors: null, states: {}, tracking: NOBODY, entities: {} });

const receive = (message: ServerMessage): void => {
  switch (message.type) {
    case 'init':
      return liveStore.set({ online: true, error: null, sensors: message.sensors, states: message.states, tracking: message.live, entities: message.entities });
    case 'states': {
      const states = { ...liveStore.get().states };
      for (const [id, state] of Object.entries(message.states)) {
        if (state) states[id] = state;
        else delete states[id];
      }
      return liveStore.set({ states });
    }
    case 'live':
      return liveStore.set({ tracking: message });
    case 'applied':
      setApplied(message.plan);
      // Another window did that, and most likely changed the plan as well.
      return void refreshPlan().catch(() => {});
    case 'stopped':
      liveStore.set({ online: false });
      return void subscribe();
  }
};

let attempt = 0;

/** Home Assistant can subscribe again by itself, but gives up when this integration is not up yet after a restart. */
const subscribe = async (): Promise<void> => {
  const mine = ++attempt;
  try {
    await api.subscribe((message) => mine === attempt && receive(message));
    await refreshPlan();
  } catch (error) {
    if (mine !== attempt) return;
    liveStore.set({ online: false, error: (error as Error).message });
    setTimeout(() => mine === attempt && void subscribe(), RETRY_MS);
  }
};

export const connectLive = async (): Promise<void> => {
  await api.onConnection('disconnected', () => {
    attempt++;
    liveStore.set({ online: false, error: null });
  });
  await api.onConnection('ready', () => void subscribe());
  await subscribe();
};

export const useEntity = (id: string | undefined): EntityState | undefined => liveStore.use((s) => (id ? s.states[id] : undefined));

export const useSensorInfo = (id: string | null): SensorInfo | undefined => liveStore.use((s) => s.sensors?.find((x) => x.id === id));

const MM: Record<string, number> = { mm: 1, cm: 10, m: 1000, in: 25.4, ft: 304.8, yd: 914.4 };

/** Length in millimetres, whatever unit the user chose for the entity in Home Assistant. */
export const lengthMm = (entity: EntityState | undefined): number | null => {
  const value = Number(entity?.state);
  return entity && entity.state !== '' && Number.isFinite(value) ? value * (MM[entity.unit ?? 'mm'] ?? 1) : null;
};

export const isMissing = (entity: EntityState | undefined): boolean => !entity || entity.state === 'unavailable';

/** No live values: the sensor is gone, or the connection to it or to Home Assistant is. */
export const isOffline = (live: LiveState, info: SensorInfo | undefined): boolean =>
  !live.online || !info || isMissing(live.states[info.entities.presence ?? info.entities.target1X]);

/** Without this entity nobody can tell how the sensor turns its coordinates, so people could end up in the wrong place. */
export const lacksAngle = (info: SensorInfo): boolean => info.disabled.includes('installationAngle');

/** The installation angle set on the sensor, or null when it is not known. */
export const angleOf = (states: Record<string, EntityState>, info: SensorInfo): number | null => {
  const id = info.entities.installationAngle;
  if (!id) return lacksAngle(info) ? null : 0;
  const value = Number(states[id]?.state);
  return states[id] && Number.isFinite(value) ? value : null;
};

export const rangeMm = (states: Record<string, EntityState>, info: SensorInfo): number =>
  lengthMm(states[info.entities.maxDistance]) || info.maxRangeMm;

/** Slower than this, someone who walks is too far away again by the next position. */
const SLOWEST_S = 0.6;

/** The settings with which a sensor sends too little to follow people. All others can differ per sensor. */
export const settingsToFix = (states: Record<string, EntityState>, info: SensorInfo): Array<{ setting: SensorSetting; value: string; why: string }> => {
  const stateOf = (key: string): EntityState | undefined => states[info.entities[key]];
  const fix = (key: string, best: RegExp, why: string) => {
    const setting = info.settings.find((s) => s.key === key);
    const value = stateOf(key)?.options?.find((o) => best.test(o));
    return setting && value ? [{ setting, value, why }] : [];
  };
  // "Every 5 updates" and "Slow (0.4s)".
  const skipped = Number(/\d+/.exec(stateOf('targetUpdateRate')?.state ?? '')?.[0] ?? 1);
  const speed = Number(/[\d.]+(?=s)/.exec(stateOf('updateSpeed')?.state ?? '')?.[0] ?? 0.3);
  return [
    ...(stateOf('trackingBehaviour')?.state === 'None' ? fix('trackingBehaviour', /position/i, 'It does not send positions, so Presence Pro sees nobody here.') : []),
    ...(skipped * speed > SLOWEST_S ? fix('targetUpdateRate', /^every update$/i, 'It sends positions too slowly to follow someone who walks.') : []),
  ];
};

/** One target of one sensor. Two sensors that see the same person give two of these. */
export interface Target {
  key: string;
  sensorId: string;
  at: Pt;
}

/** What a sensor reports, on the floor. `read` gives the state per entity, live or from the past. */
export const targetsOf = (
  sensor: PlacedSensor,
  info: SensorInfo,
  angle: number,
  read: (entityId: string) => EntityState | undefined,
): Target[] => {
  const found: Target[] = [];
  for (let i = 1; i <= info.targets; i++) {
    const { [`target${i}X`]: idX, [`target${i}Y`]: idY } = info.entities;
    const x = idX ? lengthMm(read(idX)) : null;
    const y = idY ? lengthMm(read(idY)) : null;
    // The firmware reports 0, 0 for "nobody".
    if (x === null || y === null || (x === 0 && y === 0)) continue;
    found.push({ key: `${sensor.id}-${i}`, sensorId: sensor.id, at: toFloor(sensor, angle, { x, y }) });
  }
  return found;
};

/** What all sensors on a floor that are online report right now. */
export const targetsNow = (sensors: PlacedSensor[], live: LiveState): Target[] =>
  sensors.flatMap((sensor) => {
    const info = live.sensors?.find((i) => i.id === sensor.id);
    const angle = info ? angleOf(live.states, info) : null;
    return !info || angle === null || isOffline(live, info) ? [] : targetsOf(sensor, info, angle, (id) => live.states[id]);
  });

export const peopleOn = (live: LiveState, floorId: string): LivePerson[] =>
  live.online ? live.tracking.people.filter((p) => p.floor === floorId) : [];
