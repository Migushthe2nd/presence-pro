"""Presence Pro inside Home Assistant."""

from collections.abc import Awaitable, Callable
import copy
import json
from pathlib import Path
from typing import Any

from freezegun.api import FrozenDateTimeFactory
from homeassistant.config_entries import SOURCE_USER, ConfigEntryState
from homeassistant.core import Event, EventStateChangedData, HomeAssistant, callback
from homeassistant.helpers import area_registry as ar, device_registry as dr, entity_registry as er
from homeassistant.helpers.event import async_track_state_change_event
from presence_sim.world import World, plan
import pytest
from pytest_homeassistant_custom_component.common import (
    MockConfigEntry,
    async_fire_time_changed,
    async_mock_service,
)
from pytest_homeassistant_custom_component.typing import WebSocketGenerator

from custom_components.presence_pro.const import DOMAIN
from custom_components.presence_pro.plan import parse_plan

type Commands = Callable[..., Awaitable[Any]]


class Home:
    """The simulated home as devices of another integration."""

    def __init__(self, hass: HomeAssistant, freezer: FrozenDateTimeFactory) -> None:
        self.hass = hass
        self.freezer = freezer
        self.world = World()
        self.ids: dict[str, str] = {}
        entry = MockConfigEntry(domain="esphome", title="Sensors")
        entry.add_to_hass(hass)
        entities, devices = er.async_get(hass), dr.async_get(hass)
        for slug, sensor in self.world.sensors.items():
            device = devices.async_get_or_create(
                config_entry_id=entry.entry_id, identifiers={("esphome", slug)}, name=sensor.name, model="EP Lite"
            )
            self.ids[slug] = device.id
            names = [("binary_sensor", "Occupancy"), ("number", "Installation Angle")]
            for n in (1, 2, 3):
                names += [
                    ("sensor", f"Target {n} X"),
                    ("sensor", f"Target {n} Y"),
                    ("binary_sensor", f"Target {n} Active"),
                ]
            for domain, name in names:
                entities.async_get_or_create(
                    domain,
                    "esphome",
                    f"AA:BB:{slug}/0/{domain}/{name}",
                    config_entry=entry,
                    device_id=device.id,
                    original_name=name,
                    suggested_object_id=f"{slug}_{name.lower().replace(' ', '_')}",
                )
        self.report()

    def report(self) -> None:
        """Set the states of all sensors."""
        for slug, sensor in self.world.sensors.items():
            found = self.world.targets(slug)
            values: dict[str, Any] = {
                f"binary_sensor.{slug}_occupancy": "on" if found else "off",
                f"number.{slug}_installation_angle": sensor.installation_angle,
            }
            for n in (1, 2, 3):
                x, y = found[n - 1] if n <= len(found) else (0, 0)
                values[f"sensor.{slug}_target_{n}_x"] = x
                values[f"sensor.{slug}_target_{n}_y"] = y
                # At the lower tracking levels the firmware sends positions, but says nobody is active.
                values[f"binary_sensor.{slug}_target_{n}_active"] = "off"
            for entity_id, value in values.items():
                unit = {"unit_of_measurement": "mm"} if entity_id[-2:] in ("_x", "_y") else {}
                self.hass.states.async_set(entity_id, str(value) if sensor.online else "unavailable", unit)

    def store(self, slug: str, domain: str, name: str, value: str, unit: str | None = None) -> None:
        """Add something the firmware keeps on a sensor."""
        entry = er.async_get(self.hass).async_get_or_create(
            domain, "esphome", f"AA:BB:{slug}/0/{domain}/{name}", device_id=self.ids[slug], original_name=name
        )
        self.hass.states.async_set(entry.entity_id, value, {"unit_of_measurement": unit} if unit else {})

    async def wait(self, seconds: float, *people: tuple[float, float]) -> None:
        """Let people stand somewhere for a while."""
        self.world.people = list(people)
        for _ in range(round(seconds / 0.25)):
            self.report()
            self.freezer.tick(0.25)
            async_fire_time_changed(self.hass)
            await self.hass.async_block_till_done()


@pytest.fixture
def home(hass: HomeAssistant, freezer: FrozenDateTimeFactory) -> Home:
    return Home(hass, freezer)


async def start(hass: HomeAssistant) -> MockConfigEntry:
    entry = MockConfigEntry(domain=DOMAIN, title="Presence Pro")
    entry.add_to_hass(hass)
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    return entry


