import type { Floor, Pt, ZoneType } from '../../shared/plan';
import type { SensorInfo } from '../../shared/protocol';
import { decodeZone, encodeZone, parseSlotKey, textToFloor } from '../../shared/zones';
import { angleOf, liveStore, rangeMm } from './liveStore';
import * as ops from './ops';
import { editFloor, planStore } from './planStore';
import { newId } from './store';
import { notify, select, uiStore } from './ui';

/** Actions that add something to the floor and select it. */

export const createRoom = (floor: Floor, points: Pt[]): void => {
  const id = newId();
  editFloor(floor.id, (f) => ({
    ...f,
    rooms: [...f.rooms, { id, name: `Room ${f.rooms.length + 1}`, points, material: 'none', doors: [] }],
  }));
  select('room', id);
};

export const createZone = (floor: Floor, type: ZoneType, points: Pt[]): void => {
  const id = newId();
  const { sensors, states } = liveStore.get();
  const best = ops.bestSensor(floor, sensors ?? [], points, type, (info) => rangeMm(states, info));
  const count = floor.zones.filter((z) => z.type === type).length + 1;
  editFloor(floor.id, (f) => ({
    ...f,
    zones: [
      ...f.zones,
      {
        id,
        name: `${ops.zoneTypeLabel(type)} ${best?.slot ?? count}`,
        type,
        points,
        sensorId: best?.sensorId ?? null,
        slot: best?.slot ?? null,
      },
    ],
  }));
  select('zone', id);
  if (!best) notify('No sensor sees this area with a free slot, so the zone is a draft. Choose a sensor in the panel.', true);
};

/** Add the zones that are on a sensor but not in the plan. Returns how many were added. */
export const pullZones = (
  floor: Floor,
  sensorId: string,
  info: SensorInfo,
  labels: Record<string, string> = {},
  only?: string[],
): { floor: Floor; added: number } => {
  const sensor = floor.sensors.find((s) => s.id === sensorId);
  const { states } = liveStore.get();
  const angle = angleOf(states, info);
  if (!sensor || angle === null) return { floor, added: 0 };
  const applied: Record<string, string> = { ...sensor.applied };
  let zones = floor.zones;
  let added = 0;
  for (const [key, entityId] of Object.entries(info.entities)) {
    const slot = parseSlotKey(key);
    if (!slot || (only && !only.includes(key))) continue;
    const text = encodeZone(decodeZone(states[entityId]?.state));
    applied[key] = text;
    const existing = zones.find((z) => z.sensorId === sensorId && z.type === slot.type && z.slot === slot.slot);
    const points = textToFloor(text, sensor, angle);
    if (existing) {
      // Take over the sensor's shape, or drop the zone when the sensor no longer has it.
      zones = points.length > 0 ? zones.map((z) => (z === existing ? { ...z, points } : z)) : zones.filter((z) => z !== existing);
      added++;
    } else if (points.length > 0) {
      const name = `${ops.zoneTypeLabel(slot.type)} ${slot.slot}`;
      zones = [...zones, { id: newId(), name: labels[name] || name, type: slot.type, points, sensorId, slot: slot.slot }];
      added++;
    }
  }
  return { floor: { ...ops.updateSensor(floor, sensorId, { applied }), zones }, added };
};

export const placeSensor = (floor: Floor, sensorId: string, at: Pt, reach: number): void => {
  const { sensors, states } = liveStore.get();
  // Undo can bring a sensor back while it is being placed again.
  if (planStore.get().plan?.floors.some((f) => f.sensors.some((s) => s.id === sensorId))) return select('sensor', sensorId);
  const info = sensors?.find((s) => s.id === sensorId);
  const pose = ops.mountSensor(floor.rooms, at, reach) ?? { x: at.x, y: at.y, rotation: 0 };
  // Its zones are only as well placed as this first click, so they follow while the position is fine-tuned.
  const placed: Floor = { ...floor, sensors: [...floor.sensors, { id: sensorId, ...pose, zonesFollow: true, applied: {} }] };
  const offline = !info || angleOf(states, info) === null;
  const { floor: next, added } = info && !offline ? pullZones(placed, sensorId, info) : { floor: placed, added: 0 };
  editFloor(floor.id, () => next);
  select('sensor', sensorId);
  if (offline) notify('The zones on this sensor cannot be read right now. Load them later from its panel.', true);
  else if (added > 0) notify(`Loaded ${added} zone${added === 1 ? '' : 's'} from the sensor.`);
};

export const createFurniture = (floor: Floor, typeId: string, size: { width: number; depth: number }, at: Pt): void => {
  const id = newId();
  const grid = uiStore.get().snap ? 50 : 1;
  const [x, y] = [at.x, at.y].map((v) => Math.round(v / grid) * grid);
  editFloor(floor.id, (f) => ({
    ...f,
    furniture: [...f.furniture, { id, typeId, x, y, ...size, rotation: 0, mirrored: false }],
  }));
  select('furniture', id);
};

export const createDoor = (floor: Floor, at: Pt, reach: number): boolean => {
  const id = newId();
  const next = ops.placeDoor(floor, { id, width: 800, style: 'single', swing: 'in', hinge: 'left' }, at, reach);
  if (!next) return false;
  editFloor(floor.id, () => next);
  select('door', id);
  return true;
};

export const duplicateFurniture = (floor: Floor, id: string): void => {
  const source = floor.furniture.find((f) => f.id === id);
  if (!source) return;
  const copy = { ...source, id: newId(), x: source.x + 200, y: source.y + 200 };
  editFloor(floor.id, (f) => ({ ...f, furniture: [...f.furniture, copy] }));
  select('furniture', copy.id);
};
