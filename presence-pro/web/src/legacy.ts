import { bounds } from '../../shared/geometry';
import { DOOR_STYLES, type Floor, type Pt } from '../../shared/plan';
import type { LegacyRoom } from '../../shared/protocol';
import { newId } from './store';

const GAP_MM = 1000;

/**
 * Put rooms from the old Zone Configurator on one floor, side by side. Each had its own coordinates,
 * so how they fit together is for the user to say: dragging a room moves everything in it.
 * Zones are not in here; they are read from the sensors.
 */
export const addLegacyRooms = (floor: Floor, rooms: LegacyRoom[], placedElsewhere: Set<string>): Floor => {
  const next: Floor = {
    ...floor,
    rooms: [...floor.rooms],
    furniture: [...floor.furniture],
    sensors: [...floor.sensors],
  };
  const taken = new Set([...placedElsewhere, ...floor.sensors.map((s) => s.id)]);
  let right = floor.rooms.length > 0 ? bounds(floor.rooms.flatMap((r) => r.points)).maxX + GAP_MM : 0;
  const top = floor.rooms.length > 0 ? bounds(floor.rooms.flatMap((r) => r.points)).minY : 0;

  for (const room of rooms) {
    const box = bounds(room.points);
    const offset = { x: right - box.minX, y: top - box.minY };
    const move = (p: Pt): Pt => ({ x: p.x + offset.x, y: p.y + offset.y });
    right += box.maxX - box.minX + GAP_MM;

    next.rooms.push({
      id: newId(),
      name: room.name,
      points: room.points.map(move),
      material: room.material,
      doors: room.doors
        .filter((d) => Number.isInteger(d.segment) && d.segment >= 0 && d.segment < room.points.length)
        .map((d) => ({
          id: newId(),
          segment: d.segment,
          position: Math.min(1, Math.max(0, d.position)),
          width: d.width,
          style: DOOR_STYLES.find((s) => s === d.style) ?? 'single',
          swing: d.swing === 'out' ? 'out' : 'in',
          hinge: d.hinge === 'right' ? 'right' : 'left',
        })),
    });
    next.furniture.push(
      ...room.furniture.map((f) => ({
        id: newId(),
        typeId: f.typeId,
        ...move(f),
        width: f.width,
        depth: f.depth,
        rotation: f.rotation,
        mirrored: false,
      })),
    );
    if (room.deviceId && room.placement && !taken.has(room.deviceId)) {
      taken.add(room.deviceId);
      next.sensors.push({ id: room.deviceId, ...move(room.placement), rotation: room.placement.rotation, zonesFollow: false, applied: {} });
    }
  }
  return next;
};
