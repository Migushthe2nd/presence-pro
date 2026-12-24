import { emptyFloor, parsePlan, type Floor, type Plan } from '../../shared/plan';
import { api, ApiError } from './api';
import { createStore } from './store';

export interface PlanState {
  /** Null until loaded. */
  plan: Plan | null;
  /** What Home Assistant uses since the last Apply. */
  applied: Plan | null;
  save: 'saved' | 'saving' | 'failed' | 'conflict';
  error: string | null;
  past: Plan[];
  future: Plan[];
}

const HISTORY = 100;
const SAVE_DELAY_MS = 500;
const RETRY_MS = 5000;

export const planStore = createStore<PlanState>({ plan: null, applied: null, save: 'saved', error: null, past: [], future: [] });

let revision = 0;
let savedPlan: Plan | null = null;
let timer: ReturnType<typeof setTimeout> | undefined;
let saving: Promise<void> | null = null;
/** The plan before the current drag. */
let dragBase: Plan | null = null;

/** What could not be saved, for when this page is gone before it can be. Home Assistant rebuilds pages after a restart. */
const UNSAVED = 'presence-pro-unsaved';

const readUnsaved = (): { plan: Plan; revision: number } | null => {
  try {
    const kept = JSON.parse(localStorage.getItem(UNSAVED) ?? 'null') as { plan: unknown; revision: number } | null;
    return kept && { plan: parsePlan(kept.plan), revision: kept.revision };
  } catch {
    return null;
  }
};

export const keepUnsaved = (): void => {
  try {
    const { plan } = planStore.get();
    if (hasUnsavedChanges()) localStorage.setItem(UNSAVED, JSON.stringify({ plan, revision }));
    else localStorage.removeItem(UNSAVED);
  } catch {
    // Private browsing.
  }
};

const save = async (replace = false): Promise<void> => {
  const { plan, save: status } = planStore.get();
  if (saving) return saving;
  if (dragBase || !plan || status === 'conflict') return;
  if (plan === savedPlan) {
    // The edit that could not be saved was undone.
    if (status === 'failed') planStore.set({ save: 'saved', error: null });
    return;
  }
  saving = send(plan, replace).finally(() => (saving = null));
  await saving;
  if (planStore.get().save === 'saved' && planStore.get().plan !== savedPlan) schedule();
};

const send = async (plan: Plan, replace: boolean): Promise<void> => {
  planStore.set({ save: 'saving' });
  try {
    revision = (await api.savePlan(plan, revision, replace)).revision;
    savedPlan = plan;
    planStore.set({ save: 'saved', error: null });
  } catch (error) {
    const conflict = error instanceof ApiError && error.code === 'conflict';
    planStore.set({ save: conflict ? 'conflict' : 'failed', error: (error as Error).message });
    if (!conflict) schedule(RETRY_MS);
  }
  keepUnsaved();
};

/** Save right away what is still waiting. */
export const saveNow = async (): Promise<void> => {
  clearTimeout(timer);
  await save();
  if (hasUnsavedChanges()) await save();
};

export const setApplied = (applied: Plan): void => planStore.set({ applied });

/** Use the plan in Home Assistant from now on. */
export const applyPlan = async (): Promise<void> => {
  await saveNow();
  const { plan, error } = planStore.get();
  if (!plan || hasUnsavedChanges()) throw new Error(error ?? 'The plan could not be saved');
  try {
    await api.applyPlan(revision);
  } catch (e) {
    if (e instanceof ApiError && e.code === 'conflict') {
      // Let the user choose between the two versions, like after a failed save.
      savedPlan = null;
      planStore.set({ save: 'conflict', error: e.message });
    }
    throw e;
  }
  planStore.set({ applied: plan });
};

/** Go back to the plan Home Assistant uses. Undo brings the changes back. */
export const discardChanges = (): void => editPlan((plan) => planStore.get().applied ?? plan);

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
    planStore.set({ plan: loaded.plan, applied: loaded.applied, save: 'saved', error: null, past: [], future: [] });
    const kept = readUnsaved();
    if (!kept) return;
    if (kept.revision === revision) {
      planStore.set({ plan: kept.plan, past: [loaded.plan] });
      schedule();
    } else {
      savedPlan = null;
      planStore.set({ plan: kept.plan, save: 'conflict' });
    }
  } catch (error) {
    planStore.set({ save: 'failed', error: (error as Error).message });
  }
};

/** After a lost connection: catch up with other windows, unless there is something here to lose. */
export const refreshPlan = async (): Promise<void> => {
  if (!planStore.get().plan) return loadPlan();
  const loaded = await api.getPlan();
  if (loaded.revision !== revision && !hasUnsavedChanges()) return loadPlan();
  planStore.set({ applied: loaded.applied });
};

/** After a conflict: drop what was changed in this window. */
export const loadTheirs = async (): Promise<void> => {
  savedPlan = planStore.get().plan;
  keepUnsaved();
  await loadPlan();
};

/** After a conflict: store this window's plan over the other one. The server backs that one up. */
export const keepMine = async (): Promise<void> => {
  revision = (await api.getPlan()).revision;
  savedPlan = null;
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
