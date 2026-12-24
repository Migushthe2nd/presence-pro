import { useCallback, useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';
import { add, bounds, dist, normalizeAngle, rotate, sub } from '../../../shared/geometry';
import { MAX_POINTS, type Floor, type Pt } from '../../../shared/plan';
import { createDoor, createFurniture, createRoom, createZone, duplicateFurniture, placeSensor } from '../create';
import { FURNITURE_CATALOG } from '../furniture/catalog';
import * as ops from '../ops';
import { dragFloor, editFloor, endDrag, redo, startDrag, undo } from '../planStore';
import { doorPoints, snap, snapLines, type SnapLines } from '../snap';
import { canEdit, currentFloor, deselect, manyKind, notify, select, selectedIds, selectMany, stopTool, toggleSelected, uiStore, useFloor, type Selection, type Tool } from '../ui';
import { calibrationStore, placesFor, reachOf, removeLastSpot, workingSensors } from '../calibrate';
import { CalibrationMarks, FurnitureLayer, Label, path, People, RoomFills, Sensors, Walls, Zones } from './layers';

interface View {
  x: number;
  y: number;
  /** Pixels per millimetre. */
  scale: number;
}

interface Gesture {
  move: (world: Pt, e: PointerEvent) => void;
  end: (world: Pt) => void;
  cancel: () => void;
}

interface Guides {
  x: number | null;
  y: number | null;
}

const MIN_SCALE = 0.004;
const MAX_SCALE = 1.5;
const GRID_MM = 50;
const SNAP_PX = 10;
const WALL_REACH_PX = 40;
/** The middle of the map as it is shown now, which is where the cross is. */
let middle: Pt = { x: 0, y: 0 };
export const mapCentre = (): Pt => middle;

const NO_GUIDES: Guides = { x: null, y: null };

const coarse = window.matchMedia('(pointer: coarse)').matches;
/** Fingers need larger targets than a mouse. */
const HANDLE_HIT_PX = coarse ? 22 : 12;
const CLICK_PX = coarse ? 10 : 4;

/**
 * Checked on the focused element, not the event's: a field can hand a key over by losing focus.
 * An open dialog counts too, as nothing in it has focus while its buttons are disabled.
 */
const isTyping = (): boolean => uiStore.get().dialog !== null || document.activeElement?.closest('input, select') != null;

const furnitureSize = (typeId: string): { width: number; depth: number } => {
  const type = FURNITURE_CATALOG.find((f) => f.id === typeId);
  return { width: type?.defaultWidth ?? 600, depth: type?.defaultDepth ?? 600 };
};

export const Canvas = () => {
  const floor = useFloor();
  const { mode, selection, also, corner, tool, draft, coverage, furniture, fit } = uiStore.use((s) => s);
  const svg = useRef<SVGSVGElement>(null);
  const [size, setSize] = useState({ width: 0, height: 0 });
  const [view, setView] = useState<View>({ x: 0, y: 0, scale: 0.08 });
  const [hover, setHover] = useState<Pt | null>(null);
  const [box, setBox] = useState<{ a: Pt; b: Pt } | null>(null);
  const [guides, setGuides] = useState<Guides>(NO_GUIDES);
  const viewRef = useRef(view);
  viewRef.current = view;
  middle = { x: (size.width / 2 - view.x) / view.scale, y: (size.height / 2 - view.y) / view.scale };
  const pointers = useRef(new Map<number, Pt>());
  const gesture = useRef<Gesture | null>(null);
  const space = useRef(false);
  const px = 1 / view.scale;

  // View

  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => setSize({ width: entry.contentRect.width, height: entry.contentRect.height }));
    observer.observe(svg.current!);
    return () => observer.disconnect();
  }, []);

  /** Set once someone pans or zooms; from then on the view is theirs. */
  const moved = useRef(false);
  const fitted = useRef({ request: '', size });
  useEffect(() => {
    if (!floor || size.width === 0) return;
    const request = `${floor.id}/${fit}`;
    const last = fitted.current;
    // For a new floor or request, and when a panel opens before anyone chose a view. Never because of an edit.
    if (last.request === request && (last.size === size || moved.current)) return;
    fitted.current = { request, size };
    moved.current = false;
    const points = [...floor.rooms.flatMap((r) => r.points), ...floor.zones.flatMap((z) => z.points), ...floor.sensors];
    const b = points.length > 0 ? bounds(points) : { minX: 0, minY: 0, maxX: 6000, maxY: 5000 };
    const margin = Math.min(60, size.width * 0.08);
    const scale = Math.min(
      0.4,
      Math.max(MIN_SCALE, Math.min((size.width - 2 * margin) / Math.max(1, b.maxX - b.minX), (size.height - 2 * margin) / Math.max(1, b.maxY - b.minY))),
    );
    setView({
      scale,
      x: size.width / 2 - ((b.minX + b.maxX) / 2) * scale,
      y: size.height / 2 - ((b.minY + b.maxY) / 2) * scale,
    });
  }, [floor, size, fit]);

  const screenOf = (e: { clientX: number; clientY: number }): Pt => {
    const rect = svg.current!.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  };
  const worldOf = (p: Pt): Pt => {
    const v = viewRef.current;
    return { x: (p.x - v.x) / v.scale, y: (p.y - v.y) / v.scale };
  };
  const zoomAt = useCallback((p: Pt, factor: number) => {
    moved.current = true;
    setView((v) => {
      const scale = Math.min(MAX_SCALE, Math.max(MIN_SCALE, v.scale * factor));
      const k = scale / v.scale;
      return { scale, x: p.x - (p.x - v.x) * k, y: p.y - (p.y - v.y) * k };
    });
  }, []);

  useEffect(() => {
    const element = svg.current!;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      // Trackpads send pinches as ctrl + wheel with small steps.
      zoomAt(screenOf(e), Math.exp(-e.deltaY * (e.ctrlKey ? 0.01 : 0.0015)));
    };
    // React adds wheel listeners as passive, which cannot stop the page from scrolling.
    element.addEventListener('wheel', onWheel, { passive: false });
    return () => element.removeEventListener('wheel', onWheel);
  }, [zoomAt]);

  // Snapping

  const snapped = (points: Pt[], lines: SnapLines, e: { altKey: boolean }): Pt => {
    if (!uiStore.get().snap || e.altKey) {
      setGuides(NO_GUIDES);
      return { x: 0, y: 0 };
    }
    const result = snap(points, lines, SNAP_PX / viewRef.current.scale, GRID_MM);
    setGuides({ x: result.x, y: result.y });
    return result.delta;
  };

  const drawLines = (what: 'room' | 'zone'): SnapLines => {
    const lines = snapLines(currentFloor()!, new Set(), what === 'zone');
    const placed = uiStore.get().draft;
    return { xs: [...lines.xs, ...placed.map((p) => p.x)], ys: [...lines.ys, ...placed.map((p) => p.y)] };
  };

  // Gestures

  /** Follow the pointer only once it really moves, so a click never shifts anything. */
  const dragging = (start: PointerEvent, onMove: (world: Pt, delta: Pt, e: PointerEvent) => void, options: {
    begin?: () => void; click?: (world: Pt) => void; done?: (world: Pt) => void; cancel?: () => void;
  }): Gesture => {
    const from = screenOf(start);
    const origin = worldOf(from);
    let moving = false;
    return {
      move: (world, e) => {
        if (!moving && dist(screenOf(e), from) < CLICK_PX) return;
        if (!moving) options.begin?.();
        moving = true;
        onMove(world, sub(world, origin), e);
      },
      end: (world) => (moving ? options.done?.(world) : options.click?.(world)),
      cancel: () => {
        if (moving) options.cancel?.();
      },
    };
  };

  const pan = (start: PointerEvent, click?: (world: Pt) => void): Gesture => {
    const from = screenOf(start);
    const base = viewRef.current;
    return dragging(
      start,
      (_world, _delta, e) => {
        const p = screenOf(e);
        moved.current = true;
        setView({ ...base, x: base.x + p.x - from.x, y: base.y + p.y - from.y });
      },
      { click },
    );
  };

  const edit = (start: PointerEvent, floorId: string, change: (floor: Floor, delta: Pt, world: Pt, e: PointerEvent) => Floor, click?: () => void): Gesture =>
    dragging(start, (world, delta, e) => dragFloor(floorId, (f) => change(f, delta, world, e)), {
      begin: startDrag,
      click,
      done: () => endDrag(true),
      cancel: () => endDrag(false),
    });

  /** Drag corners and walls of the selected room or zone. */
  const editOutline = (start: PointerEvent, f: Floor, sel: Selection, part: string, index: number): Gesture | null => {
    const isRoom = sel.kind === 'room';
    const shape = isRoom ? f.rooms.find((r) => r.id === sel.id) : f.zones.find((z) => z.id === sel.id);
    if (!shape) return null;
    const lines = snapLines(f, new Set([sel.id]), !isRoom);
    const base = shape.points;
    const others = (moved: number[]): SnapLines => {
      const still = base.filter((_, i) => !moved.includes(i));
      return { xs: [...lines.xs, ...still.map((p) => p.x)], ys: [...lines.ys, ...still.map((p) => p.y)] };
    };
    const write = (floorNow: Floor, points: Pt[]): Floor =>
      isRoom ? ops.updateRoom(floorNow, sel.id, (r) => ops.reshapeRoom(r, points)) : ops.updateZone(floorNow, sel.id, { points });

    if (part === 'wall') {
      const j = (index + 1) % base.length;
      return edit(start, f.id, (now, delta, _world, e) => {
        const moved = ops.moveWall(base, index, delta);
        const extra = snapped([moved[index]], others([index, j]), e);
        return write(now, ops.moveWall(base, index, add(delta, extra)));
      });
    }
    if (part === 'middle' && base.length >= MAX_POINTS) {
      notify(`At most ${MAX_POINTS} corners.`, true);
      return null;
    }
    const corner = part === 'middle' ? index + 1 : index;
    return edit(
      start,
      f.id,
      (now, _delta, world, e) => {
        const p = add(world, snapped([world], others(part === 'middle' ? [] : [index]), e));
        return write(now, part === 'middle' ? ops.insertPoint(base, index, p) : base.map((q, i) => (i === corner ? p : q)));
      },
      () => uiStore.set({ corner: part === 'corner' && uiStore.get().corner !== index ? index : null }),
    );
  };

  const editItem = (start: PointerEvent, f: Floor, kind: string, id: string, part: string | undefined): Gesture | null => {
    const click = () => select(kind as Selection['kind'], id);
    const isSelected = selectedIds(kind as Selection['kind']).includes(id);
    // Dragging one of several moves them all.
    const together = isSelected ? selectedIds(kind as Selection['kind']) : [id];

    if (kind === 'room' || kind === 'zone') {
      // Large areas only move once selected. Otherwise dragging across the plan would move them by accident.
      if (!isSelected) return pan(start, click);
      const lines = snapLines(f, new Set(together), kind === 'zone');
      if (kind === 'zone') {
        const base = f.zones.find((z) => z.id === id)!.points;
        return edit(start, f.id, (now, delta, _w, e) => {
          const extra = snapped(base.map((p) => add(p, delta)), lines, e);
          return ops.moveItems(now, 'zone', together, add(delta, extra));
        });
      }
      const room = f.rooms.find((r) => r.id === id)!;
      const contents = ops.contentsOf(f, room);
      const theirDoors = doorPoints(f, (r) => r !== id);
      const all = { xs: [...lines.xs, ...theirDoors.map((p) => p.x)], ys: [...lines.ys, ...theirDoors.map((p) => p.y)] };
      const handles = [...room.points, ...doorPoints(f, (r) => r === id)];
      return edit(start, f.id, (now, delta, _w, e) => {
        const extra = snapped(handles.map((p) => add(p, delta)), all, e);
        return ops.moveRoom(now, id, contents, add(delta, extra));
      });
    }

    if (kind === 'door') {
      const door = f.rooms.flatMap((r) => r.doors).find((d) => d.id === id)!;
      return edit(start, f.id, (now, _d, world) => ops.placeDoor(now, door, world, Infinity) ?? now, click);
    }

    if (kind === 'sensor') {
      const base = f.sensors.find((s) => s.id === id)!;
      if (part === 'turn') {
        return edit(start, f.id, (now, _d, world, e) => {
          const look = sub(world, base);
          let rotation = (Math.atan2(-look.x, look.y) * 180) / Math.PI;
          if (uiStore.get().snap && !e.altKey) rotation = Math.round(rotation / 5) * 5;
          return ops.updateSensor(now, id, { rotation: normalizeAngle(Math.round(rotation * 10) / 10) });
        });
      }
      return edit(
        start,
        f.id,
        (now, delta, _w, e) => {
          const p = add(base, delta);
          const extra = snapped([p], snapLines(f, new Set(), false), e);
          return ops.updateSensor(now, id, add(p, extra));
        },
        click,
      );
    }

    if (kind === 'furniture') {
      const base = f.furniture.find((x) => x.id === id)!;
      if (part === 'turn') {
        return edit(start, f.id, (now, _d, world, e) => {
          const up = sub(world, base);
          let rotation = (Math.atan2(up.x, -up.y) * 180) / Math.PI;
          if (uiStore.get().snap && !e.altKey) rotation = Math.round(rotation / 15) * 15;
          return ops.updateFurniture(now, id, { rotation: normalizeAngle(Math.round(rotation)) });
        });
      }
      if (part === 'size') {
        const [sx, sy] = [Number(start.target instanceof Element && start.target.getAttribute('data-sx')), Number(start.target instanceof Element && start.target.getAttribute('data-sy'))];
        // The opposite corner stays put.
        const fixed = add(base, rotate({ x: (-sx * base.width) / 2, y: (-sy * base.depth) / 2 }, base.rotation));
        return edit(start, f.id, (now, _d, world) => {
          const local = rotate(sub(world, fixed), -base.rotation);
          const grid = uiStore.get().snap ? GRID_MM : 10;
          const width = Math.max(100, Math.round((local.x * sx) / grid) * grid);
          const depth = Math.max(100, Math.round((local.y * sy) / grid) * grid);
          const centre = add(fixed, rotate({ x: (sx * width) / 2, y: (sy * depth) / 2 }, base.rotation));
          return ops.updateFurniture(now, id, { ...centre, width, depth });
        });
      }
      return edit(
        start,
        f.id,
        (now, delta, _w, e) => {
          const p = add(base, delta);
          // Its edges line up with walls, not its middle.
          const quarter = Math.abs(base.rotation % 180) === 90;
          const [w, d] = quarter ? [base.depth, base.width] : [base.width, base.depth];
          const edges = [{ x: p.x - w / 2, y: p.y - d / 2 }, { x: p.x + w / 2, y: p.y + d / 2 }];
          return ops.moveItems(now, 'furniture', together, add(delta, snapped(edges, snapLines(f, new Set(), false), e)));
        },
        click,
      );
    }
    return null;
  };

  /** With Shift, a click adds one or takes it away, and a drag adds everything in a box. */
  const selectMore = (start: PointerEvent, f: Floor, kind: ops.Many, id: string | null): Gesture => {
    const a = worldOf(screenOf(start));
    let b = a;
    return dragging(
      start,
      (world) => {
        b = world;
        setBox({ a, b });
      },
      {
        done: () => {
          setBox(null);
          selectMany(kind, [...new Set([...selectedIds(kind), ...ops.itemsIn(f, kind, a, b)])]);
        },
        cancel: () => setBox(null),
        click: () => id && toggleSelected(kind, id),
      },
    );
  };

  const applyTool = (start: PointerEvent, f: Floor, active: Tool): Gesture => {
    const reach = WALL_REACH_PX / viewRef.current.scale;
    switch (active.kind) {
      case 'draw': {
        const what = active.what;
        const finish = (points: Pt[]) => (what === 'room' ? createRoom(f, points) : createZone(f, what, points));
        const lines = drawLines(what === 'room' ? 'room' : 'zone');
        if (active.shape === 'box') {
          const first = worldOf(screenOf(start));
          const a = add(first, snapped([first], lines, start));
          let b = a;
          return dragging(
            start,
            (world, _d, e) => {
              b = add(world, snapped([world], lines, e));
              setBox({ a, b });
            },
            {
              done: () => {
                setBox(null);
                if (Math.min(Math.abs(b.x - a.x), Math.abs(b.y - a.y)) >= 100) finish(ops.rectangle(a, b));
              },
              cancel: () => setBox(null),
              click: () => notify('Press, drag to the opposite corner, and let go.'),
            },
          );
        }
        return pan(start, (world) => {
          const placed = uiStore.get().draft;
          if (placed.length >= 3 && dist(world, placed[0]) * viewRef.current.scale < HANDLE_HIT_PX) return finish(placed);
          if (placed.length >= MAX_POINTS) return notify(`At most ${MAX_POINTS} corners.`, true);
          uiStore.set({ draft: [...placed, add(world, snapped([world], lines, start))] });
        });
      }
      case 'door':
        return pan(start, (world) => {
          if (!createDoor(f, world, reach)) notify('Click on a wall to put a door there.');
        });
      case 'furniture':
        return pan(start, (world) => createFurniture(f, active.typeId, furnitureSize(active.typeId), world));
      case 'sensor':
        return pan(start, (world) => placeSensor(f, active.sensorId, world, reach));
      case 'calibrate':
        return pan(start, (world) => {
          const { checked, cross, busy, skipped } = calibrationStore.get();
          if (!checked || cross || busy) return;
          const near = placesFor(f, workingSensors(f, active.sensorId), reachOf).toSorted((a, b) => dist(a.at, world) - dist(b.at, world))[0];
          if (near && dist(near.at, world) <= reach) calibrationStore.set({ picked: near.id, skipped: skipped.filter((id) => id !== near.id) });
          else notify('Tap a dashed circle, or choose Another place.');
        });
      default:
        return pan(start, deselect);
    }
  };

  const pinch = (): Gesture => {
    const [a, b] = [...pointers.current.values()];
    const base = viewRef.current;
    const middle = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
    const spread = Math.max(1, dist(a, b));
    return {
      move: () => {
        const [p, q] = [...pointers.current.values()];
        if (!p || !q) return;
        const scale = Math.min(MAX_SCALE, Math.max(MIN_SCALE, (base.scale * dist(p, q)) / spread));
        const k = scale / base.scale;
        moved.current = true;
        setView({ scale, x: (p.x + q.x) / 2 - (middle.x - base.x) * k, y: (p.y + q.y) / 2 - (middle.y - base.y) * k });
      },
      end: () => {},
      cancel: () => {},
    };
  };

  const onPointerDown = (event: ReactPointerEvent<SVGSVGElement>) => {
    const e = event.nativeEvent;
    // Typing in a panel field is saved on blur. That has to happen before this gesture looks at the plan.
    if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
    const f = currentFloor();
    if (!f || e.button > 1) return;
    try {
      svg.current!.setPointerCapture(e.pointerId);
    } catch {
      // Some embedded browsers refuse. A release outside the drawing then goes unseen; see onPointerMove.
    }
    pointers.current.set(e.pointerId, screenOf(e));
    if (pointers.current.size > 1) {
      gesture.current?.cancel();
      gesture.current = pointers.current.size === 2 ? pinch() : null;
      return;
    }
    // Normally gone already, unless the browser never told us that the last one ended.
    gesture.current?.cancel();
    if (e.button === 1 || space.current) {
      gesture.current = pan(e);
      return;
    }
    const { tool: active, selection: sel } = uiStore.get();
    if (active.kind !== 'select') {
      gesture.current = applyTool(e, f, active);
      return;
    }
    const hit = (e.target as Element).closest('[data-hit]');
    const kind = hit?.getAttribute('data-hit');
    const id = hit?.getAttribute('data-id');
    const many = manyKind();
    if (e.shiftKey && many && !hit?.getAttribute('data-part') && (many === 'zone' || uiStore.get().furniture)) {
      gesture.current = selectMore(e, f, many, kind === many && id ? id : null);
    } else if (kind === 'outline' && sel) {
      gesture.current = editOutline(e, f, sel, hit!.getAttribute('data-part')!, Number(hit!.getAttribute('data-i')));
    } else if (kind && id) {
      gesture.current = canEdit(kind)
        ? editItem(e, f, kind, id, hit!.getAttribute('data-part') ?? undefined)
        : pan(e, () => select(kind as Selection['kind'], id));
    } else {
      gesture.current = pan(e, deselect);
    }
  };

  const onPointerMove = (event: ReactPointerEvent<SVGSVGElement>) => {
    const e = event.nativeEvent;
    const world = worldOf(screenOf(e));
    if (pointers.current.has(e.pointerId) && e.pointerType === 'mouse' && e.buttons === 0) return release(event, false);
    if (pointers.current.has(e.pointerId)) {
      pointers.current.set(e.pointerId, screenOf(e));
      gesture.current?.move(world, e);
      return;
    }
    const active = uiStore.get().tool;
    if (active.kind === 'draw') setHover(add(world, snapped([world], drawLines(active.what === 'room' ? 'room' : 'zone'), e)));
    else if (active.kind !== 'select') setHover(world);
  };

  const release = (event: ReactPointerEvent<SVGSVGElement>, cancelled: boolean) => {
    const e = event.nativeEvent;
    if (!pointers.current.delete(e.pointerId)) return;
    const current = gesture.current;
    // After a pinch the remaining finger must not start dragging.
    gesture.current = null;
    if (cancelled) current?.cancel();
    else current?.end(worldOf(screenOf(e)));
    setGuides(NO_GUIDES);
  };

  useEffect(() => {
    if (tool.kind === 'select') {
      setHover(null);
      setGuides(NO_GUIDES);
    }
  }, [tool]);

  // Keyboard

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (isTyping()) return;
      const ui = uiStore.get();
      const f = currentFloor();
      const command = e.metaKey || e.ctrlKey;
      const key = e.key.toLowerCase();
      if (key === ' ') {
        space.current = true;
        if (document.activeElement === document.body) e.preventDefault();
        return;
      }
      if (command && (key === 'z' || key === 'y') && ui.mode === 'live') {
        // The buttons are hidden here as well: nothing changes by accident in Live.
        e.preventDefault();
      } else if (command && (key === 'z' || key === 'y') && ui.tool.kind === 'calibrate') {
        // The spots belong to the plan as it is now.
        e.preventDefault();
        if (key === 'z' && !e.shiftKey) removeLastSpot();
      } else if (command && key === 'z') {
        e.preventDefault();
        if (e.shiftKey) redo();
        else undo();
      } else if (command && key === 'y') {
        e.preventDefault();
        redo();
      } else if (command && key === 'd') {
        e.preventDefault();
        if (f && ui.mode === 'layout') duplicateFurniture(f, selectedIds('furniture'));
      } else if (command && key === 'a') {
        const kind = manyKind();
        if (!f || !kind || ui.tool.kind !== 'select') return;
        e.preventDefault();
        selectMany(kind, (kind === 'zone' ? f.zones : f.furniture).map((i) => i.id));
      } else if (command) {
        return;
      } else if (key === 'escape') {
        if (gesture.current) {
          gesture.current.cancel();
          gesture.current = null;
          setGuides(NO_GUIDES);
        } else if (ui.tool.kind !== 'select') stopTool();
        else deselect();
      } else if (key === 'enter' && ui.tool.kind === 'draw') finishDraft();
      else if ((key === 'backspace' || key === 'delete') && ui.draft.length > 0) uiStore.set({ draft: ui.draft.slice(0, -1) });
      else if (key === 'backspace' || key === 'delete') {
        if (f && ui.selection) removeSelected(f, ui.selection);
      } else if (key.startsWith('arrow') && f && ui.selection) {
        const amount = e.shiftKey ? 100 : 10;
        const delta = { arrowleft: { x: -amount, y: 0 }, arrowright: { x: amount, y: 0 }, arrowup: { x: 0, y: -amount }, arrowdown: { x: 0, y: amount } }[key];
        if (delta && nudge(f, ui.selection, delta)) e.preventDefault();
      }
    };
    const onKeyUp = (e: KeyboardEvent) => {
      if (e.key === ' ') space.current = false;
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, []);

  if (!floor) return <svg ref={svg} className="canvas" />;

  // Several at once can only be moved, copied or removed.
  const single = also.length === 0;
  const shape =
    selection?.kind === 'room' && mode === 'layout'
      ? floor.rooms.find((r) => r.id === selection.id)
      : selection?.kind === 'zone' && mode === 'zones' && single
        ? floor.zones.find((z) => z.id === selection.id)
        : undefined;
  const chosen = (kind: Selection['kind']) => (selection?.kind === kind ? selection.id : null);
  const sensorShown = tool.kind === 'calibrate' ? tool.sensorId : chosen('sensor');
  const idle = tool.kind === 'select';
  const meter = 1000;
  /** Zones are not what someone works on here. */
  const background = mode === 'layout' || mode === 'sensors';

  return (
    <svg
      ref={svg}
      className={`canvas ${idle ? '' : 'drawing'}`}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={(e) => release(e, false)}
      onPointerCancel={(e) => release(e, true)}
      onPointerLeave={() => pointers.current.size === 0 && setHover(null)}
      onDoubleClick={() => tool.kind === 'draw' && finishDraft()}
      role="application"
      aria-label={`Floor plan of ${floor.name}`}
    >
      <defs>
        <pattern id="grid" width={meter} height={meter} patternUnits="userSpaceOnUse">
          <path d={`M${meter} 0H0V${meter}`} className="grid-line" strokeWidth={px} />
        </pattern>
        <pattern id="hatch" width={9 * px} height={9 * px} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <path d={`M0 0V${9 * px}`} stroke="currentColor" strokeWidth={2.5 * px} opacity={0.55} />
        </pattern>
      </defs>
      <g transform={`translate(${view.x} ${view.y}) scale(${view.scale})`}>
        {view.scale > 0.012 && (
          <rect x={-view.x * px} y={-view.y * px} width={size.width * px} height={size.height * px} fill="url(#grid)" className="quiet" />
        )}
        <RoomFills floor={floor} px={px} selected={chosen('room')} active={idle && mode === 'layout'} live={mode === 'live'} />
        <Sensors part="coverage" floor={floor} px={px} selected={sensorShown} active={false} coverage={coverage} />
        {furniture && <FurnitureLayer floor={floor} px={px} selected={chosen('furniture')} also={also} active={idle && mode === 'layout'} />}
        {!background && <Zones floor={floor} px={px} selected={chosen('zone')} also={also} active={idle} labels />}
        <Walls floor={floor} px={px} selected={chosen('door')} active={idle && mode === 'layout'} />
        {background && (
          <g opacity={0.45}>
            <Zones floor={floor} px={px} selected={null} active={false} labels={false} />
          </g>
        )}
        {shape && <OutlineHandles points={shape.points} px={px} walls={selection!.kind === 'room'} chosen={corner} />}
        <Sensors part="icons" floor={floor} px={px} selected={sensorShown} active={idle && mode === 'sensors'} coverage={coverage} />
        {idle && mode === 'layout' && single && selection?.kind === 'furniture' && <FurnitureHandles floor={floor} id={selection.id} px={px} />}
        {idle && mode === 'sensors' && selection?.kind === 'sensor' && <SensorHandle floor={floor} id={selection.id} px={px} />}
        <People floor={floor} px={px} />
        {tool.kind === 'calibrate' && <CalibrationMarks floor={floor} px={px} sensorId={tool.sensorId} />}
        <Draft tool={tool} draft={draft} hover={hover} box={box} floor={floor} px={px} />
        {guides.x !== null && <path d={`M${guides.x} ${-view.y * px}v${size.height * px}`} className="guide" strokeWidth={px} />}
        {guides.y !== null && <path d={`M${-view.x * px} ${guides.y}h${size.width * px}`} className="guide" strokeWidth={px} />}
      </g>
      {tool.kind === 'calibrate' && <Cross x={size.width / 2} y={size.height / 2} />}
      <ScaleBar scale={view.scale} height={size.height} />
    </svg>
  );
};

