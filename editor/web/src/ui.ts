import type { Floor, Plan, Pt, ZoneType } from '../../shared/plan';
import { closeHistory } from './history';
import type { Many } from './ops';
import { planStore } from './planStore';
import { createStore } from './store';


export interface Selection {
  kind: 'room' | 'door' | 'furniture' | 'sensor' | 'zone';
  id: string;
}

/** What can be changed in each mode. Everything else on the map is only there to look at. */
export const EDITS = {
  live: [],
  layout: ['room', 'door', 'furniture'],
  sensors: ['sensor'],
  zones: ['zone'],
} as const satisfies Record<string, ReadonlyArray<Selection['kind']>>;
export type Mode = keyof typeof EDITS;
export const canEdit = (kind: string | null | undefined): boolean => (EDITS[uiStore.get().mode] as readonly unknown[]).includes(kind);

export type Tool =
  | { kind: 'select' }
  | { kind: 'draw'; what: 'room' | ZoneType; shape: 'box' | 'corners' }
  | { kind: 'door' }
  | { kind: 'furniture'; typeId: string }
  | { kind: 'sensor'; sensorId: string }
  /** One sensor, or null for all of them. */
  | { kind: 'calibrate'; sensorId: string | null };

export type Dialog = 'apply' | 'furniture' | 'floors' | 'import' | null;

export interface UiState {
  mode: Mode;
  floorId: string | null;
  selection: Selection | null;
  /** Ids of others of the same kind that are selected as well. */
  also: readonly string[];
  /** Corner of the selected room or zone that was clicked last. */
  corner: number | null;
  tool: Tool;
  /** Corners placed so far while drawing. */
  draft: Pt[];
  dialog: Dialog;
  snap: boolean;
  coverage: boolean;
  furniture: boolean;
  trails: boolean;
  /** In Live: also show what every sensor reports by itself. */
  raw: boolean;
  /** Whether Home Assistant hides its sidebar, so this page has to offer the way there. */
  menuButton: boolean;
  /** Increased to ask the canvas to show the whole floor. */
  fit: number;
  notice: { text: string; bad: boolean } | null;
}

const SELECT: Tool = { kind: 'select' };
const NOTHING = { selection: null, also: [], corner: null } satisfies Partial<UiState>;
const PREFS = 'presence-pro-view';

type Prefs = Pick<UiState, 'mode' | 'floorId' | 'snap' | 'coverage' | 'furniture'>;
const loadPrefs = (): Partial<Prefs> => {
  try {
    return JSON.parse(localStorage.getItem(PREFS) ?? '{}') as Partial<Prefs>;
  } catch {
    return {};
  }
};

export const uiStore = createStore<UiState>({
  mode: 'live',
  floorId: null,
  snap: true,
  coverage: true,
  furniture: true,
  ...loadPrefs(),
  ...NOTHING,
  tool: SELECT,
  draft: [],
  dialog: null,
  trails: false,
  raw: false,
  menuButton: false,
  fit: 0,
  notice: null,
});

uiStore.subscribe(() => {
  const { mode, floorId, snap, coverage, furniture } = uiStore.get();
  try {
    localStorage.setItem(PREFS, JSON.stringify({ mode, floorId, snap, coverage, furniture }));
  } catch {
    // Private browsing: the view is simply not remembered.
  }
});

export const setMode = (mode: Mode): void => {
  if (mode !== 'live') closeHistory();
  uiStore.set({ mode, tool: SELECT, draft: [], ...NOTHING });
};
export const setTool = (tool: Tool): void => uiStore.set({ tool, draft: [], ...NOTHING });
export const stopTool = (): void => uiStore.set({ tool: SELECT, draft: [] });
export const select = (kind: Selection['kind'], id: string): void => 
  uiStore.set({ selection: { kind, id }, also: [], corner: null, tool: SELECT, draft: [] });
/** What more than one can be selected of in this mode. */
export const manyKind = (): Many | null => ({ live: null, layout: 'furniture', sensors: null, zones: 'zone' } as const)[uiStore.get().mode];
export const selectedIds = (kind: Selection['kind']): readonly string[] => {
  const { selection, also } = uiStore.get();
  return selection?.kind === kind ? [selection.id, ...also] : [];
};
export const selectMany = (kind: Many, ids: readonly string[]): void => {
  if (ids.length === 0) return deselect();
  select(kind, ids[0]);
  uiStore.set({ also: ids.slice(1) });
};
export const toggleSelected = (kind: Many, id: string): void => {
  const ids = selectedIds(kind);
  selectMany(kind, ids.includes(id) ? ids.filter((i) => i !== id) : [...ids, id]);
};
/** Go to the tab where it can be changed. */
export const openItem = (kind: Selection['kind'], id: string): void => {
  setMode((Object.keys(EDITS) as Mode[]).find((mode) => (EDITS[mode] as readonly unknown[]).includes(kind))!);
  select(kind, id);
};
export const deselect = (): void => uiStore.set(NOTHING);
export const showFloor = (floorId: string): void => {
  closeHistory();
  uiStore.set({ floorId, ...NOTHING, tool: SELECT, draft: [], fit: uiStore.get().fit + 1 });
};

let noticeTimer: ReturnType<typeof setTimeout> | undefined;
export const notify = (text: string, bad = false): void => {
  clearTimeout(noticeTimer);
  uiStore.set({ notice: { text, bad } });
  noticeTimer = setTimeout(() => uiStore.set({ notice: null }), bad ? 9000 : 4000);
};

export const floorOf = (plan: Plan | null, floorId: string | null): Floor | null =>
  plan?.floors.find((f) => f.id === floorId) ?? plan?.floors[0] ?? null;

export const currentFloor = (): Floor | null => floorOf(planStore.get().plan, uiStore.get().floorId);

export const useFloor = (): Floor | null => {
  const floorId = uiStore.use((s) => s.floorId);
  return planStore.use((s) => floorOf(s.plan, floorId));
};

const COLORS = ['#2b7bd6', '#d9602a', '#23936b', '#a64bbd', '#b8860b', '#cc3b5e', '#2c93a8', '#6d62d8'];

/** Every sensor keeps one colour for its view and its readings, over all floors. */
export const sensorColor = (plan: Plan | null, sensorId: string | null): string => {
  const index = plan?.floors.flatMap((f) => f.sensors).findIndex((s) => s.id === sensorId) ?? -1;
  return index < 0 ? '#80868f' : COLORS[index % COLORS.length];
};
