import { useMemo } from 'react';
import { SHARED_SETTINGS, type Delays, type Floor, type PlacedSensor, type Plan, type Pt, type Room, type Zone } from '../../shared/plan';
import { planStore } from './planStore';

export interface Change {
  kind: 'floor' | 'room' | 'zone' | 'exclusion' | 'sensor';
  id: string;
  /** Null for a sensor: its name is in Home Assistant. */
  name: string | null;
  what: 'add' | 'change' | 'remove';
  /** What is different, in words. */
  how: string[];
}

const corners = (points: Pt[]): string => points.map((p) => `${p.x},${p.y}`).join();

type Aspects = Record<string, unknown>;

const roomAspects = (room: Room, floor: Floor, delays: Delays): Aspects => ({
  name: room.name,
  shape: corners(room.points),
  doors: room.doors.map((d) => `${d.segment}/${d.position}/${d.width}/${d.stairs}`).sort().join(),
  area: room.areaId,
  delay: room.offDelay ?? delays.offDelay,
  'sitting still': room.hold ?? delays.hold,
  floor: floor.id,
});
const zoneAspects = (zone: Zone, floor: Floor, delays: Delays): Aspects => ({
  name: zone.name,
  shape: corners(zone.points),
  floor: floor.id,
  ...(zone.type === 'regular' ? { area: zone.areaId, delay: zone.offDelay ?? delays.offDelay } : { sensors: zone.sensorIds?.toSorted().join() ?? null }),
});
const sensorAspects = (sensor: PlacedSensor, floor: Floor, plan: Plan): Aspects => ({
  place: `${sensor.x},${sensor.y}`,
  direction: sensor.rotation,
  floor: floor.id,
  settings: JSON.stringify(SHARED_SETTINGS.map((key) => sensor.settings[key] ?? plan.settings[key] ?? null)),
});

interface Item {
  kind: Change['kind'];
  id: string;
  name: string | null;
  aspects: Aspects;
}

/** Everything in a plan that matters to Home Assistant. Furniture and floor covering do not. */
const itemsOf = (plan: Plan): Map<string, Item> => {
  const items: Item[] = plan.floors.flatMap((f) => [
    // A floor without rooms or zones has no entities.
    ...(f.rooms.length > 0 || f.zones.some((z) => z.type === 'regular') ? [{ kind: 'floor', id: f.id, name: f.name, aspects: { name: f.name } } as Item] : []),
    ...f.rooms.map((r): Item => ({ kind: 'room', id: r.id, name: r.name, aspects: roomAspects(r, f, plan.delays) })),
    ...f.zones.map((z): Item => ({ kind: z.type === 'regular' ? 'zone' : 'exclusion', id: z.id, name: z.name, aspects: zoneAspects(z, f, plan.delays) })),
    ...f.sensors.map((s): Item => ({ kind: 'sensor', id: s.id, name: null, aspects: sensorAspects(s, f, plan) })),
  ]);
  return new Map(items.map((item) => [`${item.kind}/${item.id}`, item]));
};

/** What Apply would change. */
export const changesBetween = (applied: Plan, plan: Plan): Change[] => {
  const before = itemsOf(applied);
  const after = itemsOf(plan);
  const changes: Change[] = [];
  for (const [key, { kind, id, name, aspects }] of after) {
    const old = before.get(key);
    const how = old ? Object.keys(aspects).filter((a) => aspects[a] !== old.aspects[a]) : [];
    if (!old || how.length > 0) changes.push({ kind, id, name, what: old ? 'change' : 'add', how });
  }
  for (const [key, { kind, id, name }] of before) {
    if (!after.has(key)) changes.push({ kind, id, name, what: 'remove', how: [] });
  }
  return changes;
};

export const useChanges = (): Change[] => {
  const plan = planStore.use((s) => s.plan);
  const applied = planStore.use((s) => s.applied);
  return useMemo(() => (plan && applied && plan !== applied ? changesBetween(applied, plan) : []), [plan, applied]);
};
