import { memo, useEffect, useRef } from 'react';
import { bounds, dist, facing, labelPoint, signedArea } from '../../../shared/geometry';
import type { Floor, PlacedSensor, Pt, Room, Zone } from '../../../shared/plan';
import { furnitureShapes } from '../furniture/icons';
import { historyStore, usePresence } from '../history';
import { calibrationStore, usePlaces } from '../calibrate';
import { angleOf, liveStore, peopleOn, rangeMm, targetsNow, targetsOf, type Target, useSensorInfo } from '../liveStore';
import { materialColor } from '../materials';
import { wallOf } from '../ops';
import { planStore } from '../planStore';
import { sensorColor, uiStore } from '../ui';

export const WALL_MM = 90;

export const path = (points: Pt[], close = true): string =>
  points.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x} ${p.y}`).join('') + (close ? 'Z' : '');

/** `px` is the size of one screen pixel in millimetres, to keep lines and labels the same size at any zoom. */
interface LayerProps {
  floor: Floor;
  px: number;
  selected: string | null;
}

export const Label = ({ at, px, size = 12, className = '', children }: { at: Pt; px: number; size?: number; className?: string; children: string }) => (
  <text x={at.x} y={at.y} fontSize={size * px} strokeWidth={3 * px} className={`label ${className}`}>
    {children}
  </text>
);

const RoomFill = memo(({ room, selected, active, live }: { room: Room; selected: boolean; active: boolean; live: boolean }) => {
  const occupied = (usePresence(room.id) ?? 0) > 0 && live;
  const color = materialColor(room.material);
  return (
    <g data-hit={active ? 'room' : undefined} data-id={room.id} className={active ? 'hit' : 'quiet'}>
      <path d={path(room.points)} className="room" />
      {color && <path d={path(room.points)} fill={color} opacity={0.3} />}
      {occupied && <path d={path(room.points)} className="room-occupied" />}
      {selected && <path d={path(room.points)} className="room-selected" />}
    </g>
  );
});

export const RoomFills = ({ floor, selected, active, live }: LayerProps & { active: boolean; live: boolean }) => (
  <g>
    {floor.rooms.map((room) => (
      <RoomFill key={room.id} room={room} selected={room.id === selected} active={active} live={live} />
    ))}
  </g>
);

const DoorShape = ({ room, index, px, selected, active }: { room: Room; index: number; px: number; selected: boolean; active: boolean }) => {
  const door = room.doors[index];
  const { a, b } = wallOf(room, door.segment);
  const angle = (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI;
  const x = a.x + (b.x - a.x) * door.position;
  const y = a.y + (b.y - a.y) * door.position;
  const half = door.width / 2;
  // In this frame the wall runs left to right; `side` points into the room or out of it.
  const inward = signedArea(room.points) > 0 ? 1 : -1;
  const side = door.swing === 'in' ? inward : -inward;
  const leaf = (hinge: number, length: number, key: string) => (
    <path
      key={key}
      d={`M${hinge} ${side * length}L${hinge} 0M${hinge} ${side * length}A${length} ${length} 0 0 ${hinge * side < 0 ? 0 : 1} ${hinge < 0 ? hinge + length : hinge - length} 0`}
      className="door-leaf"
      strokeWidth={1.5 * px}
    />
  );
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle})`} data-hit={active ? 'door' : undefined} data-id={door.id} className={`${active ? 'hit' : 'quiet'} ${selected ? 'selected' : ''}`}>
      <rect x={-half} y={-WALL_MM / 2 - 2} width={door.width} height={WALL_MM + 4} className="door-gap" />
      {door.style === 'single' && leaf(door.hinge === 'left' ? -half : half, door.width, 'leaf')}
      {door.style === 'double' && [leaf(-half, half, 'l'), leaf(half, half, 'r')]}
      {door.style === 'sliding' && (
        <path d={`M${door.hinge === 'left' ? -half : 0} ${inward * 20}h${half}`} className="door-leaf" strokeWidth={4 * px} />
      )}
      {door.stairs && (
        <path d={[1, 2, 3, 4].map((step) => `M${-half} ${-inward * step * 180}h${door.width}`).join('')} className="door-leaf" strokeWidth={1.5 * px} />
      )}
      {active && <rect x={-half} y={-Math.max(150, 12 * px)} width={door.width} height={2 * Math.max(150, 12 * px)} fill="transparent" />}
      {selected && <rect x={-half} y={-WALL_MM} width={door.width} height={WALL_MM * 2} className="outline" strokeWidth={2 * px} />}
    </g>
  );
};

