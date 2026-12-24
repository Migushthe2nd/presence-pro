import { useEffect, useMemo } from 'react';
import { bounds, dist } from '../../../shared/geometry';
import type { Floor, PlacedSensor, Pt, Room } from '../../../shared/plan';
import { calibrationStore, chosenSensors, fitSensor, measure, NOTHING_YET, problemOf, reachOf, removeLastSpot, usable, usePlaces, workingSensors, type Fit } from '../calibrate';
import { mapCentre } from '../canvas/Canvas';
import { isOffline, liveStore } from '../liveStore';
import * as ops from '../ops';
import { editFloor } from '../planStore';
import { notify, select, setMode, setTool, stopTool, uiStore } from '../ui';
import { Section } from './controls';

const GOOD_SPOTS = 3;

/** Of one sensor, or of all sensors on the floor. */
export const startCalibration = (sensorId: string | null = null): void => {
  setMode('sensors');
  setTool({ kind: 'calibrate', sensorId });
};

const finish = (sensorId: string | null): void => (sensorId ? select('sensor', sensorId) : stopTool());

// Whatever ends the tool also ends the measurement.
let active = false;
uiStore.subscribe(() => {
  const now = uiStore.get().tool.kind === 'calibrate';
  if (active && !now) calibrationStore.set(NOTHING_YET);
  active = now;
});

/** Someone says they stand here. */
const standAt = async (floor: Floor, at: Pt, sensorId: string | null): Promise<void> => {
  const sensors = workingSensors(floor, sensorId);
  if (!sensors.some((s) => usable(floor, s, at, reachOf))) {
    return notify(`${sensorId ? 'The sensor' : 'No sensor'} can${sensorId ? 'not' : ''} see you well there: it is too close, too far, behind a wall or at the edge of the view. Choose another place.`, true);
  }
  const result = await measure(floor, at, sensors);
  if (result === 'ok') calibrationStore.set({ picked: null });
  if (result === 'moved') notify('You moved, or someone else did. Stand still and try again.', true);
  if (result === 'nobody') {
    notify(`${sensorId ? 'This sensor did not see' : 'No sensor that can see this place saw'} exactly one person. Are you alone, and is this the right place? Otherwise choose another.`, true);
  }
};

const useFits = (floor: Floor, sensorId: string | null): Map<string, Fit> => {
  const spots = calibrationStore.use((s) => s.spots);
  return useMemo(
    () =>
      new Map(
        chosenSensors(floor, sensorId).flatMap((s) => {
          const fit = fitSensor(floor, s, spots);
          return fit ? [[s.id, fit] as const] : [];
        }),
      ),
    [floor, sensorId, spots],
  );
};

const applyFits = (floor: Floor, all: Map<string, Fit>, sensorId: string | null): void => {
  const fits = new Map([...all].filter(([, fit]) => fit.sure));
  editFloor(floor.id, (f) => [...fits].reduce((now, [id, { x, y, rotation }]) => ops.updateSensor(now, id, { x, y, rotation }), f));
  finish(sensorId);
  notify(`Calibrated ${fits.size} sensor${fits.size === 1 ? '' : 's'}. Walk around to check, then press Apply.`);
};

const sizeOf = (room: Room): string => {
  const [a, b, c] = room.points;
  const box = bounds(room.points);
  const sides = room.points.length === 4 ? [dist(a, b), dist(b, c)] : [box.maxX - box.minX, box.maxY - box.minY];
  return `${room.name} ${sides.map((mm) => (mm / 1000).toFixed(2)).join(' × ')} m`;
};

