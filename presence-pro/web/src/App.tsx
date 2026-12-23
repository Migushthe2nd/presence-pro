import { useEffect, useRef, useState } from 'react';
import { parsePlan } from '../../shared/plan';
import { dist } from '../../shared/geometry';
import type { Floor, Pt } from '../../shared/plan';
import { MAX_ZONE_POINTS } from '../../shared/zones';
import { Canvas, finishDraft } from './canvas/Canvas';
import { closeHistory, historyStore, openHistory } from './history';
import { liveStore, peopleNow } from './liveStore';
import { zoneTypeLabel } from './ops';
import { editPlan, keepMine, loadPlan, planStore, redo, undo } from './planStore';
import { needsAttention, useSync } from './sync';
import { notify, setMode, setTool, showFloor, stopTool, uiStore, useFloor, type Mode, type Tool } from './ui';
import { Icon, IconButton, Menu, Toggle, type IconName } from './panels/controls';
import { ApplyDialog, FloorsDialog, FurnitureDialog, ImportDialog, importRooms, useLegacyRooms } from './panels/dialogs';
import { HistoryBar } from './panels/HistoryBar';
import { LayoutPanel, useUnplaced } from './panels/LayoutPanel';
import { LivePanel } from './panels/LivePanel';
import { ZonesPanel } from './panels/ZonesPanel';

const MODES: Array<{ id: Mode; label: string }> = [
  { id: 'live', label: 'Live' },
  { id: 'layout', label: 'Layout' },
  { id: 'zones', label: 'Zones' },
];