@pytest.fixture
async def commands(hass: HomeAssistant, hass_ws_client: WebSocketGenerator) -> Commands:
    client = None

    async def command(kind: str, **data: Any) -> Any:
        nonlocal client
        client = client or await hass_ws_client(hass)
        await client.send_json_auto_id({"type": f"presence_pro/{kind}", **data})
        answer = await client.receive_json()
        return answer["result"] if answer["success"] else answer["error"]["code"]

    return command


async def apply(commands: Commands, new_plan: dict[str, Any]) -> None:
    revision = (await commands("plan/get"))["revision"]
    saved = await commands("plan/save", plan=new_plan, revision=revision)
    assert await commands("plan/apply", revision=saved["revision"]) is None


def state(hass: HomeAssistant, entity_id: str) -> str | None:
    found = hass.states.get(entity_id)
    return found.state if found else None


async def test_config_flow(hass: HomeAssistant) -> None:
    result = await hass.config_entries.flow.async_init(DOMAIN, context={"source": SOURCE_USER})
    assert result["type"] == "form"
    result = await hass.config_entries.flow.async_configure(result["flow_id"], {})
    assert result["type"] == "create_entry"
    await hass.async_block_till_done()
    assert "presence-pro" in hass.data["frontend_panels"]
    assert (await hass.config_entries.flow.async_init(DOMAIN, context={"source": SOURCE_USER}))["type"] == "abort"
    [entry] = hass.config_entries.async_entries(DOMAIN)
    assert await hass.config_entries.async_unload(entry.entry_id)
    assert entry.state is ConfigEntryState.NOT_LOADED
    assert "presence-pro" not in hass.data["frontend_panels"]


async def test_rooms_become_devices(hass: HomeAssistant, home: Home, commands: Commands) -> None:
    entry = await start(hass)
    await apply(commands, plan(home.ids))
    await home.wait(1)
    devices = dr.async_get(hass)
    assert devices.async_get_device_by_identifier((DOMAIN, "living"), entry.entry_id).name == "Living room"
    entries = er.async_entries_for_config_entry(er.async_get(hass), entry.entry_id)
    assert {e.entity_id for e in entries if "living" in e.entity_id} == {
        "binary_sensor.living_room_occupancy",
        "binary_sensor.living_room_sofa",
        "sensor.living_room_people",
        "sensor.living_room_sofa_people",
    }
    assert state(hass, "binary_sensor.living_room_occupancy") == "off"

    await home.wait(2, (1500, 2600), (3600, 1400))
    assert state(hass, "binary_sensor.living_room_occupancy") == "on"
    assert state(hass, "sensor.living_room_people") == "2"
    assert state(hass, "binary_sensor.living_room_sofa") == "on"
    assert state(hass, "sensor.living_room_sofa_people") == "1"
    assert state(hass, "binary_sensor.kitchen_occupancy") == "off"
    assert state(hass, "binary_sensor.hallway_occupancy") == "off"
    await home.wait(17)
    assert state(hass, "binary_sensor.living_room_occupancy") == "off"


async def test_floors(hass: HomeAssistant, home: Home, commands: Commands) -> None:
    entry = await start(hass)
    new = parse_plan(plan(home.ids))
    for room in new["floors"][0]["rooms"]:
        room["hold"] = 0
    new["floors"].append({"id": "up", "name": "Upstairs", "rooms": [], "furniture": [], "sensors": [], "zones": []})
    await apply(commands, new)
    await home.wait(1)
    devices = dr.async_get(hass)
    device = devices.async_get_device_by_identifier((DOMAIN, "ground"), entry.entry_id)
    assert (device.name, device.model) == ("Ground floor", "Floor")
    assert devices.async_get_device_by_identifier((DOMAIN, "living"), entry.entry_id).model == "Room"
    # Nothing is drawn there yet.
    assert devices.async_get_device_by_identifier((DOMAIN, "up"), entry.entry_id) is None
    occupancy, people = "binary_sensor.ground_floor_occupancy", "sensor.ground_floor_people"
    assert (state(hass, occupancy), state(hass, people)) == ("off", "0")
    await home.wait(2, (1500, 1200), (7000, 2000))
    assert (state(hass, occupancy), state(hass, people)) == ("on", "2")

    # Someone can be in the kitchen without anyone knowing, so the floor is not empty for sure.
    home.world.sensors["kitchen_sensor"].online = False
    await home.wait(17, (1500, 1200))
    assert (state(hass, occupancy), state(hass, people)) == ("on", "1")
    await home.wait(30)
    assert state(hass, "binary_sensor.living_room_occupancy") == "off"
    assert state(hass, "binary_sensor.kitchen_occupancy") == "unavailable"
    assert state(hass, occupancy) == "unavailable"
    home.world.sensors["kitchen_sensor"].online = True
    await home.wait(1)
    assert state(hass, occupancy) == "off"

    new["floors"][0]["name"] = "Home"
    await apply(commands, new)
    assert hass.states.get(occupancy).name == "Home Occupancy"