export const finishDraft = (): void => {
  const { tool, draft } = uiStore.get();
  const floor = currentFloor();
  // A double click adds the same corner twice.
  const points = draft.filter((p, i) => i === 0 || dist(p, draft[i - 1]) > 20);
  if (tool.kind !== 'draw' || !floor || points.length < 3) return;
  if (tool.what === 'room') createRoom(floor, points);
  else createZone(floor, tool.what, points);
};

/** Remove the clicked corner of the selected room or zone. */
export const removeCorner = (floor: Floor): void => {
  const { selection, corner } = uiStore.get();
  if (!selection || corner === null) return;
  editFloor(floor.id, (f) => {
    if (selection.kind === 'room') return ops.updateRoom(f, selection.id, (r) => ops.reshapeRoom(r, ops.removePoint(r.points, corner)));
    const zone = f.zones.find((z) => z.id === selection.id);
    return zone ? ops.updateZone(f, zone.id, { points: ops.removePoint(zone.points, corner) }) : f;
  });
  uiStore.set({ corner: null });
};

/** What the Delete key and the Remove buttons do. */
export const removeSelected = (floor: Floor, { kind, id }: Selection): void => {
  const { corner } = uiStore.get();
  if (!canEdit(kind)) return;
  if (corner !== null) return removeCorner(floor);
  const ids = selectedIds(kind).includes(id) ? selectedIds(kind) : [id];
  editFloor(floor.id, (f) => {
    switch (kind) {
      case 'room':
        return { ...f, rooms: f.rooms.filter((r) => r.id !== id) };
      case 'door':
        return { ...f, rooms: f.rooms.map((r) => ({ ...r, doors: r.doors.filter((d) => d.id !== id) })) };
      case 'furniture':
        return { ...f, furniture: f.furniture.filter((x) => !ids.includes(x.id)) };
      case 'sensor':
        return { ...f, sensors: f.sensors.filter((s) => s.id !== id) };
      case 'zone':
        return { ...f, zones: f.zones.filter((z) => !ids.includes(z.id)) };
    }
  });
  deselect();
};

