import type { Floor, Plan, Pt, ZoneType } from '../../shared/plan';
import { closeHistory } from './history';
import { planStore } from './planStore';
import { createStore } from './store';

export type Mode = 'live' | 'layout' | 'zones';

export interface Selection {
  kind: 'room' | 'door' | 'furniture' | 'sensor' | 'zone';
  id: string;
}

export type Tool =
  | { kind: 'select' }
  | { kind: 'draw'; what: 'room' | ZoneType; shape: 'box' | 'corners' }
  | { kind: 'door' }
  | { kind: 'furniture'; typeId: string }
  | { kind: 'sensor'; sensorId: string }
  | { kind: 'align'; sensorId: string };

export type Dialog = 'apply' | 'furniture' | 'floors' | 'import' | null;

export interface UiState {
  mode: Mode;
  floorId: string | null;
  selection: Selection | null;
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
  selection: null,
  corner: null,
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
  uiStore.set({ mode, tool: SELECT, draft: [], selection: null, corner: null });
};
export const setTool = (tool: Tool): void => uiStore.set({ tool, draft: [], selection: null, corner: null });
export const stopTool = (): void => uiStore.set({ tool: SELECT, draft: [] });
export const select = (kind: Selection['kind'], id: string): void => 
  uiStore.set({ selection: { kind, id }, corner: null, tool: SELECT, draft: [] });
export const deselect = (): void => uiStore.set({ selection: null, corner: null });
export const showFloor = (floorId: string): void => {
  closeHistory();
  uiStore.set({ floorId, selection: null, corner: null, tool: SELECT, draft: [], fit: uiStore.get().fit + 1 });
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
