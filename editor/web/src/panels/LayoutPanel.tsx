import { dist, signedArea } from '../../../shared/geometry';
import type { Door, Floor, Furniture, Room } from '../../../shared/plan';
import { duplicateFurniture } from '../create';
import { removeCorner, removeSelected } from '../canvas/Canvas';
import { furnitureLabel } from '../furniture/catalog';
import { MATERIALS } from '../materials';
import * as ops from '../ops';
import { editFloor, editPlan, planStore } from '../planStore';
import { select, selectedIds, uiStore, type Selection } from '../ui';
import { AreaFields, Entities } from './AreaFields';
import { Back, NumberField, Section, SelectField, TextField } from './controls';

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

/** Joins this door with one on another floor. */
const StairsField = ({ floor, door }: { floor: Floor; door: Door }) => {
  const floors = planStore.use((s) => s.plan?.floors) ?? [];
  const options = floors
    .filter((f) => f.id !== floor.id)
    .flatMap((f) => f.rooms.flatMap((r) => r.doors.map((d, i) => ({ value: d.id, label: `${f.name}: ${r.name}, ${d.style === 'opening' ? 'opening' : 'door'}${r.doors.length > 1 ? ` ${i + 1}` : ''}` }))));
  if (options.length === 0) return null;
  return (
    <>
      <SelectField
        label="Stairs to"
        value={options.some((o) => o.value === door.stairs) ? door.stairs! : ''}
        options={[{ value: '', label: 'No stairs' }, ...options]}
        onChange={(other) => editPlan((p) => ops.linkStairs(p, door.id, other || null))}
      />
      {door.stairs && <p className="hint">Someone who leaves here and turns up at the other end leaves this floor right away.</p>}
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
      <StairsField floor={floor} door={door} />
      <Remove floor={floor} selection={{ kind: 'door', id: door.id }} label="Remove door" />
    </>
  );
};

export const MORE_HINT = 'Hold Shift and click to select more than one, or drag a box around them.';

/** Shown while more than one is selected. */
export const GroupPanel = ({ floor, selection, count }: { floor: Floor; selection: Selection; count: number }) => (
  <>
    <Back />
    <h2>{count} selected</h2>
    <p className="hint">Drag one to move them all, or use the arrow keys. Hold Shift and click to add one or take it away.</p>
    {selection.kind === 'furniture' && (
      <div className="row">
        <button type="button" onClick={() => duplicateFurniture(floor, selectedIds('furniture'))}>
          Duplicate
        </button>
      </div>
    )}
    <Remove floor={floor} selection={selection} label={`Remove all ${count}`} />
  </>
);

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
        <button type="button" onClick={() => duplicateFurniture(floor, [item.id])}>
          Duplicate
        </button>
      </div>
      <p className="hint">{MORE_HINT}</p>
      <Remove floor={floor} selection={{ kind: 'furniture', id: item.id }} label="Remove" />
    </>
  );
};

const Overview = ({ floor }: { floor: Floor }) => (
    <>
      <h2>Layout</h2>
      <p className="hint">Draw rooms, doors and furniture, and click one to change it. Doors matter: they tell how people can leave a room. Sensors have their own tab.</p>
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

export const LayoutPanel = ({ floor }: { floor: Floor }) => {
  const selection = uiStore.use((s) => s.selection);
  const also = uiStore.use((s) => s.also);
  // Undo can take some of them away.
  const count = floor.furniture.filter((i) => i.id === selection?.id || also.includes(i.id)).length;
  if (selection && also.length > 0 && count > 1) return <GroupPanel floor={floor} selection={selection} count={count} />;
  const room = selection?.kind === 'room' && floor.rooms.find((r) => r.id === selection.id);
  if (room) return <RoomPanel floor={floor} room={room} />;
  const doorRoom = selection?.kind === 'door' && floor.rooms.find((r) => r.doors.some((d) => d.id === selection.id));
  if (doorRoom) return <DoorPanel floor={floor} room={doorRoom} door={doorRoom.doors.find((d) => d.id === selection.id)!} />;
  const item = selection?.kind === 'furniture' && floor.furniture.find((f) => f.id === selection.id);
  if (item) return <FurniturePanel floor={floor} item={item} />;
  return <Overview floor={floor} />;
};
