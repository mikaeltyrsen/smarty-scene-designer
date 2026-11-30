"""Optional switches, created only when an explicit off action exists."""
from homeassistant.components.switch import SwitchEntity
from .entity import SmartyEntity, async_setup_scene_platform


async def async_setup_entry(hass, entry, async_add_entities):
    await async_setup_scene_platform(hass, entry, async_add_entities, SmartySceneSwitch, "switch")


class SmartySceneSwitch(SmartyEntity, SwitchEntity):
    @property
    def is_on(self):
        return self.manager.status(self.scene_id)["state"] == "on"

    async def async_turn_on(self, **kwargs):
        entity_id = self.manager.entity_id_for(self.scene_id, "scene")
        if entity_id:
            await self.hass.services.async_call("scene", "turn_on", {"entity_id": entity_id}, blocking=True, context=self._context)
        else:
            await self.manager.async_activate(self.scene_id, self._context)

    async def async_turn_off(self, **kwargs):
        await self.manager.async_turn_off(self.scene_id, self._context)
