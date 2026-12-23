"""Constants of Presence Pro."""

from logging import Logger, getLogger
from typing import Final

try:
    # Home Assistant 2026.11 and newer.
    import probatio as vol
except ImportError:
    import voluptuous as vol

DOMAIN: Final = "presence_pro"
PANEL_PATH: Final = "presence-pro"
LOGGER: Logger = getLogger(__package__)

__all__ = ["DOMAIN", "LOGGER", "PANEL_PATH", "vol"]