const exportPlan = () => {
  const url = URL.createObjectURL(new Blob([JSON.stringify(planStore.get().plan, null, 1)], { type: 'application/json' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = `presence-pro-${new Date().toISOString().slice(0, 10)}.json`;
  link.click();
  URL.revokeObjectURL(url);
};

const readPlanFile = async (file: File) => {
  try {
    const plan = parsePlan(JSON.parse(await file.text()));
    if (plan.floors.length === 0) throw new Error('it has no floors');
    editPlan(() => plan);
    showFloor(plan.floors[0].id);
    notify('Plan loaded. Undo brings the previous one back.');
  } catch (error) {
    notify(`This file cannot be used: ${(error as Error).message}`, true);
  }
};

const TopBar = ({ floor }: { floor: Floor }) => {
  const plan = planStore.use((s) => s.plan)!;
  const save = planStore.use((s) => s.save);
  const canUndo = planStore.use((s) => s.past.length > 0);
  const canRedo = planStore.use((s) => s.future.length > 0);
  const { mode, coverage, furniture, snap, trails } = uiStore.use((s) => s);
  const sync = useSync();
  const pending = sync.reduce((n, s) => n + s.open.length, 0);
  const known = liveStore.use((s) => s.sensors !== null && s.connected && s.online);
  // While everything is disconnected the banner already says so.
  const waiting = known ? sync.filter(needsAttention).length : 0;
  const file = useRef<HTMLInputElement>(null);
  return (
    <header className="topbar">
      <select
        className="floor-picker"
        aria-label="Floor"
        value={floor.id}
        onChange={(e) => {
          if (e.target.value === 'edit') uiStore.set({ dialog: 'floors' });
          else showFloor(e.target.value);
        }}
      >
        {plan.floors.map((f) => (
          <option key={f.id} value={f.id}>
            {f.name}
          </option>
        ))}
        <option value="edit">Add or change floors…</option>
      </select>
      <nav className="modes" aria-label="Mode">
        {MODES.map((m) => (
          <button
            key={m.id}
            type="button"
            aria-pressed={mode === m.id}
            onClick={() => setMode(m.id)}
          >
            {m.label}
          </button>
        ))}
      </nav>
      <span className="spacer" />
      <span className={`save-state ${save}`} role="status">
        {save === 'saving' ? 'Saving…' : save === 'failed' ? 'Not saved' : ''}
      </span>
      {mode !== 'live' && (
        <>
          <IconButton icon="undo" label="Undo" onClick={undo} disabled={!canUndo} />
          <IconButton icon="redo" label="Redo" onClick={redo} disabled={!canRedo} />
        </>
      )}
      {pending === 0 && waiting > 0 && (
        <button type="button" onClick={() => uiStore.set({ dialog: 'apply' })}>
          {waiting} sensor{waiting === 1 ? '' : 's'} not checked
        </button>
      )}
      {pending > 0 && (
        <button type="button" className="primary" onClick={() => uiStore.set({ dialog: 'apply' })}>
          Apply<span className="wide-only"> to sensors</span> ({pending})
        </button>
      )}
      <Menu icon="view" label="View">
        {() => (
          <>
            <Toggle label="What sensors can see" checked={coverage} onChange={(v) => uiStore.set({ coverage: v })} />
            <Toggle label="Furniture" checked={furniture} onChange={(v) => uiStore.set({ furniture: v })} />
            <Toggle label="Walking trails" hint="Where people walked in the last 5 minutes" checked={trails} onChange={(v) => uiStore.set({ trails: v })} />
            <Toggle label="Snap" hint="To corners, doors and a 5 cm grid. Hold Alt to turn it off for a moment." checked={snap} onChange={(v) => uiStore.set({ snap: v })} />
          </>
        )}
      </Menu>
      <Menu icon="more" label="More">
        {(done) => (
          <>
            <button type="button" onClick={() => (done(), uiStore.set({ dialog: 'import' }))}>
              Import from Zone Configurator
            </button>
            <button type="button" onClick={() => (done(), exportPlan())}>
              Save plan to a file
            </button>
            <button type="button" onClick={() => file.current?.click()}>
              Load plan from a file
            </button>
            <input
              ref={file}
              type="file"
              accept="application/json,.json"
              hidden
              onChange={(e) => {
                const chosen = e.target.files?.[0];
                e.target.value = '';
                done();
                if (chosen) void readPlanFile(chosen);
              }}
            />
          </>
        )}
      </Menu>
    </header>
  );
};

const ToolButton = ({ icon, label, tool, active }: { icon: IconName; label: string; tool: Tool; active: boolean }) => (
  <button type="button" className="tool" aria-pressed={active} onClick={() => (active && tool.kind !== 'select' ? stopTool() : setTool(tool))}>
    <Icon name={icon} />
    <span>{label}</span>
  </button>
);

const ToolRail = ({ floor }: { floor: Floor }) => {
  const mode = uiStore.use((s) => s.mode);
  const tool = uiStore.use((s) => s.tool);
  const trails = uiStore.use((s) => s.trails);
  const historyOpen = historyStore.use((s) => s.open);
  const unplaced = useUnplaced();
  const [shape, setShape] = useState<'box' | 'corners'>('box');
  const drawing = (what: string, withShape?: string) => tool.kind === 'draw' && tool.what === what && (!withShape || tool.shape === withShape);
  const pickShape = (next: 'box' | 'corners') => {
    setShape(next);
    if (tool.kind === 'draw') setTool({ ...tool, shape: next });
  };
  return (
    <div className="rail" role="toolbar" aria-label="Tools">
      {mode === 'live' && (
        <>
          <button type="button" className="tool" aria-pressed={historyOpen} onClick={() => (historyOpen ? closeHistory() : void openHistory(floor))}>
            <Icon name="history" />
            <span>History</span>
          </button>
          <button type="button" className="tool" aria-pressed={trails} onClick={() => uiStore.set({ trails: !trails })}>
            <Icon name="trail" />
            <span>Trails</span>
          </button>
        </>
      )}
      {mode === 'layout' && (
        <>
          <ToolButton icon="cursor" label="Select" tool={{ kind: 'select' }} active={tool.kind === 'select'} />
          <ToolButton icon="box" label="Room" tool={{ kind: 'draw', what: 'room', shape: 'box' }} active={drawing('room', 'box')} />
          <ToolButton icon="corners" label="By corner" tool={{ kind: 'draw', what: 'room', shape: 'corners' }} active={drawing('room', 'corners')} />
          <ToolButton icon="door" label="Door" tool={{ kind: 'door' }} active={tool.kind === 'door'} />
          <button type="button" className="tool" aria-pressed={tool.kind === 'furniture'} onClick={() => uiStore.set({ dialog: 'furniture' })}>
            <Icon name="sofa" />
            <span>Furniture</span>
          </button>
          {unplaced.length > 0 && <ToolButton icon="sensor" label="Sensor" tool={{ kind: 'sensor', sensorId: unplaced[0].id }} active={tool.kind === 'sensor'} />}
        </>
      )}
      {mode === 'zones' && (
        <>
          <ToolButton icon="cursor" label="Select" tool={{ kind: 'select' }} active={tool.kind === 'select'} />
          <ToolButton icon="box" label="Zone" tool={{ kind: 'draw', what: 'regular', shape }} active={drawing('regular')} />
          <ToolButton icon="exclude" label="Exclude" tool={{ kind: 'draw', what: 'exclusion', shape }} active={drawing('exclusion')} />
          <ToolButton icon="entry" label="Entry" tool={{ kind: 'draw', what: 'entry', shape }} active={drawing('entry')} />
          <hr />
          <button type="button" className="tool" aria-pressed={shape === 'corners'} onClick={() => pickShape(shape === 'box' ? 'corners' : 'box')}>
            <Icon name="corners" />
            <span>By corner</span>
          </button>
        </>
      )}
      <span className="spacer" />
      <button type="button" className="tool" onClick={() => uiStore.set({ fit: uiStore.get().fit + 1 })}>
        <Icon name="fit" />
        <span>Show all</span>
      </button>
    </div>
  );
};

const STAND_MS = 1500;
/** Two sensors that see the same person report positions this close together. */
const SAME_PERSON_MM = 900;

/** Adds the corner where someone stands, averaged over a moment because positions jitter. */
const StandButton = ({ floor, full }: { floor: Floor; full: boolean }) => {
  const live = liveStore.use((s) => s);
  const samples = useRef<Array<{ p: Pt; time: number }>>([]);
  const people = peopleNow(floor.sensors, live).map((p) => p.at);
  const one = people.length > 0 && people.every((p) => dist(p, people[0]) < SAME_PERSON_MM);
  const now = Date.now();
  samples.current = one ? [...samples.current.filter((s) => now - s.time < STAND_MS), ...people.map((p) => ({ p, time: now }))] : [];
  const add = () => {
    const list = samples.current;
    const mean = (axis: 'x' | 'y') => Math.round(list.reduce((sum, s) => sum + s.p[axis], 0) / list.length);
    uiStore.set({ draft: [...uiStore.get().draft, { x: mean('x'), y: mean('y') }] });
  };
  return (
    <button type="button" disabled={!one || full} title={one ? undefined : people.length === 0 ? 'No sensor sees you right now' : 'More than one person is visible'} onClick={add}>
      Add corner where I stand
    </button>
  );
};

const ToolHint = ({ floor }: { floor: Floor }) => {
  const tool = uiStore.use((s) => s.tool);
  const draft = uiStore.use((s) => s.draft);
  const unplaced = useUnplaced();
  if (tool.kind === 'select') return null;
  const thing = tool.kind === 'draw' ? (tool.what === 'room' ? 'room' : zoneTypeLabel(tool.what).toLowerCase()) : '';
  const text = {
    draw: tool.kind === 'draw' && tool.shape === 'box' ? `Drag from corner to corner to draw the ${thing}.` : draft.length < 3 ? `Click each corner of the ${thing}.` : 'Click the first corner, or press Finish.',
    door: 'Click on a wall.',
    furniture: 'Click where it stands.',
    sensor: 'Click where the sensor hangs. On a wall it turns into the room by itself.',
    align: 'Stand still where the sensor can see you, then click that spot on the plan.',
  }[tool.kind];
  return (
    <div className="tool-hint">
      <span>{text}</span>
      {tool.kind === 'sensor' && unplaced.length > 1 && (
        <select aria-label="Sensor" value={tool.sensorId} onChange={(e) => setTool({ kind: 'sensor', sensorId: e.target.value })}>
          {unplaced.map((s) => (
            <option key={s.id} value={s.id}>
              {s.name}
            </option>
          ))}
        </select>
      )}
      {tool.kind === 'draw' && tool.shape === 'corners' && (
        <>
          <StandButton floor={floor} full={tool.what !== 'room' && draft.length >= MAX_ZONE_POINTS} />
          <button type="button" className="primary" disabled={draft.length < 3} onClick={finishDraft}>
            Finish
          </button>
        </>
      )}
      <button type="button" onClick={stopTool}>
        Cancel
      </button>
    </div>
  );
};

const Welcome = ({ floor }: { floor: Floor }) => {
  const plan = planStore.use((s) => s.plan)!;
  const tool = uiStore.use((s) => s.tool);
  const empty = plan.floors.every((f) => f.rooms.length === 0 && f.sensors.length === 0 && f.zones.length === 0);
  const rooms = useLegacyRooms(empty);
  const loaded = liveStore.use((s) => s.sensors !== null && s.connected);
  if (!empty || tool.kind !== 'select' || rooms === null) return null;
  return (
    <div className="welcome">
      <h2>Your whole floor on one map</h2>
      <p>Draw your rooms once, put every sensor where it hangs, and give each zone to the sensor that sees it best.</p>
      {rooms.length > 0 && (
        <button type="button" className="primary" disabled={!loaded} onClick={() => importRooms(floor, rooms)}>
          {loaded ? `Import ${rooms.length} room${rooms.length === 1 ? '' : 's'} from Zone Configurator` : 'Waiting for Home Assistant…'}
        </button>
      )}
      <button
        type="button"
        onClick={() => {
          setMode('layout');
          setTool({ kind: 'draw', what: 'room', shape: 'box' });
        }}
      >
        Draw the first room
      </button>
    </div>
  );
};

const Banner = () => {
  const online = liveStore.use((s) => s.online);
  const connected = liveStore.use((s) => s.connected);
  const known = liveStore.use((s) => s.sensors !== null);
  const { save, error } = planStore.use((s) => s);
  if (save === 'conflict') {
    return (
      <div className="banner bad" role="alert">
        <span>The plan was changed in another window.</span>
        <button type="button" onClick={() => void loadPlan()}>
          Load that version
        </button>
        <button type="button" onClick={() => void keepMine().catch((e: Error) => notify(e.message, true))}>
          Keep mine
        </button>
      </div>
    );
  }
  if (save === 'failed') return <div className="banner bad" role="alert">Your changes are not saved yet, trying again. {error}</div>;
  if (known && !online) return <div className="banner" role="status">Connection lost. Trying again…</div>;
  if (known && !connected) return <div className="banner" role="status">Home Assistant is not reachable. You can go on drawing.</div>;
  return null;
};

const Notice = () => {
  const notice = uiStore.use((s) => s.notice);
  return (
    <div className="notice-area" role="status" aria-live="polite">
      {notice && <div className={`notice ${notice.bad ? 'bad' : ''}`}>{notice.text}</div>}
    </div>
  );
};

export const App = () => {
  const loaded = planStore.use((s) => s.plan !== null);
  const error = planStore.use((s) => s.error);
  const floor = useFloor();
  const mode = uiStore.use((s) => s.mode);
  const dialog = uiStore.use((s) => s.dialog);
  const selection = uiStore.use((s) => s.selection);
  const [panelOpen, setPanelOpen] = useState(true);
  const historyOpen = historyStore.use((s) => s.open);
  useEffect(() => {
    if (selection) setPanelOpen(true);
  }, [selection]);
  useEffect(() => {
    // On a phone there is no room for the panel, the timeline and the map together.
    if (historyOpen && window.innerWidth <= 760) setPanelOpen(false);
  }, [historyOpen]);

  if (!loaded || !floor) {
    return (
      <div className="loading">
        <p>{error ?? 'Loading…'}</p>
        {error && (
          <button type="button" onClick={() => void loadPlan()}>
            Try again
          </button>
        )}
      </div>
    );
  }
  return (
    <div className={`app mode-${mode}`}>
      <TopBar floor={floor} />
      <ToolRail floor={floor} />
      <main>
        <Canvas />
        <Banner />
        <ToolHint floor={floor} />
        <Welcome floor={floor} />
        <Notice />
      </main>
      <aside className={panelOpen ? '' : 'closed'}>
        <button type="button" className="panel-toggle" aria-expanded={panelOpen} onClick={() => setPanelOpen(!panelOpen)}>
          {panelOpen ? 'Hide panel' : 'Show panel'}
        </button>
        <div className="panel">
          {mode === 'live' && <LivePanel floor={floor} />}
          {mode === 'layout' && <LayoutPanel floor={floor} />}
          {mode === 'zones' && <ZonesPanel floor={floor} />}
        </div>
      </aside>
      {mode === 'live' && <HistoryBar floor={floor} />}
      {dialog === 'apply' && <ApplyDialog />}
      {dialog === 'import' && <ImportDialog floor={floor} />}
      {dialog === 'furniture' && <FurnitureDialog />}
      {dialog === 'floors' && <FloorsDialog />}
    </div>
  );
};
