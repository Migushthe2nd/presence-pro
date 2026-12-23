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
from pytest_homeassistant_custom_component.common import MockConfigEntry, async_fire_time_changed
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
                values[f"binary_sensor.{slug}_target_{n}_active"] = "on" if n <= len(found) else "off"
            for entity_id, value in values.items():
                unit = {"unit_of_measurement": "mm"} if entity_id[-2:] in ("_x", "_y") else {}
                self.hass.states.async_set(entity_id, str(value) if sensor.online else "unavailable", unit)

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
    assert len(before) == 10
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


async def test_takes_over_the_app(hass: HomeAssistant, home: Home, commands: Commands) -> None:
    ar.async_get(hass).async_create("Bed")
    bed = ar.async_get(hass).async_create("Bedroom: bed")
    square = [{"x": x, "y": y} for x, y in ((0, 0), (4000, 0), (4000, 4000), (0, 4000))]
    small = [{"x": x, "y": y} for x, y in ((0, 0), (1000, 0), (1000, 1000), (0, 1000))]
    sensor = home.ids["living_room_sensor"]
    zone = {"points": small, "sensorId": sensor}
    old = {
        "version": 1,
        "floors": [
            {
                "id": "f", "name": "Home", "furniture": [],
                "rooms": [{"id": "r", "name": "Bedroom", "points": square, "material": "none", "doors": []}],
                "sensors": [{"id": sensor, "x": 0, "y": 0, "rotation": -45, "zonesFollow": True, "applied": {"polygonZone1": ""}}],
                "zones": [
                    {"id": "z1", "name": "Bed", "type": "regular", "slot": 1, **zone},
                    {"id": "z2", "name": "bedroom", "type": "regular", "slot": 2, "points": square, "sensorId": sensor},
                    {"id": "z3", "name": "Fan", "type": "exclusion", "slot": 1, **zone},
                    {"id": "z4", "name": "Door", "type": "entry", "slot": 1, **zone},
                    {"id": "z5", "name": "Draft", "type": "exclusion", "slot": None, "points": small, "sensorId": None},
                ],
            }
        ],
    }  # fmt: skip
    path = Path(hass.config.path("presence-pro"))
    path.mkdir(parents=True, exist_ok=True)
    try:
        (path / "plan.json").write_text(json.dumps({"plan": old, "revision": 7}))
        await start(hass)
    finally:
        (path / "plan.json").unlink()
        path.rmdir()
    result = await commands("plan/get")
    assert result["plan"] == result["applied"]
    zones = result["plan"]["floors"][0]["zones"]
    assert [(z["name"], z["type"], z["sensorIds"], z["areaId"]) for z in zones] == [
        ("Bed", "regular", None, bed.id),
        ("Fan", "exclusion", [sensor], None),
    ]
    assert er.async_get(hass).async_get("binary_sensor.bedroom_bed").area_id == bed.id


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
