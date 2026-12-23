import fs from 'fs';
import path from 'path';
import type { LegacyRoom } from '../shared/protocol';
import { log } from './log';

const readJson = (file: string): unknown => {
  try {
    return JSON.parse(fs.readFileSync(file, 'utf8'));
  } catch {
    return undefined;
  }
};

const n = (value: unknown, fallback = 0): number => (typeof value === 'number' && Number.isFinite(value) ? value : fallback);
const s = (value: unknown, fallback = ''): string => (typeof value === 'string' ? value : fallback);
const items = (value: unknown): Array<Record<string, unknown>> =>
  Array.isArray(value) ? value.filter((v) => v !== null && typeof v === 'object') : [];

/** Rooms drawn in the Everything Presence Zone Configurator. Only reads its files, never writes them. */
export const readLegacyRooms = (dir: string): LegacyRoom[] => {
  const rooms = readJson(path.join(dir, 'rooms.json'));
  if (rooms === undefined) return [];
  return items(rooms).flatMap((room): LegacyRoom[] => {
    const shell = room.roomShell as { points?: unknown } | undefined;
    const points = items(shell?.points).map((p) => ({ x: n(p.x), y: n(p.y) }));
    if (points.length < 3) {
      log.warn('Skipped a room without an outline in the old configurator', s(room.name));
      return [];
    }
    const deviceId = /^[\w-]+$/.test(s(room.deviceId)) ? s(room.deviceId) : null;
    const mapping = deviceId ? (readJson(path.join(dir, 'devices', `${deviceId}.json`)) as Record<string, unknown>) : undefined;
    const labels = (mapping?.zoneLabels ?? {}) as Record<string, unknown>;
    const placement = room.devicePlacement as Record<string, unknown> | undefined;
    return [
      {
        name: s(room.name, 'Room'),
        deviceId,
        points,
        material: room.roomShellFillMode === 'material' ? s(room.floorMaterial, 'none') : 'none',
        placement:
          deviceId && placement ? { x: n(placement.x), y: n(placement.y), rotation: n(placement.rotationDeg) } : null,
        furniture: items(room.furniture).map((f) => ({
          typeId: s(f.typeId),
          x: n(f.x),
          y: n(f.y),
          width: n(f.width, 500),
          depth: n(f.depth, 500),
          rotation: n(f.rotationDeg),
        })),
        doors: items(room.doors).map((d) => ({
          segment: n(d.segmentIndex),
          position: n(d.positionOnSegment, 0.5),
          width: n(d.widthMm, 800),
          style: s(d.style, 'single'),
          swing: s(d.swingDirection, 'in'),
          hinge: s(d.swingSide, 'left'),
        })),
        labels: Object.fromEntries(
          Object.entries(labels).filter((entry): entry is [string, string] => typeof entry[1] === 'string'),
        ),
      },
    ];
  });
};
