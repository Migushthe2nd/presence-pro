import { useEffect } from 'react';
import { MAX_OFF_DELAY } from '../../../shared/plan';
import { api } from '../api';
import { usePresence } from '../history';
import { liveStore } from '../liveStore';
import { createStore } from '../store';
import { NumberField, SelectField } from './controls';

const areaStore = createStore<{ areas: Array<{ area_id: string; name: string }> }>({ areas: [] });

const NONE = '';

/** What rooms and zones have in common: their Home Assistant area and how long they stay occupied. */
export const AreaFields = ({ item, onChange }: {
  item: { id: string; areaId: string | null; offDelay: number };
  onChange: (change: { areaId?: string | null; offDelay?: number }) => void;
}) => {
  const areas = areaStore.use((s) => s.areas);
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
      <NumberField label="Stays occupied after losing someone" value={item.offDelay} unit="s" min={0} max={MAX_OFF_DELAY} onSave={(offDelay) => onChange({ offDelay })} />
      <p className="hint">Sensors lose people who sit still. Someone who is seen walking away does not have to wait for this.</p>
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