export const Walls = memo(({ floor, px, selected, active }: LayerProps & { active: boolean }) => (
  <g>
    {floor.rooms.map((room) => (
      <path key={room.id} d={path(room.points)} className="wall" strokeWidth={Math.max(WALL_MM, 2 * px)} />
    ))}
    {/* After all walls, so a door also opens the wall of the room next to it. */}
    {floor.rooms.flatMap((room) =>
      room.doors.map((door, i) => <DoorShape key={door.id} room={room} index={i} px={px} selected={door.id === selected} active={active} />),
    )}
    {floor.rooms.map((room) => {
      const box = bounds(room.points);
      if ((box.maxX - box.minX) / px < 60) return null;
      return (
        <Label key={room.id} at={{ x: labelPoint(room.points).x, y: box.minY + 18 * px + WALL_MM / 2 }} px={px} size={12} className="room-name">
          {room.name}
        </Label>
      );
    })}
  </g>
));

export const FurnitureLayer = memo(({ floor, px, selected, also, active }: LayerProps & { also: readonly string[]; active: boolean }) => (
  <g opacity={active ? 1 : 0.55}>
    {floor.furniture.map((item) => (
      <g
        key={item.id}
        transform={`translate(${item.x} ${item.y}) rotate(${item.rotation})`}
        data-hit={active ? 'furniture' : undefined}
        data-id={item.id}
        className={active ? 'hit' : 'quiet'}
      >
        <g transform={`scale(${(item.mirrored ? -1 : 1) * (item.width / 100)} ${item.depth / 100}) translate(-50 -50)`}>{furnitureShapes(item.typeId)}</g>
        {(item.id === selected || (selected && also.includes(item.id))) && (
          <rect x={-item.width / 2} y={-item.depth / 2} width={item.width} height={item.depth} className="outline" strokeWidth={2 * px} />
        )}
      </g>
    ))}
  </g>
));

const ZoneShape = memo(({ zone, px, selected, active, labels }: { zone: Zone; px: number; selected: boolean; active: boolean; labels: boolean }) => {
  const occupied = (usePresence(zone.id) ?? 0) > 0;
  const box = bounds(zone.points);
  const wide = (box.maxX - box.minX) / px;
  return (
    <g
      data-hit={active ? 'zone' : undefined}
      data-id={zone.id}
      className={`zone zone-${zone.type} ${occupied ? 'occupied' : ''} ${selected ? 'selected' : ''} ${active ? 'hit' : 'quiet'}`}
    >
      <path d={path(zone.points)} className="zone-fill" strokeWidth={(selected || occupied ? 2.5 : 1.5) * px} />
      {zone.type === 'exclusion' && <path d={path(zone.points)} fill="url(#hatch)" />}
      {labels && wide > 34 && (
        <Label at={labelPoint(zone.points)} px={px} size={12} className="zone-name">
          {zone.name.length * 7 > wide ? `${zone.name.slice(0, Math.max(2, Math.floor(wide / 7) - 1))}…` : zone.name}
        </Label>
      )}
    </g>
  );
});

export const Zones = ({ floor, px, selected, also = [], active, labels }: LayerProps & { also?: readonly string[]; active: boolean; labels: boolean }) => {
  // Small zones on top, so a zone inside another one can still be clicked.
  const ordered = [...floor.zones].sort(
    (a, b) => Number(a.id === selected) - Number(b.id === selected) || Math.abs(signedArea(b.points)) - Math.abs(signedArea(a.points)),
  );
  return (
    <g>
      {ordered.map((zone) => (
        <ZoneShape
          key={zone.id}
          zone={zone}
          px={px}
          selected={zone.id === selected || (selected !== null && also.includes(zone.id))}
          active={active}
          labels={labels}
        />
      ))}
    </g>
  );
};

