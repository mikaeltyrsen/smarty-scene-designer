"""Persistent definitions and event-driven scene matching."""
import asyncio
from homeassistant.core import callback
from homeassistant.exceptions import HomeAssistantError
from homeassistant.helpers import area_registry as ar, device_registry as dr, entity_registry as er
from homeassistant.helpers.dispatcher import async_dispatcher_send
from homeassistant.helpers.storage import Store
from .const import DOMAIN, SIGNAL_UPDATE
from .model import light_available, resolve_targets, scene_status, validate_collection, validate_scene


class SceneManager:
    def __init__(self, hass, entry):
        self.hass = hass
        self.entry = entry
        self.store = Store(hass, 1, DOMAIN)
        self.scenes = {}
        self.revision = 0
        self.lock = asyncio.Lock()
        self.entity_ids = {}
        self.watched = set()

    async def async_load(self):
        data = await self.store.async_load()
        if data:
            self.scenes = {raw["id"]: validate_scene(raw) for raw in data.get("scenes", [])}
            validate_collection(self.scenes)
            self.revision = data.get("revision", 0)
        self._update_watched()
        self.entry.async_on_unload(self.hass.bus.async_listen("state_changed", self._state_changed))
        for event in ("area_registry_updated", "entity_registry_updated", "device_registry_updated"):
            self.entry.async_on_unload(self.hass.bus.async_listen(event, self._registry_changed))

    def _update_watched(self):
        self.watched = {entity_id for scene in self.scenes.values() if scene["kind"] == "room" for entity_id in scene["targets"]}

    @callback
    def _state_changed(self, event):
        entity_id = event.data.get("entity_id", "")
        if entity_id in self.watched:
            async_dispatcher_send(self.hass, SIGNAL_UPDATE)
        if entity_id.startswith("light."):
            self.emit()

    @callback
    def _registry_changed(self, event):
        self.emit()

    @callback
    def emit(self):
        self.hass.bus.async_fire(f"{DOMAIN}_updated")

    def states(self):
        return {state.entity_id: {"state": state.state, "attributes": dict(state.attributes)} for state in self.hass.states.async_all("light")}

    def status(self, scene_id):
        scene = self.scenes.get(scene_id)
        return scene_status(scene, self.scenes, self.states()) if scene else {"state": "unavailable", "matched": 0, "total": 0, "unit": "lights"}

    def entity_id_for(self, scene_id, platform):
        registry = er.async_get(self.hass)
        entity_id = registry.async_get_entity_id(platform, DOMAIN, f"{scene_id}_{platform}")
        if entity_id and self.hass.states.get(entity_id):
            return entity_id
        return None

    def snapshot(self):
        areas = ar.async_get(self.hass)
        devices = dr.async_get(self.hass)
        registry = er.async_get(self.hass)
        states = self.states()
        lights = []
        for entity_id, state in states.items():
            record = registry.async_get(entity_id)
            if record and (record.disabled_by or record.hidden_by):
                continue
            device = devices.async_get(record.device_id) if record and record.device_id else None
            area_id = (record.area_id if record else None) or (device.area_id if device else None)
            lights.append({"entity_id": entity_id, "name": state["attributes"].get("friendly_name", entity_id), "area_id": area_id, **state})
        return {"revision": self.revision, "scenes": list(self.scenes.values()), "supports_room_children": True,
                "areas": [{"id": area.id, "name": area.name, "icon": area.icon} for area in areas.async_list_areas()],
                "lights": lights,
                "statuses": {sid: scene_status(scene, self.scenes, states) for sid, scene in self.scenes.items()},
                "entity_ids": {sid: {platform: entity_id for platform in ("scene", "binary_sensor", "switch")
                                     if (entity_id := self.entity_id_for(sid, platform))}
                               for sid in self.scenes}}

    async def async_save(self, raw, revision):
        async with self.lock:
            if revision != self.revision:
                raise ValueError("Scenes changed in another window. Reload before saving your edits.")
            scene_id = raw.get("id") if isinstance(raw, dict) else None
            old = self.scenes.get(scene_id) if isinstance(scene_id, str) else None
            # Older room editors omit children. Only an explicit [] clears existing links.
            if old and old["kind"] == "room" and old.get("children") and "children" not in raw:
                raw = {**raw, "children": old["children"]}
            scene = validate_scene(raw)
            if old and old["kind"] != scene["kind"]:
                raise ValueError("A scene's type cannot be changed")
            if scene["kind"] == "room":
                if not ar.async_get(self.hass).async_get_area(scene["area_id"]):
                    raise ValueError("This room no longer exists in Home Assistant")
                for entity_id in scene["targets"]:
                    if not self.hass.states.get(entity_id) and not (old and entity_id in old.get("targets", {})):
                        raise ValueError(f"Light {entity_id} no longer exists")
            proposed = {**self.scenes, scene["id"]: scene}
            validate_collection(proposed)
            await self._commit(proposed)

    async def async_delete(self, scene_id, revision):
        async with self.lock:
            if revision != self.revision:
                raise ValueError("Scenes changed in another window. Reload before deleting.")
            if scene_id not in self.scenes:
                raise ValueError("This scene no longer exists")
            for scene in self.scenes.values():
                if scene_id in scene.get("children", []) or scene_id == scene.get("off_scene_id"):
                    raise ValueError(f'Remove the reference in “{scene["name"]}” before deleting this scene')
            proposed = {sid: scene for sid, scene in self.scenes.items() if sid != scene_id}
            await self._commit(proposed)

    async def _commit(self, proposed):
        revision = self.revision + 1
        await self.store.async_save({"scenes": list(proposed.values()), "revision": revision})
        self.scenes, self.revision = proposed, revision
        self._update_watched()
        async_dispatcher_send(self.hass, SIGNAL_UPDATE)
        self.emit()

    async def async_activate(self, scene_id, context=None, transition=None):
        scene = self.scenes.get(scene_id)
        if not scene:
            raise HomeAssistantError("This scene no longer exists")
        # Resolve included rooms at activation time so their latest edits are applied.
        targets = self.available_targets(scene)
        await self.hass.services.async_call("scene", "apply", {"entities": targets, "transition": scene["transition"] if transition is None else transition}, blocking=True, context=context)

    def available_targets(self, scene):
        states = self.states()
        targets = {eid: target for eid, target in resolve_targets(scene, self.scenes).items()
                   if light_available(states.get(eid))}
        if not targets:
            raise HomeAssistantError("No lights are available for this scene. Try again when a light reconnects.")
        return targets

    async def async_turn_off(self, scene_id, context=None):
        scene = self.scenes[scene_id]
        if scene["off_mode"] == "scene":
            entity_id = self.entity_id_for(scene["off_scene_id"], "scene")
            if entity_id:
                await self.hass.services.async_call("scene", "turn_on", {"entity_id": entity_id}, blocking=True, context=context)
            else:
                await self.async_activate(scene["off_scene_id"], context)
        elif scene["off_mode"] == "lights_off":
            await self.hass.services.async_call("light", "turn_off", {"entity_id": list(self.available_targets(scene)), "transition": scene["transition"]}, blocking=True, context=context)
        else:
            raise HomeAssistantError("This scene has no switch off action")
