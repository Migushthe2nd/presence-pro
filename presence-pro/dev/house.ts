import type { Pt } from '../shared/plan';

/** An invented home for the simulated Home Assistant. Same layout as the legacy rooms fixture. */
export interface FakeSensor {
  id: string;
  name: string;
  slug: string;
  area: string;
  pose: { x: number; y: number; rotation: number };
  installationAngle: number;
  /** Entities switched off in Home Assistant. */
  disabled: string[];
  zones: Record<string, string>;
}

export const SENSORS: FakeSensor[] = [
  {
    id: 'dev-living',
    name: 'Living Room Sensor',
    slug: 'living_room_sensor',
    area: 'Living room',
    pose: { x: 100, y: 100, rotation: -45 },
    installationAngle: 45,
    disabled: [],
    zones: {
      polygon_zone_1: '300:900;2600:900;2600:2600;300:2600',
      polygon_zone_2: '2900:300;4700:300;4700:1700;2900:1700',
      polygon_exclusion_1: '3900:2900;4800:2900;4800:3800;3900:3800',
    },
  },
  {
    id: 'dev-kitchen',
    name: 'Kitchen Sensor',
    slug: 'kitchen_sensor',
    area: 'Kitchen',
    pose: { x: 8900, y: 100, rotation: 45 },
    installationAngle: 0,
    disabled: [],
    zones: {},
  },
  {
    id: 'dev-hall',
    name: 'Hallway Sensor',
    slug: 'hallway_sensor',
    area: 'Hallway',
    pose: { x: 4500, y: 4050, rotation: 0 },
    installationAngle: 0,
    disabled: ['polygon_zone_3', 'polygon_zone_4', 'zone_3_occupancy', 'zone_4_occupancy'],
    zones: { polygon_zone_1: '-1500:0;1500:0;1500:1400;-1500:1400' },
  },
];

/** Where the invented people walk, as a loop of floor points. */
export const WALKS: Array<{ speed: number; path: Pt[] }> = [
  {
    speed: 900,
    path: [
      { x: 1500, y: 1800 },
      { x: 3800, y: 1000 },
      { x: 4300, y: 3300 },
      { x: 4300, y: 4800 },
      { x: 1500, y: 4800 },
      { x: 6500, y: 4800 },
      { x: 6500, y: 3000 },
      { x: 7500, y: 1500 },
      { x: 6000, y: 1200 },
      { x: 3800, y: 1000 },
    ],
  },
  { speed: 250, path: [{ x: 7900, y: 2600 }, { x: 8300, y: 1500 }, { x: 7200, y: 2200 }] },
];

const rect = (x: number, y: number, w: number, h: number): Pt[] => [
  { x, y },
  { x: x + w, y },
  { x: x + w, y: y + h },
  { x, y: y + h },
];

/** What the old Zone Configurator would have stored for this home: every room in its own coordinates. */
export const LEGACY_ROOMS = [
  {
    id: 'r1',
    name: 'Living room',
    deviceId: 'dev-living',
    roomShell: { points: rect(0, 0, 5000, 4000) },
    roomShellFillMode: 'material',
    floorMaterial: 'wood-oak',
    devicePlacement: { x: 100, y: 100, rotationDeg: -45 },
    furniture: [
      { id: 'f1', typeId: 'sofa-3seat', x: 1450, y: 1800, width: 2200, depth: 900, height: 800, rotationDeg: 0 },
      { id: 'f2', typeId: 'dining-table-round', x: 3800, y: 1000, width: 1200, depth: 1200, height: 750, rotationDeg: 0 },
    ],
    doors: [
      { id: 'd1', style: 'single', segmentIndex: 2, positionOnSegment: 0.14, widthMm: 850, swingDirection: 'in', swingSide: 'left' },
    ],
  },
  {
    id: 'r2',
    name: 'Hallway',
    deviceId: 'dev-hall',
    roomShell: { points: rect(0, 0, 9000, 1500) },
    devicePlacement: { x: 4500, y: 50, rotationDeg: 0 },
    furniture: [],
    doors: [],
  },
];
export const LEGACY_LABELS: Record<string, Record<string, string>> = { 'dev-living': { 'Zone 1': 'Sofa', 'Zone 2': 'Table' } };