/** What the sensor can see, and the direction it looks. */
const Coverage = ({ sensor, px, strong }: { sensor: PlacedSensor; px: number; strong: boolean }) => {
  const info = useSensorInfo(sensor.id);
  const range = liveStore.use((s) => (info ? rangeMm(s.states, info) : 6000));
  const half = (((info?.fovDeg ?? 120) / 2) * Math.PI) / 180;
  const x = Math.sin(half) * range;
  const y = Math.cos(half) * range;
  return (
    <g transform={`translate(${sensor.x} ${sensor.y}) rotate(${sensor.rotation})`} className={`coverage quiet ${strong ? 'strong' : ''}`}>
      <path d={`M0 0L${x} ${y}A${range} ${range} 0 0 1 ${-x} ${y}Z`} strokeWidth={px} />
      {strong && <path d={`M0 0V${range}`} strokeWidth={px} strokeDasharray={`${6 * px} ${4 * px}`} fill="none" />}
    </g>
  );
};

export const Sensors = ({ floor, px, selected, active, coverage, part }: LayerProps & { active: boolean; coverage: boolean; part: 'coverage' | 'icons' }) => {
  const plan = planStore.use((s) => s.plan);
  const infos = liveStore.use((s) => s.sensors);
  return (
    <g>
      {floor.sensors.map((sensor) => {
        const isSelected = sensor.id === selected;
        const color = sensorColor(plan, sensor.id);
        if (part === 'coverage') {
          return coverage || isSelected ? (
            <g key={sensor.id} style={{ color }}>
              <Coverage sensor={sensor} px={px} strong={isSelected} />
            </g>
          ) : null;
        }
        const nose = facing(sensor.rotation);
        const name = infos?.find((i) => i.id === sensor.id)?.name;
        return (
          <g key={sensor.id} style={{ color }} data-hit={active ? 'sensor' : undefined} data-id={sensor.id} className={`sensor ${active ? 'hit' : 'quiet'} ${isSelected ? 'selected' : ''}`}>
            <circle cx={sensor.x} cy={sensor.y} r={16 * px} fill="transparent" />
            <path d={`M${sensor.x} ${sensor.y}l${nose.x * 14 * px} ${nose.y * 14 * px}`} strokeWidth={4 * px} strokeLinecap="round" stroke="currentColor" />
            <circle cx={sensor.x} cy={sensor.y} r={7 * px} fill="currentColor" className="sensor-dot" strokeWidth={2 * px} />
            {isSelected && name && (
              <Label at={{ x: sensor.x - nose.x * 26 * px, y: sensor.y - nose.y * 22 * px }} px={px}>
                {name}
              </Label>
            )}
          </g>
        );
      })}
    </g>
  );
};

const TRAIL_MS = 5 * 60_000;

interface Dot {
  key: string;
  at: Pt;
  /** Of the sensor that reports it, or none for a person put together from all sensors. */
  sensorId: string | null;
  /** Nobody sees them right now, but they were not seen leaving. */
  waits?: boolean;
}

/**
 * Who is on this floor. Live shows people. The other modes show what each sensor reports, placed with the plan
 * as it is drawn now, which helps to put the sensors right. The past is only recorded per sensor as well.
 */
