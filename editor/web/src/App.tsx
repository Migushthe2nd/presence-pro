import { useEffect, useRef, useState } from 'react';
import { MAX_POINTS, parsePlan } from '../../shared/plan';
import { dist } from '../../shared/geometry';
import type { Floor, Pt } from '../../shared/plan';
import { Canvas, finishDraft } from './canvas/Canvas';
import { closeHistory, historyStore, openHistory } from './history';
import { calibrationStore, removeLastSpot } from './calibrate';
import { useChanges } from './changes';
import { liveStore, targetsNow } from './liveStore';
import { zoneTypeLabel } from './ops';
import { editPlan, keepMine, loadPlan, loadTheirs, planStore, redo, undo } from './planStore';
import { notify, setMode, setTool, showFloor, stopTool, uiStore, useFloor, type Mode, type Tool } from './ui';
import { Icon, IconButton, Menu, Toggle, type IconName } from './panels/controls';
import { ApplyDialog, FloorsDialog, FurnitureDialog, ImportDialog } from './panels/dialogs';
import { CalibrateHint } from './panels/CalibratePanel';
import { HistoryBar } from './panels/HistoryBar';
import { LayoutPanel } from './panels/LayoutPanel';
import { LivePanel } from './panels/LivePanel';
import { SensorsPanel, useUnplaced } from './panels/SensorsPanel';
import { ZonesPanel } from './panels/ZonesPanel';

const MODES: Array<{ id: Mode; label: string }> = [
  { id: 'live', label: 'Live' },
  { id: 'layout', label: 'Layout' },
  { id: 'sensors', label: 'Sensors' },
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
    // Where the Undo button is.
    setMode('layout');
    notify('Plan loaded. Undo brings the previous one back.');
  } catch (error) {
    notify(`This file cannot be used: ${(error as Error).message}`, true);
  }
};

