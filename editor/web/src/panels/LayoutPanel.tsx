import { dist, signedArea } from '../../../shared/geometry';
import type { Door, Floor, Furniture, Room } from '../../../shared/plan';
import { duplicateFurniture } from '../create';
import { removeCorner, removeSelected } from '../canvas/Canvas';
import { furnitureLabel } from '../furniture/catalog';
import { isOffline, liveStore } from '../liveStore';
import { MATERIALS } from '../materials';
import * as ops from '../ops';
import { editFloor, planStore } from '../planStore';
import { select, setTool, uiStore, type Selection } from '../ui';
import { AreaFields, Entities } from './AreaFields';
import { CalibratePanel, startCalibration } from './CalibratePanel';
import { Back, NumberField, Section, SelectField, TextField } from './controls';
import { SensorPanel } from './SensorPanel';

const Remove = ({ floor, selection, label }: { floor: Floor; selection: Selection; label: string }) => (
  <button
    type="button"
    className="danger"
    onClick={() => {
      uiStore.set({ corner: null });
      removeSelected(floor, selection);
    }}
  >
    {label}
  </button>
);

/** Shown after clicking a corner of the selected room or zone. */
export const CornerButton = ({ floor, count }: { floor: Floor; count: number }) => {
  const corner = uiStore.use((s) => s.corner);
  if (corner === null) return null;
  return (
    <button type="button" disabled={count <= 3} title={count <= 3 ? 'At least 3 corners are needed' : undefined} onClick={() => removeCorner(floor)}>
      Remove this corner
    </button>
  );
};

const RoomPanel = ({ floor, room }: { floor: Floor; room: Room }) => {
  const edit = (change: (room: Room) => Room) => editFloor(floor.id, (f) => ops.updateRoom(f, room.id, change));
  return (
    <>
      <Back />
      <TextField label="Room name" value={room.name} onSave={(name) => edit((r) => ({ ...r, name }))} />
      <p className="hint">
        {(Math.abs(signedArea(room.points)) / 1e6).toFixed(1)} m². Drag the room to move it with everything in it. Drag corners and walls to change its shape; drag the small dot on a wall to add a corner, or click a corner to remove it.
      </p>
      <Entities id={room.id} />
      <AreaFields item={room} onChange={(change) => edit((r) => ({ ...r, ...change }))} />
      <SelectField label="Floor" value={room.material} options={MATERIALS.map((m) => ({ value: m.id, label: m.label }))} onChange={(material) => edit((r) => ({ ...r, material }))} />
      <Section title="Wall lengths">
        <div className="grid-2">
          {room.points.map((a, i) => (
            <NumberField
              key={`${room.id}${i}`}
              label={`Wall ${i + 1}`}
              value={dist(a, room.points[(i + 1) % room.points.length]) / 10}
              unit="cm"
              min={10}
              max={10_000}
              onSave={(cm) => edit((r) => ops.reshapeRoom(r, ops.setWallLength(r.points, i, cm * 10)))}
            />
          ))}
        </div>
      </Section>
      <CornerButton floor={floor} count={room.points.length} />
      <div className="row">
        <button type="button" onClick={() => editFloor(floor.id, (f) => ops.rotateRoom(f, room.id, 90))}>
          Turn 90°
        </button>
        <Remove floor={floor} selection={{ kind: 'room', id: room.id }} label="Remove room" />
      </div>
    </>
  );
};

const DoorPanel = ({ floor, door, room }: { floor: Floor; door: Door; room: Room }) => {
  const edit = (change: Partial<Door>) => editFloor(floor.id, (f) => ops.updateDoor(f, door.id, change));
  const { length } = ops.wallOf(room, door.segment);
  const swings = door.style === 'single' || door.style === 'double';
  return (
    <>
      <Back />
      <h2>Door</h2>
      <p className="hint">In {room.name}. Drag it along a wall, or onto another one.</p>
      <SelectField
        label="Kind"
        value={door.style}
        options={[
          { value: 'single', label: 'Door' },
          { value: 'double', label: 'Double door' },
          { value: 'sliding', label: 'Sliding door' },
          { value: 'opening', label: 'Opening without a door' },
        ]}
        onChange={(style) => edit({ style })}
      />
      <NumberField label="Width" value={door.width / 10} unit="cm" min={10} max={Math.max(10, Math.floor(length / 10))} onSave={(cm) => edit({ width: cm * 10, position: ops.clampDoor(door.position, cm * 10, length) })} />
      <div className="row">
        {swings && (
          <button type="button" onClick={() => edit({ swing: door.swing === 'in' ? 'out' : 'in' })}>
            Open the other way
          </button>
        )}
        {(door.style === 'single' || door.style === 'sliding') && (
          <button type="button" onClick={() => edit({ hinge: door.hinge === 'left' ? 'right' : 'left' })}>
            Swap sides
          </button>
        )}
      </div>
      <Remove floor={floor} selection={{ kind: 'door', id: door.id }} label="Remove door" />
    </>
  );
};

