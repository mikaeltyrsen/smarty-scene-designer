"""Authenticated, admin-only editing API. Uses the existing HA connection."""
try:
    import probatio as vol
except ImportError:
    import voluptuous as vol
from homeassistant.components import websocket_api
from homeassistant.core import callback
from homeassistant.exceptions import HomeAssistantError
from .const import DOMAIN


@websocket_api.websocket_command({vol.Required("type"): f"{DOMAIN}/get"})
@websocket_api.require_admin
@callback
def ws_get(hass, connection, msg):
    if DOMAIN not in hass.data:
        connection.send_error(msg["id"], "not_loaded", "Scene Designer is not loaded")
        return
    connection.send_result(msg["id"], hass.data[DOMAIN].snapshot())


@websocket_api.websocket_command({vol.Required("type"): f"{DOMAIN}/save", vol.Required("scene"): dict, vol.Required("revision"): int})
@websocket_api.require_admin
@websocket_api.async_response
async def ws_save(hass, connection, msg):
    try:
        await hass.data[DOMAIN].async_save(msg["scene"], msg["revision"])
        connection.send_result(msg["id"], hass.data[DOMAIN].snapshot())
    except (ValueError, HomeAssistantError) as err:
        connection.send_error(msg["id"], "save_failed", str(err))


@websocket_api.websocket_command({vol.Required("type"): f"{DOMAIN}/delete", vol.Required("scene_id"): str, vol.Required("revision"): int})
@websocket_api.require_admin
@websocket_api.async_response
async def ws_delete(hass, connection, msg):
    try:
        await hass.data[DOMAIN].async_delete(msg["scene_id"], msg["revision"])
        connection.send_result(msg["id"], hass.data[DOMAIN].snapshot())
    except (ValueError, HomeAssistantError) as err:
        connection.send_error(msg["id"], "delete_failed", str(err))


def async_register(hass):
    for command in (ws_get, ws_save, ws_delete):
        websocket_api.async_register_command(hass, command)
