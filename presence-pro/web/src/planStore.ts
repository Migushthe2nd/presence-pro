import { emptyFloor, type Floor, type Plan } from '../../shared/plan';
import { api, ApiError } from './api';
import { createStore } from './store';

export interface PlanState {
  /** Null until loaded. */
  plan: Plan | null;
  save: 'saved' | 'saving' | 'failed' | 'conflict';
  error: string | null;
  past: Plan[];
  future: Plan[];
}

const HISTORY = 100;
const SAVE_DELAY_MS = 500;
const RETRY_MS = 5000;

export const planStore = createStore<PlanState>({ plan: null, save: 'saved', error: null, past: [], future: [] });

let revision = 0;
let savedPlan: Plan | null = null;
let timer: ReturnType<typeof setTimeout> | undefined;
let saving = false;
/** The plan before the current drag. */
let dragBase: Plan | null = null;

const save = async (replace = false): Promise<void> => {
  const { plan, save: status } = planStore.get();
  if (saving || dragBase || !plan || plan === savedPlan || status === 'conflict') return;
  saving = true;
  planStore.set({ save: 'saving' });
  try {
    revision = (await api.savePlan(plan, revision, replace)).revision;
    savedPlan = plan;
    planStore.set({ save: 'saved', error: null });
  } catch (error) {
    const conflict = error instanceof ApiError && error.status === 409;
    planStore.set({ save: conflict ? 'conflict' : 'failed', error: (error as Error).message });
    if (!conflict) schedule(RETRY_MS);
  } finally {
    saving = false;
  }
  if (planStore.get().save === 'saved' && planStore.get().plan !== savedPlan) schedule();
};

const schedule = (delay = SAVE_DELAY_MS): void => {
  clearTimeout(timer);
  timer = setTimeout(() => void save(), delay);
};

export const hasUnsavedChanges = (): boolean => planStore.get().plan !== savedPlan;

export const loadPlan = async (): Promise<void> => {
  try {
    const loaded = await api.getPlan();
    revision = loaded.revision;
    savedPlan = loaded.plan;
    planStore.set({ plan: loaded.plan, save: 'saved', error: null, past: [], future: [] });
  } catch (error) {
    planStore.set({ save: 'failed', error: (error as Error).message });
  }
};

/** After a conflict: store this window's plan over the other one. The server backs that one up. */
export const keepMine = async (): Promise<void> => {
  revision = (await api.getPlan()).revision;
  planStore.set({ save: 'failed' });
  await save(true);
};

export const editPlan = (change: (plan: Plan) => Plan): void => {
  const { plan, past } = planStore.get();
  if (!plan) return;
  const next = change(plan);
  if (next === plan) return;
  planStore.set({ plan: next, past: [...past, plan].slice(-HISTORY), future: [] });
  schedule();
};

export const editFloor = (floorId: string, change: (floor: Floor) => Floor): void =>
  editPlan((plan) => mapFloor(plan, floorId, change));

const mapFloor = (plan: Plan, floorId: string, change: (floor: Floor) => Floor): Plan => {
  const floors = plan.floors.map((f) => (f.id === floorId ? change(f) : f));
  return floors.some((f, i) => f !== plan.floors[i]) ? { ...plan, floors } : plan;
};

/**
 * Record what was just written to a sensor. That is a fact and not an edit, so it goes into every undo step too.
 * Reading zones from a sensor is an edit: undoing it must bring back the question what to do with them.
 */
export const recordApplied = (sensorId: string, applied: Record<string, string>): void => {
  const { plan, past, future } = planStore.get();
  if (!plan) return;
  const record = (p: Plan): Plan => ({
    ...p,
    floors: p.floors.map((f) => ({
      ...f,
      sensors: f.sensors.map((s) => (s.id === sensorId ? { ...s, applied: { ...s.applied, ...applied } } : s)),
    })),
  });
  planStore.set({ plan: record(plan), past: past.map(record), future: future.map(record) });
  schedule();
};

// A drag shows every step but becomes one undo step, or none when cancelled.
export const startDrag = (): void => {
  dragBase = planStore.get().plan;
};
export const dragFloor = (floorId: string, change: (floorBefore: Floor) => Floor): void => {
  if (dragBase) planStore.set({ plan: mapFloor(dragBase, floorId, change) });
};
export const endDrag = (keep: boolean): void => {
  const base = dragBase;
  dragBase = null;
  if (!base) return;
  const { plan, past } = planStore.get();
  if (!keep) planStore.set({ plan: base });
  else if (plan !== base) planStore.set({ past: [...past, base].slice(-HISTORY), future: [] });
  schedule();
};

const step = (from: 'past' | 'future', to: 'past' | 'future'): void => {
  const state = planStore.get();
  const target = state[from].at(-1);
  if (!target || !state.plan || dragBase) return;
  planStore.set({
    plan: target,
    [from]: state[from].slice(0, -1),
    [to]: [...state[to], state.plan],
  });
  schedule();
};
export const undo = (): void => step('past', 'future');
export const redo = (): void => step('future', 'past');

export const addFloor = (id: string, name: string): void =>
  editPlan((plan) => ({ ...plan, floors: [...plan.floors, emptyFloor(id, name)] }));
