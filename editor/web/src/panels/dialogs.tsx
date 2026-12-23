import { useEffect, useMemo, useState } from 'react';
import type { Floor } from '../../../shared/plan';
import type { ImportedRoom } from '../../../shared/protocol';
import { api, friendlyName } from '../api';
import { useChanges, type Change } from '../changes';
import { FURNITURE_CATALOG, FURNITURE_GROUPS } from '../furniture/catalog';
import { furnitureShapes } from '../furniture/icons';
import { liveStore } from '../liveStore';
import * as ops from '../ops';
import { addFloor, applyPlan, editFloor, editPlan, planStore } from '../planStore';
import { newId } from '../store';
import { notify, setMode, setTool, showFloor, uiStore } from '../ui';
import { Dialog, IconButton, TextField, Toggle } from './controls';

const close = () => uiStore.set({ dialog: null });

// Apply

const VERB = { add: 'New', change: 'Change', remove: 'Remove' } as const;
const KIND = { floor: 'Floor', room: 'Room', zone: 'Zone', exclusion: 'Exclusion', sensor: 'Sensor' } as const;

/** What else in Home Assistant uses the entities of something that will be removed. */
const UsedBy = ({ id }: { id: string }) => {
  const entities = liveStore.use((s) => s.entities);
  const [users, setUsers] = useState<string[]>([]);
  useEffect(() => {
    let current = true;
    const ids = ['occupancy', 'people'].flatMap((kind) => entities[`${id}-${kind}`] ?? []);
    Promise.all(ids.map((entityId) => api.usedBy(entityId))).then(
      (lists) => current && setUsers([...new Set(lists.flat())]),
      () => {},
    );
    return () => {
      current = false;
    };
  }, [id, entities]);
  if (users.length === 0) return null;
  return <em className="problem">Still used by {users.map(friendlyName).join(', ')}.</em>;
};

const ChangeRow = ({ change }: { change: Change }) => {
  const sensor = liveStore.use((s) => (change.kind === 'sensor' ? s.sensors?.find((i) => i.id === change.id)?.name : undefined));
  const entities = change.kind === 'floor' || change.kind === 'room' || change.kind === 'zone';
  return (
    <li>
      <strong>{VERB[change.what]}</strong>
      <span>
        {KIND[change.kind]} {change.name ?? sensor ?? 'that is not in Home Assistant'}
        {change.how.length > 0 && <small>{change.how.join(', ')}</small>}
        {change.what === 'remove' && entities && (
          <>
            <small>Its entities disappear from Home Assistant.</small>
            <UsedBy id={change.id} />
          </>
        )}
      </span>
    </li>
  );
};

export const ApplyDialog = () => {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const changes = useChanges();
  const apply = async () => {
    setBusy(true);
    setError(null);
    try {
      await applyPlan();
      close();
      notify('Applied. Home Assistant uses this plan now.');
    } catch (e) {
      setError((e as Error).message);
    }
    setBusy(false);
  };
  return (
    <Dialog
      title="Apply to Home Assistant"
      onClose={() => !busy && close()}
      footer={
        <>
          <button type="button" onClick={close} disabled={busy}>
            Not now
          </button>
          <button type="button" className="primary" onClick={apply} disabled={busy || changes.length === 0}>
            {busy ? 'Applying…' : 'Apply'}
          </button>
        </>
      }
    >
      {changes.length === 0 && <p>Home Assistant already uses this plan.</p>}
      {error && <p className="problem">{error}</p>}
      <ul className="changes">
        {changes.map((c) => (
          <ChangeRow key={`${c.kind}/${c.id}`} change={c} />
        ))}
      </ul>
    </Dialog>
  );
};

// Furniture

export const FurnitureDialog = () => {
  const [search, setSearch] = useState('');
  const found = useMemo(() => FURNITURE_CATALOG.filter((f) => f.label.toLowerCase().includes(search.trim().toLowerCase())), [search]);
  return (
    <Dialog title="Add furniture" onClose={close} wide>
      <input type="search" aria-label="Search furniture" placeholder="Search" value={search} onChange={(e) => setSearch(e.target.value)} />
      {FURNITURE_GROUPS.map((group) => {
        const items = found.filter((f) => f.category === group.id);
        if (items.length === 0) return null;
        return (
          <section key={group.id}>
            <h3>{group.label}</h3>
            <div className="catalog">
              {items.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => {
                    close();
                    setTool({ kind: 'furniture', typeId: f.id });
                  }}
                >
                  <svg viewBox="-4 -4 108 108" aria-hidden="true">
                    {furnitureShapes(f.id)}
                  </svg>
                  {f.label}
                </button>
              ))}
            </div>
          </section>
        );
      })}
      {found.length === 0 && <p>Nothing found. Pick something with about the same shape and change its size.</p>}
    </Dialog>
  );
};

