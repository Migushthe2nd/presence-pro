import { useEffect, useMemo, useState } from 'react';
import type { Floor } from '../../../shared/plan';
import type { LegacyRoom } from '../../../shared/protocol';
import { parseSlotKey, type SlotDiff } from '../../../shared/zones';
import { api } from '../api';
import { pullZones } from '../create';
import { FURNITURE_CATALOG, FURNITURE_GROUPS } from '../furniture/catalog';
import { furnitureShapes } from '../furniture/icons';
import { addLegacyRooms } from '../legacy';
import { isOffline, liveStore } from '../liveStore';
import { zoneTypeLabel } from '../ops';
import { addFloor, editFloor, editPlan, planStore } from '../planStore';
import { newId } from '../store';
import { applyToSensor, needsAttention, useSync, type SensorSync } from '../sync';
import { notify, setMode, setTool, showFloor, uiStore } from '../ui';
import { Dialog, IconButton, TextField, Toggle } from './controls';

const close = () => uiStore.set({ dialog: null });

// Apply

const what = (d: SlotDiff): string => (d.planned === '' ? 'Clear' : d.device === '' ? 'Add' : 'Change');

const slotName = (key: string): string => {
  const slot = parseSlotKey(key);
  return slot ? `${zoneTypeLabel(slot.type)} ${slot.slot}` : key;
};

const SensorChanges = ({ sync, busy, results, onOverwrite, overwrite }: {
  sync: SensorSync; busy: boolean; results: Record<string, string>;
  overwrite: Set<string>; onOverwrite: (key: string, yes: boolean) => void;
}) => {
  const name = sync.info?.name ?? 'Unknown sensor';
  // Errors of slots that are no longer listed, because the sensor went offline meanwhile.
  const missed = Object.keys(results).flatMap((id) => {
    const [sensorId, key] = id.split('/');
    return sensorId === sync.sensor.id && !sync.open.some((d) => d.key === key) ? [key] : [];
  });
  const keep = (d: SlotDiff) => {
    if (!sync.info) return;
    editFloor(sync.floor.id, (f) => pullZones(f, sync.sensor.id, sync.info!, {}, [d.key]).floor);
  };
  return (
    <section>
      <h3>{name}</h3>
      {sync.problem === 'offline' && <p className="warning">Offline. Zones for this sensor are not checked and not sent. Come back when it is online.</p>}
      {sync.problem === 'angle' && <p className="warning">Its Installation Angle entity is disabled in Home Assistant. Enable it, so that zones are not turned the wrong way.</p>}
      {sync.blocked.length > 0 && (
        <p className="warning">
          {sync.blocked.map(slotName).join(', ')} cannot be changed, because the entity is disabled or missing in Home Assistant. The sensor may still use an old zone there.
        </p>
      )}
      {missed.length > 0 && (
        <ul className="problem">
          {missed.map((key) => (
            <li key={key}>
              {slotName(key)}: {results[`${sync.sensor.id}/${key}`]}
            </li>
          ))}
        </ul>
      )}
      <ul className="changes" hidden={sync.open.length === 0}>
        {sync.open.map((d) => {
          const id = `${sync.sensor.id}/${d.key}`;
          return (
            <li key={d.key}>
              <strong>{d.status === 'external' && !overwrite.has(id) ? 'Decide' : what(d)}</strong>
              <span>
                {zoneTypeLabel(d.type)} {d.slot}
                {d.zone && d.zone.name !== `${zoneTypeLabel(d.type)} ${d.slot}` && `, ${d.zone.name}`}
                {d.status === 'external' && (
                  <span className="decide">
                    <small>
                      {d.planned === '' ? 'This zone is on the sensor but not in your plan.' : 'This zone was changed on the sensor by something else, such as the old Zone Configurator.'}
                    </small>
                    <span className="row">
                      <button type="button" disabled={busy} onClick={() => keep(d)}>
                        {d.device === '' ? 'Remove it from the plan' : 'Use the one on the sensor'}
                      </button>
                      <Toggle label={d.planned === '' ? 'Clear it' : 'Overwrite it'} checked={overwrite.has(id)} disabled={busy} onChange={(yes) => onOverwrite(id, yes)} />
                    </span>
                  </span>
                )}
                {results[id] && <em className="problem">{results[id]}</em>}
              </span>
            </li>
          );
        })}
      </ul>
      {sync.polygonsOff && sync.open.some((d) => d.planned !== '') && (
        <p className="warning">This sensor still uses its old rectangular zones. Applying switches it to the zones from your plan, and the rectangular ones stop working.</p>
      )}
    </section>
  );
};