async def test_floor_with_someone_is_never_off(hass: HomeAssistant, home: Home, commands: Commands) -> None:
    await start(hass)
    seen: list[str] = []

    @callback
    def note(event: Event[EventStateChangedData]) -> None:
        if event.data["new_state"]:
            seen.append(event.data["new_state"].state)

    async_track_state_change_event(
        hass, ["binary_sensor.ground_floor_occupancy", "binary_sensor.kitchen_occupancy"], note
    )
    # The sensors already work when they are put on the plan.
    await home.wait(3, (7000, 2000))
    new = parse_plan(plan(home.ids))
    await apply(commands, new)
    await home.wait(3, (7000, 2000))
    assert seen[-1] == "on"
    assert "off" not in seen
    # Its rooms move to another floor while someone is there.
    ground = new["floors"][0]
    new["floors"].append({**ground, "id": "other", "name": "Other"})
    new["floors"][0] = {
        "id": "ground",
        "name": "Ground floor",
        "rooms": [],
        "furniture": [],
        "sensors": [],
        "zones": [],
    }
    save = hass.config_entries.async_entries(DOMAIN)[0].runtime_data

    async def slow_save() -> None:
        # Writing a file takes a moment, in which the tracker goes on.
        await home.wait(0.5, (7000, 2000))

    save._save = slow_save
    await apply(commands, new)
    await home.wait(1, (7000, 2000))
    assert "off" not in seen
    assert state(hass, "binary_sensor.ground_floor_occupancy") is None


async def test_sensor_offline(hass: HomeAssistant, home: Home, commands: Commands) -> None:
    await start(hass)
    await apply(commands, plan(home.ids))
    home.world.sensors["living_room_sensor"].online = False
    await home.wait(1)
    # The other sensor still watches the room.
    assert state(hass, "binary_sensor.living_room_occupancy") == "off"
    home.world.sensors["sofa_sensor"].online = False
    await home.wait(1)
    assert state(hass, "binary_sensor.living_room_occupancy") == "unavailable"
    assert state(hass, "binary_sensor.living_room_sofa") == "unavailable"
    assert state(hass, "binary_sensor.kitchen_occupancy") == "off"
    home.world.sensors["sofa_sensor"].online = True
    await home.wait(2, (1500, 2600))
    assert state(hass, "binary_sensor.living_room_sofa") == "on"


async def test_occupied_room_is_never_off(hass: HomeAssistant, home: Home, commands: Commands) -> None:
    """Not when its sensor comes back, and not after a reload: automations would switch the lights off."""
    entry = await start(hass)
    await apply(commands, plan(home.ids))
    await home.wait(3, (7000, 2000))
    seen: list[str] = []

    @callback
    def note(event: Event[EventStateChangedData]) -> None:
        seen.append(event.data["new_state"].state)

    async_track_state_change_event(hass, "binary_sensor.kitchen_occupancy", note)
    home.world.sensors["kitchen_sensor"].online = False
    await home.wait(30, (7000, 2000))
    assert seen[-1] == "unavailable"
    home.world.sensors["kitchen_sensor"].online = True
    await home.wait(3, (7000, 2000))
    assert seen[-1] == "on"
    assert await hass.config_entries.async_reload(entry.entry_id)
    await home.wait(3, (7000, 2000))
    assert seen[-1] == "on"
    assert "off" not in seen


