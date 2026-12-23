import type { Floor } from '../../../shared/plan';
import { calibrationStore, fitSensor, measure, snapToDoor, type Fit } from '../calibrate';
import { isOffline, liveStore } from '../liveStore';
import * as ops from '../ops';
import { editFloor } from '../planStore';
import { notify, setMode, setTool, stopTool, uiStore } from '../ui';
import { Section } from './controls';

const GOOD_SPOTS = 3;
const POOR_MM = 400;

export const startCalibration = (): void => {
  setMode('layout');
  setTool({ kind: 'calibrate' });
};

// Whatever ends the tool also ends the measurement.
uiStore.subscribe(() => {
  const { spots, busy } = calibrationStore.get();
  if (uiStore.get().tool.kind !== 'calibrate' && (spots.length > 0 || busy)) calibrationStore.set({ spots: [], busy: null });
});

const PROBLEM = {
  nobody: 'No sensor that can see this spot saw exactly one person. Are you alone, and is this the right place?',
  moved: 'You moved, or someone else did. Stand still and tap the spot again.',
};

/** Someone says they stand here. */
export const standAt = async (floor: Floor, at: { x: number; y: number }, reach: number): Promise<void> => {
  if (calibrationStore.get().busy) return;
  const result = await measure(floor, snapToDoor(floor, at, reach));
  if (result === 'nobody' || result === 'moved') notify(PROBLEM[result], true);
};

const useFits = (floor: Floor): Map<string, Fit> => {
  const spots = calibrationStore.use((s) => s.spots);
  return new Map(floor.sensors.flatMap((s) => {
    const fit = fitSensor(floor, s, spots);
    return fit ? [[s.id, fit] as const] : [];
  }));
};

const applyFits = (floor: Floor, all: Map<string, Fit>): void => {
  const fits = new Map([...all].filter(([, fit]) => fit.sure));
  editFloor(floor.id, (f) => [...fits].reduce((now, [id, { x, y, rotation }]) => ops.updateSensor(now, id, { x, y, rotation }), f));
  stopTool();
  notify(`Calibrated ${fits.size} sensor${fits.size === 1 ? '' : 's'}. Walk around to check, then press Apply.`);
};

/** Above the map, so it can be used on a phone with the panel closed. */
export const CalibrateHint = ({ floor }: { floor: Floor }) => {
  const busy = calibrationStore.use((s) => s.busy !== null);
  const count = calibrationStore.use((s) => s.spots.length);
  const fits = useFits(floor);
  return (
    <div className="tool-hint" role="status">
      <span>{busy ? 'Stand still…' : 'Stand somewhere you can point out, like a doorway. Tap that spot and stand still.'}</span>
      {count > 0 && (
        <button type="button" className="primary" disabled={busy || ![...fits.values()].some((f) => f.sure)} onClick={() => applyFits(floor, fits)}>
          Use {count} spot{count === 1 ? '' : 's'}
        </button>
      )}
      <button type="button" onClick={stopTool}>
        Cancel
      </button>
    </div>
  );
};

export const CalibratePanel = ({ floor }: { floor: Floor }) => {
  const spots = calibrationStore.use((s) => s.spots);
  const busy = calibrationStore.use((s) => s.busy !== null);
  const infos = liveStore.use((s) => s.sensors);
  const online = liveStore.use((s) => floor.sensors.filter((p) => !isOffline(s, s.sensors?.find((i) => i.id === p.id))).map((p) => p.id).join());
  const fits = useFits(floor);
  return (
    <>
      <h2>Calibrate</h2>
      <p className="hint">
        Finds out how the sensors really hang. Take your phone with you, and make sure nobody else walks around. The dashed circles are doorways: stand in the middle of the opening.
      </p>
      <p className="hint">Three or four spots per sensor work best, some near and some far, left and right. One spot can count for more than one sensor.</p>
      <Section title="Sensors">
        {floor.sensors.map((sensor) => {
          const fit = fits.get(sensor.id);
          const moved = fit && Math.hypot(fit.x - sensor.x, fit.y - sensor.y) / 10;
          const turned = fit && Math.abs(((fit.rotation - sensor.rotation + 540) % 360) - 180);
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
                {fit && fit.spots > 1 && fit.error > POOR_MM && (
                  <small className="problem">The spots do not fit together, {(fit.error / 10).toFixed(0)} cm off. Is the room drawn in the right size?</small>
                )}
              </div>
            </div>
          );
        })}
      </Section>
      {spots.length > 0 && (
        <div className="row">
          <button type="button" disabled={busy} onClick={() => calibrationStore.set({ spots: spots.slice(0, -1) })}>
            Remove the last spot
          </button>
        </div>
      )}
    </>
  );
};
