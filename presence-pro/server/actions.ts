import { parseSlotKey, zoneTextProblem, encodeZone, decodeZone } from '../shared/zones';
import type { ApplyResponse, HistoryResponse, SensorInfo } from '../shared/protocol';
import type { HaClient } from './ha';

/** A request the user can fix; its message is shown as is. */
export class BadRequest extends Error {}

const CONFIRM_MS = 4_000;

const messageOf = (error: unknown): string => (error instanceof Error ? error.message : String(error));

const waitFor = async (condition: () => boolean, timeoutMs: number): Promise<boolean> => {
  const until = Date.now() + timeoutMs;
  while (!condition()) {
    if (Date.now() > until) return false;
    await new Promise((resolve) => setTimeout(resolve, 50));
  }
  return true;
};

/** Zone text the sensor holds, or null when it is offline: Home Assistant then accepts writes that go nowhere. */
const heldZone = (ha: HaClient, entityId: string): string | null => {
  const state = ha.states.get(entityId)?.state;
  return state === undefined || state === 'unavailable' ? null : encodeZone(decodeZone(state));
};

const RENAMED_ENTITIES = [
  ['Occupancy', 'Occupancy'],
  ['TargetCount', 'Target Count'],
  ['OffDelay', 'Off Delay'],
] as const;

/** Write zones to a sensor, one slot at a time, and report per slot whether the sensor really took the value. */
export const applyZones = async (
  ha: HaClient,
  sensor: SensorInfo,
  zones: Record<string, unknown>,
  names: Record<string, unknown>,
  confirmMs = CONFIRM_MS,
): Promise<ApplyResponse> => {
  const writes = Object.entries(zones).map(([key, value]) => {
    if (!parseSlotKey(key)) throw new BadRequest(`Unknown zone slot ${key}`);
    if (typeof value !== 'string') throw new BadRequest(`${key} must be text`);
    const problem = zoneTextProblem(value);
    if (problem) throw new BadRequest(problem);
    const entityId = sensor.entities[key];
    if (!entityId) throw new BadRequest(`${sensor.name} has no enabled entity for ${key}`);
    return { key, value, entityId };
  });
  for (const name of Object.values(names)) {
    if (name !== null && (typeof name !== 'string' || name.length > 100)) throw new BadRequest('Invalid zone name');
  }

  const results: ApplyResponse['results'] = [];
  for (const { key, value, entityId } of writes) {
    if (heldZone(ha, entityId) === null) {
      results.push({ key, ok: false, error: 'The sensor is offline' });
      continue;
    }
    try {
      await ha.callService('text', 'set_value', entityId, { value });
      const confirmed = await waitFor(() => heldZone(ha, entityId) === value, confirmMs);
      results.push(
        confirmed ? { key, ok: true } : { key, ok: false, error: 'The sensor did not confirm the new zone. Is it online?' },
      );
    } catch (error) {
      results.push({ key, ok: false, error: messageOf(error) });
    }
  }

  // Older firmware also has rectangular zones and ignores polygons until this switch is on. It goes on last,
  // so the old zones keep working when a write fails.
  const polygonSwitch = sensor.entities.polygonZonesEnabled;
  const isOn = () => ha.states.get(polygonSwitch)?.state === 'on';
  if (polygonSwitch && !isOn() && writes.some((w) => w.value !== '')) {
    let problem = 'Not active yet, because another zone could not be written';
    if (results.every((r) => r.ok)) {
      problem = 'The sensor has the zone, but "Polygon Zones" did not turn on, so it is not used yet';
      try {
        await ha.callService('switch', 'turn_on', polygonSwitch);
      } catch (error) {
        problem = `${problem} (${messageOf(error)})`;
      }
      if (await waitFor(isOn, confirmMs)) problem = '';
    }
    if (problem) results.forEach((r, i) => (results[i] = r.ok ? { key: r.key, ok: false, error: problem } : r));
  }

  const renameErrors: string[] = [];
  for (const [key, name] of Object.entries(names)) {
    const slot = parseSlotKey(key);
    if (slot?.type !== 'regular' || results.some((r) => r.key === key && !r.ok)) continue;
    for (const [suffix, label] of RENAMED_ENTITIES) {
      const entityId = sensor.entities[`zone${slot.slot}${suffix}`];
      if (!entityId) continue;
      try {
        await ha.call({
          type: 'config/entity_registry/update',
          entity_id: entityId,
          name: name === null ? null : `${name as string} ${label}`,
        });
      } catch (error) {
        renameErrors.push(`${entityId}: ${messageOf(error)}`);
      }
    }
  }
  return { results, renameErrors };
};

export const changeSetting = async (ha: HaClient, sensor: SensorInfo, key: unknown, value: unknown): Promise<void> => {
  const setting = sensor.settings.find((s) => s.key === key);
  if (!setting) throw new BadRequest('Unknown setting');
  const entityId = sensor.entities[setting.key];
  if (setting.control === 'number' && typeof value === 'number' && Number.isFinite(value)) {
    await ha.callService('number', 'set_value', entityId, { value });
  } else if (setting.control === 'select' && typeof value === 'string') {
    await ha.callService('select', 'select_option', entityId, { option: value });
  } else if (setting.control === 'button') {
    await ha.callService('button', 'press', entityId);
  } else if ((setting.control === 'switch' || setting.control === 'light') && typeof value === 'boolean') {
    await ha.callService(setting.control, value ? 'turn_on' : 'turn_off', entityId);
  } else {
    throw new BadRequest(`Invalid value for ${setting.label}`);
  }
};

const MAX_HISTORY_MS = 25 * 3600_000;

/** Recorded states of sensor entities. Positions are only useful for short spans, so callers ask for those separately. */
export const readHistory = async (
  ha: HaClient,
  sensors: SensorInfo[],
  entityIds: string[],
  start: number,
  end: number,
): Promise<HistoryResponse> => {
  const known = new Set(sensors.flatMap((s) => Object.values(s.entities)));
  if (entityIds.length === 0 || entityIds.some((id) => !known.has(id))) throw new BadRequest('Unknown entity');
  if (!(end > start) || end - start > MAX_HISTORY_MS) throw new BadRequest('Choose a period of at most a day');
  const rows = await ha.call<Record<string, Array<{ s: string; lu: number; lc?: number }>>>({
    type: 'history/history_during_period',
    start_time: new Date(start).toISOString(),
    end_time: new Date(end).toISOString(),
    entity_ids: entityIds,
    include_start_time_state: true,
    significant_changes_only: false,
    minimal_response: true,
    no_attributes: true,
  });
  return Object.fromEntries(Object.entries(rows).map(([id, list]) => [id, list.map((row) => [row.lc ?? row.lu, row.s])]));
};
