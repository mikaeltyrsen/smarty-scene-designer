"""A live matching sensor independent of the browser and last activation."""
from homeassistant.components.binary_sensor import BinarySensorEntity
from .entity import SmartyEntity, async_setup_scene_platform


async def async_setup_entry(hass, entry, async_add_entities):
    await async_setup_scene_platform(hass, entry, async_add_entities, SmartyMatchingSensor, "binary_sensor")


class SmartyMatchingSensor(SmartyEntity, BinarySensorEntity):
    @property
    def is_on(self):
        return self.manager.status(self.scene_id)["state"] == "on"
