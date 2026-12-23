import type { Floor } from '../../shared/plan';
import type { EntityState, HistoryResponse, SensorInfo } from '../../shared/protocol';
import { api } from './api';
import { liveStore } from './liveStore';
import { createStore } from './store';

const HOUR_MS = 3600_000;
const BEFORE_MS = 60_000;
const AFTER_MS = 9 * 60_000;

interface HistoryState {
  open: boolean;
  loading: boolean;
  error: string | null;
  hours: number;
  start: number;
  end: number;
  /** Occupancy over the whole period. */
  occupancy: HistoryResponse;
  /** The moment shown on the map, or null for live. */
  at: number | null;
  speed: number;
  playing: boolean;
  /** Entity states at that moment. */
  states: Record<string, EntityState> | null;
}

const CLOSED: HistoryState = {
  open: false, loading: false, error: null, hours: 24, start: 0, end: 0, occupancy: {}, at: null, speed: 1, playing: false, states: null,
};
export const historyStore = createStore<HistoryState>(CLOSED);

/** Positions are recorded several times a second, so only a few minutes around the chosen moment are loaded. */
let positions: { from: number; to: number; rows: HistoryResponse } | null = null;
let positionIds: string[] = [];
let request = 0;
let loader: { timer?: ReturnType<typeof setTimeout>; abort: AbortController } | null = null;
/** Wait this long after the last move, so dragging along the timeline does not flood the recorder. */
const SETTLE_MS = 200;

const stopLoading = (): void => {
  clearTimeout(loader?.timer);
  loader?.abort.abort();
  loader = null;
};

const sensorsOf = (floor: Floor): SensorInfo[] =>
  (liveStore.get().sensors ?? []).filter((info) => floor.sensors.some((s) => s.id === info.id));

/** The last recorded value at or before `at` (milliseconds). */
export const valueAt = (rows: Array<[number, string]> | undefined, at: number): string | undefined => {
  if (!rows) return undefined;
  let low = 0;
  let high = rows.length;
  while (low < high) {
    const middle = (low + high) >> 1;
    if (rows[middle][0] * 1000 <= at) low = middle + 1;
    else high = middle;
  }
  return rows[low - 1]?.[1];
};

/** Spans where an entity was on, in milliseconds. */
export const spansOf = (rows: Array<[number, string]> | undefined, end: number): Array<[number, number]> => {
  const spans: Array<[number, number]> = [];
  (rows ?? []).forEach(([time, state], i) => {
    if (state === 'on') spans.push([time * 1000, rows![i + 1] ? rows![i + 1][0] * 1000 : end]);
  });
  return spans;
};

export const openHistory = async (floor: Floor, hours = 24): Promise<void> => {
  const infos = sensorsOf(floor);
  const ids = [floor, ...floor.rooms, ...floor.zones].flatMap((a) => liveStore.get().entities[`${a.id}-occupancy`] ?? []);
  positionIds = infos.flatMap((info) =>
    Object.entries(info.entities).flatMap(([key, id]) => (/^(target\d+(X|Y|Active)|installationAngle)$/.test(key) ? [id] : [])),
  );
  positions = null;
  stopLoading();
  const mine = ++request;
  const end = Date.now();
  const start = end - hours * HOUR_MS;
  historyStore.set({ ...CLOSED, open: true, loading: ids.length > 0, hours, start, end });
  if (ids.length === 0) return;
  try {
    const occupancy = await api.history(ids, start, end);
    if (mine === request) historyStore.set({ occupancy, loading: false });
  } catch (error) {
    if (mine === request) historyStore.set({ error: (error as Error).message, loading: false });
  }
};

export const closeHistory = (): void => {
  if (!historyStore.get().open) return;
  request++;
  stopLoading();
  positions = null;
  historyStore.set(CLOSED);
};

const show = (at: number): void => {
  const live = liveStore.get().states;
  const states: Record<string, EntityState> = {};
  for (const rows of [historyStore.get().occupancy, positions?.rows ?? {}]) {
    for (const id of Object.keys(rows)) states[id] = { unit: live[id]?.unit, state: valueAt(rows[id], at) ?? 'unknown' };
  }
  historyStore.set({ at, states });
};

export const seek = (time: number): void => {
  const { start, end } = historyStore.get();
  const at = Math.min(end, Math.max(start, time));
  show(at);
  if (positions && at >= positions.from && at <= positions.to) return;
  stopLoading();
  const from = at - BEFORE_MS;
  const to = Math.max(Math.min(end, at + AFTER_MS), from + 1000);
  const abort = new AbortController();
  historyStore.set({ loading: true, error: null });
  const timer = setTimeout(async () => {
    try {
      const rows = positionIds.length > 0 ? await api.history(positionIds, from, to) : {};
      if (abort.signal.aborted) return;
      positions = { from, to, rows };
      historyStore.set({ loading: false });
      show(historyStore.get().at ?? at);
    } catch (error) {
      if (!abort.signal.aborted) historyStore.set({ error: (error as Error).message, loading: false, playing: false });
    }
  }, SETTLE_MS);
  loader = { timer, abort };
};

/** Start of the next (or previous) period in which anything was detected. */
export const nextDetection = (direction: 1 | -1): number | null => {
  const { occupancy, end, at } = historyStore.get();
  const from = at ?? end;
  const starts = Object.values(occupancy).flatMap((rows) => spansOf(rows, end).map(([start]) => start));
  const ahead = starts.filter((s) => (direction === 1 ? s > from + 500 : s < from - 500));
  return ahead.length === 0 ? null : direction === 1 ? Math.min(...ahead) : Math.max(...ahead);
};

setInterval(() => {
  const { playing, loading, at, end, speed } = historyStore.get();
  if (!playing || loading || at === null) return;
  if (at >= end) historyStore.set({ playing: false });
  else seek(at + 100 * speed);
}, 100);

/** People on a floor or in a room or zone: at the chosen moment in the past, or live. Null when nobody can tell. */
export const usePresence = (id: string): number | null => {
  const entityId = liveStore.use((s) => s.entities[`${id}-occupancy`]);
  // How many there were is not loaded, only whether someone was there.
  const past = historyStore.use((s) => (s.states ? (s.states[entityId ?? '']?.state ?? 'unknown') : undefined));
  const live = liveStore.use((s) => (s.online ? (s.tracking.areas[id] ?? null) : null));
  if (past === undefined) return live;
  return past === 'on' ? 1 : past === 'off' ? 0 : null;
};