export const ApplyDialog = () => {
  const [rename, setRename] = useState(false);
  const [busy, setBusy] = useState(false);
  const [results, setResults] = useState<Record<string, string>>({});
  const failedSensors = new Set(Object.keys(results).map((id) => id.split('/')[0]));
  const syncs = useSync().filter((s) => s.open.length > 0 || needsAttention(s) || failedSensors.has(s.sensor.id));
  const [overwrite, setOverwrite] = useState<Set<string>>(new Set());
  const ready = (s: SensorSync) => s.open.filter((d) => d.status === 'push' || overwrite.has(`${s.sensor.id}/${d.key}`));
  const count = syncs.reduce((n, s) => n + ready(s).length, 0);

  const apply = async () => {
    setBusy(true);
    const failed: Record<string, string> = {};
    let done = 0;
    const warnings: string[] = [];
    for (const sync of syncs) {
      const diffs = ready(sync);
      if (diffs.length === 0) continue;
      try {
        const response = await applyToSensor(sync, diffs, rename);
        for (const r of response.results) {
          if (r.ok) done++;
          else failed[`${sync.sensor.id}/${r.key}`] = r.error ?? 'Failed';
        }
        warnings.push(...response.renameErrors);
      } catch (error) {
        for (const d of diffs) failed[`${sync.sensor.id}/${d.key}`] = (error as Error).message;
      }
    }
    setBusy(false);
    setResults(failed);
    if (Object.keys(failed).length === 0) {
      const waiting = syncs.filter(needsAttention).map((s) => s.info?.name ?? 'an unknown sensor');
      const applied = `${done} zone${done === 1 ? '' : 's'} applied.`;
      if (warnings.length > 0) notify(`${applied} Some names were not changed: ${warnings[0]}`, true);
      else if (waiting.length > 0) notify(`${applied} Not checked: ${waiting.join(', ')}.`, true);
      else notify(`${applied} The sensors use ${done === 1 ? 'it' : 'them'} now.`);
      if (syncs.every((s) => ready(s).length === s.open.length && !needsAttention(s))) close();
    }
  };

  return (
    <Dialog
      title="Apply to sensors"
      onClose={() => !busy && close()}
      footer={
        <>
          <button type="button" onClick={close} disabled={busy}>
            Not now
          </button>
          <button type="button" className="primary" onClick={apply} disabled={busy || count === 0}>
            {busy ? 'Applying…' : `Apply ${count} change${count === 1 ? '' : 's'}`}
          </button>
        </>
      }
    >
      {syncs.length === 0 && <p>The sensors already have the zones from your plan.</p>}
      {syncs.map((s) => (
        <SensorChanges
          key={s.sensor.id}
          sync={s}
          busy={busy}
          results={results}
          overwrite={overwrite}
          onOverwrite={(key, yes) =>
            setOverwrite((old) => {
              const next = new Set(old);
              if (yes) next.add(key);
              else next.delete(key);
              return next;
            })
          }
        />
      ))}
      {count > 0 && (
        <Toggle
          label="Also use the zone names in Home Assistant"
          hint='Renames for example "Zone 1 Occupancy" to "Sofa Occupancy". Entity ids stay the same, so automations keep working.'
          checked={rename}
          disabled={busy}
          onChange={setRename}
        />
      )}
    </Dialog>
  );
};

// Import from the old configurator

export const useLegacyRooms = (enabled: boolean): LegacyRoom[] | null => {
  const [rooms, setRooms] = useState<LegacyRoom[] | null>(null);
  useEffect(() => {
    if (!enabled) return;
    api.legacyRooms().then(
      (r) => setRooms(r.rooms),
      () => setRooms([]),
    );
  }, [enabled]);
  return rooms;
};

export const importRooms = (floor: Floor, rooms: LegacyRoom[]): void => {
  const placed = new Set(planStore.get().plan?.floors.flatMap((f) => f.sensors.map((s) => s.id)));
  let next = addLegacyRooms(floor, rooms, placed);
  let missing = 0;
  for (const room of rooms) {
    if (!room.deviceId || placed.has(room.deviceId) || !next.sensors.some((s) => s.id === room.deviceId)) continue;
    const info = liveStore.get().sensors?.find((s) => s.id === room.deviceId);
    const pulled = info && !isOffline(liveStore.get(), info) ? pullZones(next, info.id, info, room.labels).floor : next;
    if (pulled === next) missing++;
    next = pulled;
  }
  editFloor(floor.id, () => next);
  setMode('layout');
  uiStore.set({ dialog: null, fit: uiStore.get().fit + 1 });
  notify(
    missing > 0
      ? 'Rooms imported. The zones of an offline sensor can be loaded later, from the panel of that sensor.'
      : rooms.length > 1
        ? 'Imported. Click a room, then drag it into place: walls and doors line up by themselves.'
        : 'Imported.',
    missing > 0,
  );
};

export const ImportDialog = ({ floor }: { floor: Floor }) => {
  const rooms = useLegacyRooms(true);
  const [skip, setSkip] = useState<Set<number>>(new Set());
  const chosen = rooms?.filter((_, i) => !skip.has(i)) ?? [];
  return (
    <Dialog
      title="Import from Zone Configurator"
      onClose={close}
      footer={
        <button type="button" className="primary" disabled={chosen.length === 0} onClick={() => importRooms(floor, chosen)}>
          Import {chosen.length} room{chosen.length === 1 ? '' : 's'}
        </button>
      }
    >
      <p>
        Copies rooms, doors, furniture and sensor positions to {floor.name}. Zones come from the sensors themselves. The old configurator keeps everything it has.
      </p>
      {rooms === null && <p className="hint">Looking…</p>}
      {rooms?.length === 0 && <p>No rooms found.</p>}
      {rooms?.map((room, i) => (
        <Toggle
          key={i}
          label={room.name}
          hint={[`${room.doors.length} doors`, `${room.furniture.length} pieces of furniture`, room.deviceId ? 'with sensor' : 'no sensor'].join(', ')}
          checked={!skip.has(i)}
          onChange={(yes) =>
            setSkip((old) => {
              const next = new Set(old);
              if (yes) next.delete(i);
              else next.add(i);
              return next;
            })
          }
        />
      ))}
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