// Floors

export const FloorsDialog = () => {
  const plan = planStore.use((s) => s.plan);
  if (!plan) return null;
  const move = (index: number, by: number) =>
    editPlan((p) => {
      const floors = [...p.floors];
      const [floor] = floors.splice(index, 1);
      floors.splice(index + by, 0, floor);
      return { ...p, floors };
    });
  return (
    <Dialog
      title="Floors"
      onClose={close}
      footer={
        <button
          type="button"
          className="primary"
          onClick={() => {
            const id = newId();
            addFloor(id, `Floor ${plan.floors.length + 1}`);
            showFloor(id);
          }}
        >
          Add a floor
        </button>
      }
    >
      {plan.floors.map((floor, i) => (
        <div key={floor.id} className="floor-row">
          <TextField label={`${floor.rooms.length} rooms, ${floor.sensors.length} sensors`} value={floor.name} onSave={(name) => editFloor(floor.id, (f) => ({ ...f, name }))} />
          <IconButton icon="up" label={`Move ${floor.name} up`} disabled={i === 0} onClick={() => move(i, -1)} />
          <IconButton icon="down" label={`Move ${floor.name} down`} disabled={i === plan.floors.length - 1} onClick={() => move(i, 1)} />
          <button
            type="button"
            className="danger"
            disabled={plan.floors.length === 1}
            onClick={() => {
              editPlan((p) => ({ ...p, floors: p.floors.filter((f) => f.id !== floor.id) }));
              // Where the Undo button is.
              setMode('layout');
              notify(`Removed ${floor.name}. Undo brings it back.`);
            }}
          >
            Remove
          </button>
        </div>
      ))}
    </Dialog>
  );
};

// Import

const placedSensors = (): Set<string> => new Set(planStore.get().plan?.floors.flatMap((f) => f.sensors.map((s) => s.id)));

export const ImportDialog = ({ floor }: { floor: Floor }) => {
  const [rooms, setRooms] = useState<ImportedRoom[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [chosen, setChosen] = useState<Set<string>>(new Set());
  const [placed] = useState(placedSensors);
  useEffect(() => {
    api.importable().then(
      (found) => {
        setRooms(found);
        setChosen(new Set(found.filter((r) => !r.floor.sensors.some((s) => placed.has(s.id))).map((r) => r.floor.id)));
      },
      (e: Error) => setError(e.message),
    );
  }, []);
  const list = rooms?.filter((r) => chosen.has(r.floor.id)) ?? [];
  const add = () => {
    editFloor(floor.id, (f) => ops.addBeside(f, list.map((r) => r.floor), placedSensors()));
    setMode('layout');
    uiStore.set({ dialog: null, fit: uiStore.get().fit + 1 });
    notify(list.length > 1 ? 'Imported. Click a room, then drag it into place: walls and doors line up by themselves.' : 'Imported.');
  };
  const hint = (room: ImportedRoom) => {
    const [sensor] = room.floor.sensors;
    if (room.problem === 'ceiling') return 'Without its sensor: Presence Pro cannot use sensors on the ceiling';
    if (!sensor) return 'Without a sensor';
    if (placed.has(sensor.id)) return 'Its sensor is already on the plan, so only the room is copied';
    const first = list.find((r) => r.floor.sensors[0]?.id === sensor.id);
    if (first && first !== room) return `Its sensor goes to ${first.floor.name}, so only the room is copied`;
    if (room.problem === 'offline') return 'Its sensor is offline, so its zones cannot be copied now';
    const zones = room.floor.zones.length;
    return `With its sensor and ${zones} zone${zones === 1 ? '' : 's'}`;
  };
  return (
    <Dialog
      title="Import from Zone Configurator"
      onClose={close}
      footer={
        <button type="button" className="primary" disabled={list.length === 0} onClick={add}>
          Import {list.length} room{list.length === 1 ? '' : 's'}
        </button>
      }
    >
      <p>
        Copies rooms, doors, furniture, sensors and zones from the Everything Presence Zone Configurator to {floor.name}. Nothing changes there or on your sensors.
      </p>
      {error && <p className="problem">{error}</p>}
      {!error && rooms === null && <p className="hint">Looking…</p>}
      {rooms?.length === 0 && <p>No rooms found.</p>}
      {rooms?.map((room) => (
        <Toggle
          key={room.floor.id}
          label={room.floor.name}
          hint={hint(room)}
          checked={chosen.has(room.floor.id)}
          onChange={(yes) => setChosen((old) => new Set(yes ? [...old, room.floor.id] : [...old].filter((id) => id !== room.floor.id)))}
        />
      ))}
      {rooms && rooms.length > 1 && (
        <p className="hint">The rooms are put side by side. Drag them to where they really are before you press Apply, because Presence Pro follows people from room to room.</p>
      )}
    </Dialog>
  );
};
