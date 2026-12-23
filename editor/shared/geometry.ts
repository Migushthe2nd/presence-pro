import type { Pt } from './plan';

export interface Pose {
  x: number;
  y: number;
  rotation: number;
}

export const add = (a: Pt, b: Pt): Pt => ({ x: a.x + b.x, y: a.y + b.y });
export const sub = (a: Pt, b: Pt): Pt => ({ x: a.x - b.x, y: a.y - b.y });
export const dist = (a: Pt, b: Pt): number => Math.hypot(a.x - b.x, a.y - b.y);

export const rotate = (p: Pt, degrees: number): Pt => {
  const rad = (degrees * Math.PI) / 180;
  const cos = Math.cos(rad);
  const sin = Math.sin(rad);
  return { x: p.x * cos - p.y * sin, y: p.x * sin + p.y * cos };
};

export const rotateAround = (p: Pt, centre: Pt, degrees: number): Pt => add(rotate(sub(p, centre), degrees), centre);

/** Fold into (-180, 180]. */
export const normalizeAngle = (degrees: number): number => {
  const a = ((degrees % 360) + 360) % 360;
  return a > 180 ? a - 360 : a;
};

/**
 * Sensor coordinates to floor coordinates.
 *
 * The firmware already turns its readings by minus the installation angle before it reports positions
 * and checks zones, so that angle is added back here. Changing it therefore never moves a person on the map.
 */
export const toFloor = (pose: Pose, installationAngle: number, p: Pt): Pt =>
  add(rotate(p, pose.rotation + installationAngle), pose);

export const toSensor = (pose: Pose, installationAngle: number, p: Pt): Pt =>
  rotate(sub(p, pose), -(pose.rotation + installationAngle));

/** Unit vector the sensor looks along. */
export const facing = (rotation: number): Pt => rotate({ x: 0, y: 1 }, rotation);

export const bounds = (points: Pt[]): { minX: number; minY: number; maxX: number; maxY: number } => {
  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;
  for (const p of points) {
    minX = Math.min(minX, p.x);
    minY = Math.min(minY, p.y);
    maxX = Math.max(maxX, p.x);
    maxY = Math.max(maxY, p.y);
  }
  return { minX, minY, maxX, maxY };
};

/** Positive when the points run clockwise on screen (y down). */
export const signedArea = (points: Pt[]): number => {
  let sum = 0;
  points.forEach((a, i) => {
    const b = points[(i + 1) % points.length];
    sum += a.x * b.y - b.x * a.y;
  });
  return sum / 2;
};

export const inPolygon = (p: Pt, polygon: Pt[]): boolean => {
  let inside = false;
  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
    const a = polygon[i];
    const b = polygon[j];
    if (a.y > p.y !== b.y > p.y && p.x < ((b.x - a.x) * (p.y - a.y)) / (b.y - a.y) + a.x) inside = !inside;
  }
  return inside;
};

export const nearestOnSegment = (p: Pt, a: Pt, b: Pt): { point: Pt; t: number; distance: number } => {
  const ab = sub(b, a);
  const len2 = ab.x * ab.x + ab.y * ab.y;
  const t = len2 === 0 ? 0 : Math.min(1, Math.max(0, ((p.x - a.x) * ab.x + (p.y - a.y) * ab.y) / len2));
  const point = { x: a.x + ab.x * t, y: a.y + ab.y * t };
  return { point, t, distance: dist(p, point) };
};

/** A point well inside the polygon, for its label: the centroid, or a scanline midpoint for concave shapes. */
export const labelPoint = (points: Pt[]): Pt => {
  const area = signedArea(points);
  if (Math.abs(area) > 1) {
    let x = 0;
    let y = 0;
    points.forEach((a, i) => {
      const b = points[(i + 1) % points.length];
      const cross = a.x * b.y - b.x * a.y;
      x += (a.x + b.x) * cross;
      y += (a.y + b.y) * cross;
    });
    const centroid = { x: x / (6 * area), y: y / (6 * area) };
    if (inPolygon(centroid, points)) return centroid;
  }
  const box = bounds(points);
  let best = { x: (box.minX + box.maxX) / 2, y: (box.minY + box.maxY) / 2 };
  let width = 0;
  for (let i = 1; i < 10; i++) {
    const y = box.minY + ((box.maxY - box.minY) * i) / 10;
    const xs: number[] = [];
    points.forEach((a, k) => {
      const b = points[(k + 1) % points.length];
      if (a.y > y !== b.y > y) xs.push(a.x + ((y - a.y) / (b.y - a.y)) * (b.x - a.x));
    });
    xs.sort((a, b) => a - b);
    for (let k = 0; k + 1 < xs.length; k += 2) {
      if (xs[k + 1] - xs[k] > width) {
        width = xs[k + 1] - xs[k];
        best = { x: (xs[k] + xs[k + 1]) / 2, y };
      }
    }
  }
  return best;
};

export const inCoverage = (p: Pt, pose: Pose, rangeMm: number, fovDeg: number): boolean => {
  const local = rotate(sub(p, pose), -pose.rotation);
  const distance = Math.hypot(local.x, local.y);
  if (distance > rangeMm) return false;
  if (distance < 1) return true;
  return Math.abs((Math.atan2(local.x, local.y) * 180) / Math.PI) <= fovDeg / 2;
};

/** Points spread evenly over a polygon. */
export const sample = (polygon: Pt[], steps = 20): Pt[] => {
  const box = bounds(polygon);
  const points: Pt[] = [];
  for (let i = 0; i < steps; i++) {
    for (let j = 0; j < steps; j++) {
      const p = {
        x: box.minX + ((i + 0.5) / steps) * (box.maxX - box.minX),
        y: box.minY + ((j + 0.5) / steps) * (box.maxY - box.minY),
      };
      if (inPolygon(p, polygon)) points.push(p);
    }
  }
  return points;
};

/** Share of the polygon (0..1) the sensor can see. */
export const coverageOf = (polygon: Pt[], pose: Pose, rangeMm: number, fovDeg: number): number => {
  const points = sample(polygon);
  return points.length === 0 ? 0 : points.filter((p) => inCoverage(p, pose, rangeMm, fovDeg)).length / points.length;
};

const cross = (o: Pt, a: Pt, b: Pt): number => (a.x - o.x) * (b.y - o.y) - (a.y - o.y) * (b.x - o.x);

/** True when two walls of the outline cross each other. Touching neighbours do not count. */
export const selfIntersects = (points: Pt[]): boolean => {
  const n = points.length;
  for (let i = 0; i < n; i++) {
    for (let j = i + 2; j < n; j++) {
      if (i === 0 && j === n - 1) continue;
      const a = points[i];
      const b = points[(i + 1) % n];
      const c = points[j];
      const d = points[(j + 1) % n];
      if (cross(a, b, c) * cross(a, b, d) < 0 && cross(c, d, a) * cross(c, d, b) < 0) return true;
    }
  }
  return false;
};
