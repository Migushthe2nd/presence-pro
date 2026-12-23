import { useMemo } from 'react';
import type { Floor, PlacedSensor, Plan } from '../../shared/plan';
import type { ApplyResponse, SensorInfo } from '../../shared/protocol';
import { decodeZone, diffSensor, encodeZone, parseSlotKey, slotKey, type SlotDiff } from '../../shared/zones';
import { api } from './api';
import { angleOf, isMissing, isOffline, lacksAngle, liveStore, type LiveState } from './liveStore';
import { planStore, recordApplied } from './planStore';

export interface SensorSync {
  floor: Floor;
  sensor: PlacedSensor;
  info: SensorInfo | undefined;
  /** Why nothing can be compared or sent right now. */
  problem: 'offline' | 'angle' | null;
  /** Slots that differ from the plan. */
  open: SlotDiff[];
  /** Slots used by the plan or still filled on the sensor, without an enabled entity to change them. */
  blocked: string[];
  /** The sensor still uses rectangular zones and ignores polygons until these are applied. */
  polygonsOff: boolean;
}

const slotEntities = (info: SensorInfo): Array<[string, string]> => Object.entries(info.entities).filter(([key]) => parseSlotKey(key));

export const syncOf = (plan: Plan, live: LiveState): SensorSync[] =>
  plan.floors.flatMap((floor) =>
    floor.sensors.map((sensor): SensorSync => {
      const info = live.sensors?.find((s) => s.id === sensor.id);
      const used = [
        ...floor.zones.filter((z) => z.sensorId === sensor.id && z.slot !== null).map((z) => slotKey(z.type, z.slot!)),
        ...Object.keys(sensor.applied).filter((key) => sensor.applied[key] !== ''),
      ];
      const blocked = info ? [...new Set(used)].filter((key) => !info.entities[key]) : [];
      const angle = info ? angleOf(live.states, info) : null;
      if (!info || angle === null || isOffline(live, info)) {
        const problem = info && lacksAngle(info) && !isOffline(live, info) ? 'angle' : 'offline';
        return { floor, sensor, info, problem, open: [], blocked, polygonsOff: false };
      }
      const polygonsOff = live.states[info.entities.polygonZonesEnabled]?.state === 'off';
      const slots = slotEntities(info).map(([key, id]) => ({ key, state: live.states[id]?.state }));
      const open = diffSensor(sensor, floor.zones, angle, slots)
        // Written but not in use is not applied yet.
        .map((d): SlotDiff => (polygonsOff && d.status === 'synced' && d.planned !== '' ? { ...d, status: 'push' } : d))
        .filter((d) => d.status !== 'synced');
      return { floor, sensor, info, problem: null, open, blocked, polygonsOff };
    }),
  );

/** Something the user should know about, even though there is nothing to send. */
export const needsAttention = (s: SensorSync): boolean =>
  s.blocked.length > 0 || (s.problem !== null && s.floor.zones.some((z) => z.sensorId === s.sensor.id));

/** Plan against sensors, recomputed only when a zone, angle or connection changes and not on every step someone takes. */
export const useSync = (): SensorSync[] => {
  const plan = planStore.use((s) => s.plan);
  const key = liveStore.use((live) =>
    (live.sensors ?? [])
      .flatMap((info) => [
        info.id,
        isOffline(live, info),
        angleOf(live.states, info),
        live.states[info.entities.polygonZonesEnabled]?.state,
        info.disabled.length,
        ...slotEntities(info).map(([slot, id]) => `${slot}=${live.states[id]?.state}`),
      ])
      .join('|'),
  );
  // eslint-disable-next-line react-hooks/exhaustive-deps
  return useMemo(() => (plan ? syncOf(plan, liveStore.get()) : []), [plan, key]);
};

export const applyToSensor = async (sync: SensorSync, diffs: SlotDiff[], rename: boolean): Promise<ApplyResponse> => {
  const zones = Object.fromEntries(diffs.map((d) => [d.key, d.planned]));
  const names = rename ? Object.fromEntries(diffs.filter((d) => d.type === 'regular').map((d) => [d.key, d.zone?.name.trim() || null])) : undefined;
  const response = await api.applyZones(sync.sensor.id, { zones, names });
  const { states } = liveStore.get();
  // A zone can be on the sensor and still count as failed, when the sensor does not use polygons yet.
  const written = response.results.filter(({ key, ok }) => {
    const entity = states[sync.info?.entities[key] ?? ''];
    return ok || (!isMissing(entity) && encodeZone(decodeZone(entity.state)) === zones[key]);
  });
  recordApplied(sync.sensor.id, Object.fromEntries(written.map((r) => [r.key, zones[r.key]])));
  return response;
};
