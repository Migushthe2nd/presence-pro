import { memo, useEffect, useRef } from 'react';
import { bounds, dist, facing, labelPoint, signedArea } from '../../../shared/geometry';
import type { Floor, PlacedSensor, Pt, Room, Zone } from '../../../shared/plan';
import type { SensorInfo } from '../../../shared/protocol';
import { furnitureShapes } from '../furniture/icons';
import { historyStore, useShownEntity } from '../history';
import { angleOf, liveStore, peopleNow, peopleOf, rangeMm, type Person, useSensorInfo } from '../liveStore';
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

export const RoomFills = memo(({ floor, selected, active }: LayerProps & { active: boolean }) => (
  <g>
    {floor.rooms.map((room) => {
      const color = materialColor(room.material);
      return (
        <g key={room.id} data-hit={active ? 'room' : undefined} data-id={room.id} className={active ? 'hit' : 'quiet'}>
          <path d={path(room.points)} className="room" />
          {color && <path d={path(room.points)} fill={color} opacity={0.3} />}
          {room.id === selected && <path d={path(room.points)} className="room-selected" />}
        </g>
      );
    })}
  </g>
));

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

export const FurnitureLayer = memo(({ floor, px, selected, active }: LayerProps & { active: boolean }) => (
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
        {item.id === selected && (
          <rect x={-item.width / 2} y={-item.depth / 2} width={item.width} height={item.depth} className="outline" strokeWidth={2 * px} />
        )}
      </g>
    ))}
  </g>
));

const ZoneShape = memo(({ zone, info, color, px, selected, active, labels }: {
  zone: Zone; info: SensorInfo | undefined; color: string; px: number; selected: boolean; active: boolean; labels: boolean;
}) => {
  const occupied = useShownEntity(zone.type === 'regular' ? info?.entities[`zone${zone.slot}Occupancy`] : undefined)?.state === 'on';
  const box = bounds(zone.points);
  const wide = (box.maxX - box.minX) / px;
  return (
    <g
      data-hit={active ? 'zone' : undefined}
      data-id={zone.id}
      className={`zone zone-${zone.type} ${zone.sensorId ? '' : 'zone-draft'} ${occupied ? 'occupied' : ''} ${selected ? 'selected' : ''} ${active ? 'hit' : 'quiet'}`}
      style={{ color }}
    >
      <path d={path(zone.points)} className="zone-fill" strokeWidth={(selected || occupied ? 2.5 : 1.5) * px} strokeDasharray={zone.type === 'entry' || !zone.sensorId ? `${7 * px} ${5 * px}` : undefined} />
      {zone.type === 'exclusion' && <path d={path(zone.points)} fill="url(#hatch)" />}
      {labels && wide > 34 && (
        <Label at={labelPoint(zone.points)} px={px} size={12} className="zone-name">
          {zone.name.length * 7 > wide ? `${zone.name.slice(0, Math.max(2, Math.floor(wide / 7) - 1))}…` : zone.name}
        </Label>
      )}
    </g>
  );
});

export const Zones = ({ floor, px, selected, active, labels }: LayerProps & { active: boolean; labels: boolean }) => {
  const plan = planStore.use((s) => s.plan);
  const infos = liveStore.use((s) => s.sensors);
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
          info={infos?.find((i) => i.id === zone.sensorId)}
          color={sensorColor(plan, zone.sensorId)}
          px={px}
          selected={zone.id === selected}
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

/** People as seen by every sensor on this floor. Kept apart from the plan, because it changes many times a second. */
export const People = ({ floor, px }: { floor: Floor; px: number }) => {
  const plan = planStore.use((s) => s.plan);
  const live = liveStore.use((s) => s);
  const past = historyStore.use((s) => s.states);
  const at = historyStore.use((s) => s.at);
  const trails = uiStore.use((s) => s.trails);
  const trail = useRef(new Map<string, Array<{ p: Pt; time: number; from: number }>>());
  const people = past
    ? floor.sensors.flatMap((sensor): Person[] => {
        const info = live.sensors?.find((i) => i.id === sensor.id);
        const angle = info ? (angleOf(past, info) ?? angleOf(live.states, info)) : null;
        return info && angle !== null ? peopleOf(sensor, info, angle, (id) => past[id]) : [];
      })
    : peopleNow(floor.sensors, live);

  useEffect(() => trail.current.clear(), [trails, floor.id, past === null]);
  const time = at ?? Date.now();
  if (trails) {
    for (const person of people) {
      const list = trail.current.get(person.key) ?? [];
      const last = list.at(-1);
      if (!last || dist(last.p, person.at) > 60) {
        // A jump is a new detection, not a walk through a wall.
        const joined = last && time - last.time < 1500 && dist(last.p, person.at) < 1500;
        list.push({ p: person.at, time, from: joined ? last.from : time });
      } else last.time = time;
      trail.current.set(person.key, list.filter((t) => time - t.time < TRAIL_MS && t.time <= time));
    }
  }

  return (
    <g className="quiet">
      {trails &&
        [...trail.current].map(([key, list]) => (
          <path
            key={key}
            d={list.map(({ p, from }, i) => `${list[i - 1]?.from === from ? 'L' : 'M'}${p.x} ${p.y}`).join('')}
            className="trail"
            style={{ color: sensorColor(plan, key.replace(/-\d+$/, '')) }}
            strokeWidth={2.5 * px}
          />
        ))}
      {people.map((person) => (
        <g key={person.key} className="person" style={{ color: sensorColor(plan, person.sensorId), transform: `translate(${person.at.x}px, ${person.at.y}px)` }}>
          <circle r={17 * px} className="person-halo" />
          <circle r={9 * px} className="person-dot" strokeWidth={2.5 * px} />
        </g>
      ))}
    </g>
  );
};