const TopBar = ({ floor, onMenu }: { floor: Floor; onMenu: () => void }) => {
  const plan = planStore.use((s) => s.plan)!;
  const save = planStore.use((s) => s.save);
  const canUndo = planStore.use((s) => s.past.length > 0);
  const canRedo = planStore.use((s) => s.future.length > 0);
  const { mode, coverage, furniture, snap, trails, raw, menuButton } = uiStore.use((s) => s);
  const pending = useChanges().length;
  const calibrating = uiStore.use((s) => s.tool.kind === 'calibrate');
  const spot = calibrationStore.use((s) => s.spots.length > 0 && !s.busy);
  const file = useRef<HTMLInputElement>(null);
  return (
    <header className="topbar">
      {menuButton && <IconButton icon="menu" label="Home Assistant menu" onClick={onMenu} />}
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
          {/* The spots belong to the plan as it is now, so only the last spot can be undone. */}
          <IconButton icon="undo" label={calibrating ? 'Remove the last spot' : 'Undo'} onClick={calibrating ? removeLastSpot : undo} disabled={calibrating ? !spot : !canUndo} />
          <IconButton icon="redo" label="Redo" onClick={redo} disabled={calibrating || !canRedo} />
        </>
      )}
      {pending > 0 && (
        <button type="button" className="primary" onClick={() => uiStore.set({ dialog: 'apply' })}>
          Apply ({pending})
        </button>
      )}
      <Menu icon="view" label="View">
        {() => (
          <>
            <Toggle label="What sensors can see" checked={coverage} onChange={(v) => uiStore.set({ coverage: v })} />
            <Toggle label="Furniture" checked={furniture} onChange={(v) => uiStore.set({ furniture: v })} />
            <Toggle label="Readings of each sensor" hint="Small dots in Live. Two sensors that see the same person show two." checked={raw} onChange={(v) => uiStore.set({ raw: v })} />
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
        </>
      )}
      {mode === 'sensors' && (
        <>
          <ToolButton icon="cursor" label="Select" tool={{ kind: 'select' }} active={tool.kind === 'select'} />
          {unplaced.length > 0 && <ToolButton icon="sensor" label="Place" tool={{ kind: 'sensor', sensorId: unplaced[0].id }} active={tool.kind === 'sensor'} />}
          {floor.sensors.length > 0 && floor.rooms.length > 0 && <ToolButton icon="target" label="Calibrate" tool={{ kind: 'calibrate', sensorId: null }} active={tool.kind === 'calibrate'} />}
        </>
      )}
      {mode === 'zones' && (
        <>
          <ToolButton icon="cursor" label="Select" tool={{ kind: 'select' }} active={tool.kind === 'select'} />
          <ToolButton icon="box" label="Zone" tool={{ kind: 'draw', what: 'regular', shape }} active={drawing('regular')} />
          <ToolButton icon="exclude" label="Exclude" tool={{ kind: 'draw', what: 'exclusion', shape }} active={drawing('exclusion')} />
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
  const people = targetsNow(floor.sensors, live).map((p) => p.at);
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
  if (tool.kind === 'calibrate') return <CalibrateHint floor={floor} sensorId={tool.sensorId} />;
  const thing = tool.kind === 'draw' ? (tool.what === 'room' ? 'room' : zoneTypeLabel(tool.what).toLowerCase()) : '';
  const text = {
    draw: tool.kind === 'draw' && tool.shape === 'box' ? `Drag from corner to corner to draw the ${thing}.` : draft.length < 3 ? `Click each corner of the ${thing}.` : 'Click the first corner, or press Finish.',
    door: 'Click on a wall.',
    furniture: 'Click where it stands.',
    sensor: 'Click where the sensor hangs. On a wall it turns into the room by itself.',
    calibrate: '',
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
          <StandButton floor={floor} full={draft.length >= MAX_POINTS} />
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

const Welcome = () => {
  const plan = planStore.use((s) => s.plan)!;
  const tool = uiStore.use((s) => s.tool);
  const empty = plan.floors.every((f) => f.rooms.length === 0 && f.sensors.length === 0 && f.zones.length === 0);
  if (!empty || tool.kind !== 'select') return null;
  return (
    <div className="welcome">
      <h2>Your whole floor on one map</h2>
      <p>Draw your rooms and put every sensor where it hangs. Each room becomes a device in Home Assistant that knows who is there, however many sensors watch it.</p>
      <button
        type="button"
        className="primary"
        onClick={() => {
          setMode('layout');
          setTool({ kind: 'draw', what: 'room', shape: 'box' });
        }}
      >
        Draw the first room
      </button>
      <button type="button" onClick={() => uiStore.set({ dialog: 'import' })}>
        Import from Zone Configurator
      </button>
    </div>
  );
};

const Banner = () => {
  const online = liveStore.use((s) => s.online);
  const problem = liveStore.use((s) => s.error);
  const known = liveStore.use((s) => s.sensors !== null);
  const { save, error } = planStore.use((s) => s);
  if (save === 'conflict') {
    return (
      <div className="banner bad" role="alert">
        <span>The plan was changed in another window.</span>
        <button type="button" onClick={() => void loadTheirs()}>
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
  if (problem) return <div className="banner bad" role="alert">{problem}</div>;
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

export const App = ({ onMenu }: { onMenu: () => void }) => {
  const loaded = planStore.use((s) => s.plan !== null);
  const planError = planStore.use((s) => s.error);
  const liveError = liveStore.use((s) => s.error);
  const error = planError ?? liveError;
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

  const calibrating = uiStore.use((s) => s.tool.kind === 'calibrate');
  useEffect(() => {
    if (window.innerWidth <= 760) setPanelOpen(!calibrating);
  }, [calibrating]);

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
      <TopBar floor={floor} onMenu={onMenu} />
      <ToolRail floor={floor} />
      <main>
        <Canvas />
        <Banner />
        <ToolHint floor={floor} />
        <Welcome />
        <Notice />
      </main>
      <aside className={panelOpen ? '' : 'closed'}>
        <button type="button" className="panel-toggle" aria-expanded={panelOpen} onClick={() => setPanelOpen(!panelOpen)}>
          {panelOpen ? 'Hide panel' : 'Show panel'}
        </button>
        <div className="panel">
          {mode === 'live' && <LivePanel floor={floor} />}
          {mode === 'layout' && <LayoutPanel floor={floor} />}
          {mode === 'sensors' && <SensorsPanel floor={floor} />}
          {mode === 'zones' && <ZonesPanel floor={floor} />}
        </div>
      </aside>
      {mode === 'live' && <HistoryBar floor={floor} />}
      {dialog === 'apply' && <ApplyDialog />}
      {dialog === 'furniture' && <FurnitureDialog />}
      {dialog === 'floors' && <FloorsDialog />}
      {dialog === 'import' && <ImportDialog floor={floor} />}
    </div>
  );
};
