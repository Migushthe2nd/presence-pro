import type { EntityState, SensorInfo, ServerMessage } from '../../shared/protocol';
import type { PlacedSensor, Pt } from '../../shared/plan';
import { toFloor } from '../../shared/geometry';
import { appUrl } from './api';
import { createStore } from './store';

export interface LiveState {
  /** Connection to the Presence Pro server. */
  online: boolean;
  /** Connection from the server to Home Assistant. */
  connected: boolean;
  /** Null until the first answer. */
  sensors: SensorInfo[] | null;
  states: Record<string, EntityState>;
}

export const liveStore = createStore<LiveState>({ online: false, connected: false, sensors: null, states: {} });

export const connectLive = (): void => {
  const url = appUrl('api/live');
  url.protocol = url.protocol === 'https:' ? 'wss:' : 'ws:';
  const socket = new WebSocket(url);
  socket.onmessage = ({ data }) => {
    const message = JSON.parse(data as string) as ServerMessage;
    if (message.type === 'init') {
      liveStore.set({ online: true, connected: message.connected, sensors: message.sensors, states: message.states });
    } else if (message.type === 'states') {
      liveStore.set({ states: { ...liveStore.get().states, ...message.states } });
    } else {
      liveStore.set({ connected: message.connected });
    }
  };
  socket.onclose = () => {
    liveStore.set({ online: false });
    setTimeout(connectLive, 2000);
  };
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

/** No live values: the sensor is gone, or the connection to it, Home Assistant or the app is. */
export const isOffline = (live: LiveState, info: SensorInfo | undefined): boolean =>
  !live.online || !live.connected || !info || isMissing(live.states[info.entities.presence ?? info.entities.target1X]);

/** Without this entity nobody can tell how the sensor turns its coordinates, so zones could end up rotated. */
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

export interface Person {
  key: string;
  sensorId: string;
  target: number;
  at: Pt;
}

/** People a sensor reports right now, on the floor. `read` gives the state per entity, live or from the past. */
export const peopleOf = (
  sensor: PlacedSensor,
  info: SensorInfo,
  angle: number,
  read: (entityId: string) => EntityState | undefined,
): Person[] => {
  const people: Person[] = [];
  for (let i = 1; i <= info.targets; i++) {
    const { [`target${i}X`]: idX, [`target${i}Y`]: idY, [`target${i}Active`]: idActive } = info.entities;
    const x = idX ? lengthMm(read(idX)) : null;
    const y = idY ? lengthMm(read(idY)) : null;
    // The firmware reports 0, 0 for "nobody".
    if (x === null || y === null || (x === 0 && y === 0) || (idActive && read(idActive)?.state === 'off')) continue;
    people.push({ key: `${sensor.id}-${i}`, sensorId: sensor.id, target: i, at: toFloor(sensor, angle, { x, y }) });
  }
  return people;
};

/** Everyone on a floor right now, by all sensors that are online. */
export const peopleNow = (sensors: PlacedSensor[], live: LiveState): Person[] =>
  sensors.flatMap((sensor) => {
    const info = live.sensors?.find((i) => i.id === sensor.id);
    const angle = info ? angleOf(live.states, info) : null;
    return !info || angle === null || isOffline(live, info) ? [] : peopleOf(sensor, info, angle, (id) => live.states[id]);
  });
