"""Native scene entities for both room and master scenes."""
from homeassistant.components.scene import Scene
from .entity import SmartyEntity, async_setup_scene_platform


async def async_setup_entry(hass, entry, async_add_entities):
    await async_setup_scene_platform(hass, entry, async_add_entities, SmartyScene, "scene")


class SmartyScene(SmartyEntity, Scene):
    async def async_activate(self, **kwargs):
        await self.manager.async_activate(self.scene_id, self._context, kwargs.get("transition"))
