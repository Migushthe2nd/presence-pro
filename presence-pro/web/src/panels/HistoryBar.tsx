import { useMemo, useRef, type KeyboardEvent, type PointerEvent } from 'react';
import type { Floor } from '../../../shared/plan';
import { closeHistory, historyStore, nextDetection, openHistory, seek, spansOf } from '../history';
import { liveStore } from '../liveStore';
import { planStore } from '../planStore';
import { sensorColor } from '../ui';
import { IconButton } from './controls';

const clock = (time: number, seconds = false): string =>
  new Date(time).toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit', second: seconds ? '2-digit' : undefined });

const MARKS = Array.from({ length: 7 }, (_, i) => i / 6);

/** What was detected lately. Click a detection to see on the map where it was. */
export const HistoryBar = ({ floor }: { floor: Floor }) => {
  const { open, loading, error, hours, start, end, occupancy, at, playing, speed } = historyStore.use((s) => s);
  const sensors = liveStore.use((s) => s.sensors);
  const plan = planStore.use((s) => s.plan);

  const pressedAt = useRef<number | null>(null);
  const rows = useMemo(
    () =>
      floor.sensors.flatMap((sensor) => {
        const info = sensors?.find((i) => i.id === sensor.id);
        if (!info) return [];
        const zones = floor.zones.filter((z) => z.sensorId === sensor.id && z.type === 'regular').sort((a, b) => a.slot! - b.slot!);
        return [
          { key: sensor.id, label: info.name, entity: info.entities.presence, color: sensorColor(plan, sensor.id), zone: false },
          ...zones.map((z) => ({ key: z.id, label: z.name, entity: info.entities[`zone${z.slot}Occupancy`], color: sensorColor(plan, sensor.id), zone: true })),
        ].map((row) => ({ ...row, spans: spansOf(occupancy[row.entity], end) }));
      }),
    [floor, sensors, plan, occupancy, end],
  );

  if (!open) return null;
  const period = end - start;
  const position = (time: number) => `${((time - start) / period) * 100}%`;

  const timeAt = (e: PointerEvent<HTMLDivElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    return { time: start + ((e.clientX - box.left) / box.width) * period, perPixel: period / box.width };
  };
  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    const { time, perPixel } = timeAt(e);
    pressedAt.current = e.clientX;
    const row = [...e.currentTarget.querySelectorAll('.history-row')].findIndex((r) => r.contains(e.target as Node));
    // A detection of seconds is one pixel wide in a day, so a click close to one means that one.
    const away = ([a, b]: [number, number]) => Math.max(a - time, time - b, 0);
    const [span] = [...(rows[row]?.spans ?? [])].sort((a, b) => away(a) - away(b));
    if (span && away(span) <= 8 * perPixel) return seek(Math.min(Math.max(time, span[0] + 200), Math.max(span[0] + 200, span[1] - 200)));
    seek(time);
  };
  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.buttons === 0) pressedAt.current = null;
    // A click on a detection must not turn into a drag because the mouse moved a pixel.
    if (pressedAt.current === null || Math.abs(e.clientX - pressedAt.current) < 4) return;
    pressedAt.current = -Infinity;
    seek(timeAt(e).time);
  };
  const jump = (direction: 1 | -1) => {
    const time = nextDetection(direction);
    if (time !== null) seek(time);
  };
  const onKeyDown = (e: KeyboardEvent) => {
    const steps: Record<string, number> = { ArrowLeft: -1000, ArrowRight: 1000, PageDown: -60_000, PageUp: 60_000 };
    if (!(e.key in steps)) return;
    e.preventDefault();
    e.stopPropagation();
    seek((at ?? end) + steps[e.key]);
  };

  return (
    <div className="history">
      <div className="history-controls">
        <IconButton icon="previous" label="Previous detection" onClick={() => jump(-1)} disabled={nextDetection(-1) === null} />
        <IconButton icon={playing ? 'pause' : 'play'} label={playing ? 'Pause' : 'Play'} onClick={() => historyStore.set({ playing: !playing })} disabled={at === null} />
        <IconButton icon="next" label="Next detection" onClick={() => jump(1)} disabled={nextDetection(1) === null} />
        <select aria-label="Playback speed" value={speed} onChange={(e) => historyStore.set({ speed: Number(e.target.value) })}>
          {[1, 5, 20].map((s) => (
            <option key={s} value={s}>
              {s}×
            </option>
          ))}
        </select>
        <strong className="time">{at === null ? 'Click a detection' : `${new Date(at).toLocaleDateString(undefined, { weekday: 'short' })} ${clock(at, true)}`}</strong>
        <span className="hint" role="status">
          {error ?? (loading ? 'Loading…' : '')}
        </span>
        <span className="spacer" />
        <select aria-label="Period" value={hours} onChange={(e) => void openHistory(floor, Number(e.target.value))}>
          <option value={24}>Last 24 hours</option>
          <option value={6}>Last 6 hours</option>
          <option value={1}>Last hour</option>
        </select>
        <button type="button" onClick={() => void openHistory(floor, hours)}>
          Refresh
        </button>
        <button type="button" onClick={closeHistory}>
          Back to live
        </button>
      </div>
      <div className="history-rows">
        <div className="history-labels">
          {rows.map((r) => (
            <span key={r.key} className={r.zone ? '' : 'strong'}>
              {r.label}
            </span>
          ))}
        </div>
        <div
          className="history-track"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onKeyDown={onKeyDown}
          tabIndex={0}
          role="slider"
          aria-label="Time"
          aria-valuemin={start}
          aria-valuemax={end}
          aria-valuenow={at ?? end}
          aria-valuetext={at === null ? 'Live' : clock(at, true)}
        >
          {rows.map((r) => (
            <div key={r.key} className="history-row">
              {r.spans.map(([a, b]) => (
                <i key={a} style={{ left: position(Math.max(a, start)), width: `${((b - Math.max(a, start)) / period) * 100}%`, background: r.color, opacity: r.zone ? 0.65 : 1 }} />
              ))}
            </div>
          ))}
          {at !== null && <b className="history-cursor" style={{ left: position(at) }} />}
        </div>
      </div>
      <div className="history-axis" aria-hidden="true">
        <span />
        <div>
          {MARKS.map((f) => (
            <span key={f} style={{ left: `${f * 100}%` }}>
              {clock(start + f * period)}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};
