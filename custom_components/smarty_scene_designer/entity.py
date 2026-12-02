"""Shared scene entity lifecycle and dynamic platform membership."""
from homeassistant.core import callback
from homeassistant.helpers import entity_registry as er
from homeassistant.helpers.dispatcher import async_dispatcher_connect
from homeassistant.helpers.entity import Entity
from homeassistant.util import slugify
from .const import DOMAIN, NAME, SIGNAL_UPDATE


async def async_setup_scene_platform(hass, entry, async_add_entities, entity_type, platform):
    manager = hass.data[DOMAIN]
    known = {}
    registry = er.async_get(hass)

    async def sync():
        desired = {sid for sid, scene in manager.scenes.items() if platform != "switch" or scene["off_mode"] != "none"}
        # Remove active entities before their registry records to avoid restored ghosts.
        for sid in set(known) - desired:
            entity = known.pop(sid)
            if entity.hass:
                await entity.async_remove(force_remove=True)
            manager.entity_ids.get(sid, {}).pop(platform, None)
        desired_unique = {f"{sid}_{platform}" for sid in desired}
        for record in er.async_entries_for_config_entry(registry, entry.entry_id):
            if record.domain == platform and record.unique_id not in desired_unique:
                registry.async_remove(record.entity_id)
        added = []
        for sid in desired - known.keys():
            entity = entity_type(manager, sid, platform)
            known[sid] = entity
            added.append(entity)
        if added:
            async_add_entities(added)
        for sid in desired & known.keys():
            if known[sid].hass:
                known[sid].async_write_ha_state()

    # Serialize sync calls: state events can arrive while an entity is being removed.
    import asyncio
    lock = asyncio.Lock()

    async def locked_sync():
        async with lock:
            await sync()

    entry.async_on_unload(async_dispatcher_connect(hass, SIGNAL_UPDATE, locked_sync))
    await locked_sync()


class SmartyEntity(Entity):
    _attr_should_poll = False

    def __init__(self, manager, scene_id, platform):
        self.manager = manager
        self.scene_id = scene_id
        self.entity_domain = platform
        self._attr_unique_id = f"{scene_id}_{platform}"
        scene = self.definition
        area = scene.get("area_id", "master")
        object_id = slugify(f"smarty_{area}_{scene['name']}")
        self.entity_id = f"{platform}.{object_id}{'_matching' if platform == 'binary_sensor' else ''}"
        self._attr_device_info = {"identifiers": {(DOMAIN, DOMAIN)}, "name": NAME, "manufacturer": "Smarty", "model": "Scenes", "entry_type": "service"}

    @property
    def definition(self):
        return self.manager.scenes.get(self.scene_id, {})

    @property
    def name(self):
        scene = self.definition
        area = scene.get("area_id")
        from homeassistant.helpers import area_registry as ar
        registry_area = ar.async_get(self.manager.hass).async_get_area(area) if area else None
        prefix = registry_area.name if registry_area else "Master" if scene.get("kind") == "master" else area or "Scene"
        suffix = " matching" if self.entity_domain == "binary_sensor" else ""
        return f"{prefix} {scene.get('name', 'Deleted scene')}{suffix}"

    @property
    def icon(self):
        return self.definition.get("icon", "mdi:palette")

    @property
    def available(self):
        return bool(self.definition)

    @property
    def extra_state_attributes(self):
        status = self.manager.status(self.scene_id)
        return {"smarty_scene_id": self.scene_id, "scene_kind": self.definition.get("kind"), "matched": status["matched"], "total": status["total"], "matching_unit": status["unit"],
                "available_lights": status.get("available_lights", 0), "unavailable_entities": status.get("unavailable_entities", [])}

    async def async_added_to_hass(self):
        await super().async_added_to_hass()
        self.manager.entity_ids.setdefault(self.scene_id, {})[self.entity_domain] = self.entity_id
        self.manager.emit()