const nudge = (floor: Floor, { kind, id }: Selection, delta: Pt): boolean => {
  if (!canEdit(kind)) return false;
  if (kind === 'zone' || kind === 'furniture') {
    editFloor(floor.id, (f) => ops.moveItems(f, kind, selectedIds(kind), delta));
  } else if (kind === 'sensor') {
    editFloor(floor.id, (f) => {
      const s = f.sensors.find((x) => x.id === id)!;
      return ops.updateSensor(f, id, add(s, delta));
    });
  } else if (kind === 'room') {
    editFloor(floor.id, (f) => ops.moveRoom(f, id, ops.contentsOf(f, f.rooms.find((r) => r.id === id)!), delta));
  } else return false;
  return true;
};

const meters = (mm: number): string => `${(mm / 1000).toFixed(2)} m`;

const WallLengths = ({ points, px, closed }: { points: Pt[]; px: number; closed: boolean }) => (
  <>
    {points.slice(0, closed ? undefined : -1).map((a, i) => {
      const b = points[(i + 1) % points.length];
      const length = dist(a, b);
      if (length / px < 44) return null;
      return (
        <Label key={i} at={{ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 - 10 * px }} px={px} size={11}>
          {meters(length)}
        </Label>
      );
    })}
  </>
);

const OutlineHandles = ({ points, px, walls, chosen }: { points: Pt[]; px: number; walls: boolean; chosen: number | null }) => (
  <g className="handles">
    {points.map((a, i) => {
      const b = points[(i + 1) % points.length];
      return (
        <g key={i}>
          <path d={`M${a.x} ${a.y}L${b.x} ${b.y}`} className="edge-hit" strokeWidth={HANDLE_HIT_PX * px} data-hit="outline" data-part="wall" data-i={i} />
          {dist(a, b) / px > 40 && (
            <g data-hit="outline" data-part="middle" data-i={i} className="handle middle">
              <circle cx={(a.x + b.x) / 2} cy={(a.y + b.y) / 2} r={HANDLE_HIT_PX * px} fill="transparent" />
              <circle cx={(a.x + b.x) / 2} cy={(a.y + b.y) / 2} r={3.5 * px} strokeWidth={1.5 * px} />
            </g>
          )}
        </g>
      );
    })}
    {points.map((p, i) => (
      <g key={i} data-hit="outline" data-part="corner" data-i={i} className={`handle ${i === chosen ? 'chosen' : ''}`}>
        <circle cx={p.x} cy={p.y} r={HANDLE_HIT_PX * px} fill="transparent" />
        <circle cx={p.x} cy={p.y} r={5.5 * px} strokeWidth={2 * px} />
      </g>
    ))}
    {walls && <WallLengths points={points} px={px} closed />}
  </g>
);