const FurniturePanel = ({ floor, item }: { floor: Floor; item: Furniture }) => {
  const edit = (change: Partial<Furniture>) => editFloor(floor.id, (f) => ops.updateFurniture(f, item.id, change));
  return (
    <>
      <Back />
      <h2>{furnitureLabel(item.typeId)}</h2>
      <div className="row">
        <NumberField label="Width" value={item.width / 10} unit="cm" min={10} max={1000} onSave={(cm) => edit({ width: cm * 10 })} />
        <NumberField label="Depth" value={item.depth / 10} unit="cm" min={10} max={1000} onSave={(cm) => edit({ depth: cm * 10 })} />
        <NumberField label="Turned" value={item.rotation} unit="°" min={-360} max={360} onSave={(rotation) => edit({ rotation })} />
      </div>
      <div className="row">
        <button type="button" onClick={() => edit({ mirrored: !item.mirrored })}>
          Mirror
        </button>
        <button type="button" onClick={() => duplicateFurniture(floor, item.id)}>
          Duplicate
        </button>
      </div>
      <Remove floor={floor} selection={{ kind: 'furniture', id: item.id }} label="Remove" />
    </>
  );
};

/** Sensors Home Assistant knows that are not on any floor yet. */
export const useUnplaced = () => {
  const plan = planStore.use((s) => s.plan);
  const sensors = liveStore.use((s) => s.sensors);
  const placed = new Set(plan?.floors.flatMap((f) => f.sensors.map((s) => s.id)));
  return (sensors ?? []).filter((s) => !placed.has(s.id));
};

const Overview = ({ floor }: { floor: Floor }) => {
  const unplaced = useUnplaced();
  const known = liveStore.use((s) => s.sensors?.length);
  const live = liveStore.use((s) => s.online);
  return (
    <>
      <h2>Layout</h2>
      <p className="hint">Draw rooms, doors and furniture, and put each sensor where it hangs. Click anything on the plan to change it.</p>
      <Section title="Sensors to place">
        {unplaced.map((s) => (
          <button key={s.id} type="button" className="list-item" onClick={() => setTool({ kind: 'sensor', sensorId: s.id })}>
            <span>{s.name}</span>
            <small>{isOffline(liveStore.get(), s) ? 'Offline' : (s.area ?? 'Place')}</small>
          </button>
        ))}
        {unplaced.length === 0 && (
          <p className="hint">
            {known === undefined || !live
              ? 'Looking for sensors…'
              : known > 0
                ? 'All your sensors are on the plan.'
                : 'No sensors with position tracking found in Home Assistant.'}
          </p>
        )}
      </Section>
      {floor.sensors.length > 0 && floor.rooms.length > 0 && (
        <button type="button" disabled={!live} onClick={startCalibration}>
          Calibrate the sensors
        </button>
      )}
      {floor.rooms.length > 0 && (
        <Section title="Rooms">
          {floor.rooms.map((r) => (
            <button key={r.id} type="button" className="list-item" onClick={() => select('room', r.id)}>
              <span>{r.name}</span>
              <small>{(Math.abs(signedArea(r.points)) / 1e6).toFixed(1)} m²</small>
            </button>
          ))}
        </Section>
      )}
    </>
  );
};

export const LayoutPanel = ({ floor }: { floor: Floor }) => {
  const selection = uiStore.use((s) => s.selection);
  const calibrating = uiStore.use((s) => s.tool.kind === 'calibrate');
  if (calibrating) return <CalibratePanel floor={floor} />;
  const room = selection?.kind === 'room' && floor.rooms.find((r) => r.id === selection.id);
  if (room) return <RoomPanel floor={floor} room={room} />;
  const doorRoom = selection?.kind === 'door' && floor.rooms.find((r) => r.doors.some((d) => d.id === selection.id));
  if (doorRoom) return <DoorPanel floor={floor} room={doorRoom} door={doorRoom.doors.find((d) => d.id === selection.id)!} />;
  const item = selection?.kind === 'furniture' && floor.furniture.find((f) => f.id === selection.id);
  if (item) return <FurniturePanel floor={floor} item={item} />;
  const sensor = selection?.kind === 'sensor' && floor.sensors.find((s) => s.id === selection.id);
  if (sensor) return <SensorPanel key={sensor.id} floor={floor} sensor={sensor} canMove />;
  return <Overview floor={floor} />;
};
