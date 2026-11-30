"""Native scene entities for both room and master scenes."""
from homeassistant.components.scene import Scene
from .model import resolve_targets
from .entity import SmartyEntity, async_setup_scene_platform


async def async_setup_entry(hass, entry, async_add_entities):
    await async_setup_scene_platform(hass, entry, async_add_entities, SmartyScene, "scene")


class SmartyScene(SmartyEntity, Scene):
    @property
    def available(self):
        # A missing attribute can be corrected by activating the scene.
        return bool(self.definition) and all(
            (state := self.manager.hass.states.get(entity_id)) is not None
            and state.state not in ("unavailable", "unknown")
            for entity_id in resolve_targets(self.definition, self.manager.scenes)
        )

    async def async_activate(self, **kwargs):
        await self.manager.async_activate(self.scene_id, self._context, kwargs.get("transition"))