/** Next to the map, so it can be used on a phone with the panel closed. */
export const CalibrateHint = ({ floor, sensorId }: { floor: Floor; sensorId: string | null }) => {
  const { spots, busy, cross, checked, skipped } = calibrationStore.use((s) => s);
  const { next: place, sensors: working } = usePlaces(floor, sensorId);
  const fits = useFits(floor, sensorId);
  const sensors = chosenSensors(floor, sensorId);
  const infos = liveStore.use((s) => s.sensors);
  // Undo can take the sensor away.
  const gone = sensors.length === 0;
  useEffect(() => {
    if (gone) stopTool();
  }, [gone]);
  const cancel = (
    <button type="button" onClick={() => finish(sensorId)}>
      Cancel
    </button>
  );
  if (!checked) {
    const own = sensorId && !gone ? ops.roomOfSensor(floor, sensors[0]) : null;
    return (
      <div className="tool-hint calibrating" role="status">
        <span>
          Are the rooms the right size? {(own ? [own] : floor.rooms).map(sizeOf).join(', ')}. Everything is measured from the walls you drew.
        </span>
        <button type="button" className="primary" onClick={() => calibrationStore.set({ checked: true })}>
          Yes, start
        </button>
        <button type="button" onClick={() => (own ? (setMode('layout'), select('room', own.id)) : setMode('layout'))}>
          Change the size
        </button>
        {cancel}
      </div>
    );
  }
  const nameOf = (s: PlacedSensor) => infos?.find((i) => i.id === s.id)?.name ?? 'an unknown sensor';
  const lacking = working.filter((s) => spots.filter((p) => p.seen[s.id]).length < GOOD_SPOTS).map(nameOf);
  const silent = sensors.filter((s) => !working.includes(s)).map(nameOf);
  const text = ((): string => {
    if (working.length === 0) return 'Waiting for the sensor to come back online.';
    if (busy) return 'Stand still…';
    if (cross) return 'Move and zoom the map until the cross is exactly where you stand.';
    if (place) return `Stand ${place.name}.`;
    if (lacking.length === 0) return 'That is enough.';
    return `No other doorway or free corner helps. Still ${spots.length > 0 ? 'few spots' : 'no spots'} for ${lacking.join(', ')}: stand anywhere in view and choose Another place.`;
  })();
  const problem = [...fits.values()].map(problemOf).find(Boolean);
  const more = working.length > 0 && (cross || place !== null);
  return (
    <div className="tool-hint calibrating" role="status">
      <span>
        {text}
        {silent.length > 0 && working.length > 0 && ` Without ${silent.join(', ')}, which does not answer now.`}
      </span>
      {problem && !busy && <span className="problem">{problem}</span>}
      {more && (
        <button type="button" className="primary" disabled={busy !== null} onClick={() => void standAt(floor, cross ? mapCentre() : place!.at, sensorId)}>
          I'm standing here
        </button>
      )}
      {more && !cross && place && (
        <button type="button" disabled={busy !== null} onClick={() => calibrationStore.set({ picked: null, skipped: [...skipped, place.id] })}>
          Skip
        </button>
      )}
      <button type="button" disabled={busy !== null} onClick={() => calibrationStore.set({ cross: !cross, picked: null })}>
        {cross ? 'Suggest a place' : 'Another place'}
      </button>
      {spots.length > 0 && (
        <button type="button" className={more ? '' : 'primary'} disabled={busy !== null || ![...fits.values()].some((f) => f.sure)} onClick={() => applyFits(floor, fits, sensorId)}>
          Use {spots.length} spot{spots.length === 1 ? '' : 's'}
        </button>
      )}
      {cancel}
    </div>
  );
};

export const CalibratePanel = ({ floor, sensorId }: { floor: Floor; sensorId: string | null }) => {
  const spots = calibrationStore.use((s) => s.spots);
  const busy = calibrationStore.use((s) => s.busy !== null);
  const infos = liveStore.use((s) => s.sensors);
  const online = liveStore.use((s) => floor.sensors.filter((p) => !isOffline(s, s.sensors?.find((i) => i.id === p.id))).map((p) => p.id).join());
  const fits = useFits(floor, sensorId);
  return (
    <>
      <h2>{sensorId ? 'Calibrate position' : 'Calibrate all positions'}</h2>
      <p className="hint">
        Finds out how {sensorId ? 'this sensor really hangs' : 'the sensors really hang'}. Take your phone with you and go to the places it names. Press the button when you are there, and stand still for 5 seconds. Nobody else should walk around.
      </p>
      <p className="hint">Would you rather stand somewhere else? Tap another dashed circle, or skip the place. Three or four places per sensor are enough.</p>
      <Section title={sensorId ? 'Sensor' : 'Sensors on this floor'}>
        {chosenSensors(floor, sensorId).map((sensor) => {
          const fit = fits.get(sensor.id);
          const moved = fit && Math.hypot(fit.x - sensor.x, fit.y - sensor.y) / 10;
          const turned = fit && Math.abs(((fit.rotation - sensor.rotation + 540) % 360) - 180);
          const problem = fit && problemOf(fit);
          return (
            <div key={sensor.id} className="entity">
              <span className={`dot ${fit && fit.spots >= GOOD_SPOTS ? 'on' : ''}`} />
              <div>
                {infos?.find((i) => i.id === sensor.id)?.name ?? 'Unknown sensor'}
                <small>
                  {!online.split(',').includes(sensor.id)
                    ? 'Offline'
                    : !fit
                      ? 'No spots yet'
                      : !fit.sure
                        ? 'One spot does not fit how it is drawn. Add another to be sure.'
                        : `${fit.spots} spot${fit.spots === 1 ? '' : 's'}: turns ${turned!.toFixed(0)}°, moves ${moved!.toFixed(0)} cm`}
                </small>
                {problem && <small className="problem">{problem}</small>}
              </div>
            </div>
          );
        })}
      </Section>
      {spots.length > 0 && (
        <div className="row">
          <button type="button" disabled={busy} onClick={removeLastSpot}>
            Remove the last spot
          </button>
        </div>
      )}
    </>
  );
};
