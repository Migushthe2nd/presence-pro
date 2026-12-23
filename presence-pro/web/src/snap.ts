import type { Floor, Pt } from '../../shared/plan';
import { doorCentre } from './ops';

export interface SnapLines {
  xs: number[];
  ys: number[];
}

export interface Snapped {
  delta: Pt;
  /** Lines to draw while something is lined up. */
  x: number | null;
  y: number | null;
}

/** Corners other things can line up with, leaving out whatever is being dragged. */
export const snapLines = (floor: Floor, except: Set<string>, withZones: boolean): SnapLines => {
  const points = [
    ...floor.rooms.filter((r) => !except.has(r.id)).flatMap((r) => r.points),
    ...(withZones ? floor.zones.filter((z) => !except.has(z.id)).flatMap((z) => z.points) : []),
  ];
  return { xs: points.map((p) => p.x), ys: points.map((p) => p.y) };
};

/** Door middles, so that two halves of the same doorway line up when a room is dragged into place. */
export const doorPoints = (floor: Floor, only: (roomId: string) => boolean): Pt[] =>
  floor.rooms.filter((r) => only(r.id)).flatMap((r) => r.doors.map((d) => doorCentre(r, d)));

const nearest = (values: number[], lines: number[], reach: number): { shift: number; line: number } | null => {
  let best: { shift: number; line: number } | null = null;
  for (const value of values) {
    for (const line of lines) {
      const shift = line - value;
      if (Math.abs(shift) <= reach && (!best || Math.abs(shift) < Math.abs(best.shift))) best = { shift, line };
    }
  }
  return best;
};

const toGrid = (value: number, grid: number): number => (grid > 0 ? Math.round(value / grid) * grid - value : 0);

/**
 * Shift that lines `points` up with nearby corners, separately across and down.
 * Without a corner nearby the first point goes to the grid.
 */
export const snap = (points: Pt[], lines: SnapLines, reach: number, grid: number): Snapped => {
  const x = nearest(points.map((p) => p.x), lines.xs, reach);
  const y = nearest(points.map((p) => p.y), lines.ys, reach);
  return {
    delta: { x: x?.shift ?? toGrid(points[0].x, grid), y: y?.shift ?? toGrid(points[0].y, grid) },
    x: x?.line ?? null,
    y: y?.line ?? null,
  };
};