async def test_someone_asleep_survives_a_restart(hass: HomeAssistant, home: Home, commands: Commands) -> None:
    entry = await start(hass)
    await apply(commands, plan(home.ids))
    await home.wait(15, (1500, 2600))
    await home.wait(60)
    seen: list[str] = []

    @callback
    def note(event: Event[EventStateChangedData]) -> None:
        seen.append(event.data["new_state"].state)

    async_track_state_change_event(
        hass, ["binary_sensor.living_room_sofa", "binary_sensor.ground_floor_occupancy"], note
    )
    assert state(hass, "binary_sensor.living_room_sofa") == "on"
    assert await hass.config_entries.async_reload(entry.entry_id)
    await home.wait(30)
    assert state(hass, "binary_sensor.living_room_sofa") == "on"
    assert state(hass, "sensor.living_room_people") == "1"
    assert "off" not in seen


async def test_drawn_again_keeps_the_entity_ids(hass: HomeAssistant, home: Home, commands: Commands) -> None:
    await start(hass)
    new = parse_plan(plan(home.ids))
    await apply(commands, new)
    new["floors"][0]["rooms"][1]["id"] = "kitchen-again"
    new["floors"][0]["zones"][0]["id"] = "sofa-again"
    await apply(commands, new)
    await home.wait(2, (1500, 2600))
    assert state(hass, "binary_sensor.kitchen_occupancy") == "off"
    assert state(hass, "binary_sensor.living_room_sofa") == "on"
    assert state(hass, "binary_sensor.kitchen_occupancy_2") is None


async def test_changing_the_plan(hass: HomeAssistant, home: Home, commands: Commands) -> None:
    areas, devices, entities = ar.async_get(hass), dr.async_get(hass), er.async_get(hass)
    couch, upstairs = areas.async_create("Couch"), areas.async_create("Upstairs")
    entry = await start(hass)
    new = parse_plan(plan(home.ids))
    floor = new["floors"][0]
    floor["rooms"][0]["areaId"] = upstairs.id
    floor["zones"][0]["areaId"] = couch.id
    await apply(commands, new)
    await home.wait(2, (1500, 2600))
    living = devices.async_get_device_by_identifier((DOMAIN, "living"), entry.entry_id)
    assert living.area_id == upstairs.id
    assert entities.async_get("binary_sensor.living_room_sofa").area_id == couch.id

    # A choice made in Home Assistant stays.
    devices.async_update_device(living.id, area_id=couch.id)
    entities.async_update_entity("binary_sensor.living_room_sofa", area_id=None)
    seen: list[str] = []

    @callback
    def note(event: Event[EventStateChangedData]) -> None:
        seen.append(event.data["new_state"].state)

    async_track_state_change_event(hass, "binary_sensor.living_room_occupancy", note)
    floor["rooms"][0]["name"] = "Lounge"
    floor["zones"][0]["name"] = "Couch"
    stove = floor["zones"][1]
    stove["points"] = [{"x": p["x"] - 5500, "y": p["y"]} for p in stove["points"]]
    kitchen = floor["rooms"].pop(1)
    floor["rooms"][0]["areaId"] = None
    await apply(commands, new)
    await home.wait(1, (1500, 2600))
    assert set(seen) == {"on"}, "applying a plan must not make occupied rooms flicker"
    living = devices.async_get_device_by_identifier((DOMAIN, "living"), entry.entry_id)
    assert (living.name, living.area_id) == ("Lounge", couch.id)
    # Entity ids stay, so automations keep working.
    sofa = hass.states.get("binary_sensor.living_room_sofa")
    assert (sofa.state, sofa.name) == ("on", "Lounge Couch")
    assert entities.async_get("binary_sensor.living_room_sofa").area_id is None
    # The stove moved to the living room, the kitchen is gone.
    assert entities.async_get("binary_sensor.kitchen_stove").device_id == living.id
    assert devices.async_get_device_by_identifier((DOMAIN, "kitchen"), entry.entry_id) is None
    assert state(hass, "binary_sensor.kitchen_occupancy") is None
    assert entities.async_get("binary_sensor.kitchen_occupancy") is None
    # Undo and Apply: back as it was.
    floor["rooms"].insert(1, kitchen)
    floor["rooms"][0]["areaId"] = upstairs.id
    await apply(commands, new)
    await home.wait(1)
    assert state(hass, "binary_sensor.kitchen_occupancy") == "off"