const FurnitureHandles = ({ floor, id, px }: { floor: Floor; id: string; px: number }) => {
  const item = floor.furniture.find((f) => f.id === id);
  if (!item) return null;
  const top = -item.depth / 2 - 26 * px;
  return (
    <g transform={`translate(${item.x} ${item.y}) rotate(${item.rotation})`} className="handles">
      <path d={`M0 ${-item.depth / 2}V${top}`} className="stem" strokeWidth={px} />
      <g data-hit="furniture" data-id={id} data-part="turn" className="handle turn">
        <circle cx={0} cy={top} r={HANDLE_HIT_PX * px} fill="transparent" />
        <circle cx={0} cy={top} r={5.5 * px} strokeWidth={2 * px} />
      </g>
      {[[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([sx, sy]) => (
        <g key={`${sx}${sy}`} className="handle" data-hit="furniture" data-id={id} data-part="size">
          <circle cx={(sx * item.width) / 2} cy={(sy * item.depth) / 2} r={HANDLE_HIT_PX * px} fill="transparent" data-sx={sx} data-sy={sy} />
          <circle cx={(sx * item.width) / 2} cy={(sy * item.depth) / 2} r={5 * px} strokeWidth={2 * px} data-sx={sx} data-sy={sy} />
        </g>
      ))}
    </g>
  );
};

const SensorHandle = ({ floor, id, px }: { floor: Floor; id: string; px: number }) => {
  const sensor = floor.sensors.find((s) => s.id === id);
  if (!sensor) return null;
  return (
    <g transform={`translate(${sensor.x} ${sensor.y}) rotate(${sensor.rotation})`} className="handles">
      <path d={`M0 ${14 * px}V${64 * px}`} className="stem" strokeWidth={px} />
      <g data-hit="sensor" data-id={id} data-part="turn" className="handle turn">
        <circle cx={0} cy={64 * px} r={HANDLE_HIT_PX * px} fill="transparent" />
        <circle cx={0} cy={64 * px} r={5.5 * px} strokeWidth={2 * px} />
      </g>
    </g>
  );
};

const Draft = ({ tool, draft, hover, box, floor, px }: { tool: Tool; draft: Pt[]; hover: Pt | null; box: { a: Pt; b: Pt } | null; floor: Floor; px: number }) => {
  if (box) {
    const points = ops.rectangle(box.a, box.b);
    return (
      <g className="draft quiet">
        <path d={path(points)} strokeWidth={2 * px} />
        {tool.kind === 'draw' && <WallLengths points={points} px={px} closed />}
      </g>
    );
  }
  if (tool.kind === 'draw' && tool.shape === 'corners') {
    const points = hover ? [...draft, hover] : draft;
    return (
      <g className="draft quiet">
        {points.length > 1 && <path d={path(points, false)} strokeWidth={2 * px} />}
        <WallLengths points={points} px={px} closed={false} />
        {draft.map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r={(i === 0 && draft.length > 2 ? 8 : 4) * px} strokeWidth={2 * px} />
        ))}
      </g>
    );
  }
  if (!hover) return null;
  if (tool.kind === 'door') {
    const wall = ops.nearestWall(floor.rooms, hover);
    return wall && wall.distance < WALL_REACH_PX * px ? <circle cx={wall.point.x} cy={wall.point.y} r={9 * px} className="ghost quiet" strokeWidth={2 * px} /> : null;
  }
  if (tool.kind === 'sensor') {
    const pose = ops.mountSensor(floor.rooms, hover, WALL_REACH_PX * px) ?? { ...hover, rotation: 0 };
    return (
      <g transform={`translate(${pose.x} ${pose.y}) rotate(${pose.rotation})`} className="ghost quiet">
        <path d={`M0 0L${5196} 3000A6000 6000 0 0 1 -5196 3000Z`} strokeWidth={px} />
        <circle r={7 * px} strokeWidth={2 * px} />
      </g>
    );
  }
  if (tool.kind === 'furniture') {
    const { width, depth } = furnitureSize(tool.typeId);
    return <rect x={hover.x - width / 2} y={hover.y - depth / 2} width={width} height={depth} className="ghost quiet" strokeWidth={2 * px} />;
  }
  return null;
};

const Cross = ({ x, y }: { x: number; y: number }) =>
  calibrationStore.use((s) => s.cross && !s.busy) ? (
    <g className="cross quiet" transform={`translate(${x} ${y})`}>
      <circle r={16} />
      <path d="M-26 0H-5M5 0H26M0 -26V-5M0 5V26" />
    </g>
  ) : null;

const ScaleBar = ({ scale, height }: { scale: number; height: number }) => {
  const length = [100, 250, 500, 1000, 2000, 5000, 10_000, 20_000].find((mm) => mm * scale >= 50) ?? 20_000;
  return (
    <g className="scale-bar quiet" transform={`translate(16 ${height - 16})`}>
      <path d={`M0 -5V0H${length * scale}V-5`} />
      <text x={(length * scale) / 2} y={-6}>
        {length < 1000 ? `${length / 10} cm` : `${length / 1000} m`}
      </text>
    </g>
  );
};
