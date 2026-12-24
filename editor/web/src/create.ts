import type { Floor, Pt, ZoneType } from '../../shared/plan';
import * as ops from './ops';
import { editFloor, planStore } from './planStore';
import { newId } from './store';
import { select, selectMany, uiStore } from './ui';

/** Actions that add something to the floor and select it. */

export const createRoom = (floor: Floor, points: Pt[]): void => {
  const id = newId();
  editFloor(floor.id, (f) => ({
    ...f,
    rooms: [...f.rooms, { id, name: `Room ${f.rooms.length + 1}`, points, material: 'none', doors: [], areaId: null, offDelay: null, hold: null }],
  }));
  select('room', id);
};

export const createZone = (floor: Floor, type: ZoneType, points: Pt[]): void => {
  const id = newId();
  const name = `${ops.zoneTypeLabel(type)} ${floor.zones.filter((z) => z.type === type).length + 1}`;
  editFloor(floor.id, (f) => ({
    ...f,
    zones: [...f.zones, { id, name, type, points, areaId: null, offDelay: null, sensorIds: null }],
  }));
  select('zone', id);
};

export const placeSensor = (floor: Floor, sensorId: string, at: Pt, reach: number): void => {
  // Undo can bring a sensor back while it is being placed again.
  if (planStore.get().plan?.floors.some((f) => f.sensors.some((s) => s.id === sensorId))) return select('sensor', sensorId);
  const pose = ops.mountSensor(floor.rooms, at, reach) ?? { x: at.x, y: at.y, rotation: 0 };
  editFloor(floor.id, (f) => ({ ...f, sensors: [...f.sensors, { id: sensorId, ...pose, settings: {} }] }));
  select('sensor', sensorId);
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
  const next = ops.placeDoor(floor, { id, width: 800, style: 'single', swing: 'in', hinge: 'left', stairs: null }, at, reach);
  if (!next) return false;
  editFloor(floor.id, () => next);
  select('door', id);
  return true;
};

export const duplicateFurniture = (floor: Floor, ids: readonly string[]): void => {
  const copies = floor.furniture.filter((f) => ids.includes(f.id)).map((f) => ({ ...f, id: newId(), x: f.x + 200, y: f.y + 200 }));
  if (copies.length === 0) return;
  editFloor(floor.id, (f) => ({ ...f, furniture: [...f.furniture, ...copies] }));
  selectMany('furniture', copies.map((f) => f.id));
};