async def test_restart_keeps_everything(hass: HomeAssistant, home: Home, commands: Commands) -> None:
    entry = await start(hass)
    await apply(commands, plan(home.ids))
    before = {e.entity_id for e in er.async_entries_for_config_entry(er.async_get(hass), entry.entry_id)}
    assert len(before) == 12
    assert await hass.config_entries.async_reload(entry.entry_id)
    await home.wait(1)
    assert {e.entity_id for e in er.async_entries_for_config_entry(er.async_get(hass), entry.entry_id)} == before
    assert state(hass, "binary_sensor.hallway_occupancy") == "off"
    assert (await commands("plan/get"))["revision"] == 1


async def test_two_windows(hass: HomeAssistant, commands: Commands) -> None:
    await start(hass)
    first = plan()
    assert await commands("plan/save", plan=first, revision=0) == {"revision": 1}
    assert await commands("plan/save", plan=first, revision=0) == "conflict"
    assert await commands("plan/apply", revision=0) == "conflict"
    assert await commands("plan/save", plan=first, revision=1, replace=True) == {"revision": 2}
    broken = copy.deepcopy(first)
    broken["floors"][0]["rooms"][0]["points"].pop()
    broken["floors"][0]["rooms"][0]["points"].pop()
    assert await commands("plan/save", plan=broken, revision=2) == "invalid_format"
    assert (await commands("plan/get"))["applied"]["floors"][0]["rooms"] == []


async def test_live_updates(
    hass: HomeAssistant, home: Home, hass_ws_client: WebSocketGenerator, commands: Commands
) -> None:
    await start(hass)
    await apply(commands, plan(home.ids))
    client = await hass_ws_client(hass)
    await client.send_json_auto_id({"type": "presence_pro/subscribe"})
    assert (await client.receive_json())["success"]
    first = (await client.receive_json())["event"]
    assert {s["name"] for s in first["sensors"]} == {s.name for s in home.world.sensors.values()}
    assert first["entities"]["living-occupancy"] == "binary_sensor.living_room_occupancy"
    await home.wait(2, (2500, 1300))
    live = None
    while live is None or not live["people"]:
        event = (await client.receive_json())["event"]
        live = event if event["type"] == "live" else live
    [person] = live["people"]
    assert person["room"] == "living"
    assert set(person["sensors"]) >= {home.ids["living_room_sensor"], home.ids["sofa_sensor"]}


ZONE_CONFIGURATOR = "everything-presence-zone-configurator"


@pytest.fixture
def old_files(hass: HomeAssistant, tmp_path: Path) -> Path:
    """Where the Zone Configurator keeps its files."""
    hass.config.config_dir = str(tmp_path)
    (tmp_path / ZONE_CONFIGURATOR / "devices").mkdir(parents=True)
    return tmp_path / ZONE_CONFIGURATOR


def old_room(name: str, sensor: str | None, **more: Any) -> dict[str, Any]:
    corners = [{"x": x, "y": y} for x, y in ((-2000, 0), (2000, 0), (2000, 4000), (-2000, 4000))]
    place = {"x": -1900, "y": 100, "rotationDeg": 315, "mountType": "wall"}
    return {
        "id": name, "name": name, "deviceId": sensor, "units": "metric", "zones": [], "roomShell": {"points": corners},
        "devicePlacement": place, **more,
    }  # fmt: skip