export const People = ({ floor, px }: { floor: Floor; px: number }) => {
  const plan = planStore.use((s) => s.plan);
  const live = liveStore.use((s) => s);
  const past = historyStore.use((s) => s.states);
  const at = historyStore.use((s) => s.at);
  const trails = uiStore.use((s) => s.trails);
  const raw = uiStore.use((s) => s.raw);
  const together = uiStore.use((s) => s.mode) === 'live' && past === null;
  const trail = useRef(new Map<string, Array<{ p: Pt; time: number; from: number }>>());
  const targets = past
    ? floor.sensors.flatMap((sensor): Target[] => {
        const info = live.sensors?.find((i) => i.id === sensor.id);
        const angle = info ? (angleOf(past, info) ?? angleOf(live.states, info)) : null;
        return info && angle !== null ? targetsOf(sensor, info, angle, (id) => past[id]) : [];
      })
    : together && !raw
      ? []
      : targetsNow(floor.sensors, live);
  const dots: Dot[] = together ? peopleOn(live, floor.id).map((p) => ({ key: p.id, at: { x: p.x, y: p.y }, sensorId: null, waits: p.waits })) : targets;

  useEffect(() => trail.current.clear(), [trails, floor.id, past === null, together]);
  const time = at ?? Date.now();
  if (trails) {
    for (const dot of dots) {
      const list = trail.current.get(dot.key) ?? [];
      const last = list.at(-1);
      if (!last || dist(last.p, dot.at) > 60) {
        // A jump is a new detection, not a walk through a wall.
        const joined = last && time - last.time < 1500 && dist(last.p, dot.at) < 1500;
        list.push({ p: dot.at, time, from: joined ? last.from : time });
      } else last.time = time;
      trail.current.set(dot.key, list.filter((t) => time - t.time < TRAIL_MS && t.time <= time));
    }
  }
  const colorOf = (sensorId: string | null) => (sensorId ? sensorColor(plan, sensorId) : 'var(--accent)');

  return (
    <g className="quiet">
      {trails &&
        [...trail.current].map(([key, list]) => (
          <path
            key={key}
            d={list.map(({ p, from }, i) => `${list[i - 1]?.from === from ? 'L' : 'M'}${p.x} ${p.y}`).join('')}
            className="trail"
            style={{ color: colorOf(together ? null : key.replace(/-\d+$/, '')) }}
            strokeWidth={2.5 * px}
          />
        ))}
      {together &&
        targets.map((t) => (
          <circle key={t.key} cx={t.at.x} cy={t.at.y} r={5 * px} fill={colorOf(t.sensorId)} opacity={0.7} />
        ))}
      {dots.map((dot) => (
        <g key={dot.key} className={dot.waits ? 'person waits' : 'person'} style={{ color: colorOf(dot.sensorId), transform: `translate(${dot.at.x}px, ${dot.at.y}px)` }}>
          {dot.waits && <title>Still here: nobody saw them leave</title>}
          <circle r={17 * px} className="person-halo" />
          <circle r={9 * px} className="person-dot" strokeWidth={2.5 * px} />
        </g>
      ))}
    </g>
  );
};

/** Where someone stood while calibrating, where they can stand, and where to go now. */
export const CalibrationMarks = ({ floor, px, sensorId }: { floor: Floor; px: number; sensorId: string | null }) => {
  const { spots, busy, cross, checked } = calibrationStore.use((s) => s);
  const { next, places } = usePlaces(floor, sensorId);
  return (
    <g className="quiet calibration">
      {checked && !cross && places.map((p) => (
        <circle key={p.id} cx={p.at.x} cy={p.at.y} r={16 * px} className="doorway" strokeWidth={2 * px} strokeDasharray={`${5 * px} ${4 * px}`} />
      ))}
      {checked && !cross && !busy && next && <circle cx={next.at.x} cy={next.at.y} r={16 * px} className="target" strokeWidth={3 * px} />}
      {spots.map((s, i) => (
        <g key={i}>
          <circle cx={s.at.x} cy={s.at.y} r={11 * px} className="spot" />
          <text x={s.at.x} y={s.at.y + 4 * px} fontSize={12 * px} textAnchor="middle" className="spot-number">
            {i + 1}
          </text>
        </g>
      ))}
      {busy && <circle cx={busy.x} cy={busy.y} r={14 * px} className="measuring" strokeWidth={4 * px} />}
    </g>
  );
};
