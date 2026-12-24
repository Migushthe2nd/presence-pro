# Presence Pro

One floor map for all your [Everything Presence](https://github.com/EverythingSmartHome) sensors in Home Assistant, and one device for every room and floor.

Your sensors only have to report positions. Presence Pro follows people over the whole floor and works out who is where:

- **Rooms are devices.** Each has occupancy, a people count and its own zones, however many sensors watch it. So is every floor, for all its rooms together.
- **Sensors work together.** Two sensors that see the same person count as one person.
- **Fewer ghosts.** Radars see through walls and show someone behind them in the wrong room. When another sensor sees the real person, the ghost is ignored.
- **As many zones as you like**, of any shape. They live in Home Assistant and not on the sensors.
- **Stairs join floors.** Who goes upstairs is no longer counted downstairs.

The sensors stay devices of ESPHome, with their own settings, LED and firmware. Nothing on them has to change.

## Install

1. In Home Assistant, open the Marketplace (HACS) and add `https://github.com/Migushthe2nd/presence-pro` as a custom repository of the type Integration.
2. Download Presence Pro and restart Home Assistant.
3. Go to **Settings > Devices & services > Add integration** and choose Presence Pro.

It needs Home Assistant 2026.10 or newer. Nothing appears in Home Assistant until you press Apply in the editor.

### Coming from the Everything Presence Zone Configurator

Choose **Import from Zone Configurator** on the first screen, or later in the menu with the three dots. It copies rooms, doors, furniture and sensor positions, and reads the zones and delays from the sensors, polygons and rectangles alike. Nothing changes in the Zone Configurator.

There every room had its own map, so the rooms are put side by side. Drag them to where they really are before you press Apply. Rooms of another floor can be imported there: choose which ones each time.

## Use

Open **Presence Pro** in the sidebar.

1. **Layout:** draw your rooms, doors and furniture. Doors matter: people can only change rooms quickly near one. For stairs, draw a door or an opening where they start on both floors, click one of them and choose the other one at **Stairs to**. Hold Shift to select several pieces of furniture, or several zones in the Zones tab: click them or drag a box around them. Then drag one to move them all.
2. **Sensors:** put every sensor where it hangs. Then choose **Calibrate all positions**, or **Calibrate position** for a single sensor: take your phone with you, go to the places it names, such as a doorway, a corner or the sofa, and stand still there for a few seconds. Three or four places per sensor are enough to find out how each one really hangs. Check the sizes of the rooms first: a sensor only notices when a room is drawn far too large or too small. Radar sees one point of your whole body, so a sensor is only moved when it is clearly drawn wrong.
3. **Zones:** draw a zone for a place inside a room, like a bed or a desk. An exclusion is an area where nobody is detected, for all sensors or for some.
4. **Apply:** your drawing is saved as you go, but Home Assistant only uses it after you press Apply. It lists what will change, and warns when an automation still uses something you removed. **Discard changes** goes back to the last time you pressed Apply.

**Live** shows people as they walk, and **History** what happened in the last 24 hours. The eye button can also show what each sensor reports by itself.

### One setting for everything, with exceptions

The Sensors tab also has what counts everywhere:

- **Settings for all sensors**, such as the update speed. Turn one on and Presence Pro keeps it the same on every sensor, also when one was offline or something else changes it. Settings you leave off are never touched.
- **Delays for all rooms and zones.**

Any sensor, room or zone can have its own value instead: turn that on where you see its other settings.

### Good to know

- A room is unavailable when none of the sensors in it work, so automations can tell that apart from nobody being there. A floor is unavailable when nobody is seen while one of its rooms is unavailable.
- Radars lose people who sit or lie still, often within a minute. Presence Pro keeps them in the room until they are seen leaving, for up to 2 hours unless you change that. They show as an open circle in Live. This also survives a restart of Home Assistant.
- For that it has to know how people can leave, so draw every door. Next to a door that no sensor watches, someone who is lost counts as gone.
- In other cases rooms and zones stay occupied for a while after someone is lost, 15 seconds unless you change it. Someone who is seen walking away does not have to wait for that.
- Sensors do not need the same settings to work together. Those that belong to one place, like the maximum distance, are only on the page of the sensor itself. When a sensor sends too little to follow people, Presence Pro says so and offers to fix it.
- Timeouts and entry/exit detection on the sensor only matter for its own entities. Presence Pro has its own delays.
- Sensors have to hang on a wall. Presence Pro cannot use one on the ceiling yet.
- The people count is an estimate. Radars miss people who sit very still, and mix up people who stand close together.
- Exclusions that are still stored on a sensor hide people from Presence Pro as well. Remove them there if a spot stays empty.

## Where it comes from

Presence Pro started as a rebuild of the [Everything Presence Zone Configurator](https://github.com/EverythingSmartHome/everything-presence-addons) around the idea in [issue 265](https://github.com/EverythingSmartHome/everything-presence-addons/issues/265). It is not made or supported by Everything Smart Home. The furniture drawings and sensor profiles come from the original project.

## Development

Needs [uv](https://docs.astral.sh/uv/), [Bun](https://bun.sh) and Docker.

```sh
uv run --python 3.14 --with-requirements tests/requirements.txt pytest
cd editor && bun install && bun test && bun run typecheck
bun run build     # writes custom_components/presence_pro/frontend, which is committed
../dev/run.sh     # Home Assistant with a simulated home on http://localhost:8123 (dev / dev)
```

- `custom_components/presence_pro/tracker.py` follows people. It knows nothing about Home Assistant.
- `hub.py` connects it to the sensors and the plan, `websocket.py` to the editor. `zone_configurator.py` reads the files for the import.
- `editor/` is the page in the sidebar.
- `dev/presence_sim/` simulates a home whose radars make the mistakes real ones make.
- `presence-pro/` is the older version as a Home Assistant app, which wrote zones to the sensors.