async def test_import_from_the_zone_configurator(
    hass: HomeAssistant, home: Home, commands: Commands, old_files: Path
) -> None:
    areas = ar.async_get(hass)
    bed, bedroom = areas.async_create("Bedroom: bed"), areas.async_create("Bedroom")
    kitchen = areas.async_create("Cooking")
    sensor, second, offline = (home.ids[s] for s in ("living_room_sensor", "kitchen_sensor", "hallway_sensor"))
    dr.async_get(hass).async_update_device(second, area_id=kitchen.id)
    home.world.sensors["hallway_sensor"].online = False
    home.report()
    old_door = {"id": "d", "positionOnSegment": 1.2, "widthMm": 900, "style": "sliding", "swingDirection": "out"}
    rooms = [
        old_room(
            "Bedroom", sensor, floorMaterial="tile", roomShellFillMode="material",
            doors=[{**old_door, "segmentIndex": 1, "swingSide": "right"}, {**old_door, "segmentIndex": 9}],
            furniture=[{"id": "x", "typeId": "bed-double", "x": 0, "y": 3000, "width": 1600, "depth": 2000, "rotationDeg": 270}],
        ),
        old_room("Kitchen", second),
        old_room("Hall", offline),
        # An Everything Presence One does not report positions.
        old_room("Attic", "some-other-device"),
        old_room("Empty", None, roomShell=None),
    ]  # fmt: skip
    (old_files / "rooms.json").write_text(json.dumps(rooms))
    (old_files / "devices" / f"{sensor}.json").write_text(json.dumps({"zoneLabels": {"Zone 2": "Bed"}}))
    # One sensor with polygons that also still has old rectangles, and one that only has rectangles.
    home.store("living_room_sensor", "switch", "Polygon Zones", "on")
    home.store("living_room_sensor", "text", "Polygon Zone 1", "")
    home.store("living_room_sensor", "text", "Polygon Zone 2", "0:1000;1000:1000;1000:2000")
    home.store("living_room_sensor", "text", "Polygon Exclusion 1", "-500:0;500:0;500:300;-500:300")
    home.store("living_room_sensor", "text", "Polygon Entry 1", "-500:0;500:0;500:300;-500:300")
    home.store("living_room_sensor", "number", "Occupancy Off Delay", "60")
    home.store("living_room_sensor", "number", "Zone 2 Occupancy Off Delay", "99999")
    for slug, name, box in (
        ("living_room_sensor", "Zone 1", (-9000, 9000, 0, 9000)),
        ("kitchen_sensor", "Zone 1", (1, -1, 0, 2)),
        ("kitchen_sensor", "Zone 2", (0, 0, 0, 0)),
        ("kitchen_sensor", "Occupancy Mask 1", (0, 1000, 0, 500)),
    ):
        for side, value in zip(("Begin X", "End X", "Begin Y", "End Y"), box, strict=True):
            unit = "m" if name == "Zone 1" and slug == "kitchen_sensor" else "mm"
            home.store(slug, "number", f"{name} {side}", str(value), unit)
    await start(hass)
    assert (
        er.async_entries_for_config_entry(er.async_get(hass), hass.config_entries.async_entries(DOMAIN)[0].entry_id)
        == []
    )

    found = await commands("import")
    assert [(f["floor"]["name"], f["problem"], len(f["floor"]["sensors"])) for f in found] == [
        ("Bedroom", None, 1), ("Kitchen", None, 1), ("Hall", "offline", 1), ("Attic", None, 0),
    ]  # fmt: skip
    first, other = found[0]["floor"], found[1]["floor"]
    [room] = first["rooms"]
    assert (room["areaId"], room["offDelay"], room["material"]) == (bedroom.id, 60, "tile")
    [door] = room["doors"]
    assert {**door, "id": ""} == {
        "id": "", "segment": 1, "position": 1, "width": 900, "style": "sliding", "swing": "out", "hinge": "right", "stairs": None,
    }  # fmt: skip
    assert [(f["typeId"], f["rotation"]) for f in first["furniture"]] == [("bed-double", -90)]
    assert first["sensors"] == [{"id": sensor, "x": -1900, "y": 100, "rotation": -45, "settings": {}}]
    # The installation angle of 45 degrees makes up for the rotation, so only the place is added.
    zone, exclusion = first["zones"]
    assert (zone["name"], zone["type"], zone["areaId"], zone["offDelay"]) == ("Bed", "regular", bed.id, 3600)
    assert zone["points"] == [{"x": -1900, "y": 1100}, {"x": -900, "y": 1100}, {"x": -900, "y": 2100}]
    assert (exclusion["name"], exclusion["sensorIds"]) == ("Exclusion 1", [sensor])
    # Without an area with its name, a room gets the one of its sensor.
    assert other["rooms"][0]["areaId"] == kitchen.id
    assert [(z["name"], z["type"], z["offDelay"]) for z in other["zones"]] == [
        ("Zone 1", "regular", None),
        ("Exclusion 1", "exclusion", None),
    ]
    # Two metres wide, in metres on the sensor, and turned like the sensor.
    corners = [(p["x"], p["y"]) for p in other["zones"][0]["points"]]
    assert corners == [(-1192.9, -607.1), (-2607.1, 807.1), (-1192.9, 2221.3), (221.3, 807.1)]
    assert found[2]["floor"]["zones"] == []

    # What comes back can be saved as it is.
    assert await commands("plan/save", plan={"version": 2, "floors": [f["floor"] for f in found]}, revision=0) == {
        "revision": 1
    }


