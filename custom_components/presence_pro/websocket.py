"""The commands the editor uses. Everything else it needs, it asks Home Assistant itself."""

from __future__ import annotations

from collections.abc import Awaitable, Callable
from functools import wraps
from typing import Any

from homeassistant.components import websocket_api
from homeassistant.core import HomeAssistant, callback

from .const import DOMAIN, vol
from .entity import async_use_plan
from .hub import Hub, PresenceProConfigEntry, RevisionConflict
from .zone_configurator import async_import_rooms

type _Handler = Callable[
    [HomeAssistant, websocket_api.ActiveConnection, dict[str, Any], PresenceProConfigEntry], Awaitable[None]
]


def _with_entry(handler: _Handler) -> Callable[..., Awaitable[None]]:
    @wraps(handler)
    async def wrapper(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
        entries: list[PresenceProConfigEntry] = hass.config_entries.async_loaded_entries(DOMAIN)
        if not entries:
            connection.send_error(msg["id"], websocket_api.ERR_NOT_FOUND, "Presence Pro is not running")
            return
        try:
            await handler(hass, connection, msg, entries[0])
        except RevisionConflict:
            connection.send_error(msg["id"], "conflict", "The plan was changed in another window")
        except vol.Invalid as err:
            connection.send_error(msg["id"], websocket_api.ERR_INVALID_FORMAT, str(err))

    return wrapper


@callback
def async_register(hass: HomeAssistant) -> None:
    """Register all commands."""
    for command in (ws_subscribe, ws_plan_get, ws_plan_save, ws_plan_apply, ws_import):
        websocket_api.async_register_command(hass, command)


@websocket_api.websocket_command({vol.Required("type"): "presence_pro/subscribe"})
@websocket_api.require_admin
@websocket_api.async_response
@_with_entry
async def ws_subscribe(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
    entry: PresenceProConfigEntry,
) -> None:
    """Send sensors, people and rooms, now and on every change."""
    connection.send_result(msg["id"])

    @callback
    def send(message: dict[str, Any]) -> None:
        connection.send_message(websocket_api.event_message(msg["id"], message))

    connection.subscriptions[msg["id"]] = entry.runtime_data.async_add_client(send)


@websocket_api.websocket_command({vol.Required("type"): "presence_pro/plan/get"})
@websocket_api.require_admin
@websocket_api.async_response
@_with_entry
async def ws_plan_get(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
    entry: PresenceProConfigEntry,
) -> None:
    """Return the plan of the editor and the one in use."""
    hub: Hub = entry.runtime_data
    connection.send_result(msg["id"], {"plan": hub.draft, "applied": hub.applied, "revision": hub.revision})


@websocket_api.websocket_command(
    {
        vol.Required("type"): "presence_pro/plan/save",
        vol.Required("plan"): dict,
        vol.Required("revision"): int,
        vol.Optional("replace", default=False): bool,
    }
)
@websocket_api.require_admin
@websocket_api.async_response
@_with_entry
async def ws_plan_save(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
    entry: PresenceProConfigEntry,
) -> None:
    """Store the plan of the editor. Nothing changes in Home Assistant yet."""
    revision = await entry.runtime_data.async_save_draft(msg["plan"], msg["revision"], msg["replace"])
    connection.send_result(msg["id"], {"revision": revision})


@websocket_api.websocket_command({vol.Required("type"): "presence_pro/plan/apply", vol.Required("revision"): int})
@websocket_api.require_admin
@websocket_api.async_response
@_with_entry
async def ws_plan_apply(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
    entry: PresenceProConfigEntry,
) -> None:
    """Use the stored plan of the editor from now on."""
    await entry.runtime_data.async_apply(msg["revision"])
    async_use_plan(hass, entry)
    connection.send_result(msg["id"])


@websocket_api.websocket_command({vol.Required("type"): "presence_pro/import"})
@websocket_api.require_admin
@websocket_api.async_response
@_with_entry
async def ws_import(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
    entry: PresenceProConfigEntry,
) -> None:
    """Return the rooms of the Everything Presence Zone Configurator, for the editor to add."""
    connection.send_result(msg["id"], await async_import_rooms(hass, entry.runtime_data.sensors))
