# Presence Pro

One floor map for all your Everything Presence sensors.

## First start

1. Open **Presence Pro** from the sidebar.
2. Did you use the Everything Presence Zone Configurator? Choose **Import**. It copies your rooms, doors, furniture and sensor positions, and reads the zones from the sensors. The old app keeps everything it has.
3. Drag the rooms together in **Layout**. Click a room first, then drag it. Everything in it moves along, and walls and doors line up by themselves.

Without an import, draw your rooms in **Layout** and place each sensor where it hangs.

## The three modes

- **Live** shows people and occupied zones. Nothing can be changed by accident. **History** shows what was detected in the last 24 hours: click a detection to see where it was. That helps to find the cause of a false detection.
- **Layout** is for rooms, doors, furniture and sensors.
- **Zones** is for zones. A new zone goes to the sensor that sees it best. Pick another one under **Sensor**.

## Applying changes

The plan is saved by itself. The sensors only change when you press **Apply to sensors**, which first lists every change.

Did something else change a zone on a sensor, such as the old Zone Configurator? Then Presence Pro asks which version to keep.

A zone's slot decides which entity it uses: slot 2 of the hallway sensor is `binary_sensor.hallway_..._zone_2_occupancy`. When you give a zone to another sensor or slot, check the automations that use the old entity.

## Kinds of zones

- **Zone** has its own occupancy sensor. Up to 4 per sensor.
- **Exclusion** is ignored completely, also for the sensor's overall occupancy. Up to 2 per sensor.
- **Entry** marks where people leave. Someone who disappears elsewhere is assumed to be still there. Up to 2 per sensor, and *Entry/Exit Enabled* must be on in the sensor settings.

## Getting the position right

- **Turn it by standing somewhere** (select a sensor in Layout): stand where the sensor sees you, then click that spot on the map.
- **Zones move along**: leave this on while you correct where a sensor is drawn. Turn it off when you moved the real sensor and the zones should stay where they are in the room.
- **Add corner where I stand** (By corner tool): walk along the walls, or around a zone, and add each corner while you stand in it.

## Keys

| Key | Does |
|---|---|
| Ctrl/Cmd + Z, Shift + Ctrl/Cmd + Z | Undo, redo |
| Delete | Remove the selection, or the clicked corner |
| Ctrl/Cmd + D | Duplicate furniture |
| Arrows (with Shift) | Move by 1 cm (10 cm) |
| Alt while dragging | No snapping |
| Space + drag | Move the map |
| Esc | Cancel |

## Supported sensors

Everything Presence Lite and Pro, and self-built sensors that run the same ESPHome configuration, with firmware that has polygon zones (Lite 1.4.2 or newer). Entities may be renamed; disabled ones are skipped.

Not included: the Everything Presence One, ceiling mounting and firmware updates. Use the Zone Configurator for those. Both apps can be installed next to each other.

## Your data

The plan is `/config/presence-pro/plan.json`, with up to 50 earlier versions in `backups`. Both are part of a Home Assistant backup. To go back, stop the app and copy a backup over `plan.json`.