async def test_import_from_a_pro(hass: HomeAssistant, home: Home, commands: Commands, old_files: Path) -> None:
    """The Everything Presence Pro has its own names for everything."""
    slug, ceiling = "living_room_sensor", home.ids["sofa_sensor"]
    dr.async_get(hass)
    for name, value in (
        ("Tracking Presence Timeout", "15"), ("Zone 1 Timeout", "300"), ("Tracking Sensor Angle", "0"),
        ("Zone 1 Start X", "0"), ("Zone 1 End X", "1000"), ("Zone 1 Start Y", "0"), ("Zone 1 End Y", "500"),
        ("Exclusion Zone 1 Start X", "0"), ("Exclusion Zone 1 End X", "300"),
        ("Exclusion Zone 1 Start Y", "0"), ("Exclusion Zone 1 End Y", "300"),
    ):  # fmt: skip
        home.store(slug, "number", name, value, "mm" if name[-1] in "XY" else None)
    place = {"x": 0, "y": 2000, "rotationDeg": 0, "mountType": "ceiling"}
    rooms = [old_room("Bedroom", home.ids[slug]), old_room("Hall", ceiling, devicePlacement=place)]
    (old_files / "rooms.json").write_text(json.dumps(rooms))
    # Only needed for the names.
    (old_files / "devices" / f"{home.ids[slug]}.json").write_text("{")
    await start(hass)
    first, second = await commands("import")
    assert first["floor"]["rooms"][0]["offDelay"] == 15
    assert [(z["name"], z["type"]) for z in first["floor"]["zones"]] == [
        ("Zone 1", "regular"),
        ("Exclusion 1", "exclusion"),
    ]
    assert first["floor"]["zones"][0]["offDelay"] == 300
    assert (second["problem"], second["floor"]["sensors"], second["floor"]["zones"]) == ("ceiling", [], [])

    # Polygons, of which the first one is switched off in Home Assistant.
    home.store(slug, "text", "Polygon Zone 1", "0:1000;1000:1000;1000:2000")
    home.store(slug, "text", "Polygon Zone 2", "0:1000;1000:1000;1000:2000")
    entities = er.async_get(hass)
    [unused] = [e for e in entities.entities.values() if e.original_name == "Polygon Zone 1"]
    entities.async_update_entity(unused.entity_id, disabled_by=er.RegistryEntryDisabler.USER)
    await hass.async_block_till_done()
    assert [z["name"] for z in (await commands("import"))[0]["floor"]["zones"]] == ["Zone 2"]


async def test_shared_delays(hass: HomeAssistant, home: Home, commands: Commands) -> None:
    await start(hass)
    old = plan(home.ids)
    for room in old["floors"][0]["rooms"]:
        room |= {"offDelay": 15, "hold": 0}
    old["floors"][0]["rooms"][0]["offDelay"] = 60
    # A plan from before they were shared. Everything keeps working the way it did.
    new = parse_plan(old)
    assert new["delays"] == {"offDelay": 15, "hold": 120}
    assert [(r["offDelay"], r["hold"]) for r in new["floors"][0]["rooms"]][:2] == [(60, 0), (None, 0)]
    # Set by someone now, even when it is the same as the shared one.
    new["floors"][0]["rooms"][0]["offDelay"] = 15
    new["delays"]["offDelay"] = 40
    assert parse_plan(new) == new
    await apply(commands, new)
    names = [r["name"].lower().replace(" ", "_") for r in new["floors"][0]["rooms"]]
    assert names[:2] == ["living_room", "kitchen"]
    await home.wait(3, (1500, 1200), (7000, 2000))
    await home.wait(25)
    assert state(hass, "binary_sensor.living_room_occupancy") == "off"
    assert state(hass, "binary_sensor.kitchen_occupancy") == "on"
    await home.wait(20)
    assert state(hass, "binary_sensor.kitchen_occupancy") == "off"


