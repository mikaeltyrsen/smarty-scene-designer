"""Smarty Scenes integration and sidebar panel."""
from pathlib import Path
from homeassistant.components import frontend, panel_custom
from homeassistant.components.http import StaticPathConfig
from .const import DOMAIN, NAME, PANEL_URL, PLATFORMS, VERSION
from .coordinator import SceneManager
from .websocket import async_register


async def async_setup_entry(hass, entry):
    # Refresh the old default title while preserving user-customized titles.
    if entry.title == "Smarty Scene Designer":
        hass.config_entries.async_update_entry(entry, title=NAME)
    manager = SceneManager(hass, entry)
    await manager.async_load()
    hass.data[DOMAIN] = manager
    if not hass.data.get(f"{DOMAIN}_registered"):
        await hass.http.async_register_static_paths([StaticPathConfig(
            f"/{DOMAIN}/frontend", str(Path(__file__).parent / "frontend"), False
        )])
        async_register(hass)
        hass.data[f"{DOMAIN}_registered"] = True
    await hass.config_entries.async_forward_entry_setups(entry, PLATFORMS)
    await panel_custom.async_register_panel(
        hass, frontend_url_path=PANEL_URL, webcomponent_name="smarty-scene-designer",
        sidebar_title=NAME, sidebar_icon="mdi:palette",
        module_url=f"/{DOMAIN}/frontend/smarty-scene-designer.js?v={VERSION}",
        require_admin=True, config={"title": NAME},
    )
    return True


async def async_unload_entry(hass, entry):
    if await hass.config_entries.async_unload_platforms(entry, PLATFORMS):
        frontend.async_remove_panel(hass, PANEL_URL)
        hass.data.pop(DOMAIN, None)
        return True
    return False
