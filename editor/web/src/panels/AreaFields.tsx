import { useEffect } from 'react';
import { MAX_HOLD, MAX_OFF_DELAY } from '../../../shared/plan';
import { api } from '../api';
import { usePresence } from '../history';
import { liveStore } from '../liveStore';
import { planStore } from '../planStore';
import { createStore } from '../store';
import { NumberField, SelectField, Toggle } from './controls';

const areaStore = createStore<{ areas: Array<{ area_id: string; name: string }> }>({ areas: [] });

const NONE = '';

export const OFF_DELAY_HELP = 'Someone who is seen walking away does not have to wait for this.';
export const HOLD_HELP =
  'Sensors lose people who sit or lie still. They still count until they are seen leaving, for this long at most. Not near a door that no sensor watches, because they could have left there. 0 turns it off.';

/** What rooms and zones have in common: their Home Assistant area and how long they stay occupied. */
export const AreaFields = ({ item, onChange }: {
  /** Zones have no `hold`: people are kept per room. */
  item: { id: string; areaId: string | null; offDelay: number | null; hold?: number | null };
  onChange: (change: { areaId?: string | null; offDelay?: number | null; hold?: number | null }) => void;
}) => {
  const areas = areaStore.use((s) => s.areas);
  const delays = planStore.use((s) => s.plan!.delays);
  useEffect(() => {
    // Again each time, as someone may have added an area meanwhile.
    api.areas().then((list) => areaStore.set({ areas: [...list].sort((a, b) => a.name.localeCompare(b.name)) }), () => {});
  }, []);
  const gone = item.areaId !== null && areas.length > 0 && !areas.some((a) => a.area_id === item.areaId);
  return (
    <>
      <SelectField
        label="Area in Home Assistant"
        value={item.areaId ?? NONE}
        options={[
          { value: NONE, label: 'Not set here' },
          ...areas.map((a) => ({ value: a.area_id, label: a.name })),
          ...(gone || areas.length === 0 ? (item.areaId ? [{ value: item.areaId, label: gone ? 'Removed area' : item.areaId }] : []) : []),
        ]}
        onChange={(areaId) => onChange({ areaId: areaId === NONE ? null : areaId })}
      />
      <Toggle
        label="Own delay after losing someone"
        hint={`All rooms and zones: ${delays.offDelay} s`}
        checked={item.offDelay !== null}
        onChange={(own) => onChange({ offDelay: own ? delays.offDelay : null })}
      />
      {item.offDelay !== null && (
        <>
          <NumberField label="Stays occupied after losing someone" value={item.offDelay} unit="s" min={0} max={MAX_OFF_DELAY} onSave={(offDelay) => onChange({ offDelay })} />
          <p className="hint">{OFF_DELAY_HELP}</p>
        </>
      )}
      {item.hold !== undefined && (
        <Toggle
          label="Own time for someone who sits still"
          hint={`All rooms: ${delays.hold} min`}
          checked={item.hold !== null}
          onChange={(own) => onChange({ hold: own ? delays.hold : null })}
        />
      )}
      {item.hold != null && (
        <>
          <NumberField label="Stays occupied for someone who sits still" value={item.hold} unit="min" min={0} max={MAX_HOLD} onSave={(hold) => onChange({ hold })} />
          <p className="hint">{HOLD_HELP}</p>
        </>
      )}
    </>
  );
};

/** The entities of a room or zone, once it is applied. */
export const Entities = ({ id }: { id: string }) => {
  const occupancy = liveStore.use((s) => s.entities[`${id}-occupancy`]);
  const people = liveStore.use((s) => s.entities[`${id}-people`]);
  const count = usePresence(id);
  if (!occupancy) return <p className="hint">Appears in Home Assistant after you apply the plan.</p>;
  return (
    <div className="entity">
      <span className={`dot ${count ? 'on' : ''}`} />
      <div>
        <code>{occupancy}</code>
        {people && <code>{people}</code>}
      </div>
    </div>
  );
};