async def test_settings_of_the_sensors(hass: HomeAssistant, home: Home, commands: Commands) -> None:
    speeds = {"options": ["Faster (0.1s)", "Fast (0.2s)"]}
    slugs = list(home.world.sensors)
    ids: dict[str, dict[str, str]] = {}
    for slug in slugs:
        ids[slug] = {}
        for domain, name, value in (
            ("select", "Update Speed", "Fast (0.2s)"),
            ("switch", "Stale Target Reset", "off"),
            ("number", "Stale Target Reset Timeout", "5.0"),
            ("select", "Tracking Behaviour", "Targets Position "),
        ):
            home.store(slug, domain, name, value)
            entries = er.async_entries_for_device(er.async_get(hass), home.ids[slug])
            ids[slug][name] = next(e.entity_id for e in entries if e.original_name == name)
        hass.states.async_set(ids[slug]["Update Speed"], "Fast (0.2s)", speeds)
    calls = [
        async_mock_service(hass, *action)
        for action in (("select", "select_option"), ("switch", "turn_on"), ("number", "set_value"))
    ]

    def sent() -> list[dict[str, Any]]:
        found = [dict(c.data) for service in calls for c in service]
        for service in calls:
            service.clear()
        return found

    await start(hass)
    new = parse_plan(plan(home.ids))
    placed = {s["id"]: s for s in new["floors"][0]["sensors"]}
    await apply(commands, new)
    await home.wait(6)
    assert sent() == []

    first, second, *others = slugs
    new["settings"] = {"updateSpeed": "Faster (0.1s)", "staleTargetResetTimeout": 5}
    # One keeps what it has, and gets something the others do not have.
    placed[home.ids[first]]["settings"] = {"updateSpeed": "Fast (0.2s)", "staleTargetReset": True}
    hass.states.async_set(ids[second]["Update Speed"], "unavailable")
    await commands("plan/save", plan=new, revision=(await commands("plan/get"))["revision"])
    await home.wait(6)
    assert sent() == []
    await commands("plan/apply", revision=(await commands("plan/get"))["revision"])
    await home.wait(6)
    faster = [{"entity_id": ids[s]["Update Speed"], "option": "Faster (0.1s)"} for s in others]
    assert sent() == [*faster, {"entity_id": ids[first]["Stale Target Reset"]}]

    # A sensor that does not take it is not asked over and over. One that was off gets it when it is back.
    hass.states.async_set(ids[second]["Update Speed"], "Fast (0.2s)", speeds)
    await home.wait(12)
    assert sent() == [{"entity_id": ids[second]["Update Speed"], "option": "Faster (0.1s)"}]
    # Changed by something else, for example on the page of the sensor, right after it got the value.
    hass.states.async_set(ids[second]["Update Speed"], "Faster (0.1s)", speeds)
    await home.wait(0.5)
    hass.states.async_set(ids[second]["Update Speed"], "Fast (0.2s)", speeds)
    hass.states.async_set(ids[second]["Stale Target Reset Timeout"], "9.0")
    hass.states.async_set(ids[second]["Tracking Behaviour"], "None")
    await home.wait(6)
    assert sent() == [
        {"entity_id": ids[second]["Update Speed"], "option": "Faster (0.1s)"},
        {"entity_id": ids[second]["Stale Target Reset Timeout"], "value": 5},
    ]
    # Not something this sensor offers.
    new["settings"] = {"updateSpeed": "Warp"}
    await apply(commands, new)
    await home.wait(6)
    assert sent() == [{"entity_id": ids[first]["Stale Target Reset"]}]
    new["settings"] = {"maxDistance": 100, "updateSpeed": [1]}
    assert await commands("plan/save", plan=new, revision=0) == "invalid_format"


async def test_import_without_usable_files(hass: HomeAssistant, commands: Commands, old_files: Path) -> None:
    await start(hass)
    assert await commands("import") == []
    for broken in ('{"rooms": 1}', "[1, null, {}]"):
        (old_files / "rooms.json").write_text(broken)
        assert await commands("import") == []
    (old_files / "rooms.json").write_text("[{")
    assert await commands("import") == "invalid_format"


async def test_removing_it_removes_the_plan(
    hass: HomeAssistant, hass_storage: dict[str, Any], commands: Commands
) -> None:
    entry = await start(hass)
    await apply(commands, plan())
    assert "presence_pro.plan" in hass_storage
    await hass.config_entries.async_remove(entry.entry_id)
    assert not [key for key in hass_storage if key.startswith("presence_pro")]


async def test_only_for_admins(
    hass: HomeAssistant, hass_ws_client: WebSocketGenerator, hass_read_only_access_token: str
) -> None:
    await start(hass)
    client = await hass_ws_client(hass, hass_read_only_access_token)
    for kind in ("subscribe", "plan/get"):
        await client.send_json_auto_id({"type": f"presence_pro/{kind}"})
        assert (await client.receive_json())["error"]["code"] == "unauthorized"
