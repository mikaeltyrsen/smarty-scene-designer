"""Exercise storage, services, entities, permissions, and lifecycle on a real HA core.

No real devices are connected. Device services are captured test handlers.
"""
import asyncio
from pathlib import Path
import tempfile
from types import MappingProxyType, SimpleNamespace
import unittest
from unittest.mock import AsyncMock, Mock, patch

from homeassistant.core import HomeAssistant, callback
from homeassistant import config_entries, loader
from homeassistant.helpers import area_registry as ar, device_registry as dr, entity_registry as er, entity as entity_helper
from homeassistant.helpers.entity_component import EntityComponent
from custom_components.smarty_scene_designer.const import DOMAIN
from custom_components.smarty_scene_designer.coordinator import SceneManager
from custom_components.smarty_scene_designer.scene import SmartyScene
from custom_components.smarty_scene_designer.binary_sensor import SmartyMatchingSensor
from custom_components.smarty_scene_designer.switch import SmartySceneSwitch
from custom_components.smarty_scene_designer.websocket import ws_get, ws_save


class RuntimeTests(unittest.IsolatedAsyncioTestCase):
    async def asyncSetUp(self):
        self.temp = tempfile.TemporaryDirectory(prefix="smarty-test-")
        self.hass = HomeAssistant(self.temp.name)
        loader.async_setup(self.hass)
        entity_helper.async_setup(self.hass)
        self.hass.config_entries = config_entries.ConfigEntries(self.hass, {})
        await self.hass.config_entries.async_initialize()
        await ar.async_load(self.hass)
        await dr.async_load(self.hass)
        await er.async_load(self.hass)
        self.area = ar.async_get(self.hass).async_create("Living room")
        self.entry = config_entries.ConfigEntry(version=1,minor_version=1,domain=DOMAIN,title="Smarty",data={},options={},source="user",unique_id=DOMAIN,discovery_keys=MappingProxyType({}),subentries_data=None)
        self.hass.config_entries._entries[self.entry.entry_id] = self.entry
        self.manager = SceneManager(self.hass, self.entry)
        await self.manager.async_load()
        self.hass.data[DOMAIN] = self.manager
        self.hass.states.async_set("light.test_lamp", "on", {"friendly_name":"Test lamp","brightness":100,"color_temp_kelvin":2700,"color_mode":"color_temp","supported_color_modes":["color_temp"]})
        self.raw = {"id":"cozy","name":"Cozy","kind":"room","area_id":self.area.id,"targets":{"light.test_lamp":{"state":"on","brightness":100,"color_temp_kelvin":2700}},"off_mode":"lights_off","transition":2}
        self.calls=[]
        async def record(call):self.calls.append(call)
        self.hass.services.async_register("scene","apply",record)
        self.hass.services.async_register("light","turn_off",record)

    async def asyncTearDown(self):
        await self.hass.async_stop(force=True)
        await self.hass.async_block_till_done()
        self.temp.cleanup()

    async def test_storage_survives_reload_and_rejects_stale_writes(self):
        filters={"areas":[self.area.id,"bedroom"],"selection":"selected"}
        await self.manager.async_save({**self.raw,"device_filter":filters},0)
        self.assertEqual(self.manager.revision,1)
        with self.assertRaisesRegex(ValueError,"another window"):
            await self.manager.async_save({**self.raw,"name":"Stale"},0)
        other=SceneManager(self.hass,self.entry)
        await other.async_load()
        self.assertEqual(other.scenes["cozy"]["name"],"Cozy")
        self.assertEqual(other.revision,1)
        self.assertEqual(other.scenes["cozy"]["device_filter"],filters)
        self.assertEqual(other.snapshot()["scenes"][0]["device_filter"],filters)
        self.assertEqual(self.manager.snapshot()["statuses"]["cozy"]["state"],"on")

    async def test_scene_and_switch_services(self):
        await self.manager.async_save(self.raw,0)
        scene=SmartyScene(self.manager,"cozy","scene")
        scene.hass=self.hass
        await scene.async_activate(transition=4)
        self.assertEqual(self.calls[-1].data["transition"],4)
        self.assertEqual(self.calls[-1].data["entities"]["light.test_lamp"]["brightness"],100)
        switch=SmartySceneSwitch(self.manager,"cozy","switch")
        switch.hass=self.hass
        self.assertTrue(switch.is_on)
        await switch.async_turn_off()
        self.assertEqual(self.calls[-1].domain,"light")
        self.assertEqual(self.calls[-1].service,"turn_off")
        self.assertEqual(self.calls[-1].data["entity_id"],["light.test_lamp"])
        self.hass.states.async_set("light.test_lamp","off")
        self.assertFalse(switch.is_on)

    async def test_binary_sensor_tracks_manual_change_and_unavailability(self):
        await self.manager.async_save(self.raw,0)
        sensor=SmartyMatchingSensor(self.manager,"cozy","binary_sensor")
        self.assertTrue(sensor.is_on)
        self.hass.states.async_set("light.test_lamp","on",{"brightness":30,"color_temp_kelvin":2700})
        self.assertFalse(sensor.is_on)
        self.hass.states.async_set("light.test_lamp","unavailable")
        self.assertTrue(sensor.available)
        self.assertFalse(sensor.is_on)
        self.assertEqual(sensor.extra_state_attributes["total"],1)
        self.assertEqual(sensor.extra_state_attributes["unavailable_entities"],["light.test_lamp"])

    async def test_master_uses_updated_room_and_blocks_deletion(self):
        await self.manager.async_save(self.raw,0)
        await self.manager.async_save({"id":"evening","name":"Evening","kind":"master","children":["cozy"],"transition":3},1)
        await self.manager.async_save({**self.raw,"targets":{"light.test_lamp":{"state":"off"}},"off_mode":"none"},2)
        await self.manager.async_activate("evening")
        self.assertEqual(self.calls[-1].data["entities"],{"light.test_lamp":{"state":"off"}})
        with self.assertRaisesRegex(ValueError,"Evening"):
            await self.manager.async_delete("cozy",3)
        await self.manager.async_delete("evening",3)
        await self.manager.async_delete("cozy",4)
        self.assertEqual(self.manager.scenes,{})

    async def test_nested_rooms_apply_latest_targets_once_with_parent_transition(self):
        bedroom = ar.async_get(self.hass).async_create("Bedroom")
        self.hass.states.async_set("light.bed", "on")
        bed = {**self.raw, "id": "bed", "name": "Bed", "area_id": bedroom.id, "transition": 5,
               "targets": {"light.bed": {"state": "on"}}, "children": ["cozy"]}
        suite = {**bed, "id": "suite", "name": "Suite", "transition": 6, "targets": {}, "children": ["bed"]}
        master = {"id": "home", "name": "Home", "kind": "master", "children": ["suite", "cozy"],
                  "transition": 7, "off_mode": "lights_off"}
        for revision, scene in enumerate((self.raw, bed, suite, master)):
            await self.manager.async_save(scene, revision)
        self.assertEqual(self.calls, [])
        self.assertTrue(self.manager.snapshot()["supports_room_children"])
        self.assertEqual(self.manager.status("suite")["matched"], 2)
        self.assertEqual(self.manager.status("home")["matched"], 2)
        updated = {**self.raw, "name": "Reading", "targets": {"light.test_lamp": {"state": "on", "brightness": 10}}}
        await self.manager.async_save(updated, 4)
        for scene in (bed, suite, master):
            sid = scene["id"]
            self.assertEqual(self.manager.status(sid)["state"], "off")
            await self.manager.async_activate(sid)
            self.assertEqual(self.calls[-1].data["entities"], {**bed["targets"], **updated["targets"]})
            self.assertEqual(self.calls[-1].data["transition"], scene["transition"])
            await self.manager.async_turn_off(sid)
            self.assertCountEqual(self.calls[-1].data["entity_id"], ["light.bed", "light.test_lamp"])
            self.assertEqual(self.calls[-1].data["transition"], scene["transition"])
        self.assertEqual(len(self.calls), 6)
        self.hass.states.async_set("light.test_lamp", "unavailable")
        self.assertEqual(self.manager.status("suite")["state"], "on")
        self.assertEqual(self.manager.status("home")["unavailable_entities"], ["light.test_lamp"])
        await self.manager.async_activate("home")
        self.assertEqual(self.calls[-1].data["entities"], bed["targets"])
        await self.manager.async_turn_off("suite")
        self.assertEqual(self.calls[-1].data["entity_id"], ["light.bed"])

    async def test_room_links_survive_legacy_edits_and_reload_until_explicit_removal(self):
        self.hass.states.async_set("light.desk", "on")
        parent = {**self.raw, "id": "reading", "name": "Reading", "targets": {"light.desk": {"state": "on"}}}
        await self.manager.async_save(self.raw, 0)
        await self.manager.async_save({**parent, "children": ["cozy"]}, 1)
        await self.manager.async_save(parent, 2)
        self.assertNotIn("children", parent)
        other = SceneManager(self.hass, self.entry)
        await other.async_load()
        self.assertEqual(other.scenes["reading"]["children"], ["cozy"])
        self.assertEqual(other.status("reading")["total"], 2)
        with self.assertRaisesRegex(ValueError, "Reading"):
            await other.async_delete("cozy", 3)
        with self.assertRaisesRegex(ValueError, "same light"):
            await other.async_save({**self.raw, "targets": parent["targets"]}, 3)
        self.assertEqual(other.revision, 3)
        await other.async_save({**parent, "children": []}, 3)
        await other.async_delete("cozy", 4)
        self.assertEqual(other.status("reading")["total"], 1)

    async def test_no_reachable_lights_reports_error_without_sending_commands(self):
        await self.manager.async_save(self.raw,0)
        self.hass.states.async_set("light.test_lamp","unavailable")
        self.assertTrue(SmartyScene(self.manager,"cozy","scene").available)
        with self.assertRaisesRegex(Exception,"No lights are available"):
            await self.manager.async_activate("cozy")
        with self.assertRaisesRegex(Exception,"No lights are available"):
            await self.manager.async_turn_off("cozy")
        self.assertEqual(self.calls,[])

    async def test_partial_room_master_and_switch_apply_only_reachable_lights(self):
        self.hass.states.async_set("light.offline", "unavailable")
        raw = {**self.raw, "targets":{**self.raw["targets"], "light.offline":{"state":"on"}}}
        await self.manager.async_save(raw,0)
        await self.manager.async_save({"id":"evening","name":"Evening","kind":"master","children":["cozy"],"transition":3},1)
        context = self.hass.states.get("light.test_lamp").context
        for sid in ("cozy", "evening"):
            self.assertTrue(SmartyScene(self.manager,sid,"scene").available)
            await self.manager.async_activate(sid, context, transition=4)
            self.assertEqual(self.calls[-1].data["entities"],self.raw["targets"])
            self.assertEqual(self.calls[-1].data["transition"],4)
            self.assertEqual(self.calls[-1].context,context)
        switch=SmartySceneSwitch(self.manager,"cozy","switch")
        switch.hass=self.hass
        self.assertTrue(switch.available)
        self.assertTrue(switch.is_on)
        await switch.async_turn_on()
        self.assertEqual(self.calls[-1].data["entities"],self.raw["targets"])
        await switch.async_turn_off()
        self.assertEqual(self.calls[-1].data["entity_id"],["light.test_lamp"])
        # A deleted entity is skipped too; its saved target must remain intact.
        self.hass.states.async_remove("light.offline")
        await self.manager.async_activate("cozy")
        self.assertEqual(self.calls[-1].data["entities"],self.raw["targets"])
        self.assertIn("light.offline",self.manager.scenes["cozy"]["targets"])
        # Reconnection includes the device in the next activation automatically.
        self.hass.states.async_set("light.offline","off")
        self.assertFalse(switch.is_on)
        await switch.async_turn_on()
        self.assertIn("light.offline",self.calls[-1].data["entities"])

    async def test_alternate_off_scene_skips_offline_lights(self):
        self.hass.states.async_set("light.offline","unknown")
        await self.manager.async_save({**self.raw,"id":"night","name":"Night","off_mode":"none","targets":{"light.test_lamp":{"state":"off"},"light.offline":{"state":"off"}}},0)
        await self.manager.async_save({**self.raw, "id": "sleep", "name": "Sleep", "off_mode": "none",
                                      "targets": {}, "children": ["night"], "transition": 5}, 1)
        await self.manager.async_save({**self.raw,"off_mode":"scene","off_scene_id":"sleep"},2)
        await self.manager.async_turn_off("cozy")
        self.assertEqual(self.calls[-1].data["entities"],{"light.test_lamp":{"state":"off"}})
        self.assertEqual(self.calls[-1].data["transition"], 5)

    async def test_failed_persistence_does_not_publish(self):
        with patch.object(self.manager.store,"async_save",side_effect=OSError("disk full")):
            with self.assertRaises(OSError):await self.manager.async_save(self.raw,0)
        self.assertEqual(self.manager.scenes,{})
        self.assertEqual(self.manager.revision,0)

    async def test_websocket_requires_admin(self):
        from homeassistant.exceptions import Unauthorized
        connection=SimpleNamespace(user=SimpleNamespace(is_admin=False),send_result=Mock(),send_error=Mock())
        with self.assertRaises(Unauthorized):ws_get(self.hass,connection,{"id":1,"type":f"{DOMAIN}/get"})
        connection.user.is_admin=True
        ws_get(self.hass,connection,{"id":1,"type":f"{DOMAIN}/get"})
        connection.send_result.assert_called_once()

    async def test_native_entities_register_and_push_state(self):
        import logging
        from custom_components.smarty_scene_designer.entity import async_setup_scene_platform
        await self.manager.async_save(self.raw,0)
        component=EntityComponent(logging.getLogger(__name__),"binary_sensor",self.hass)
        component.register_shutdown()
        platform=component._async_init_entity_platform(DOMAIN,None)
        platform.config_entry=self.entry
        component._platforms[self.entry.entry_id]=platform
        # Use HA's real entity platform; no hardware or HTTP server is involved.
        def add_entities(entities):
            self.hass.async_create_task(platform.async_add_entities(entities))
        await async_setup_scene_platform(self.hass,self.entry,add_entities,SmartyMatchingSensor,"binary_sensor")
        await self.hass.async_block_till_done()
        entities=list(component.entities)
        self.assertEqual(len(entities),1)
        entity_id=entities[0].entity_id
        self.assertEqual(self.hass.states.get(entity_id).state,"on")
        import json
        json.dumps(self.manager.snapshot())
        self.assertEqual(self.manager.entity_ids["cozy"]["binary_sensor"],entity_id)
        self.assertTrue(self.hass.states.get(entity_id).attributes["friendly_name"].endswith("matching"))
        self.hass.states.async_set("light.test_lamp","off")
        await self.hass.async_block_till_done()
        self.assertEqual(self.hass.states.get(entity_id).state,"off")
        await self.manager.async_delete("cozy",1)
        await self.hass.async_block_till_done()
        self.assertIsNone(self.hass.states.get(entity_id))

    async def test_switch_creation_removal_and_native_scene_activation(self):
        import logging
        from custom_components.smarty_scene_designer.entity import async_setup_scene_platform
        components={}
        for domain, entity_type in (("scene",SmartyScene),("binary_sensor",SmartyMatchingSensor),("switch",SmartySceneSwitch)):
            component=EntityComponent(logging.getLogger(__name__),domain,self.hass)
            component.register_shutdown()
            platform=component._async_init_entity_platform(DOMAIN,None)
            platform.config_entry=self.entry
            component._platforms[self.entry.entry_id]=platform
            def add_entities(entities, platform=platform):
                self.hass.async_create_task(platform.async_add_entities(entities))
            await async_setup_scene_platform(self.hass,self.entry,add_entities,entity_type,domain)
            components[domain]=component
        await self.manager.async_save(self.raw,0)
        await self.hass.async_block_till_done()
        snapshot=self.manager.snapshot()
        self.assertEqual(set(snapshot["entity_ids"]["cozy"]),{"scene","binary_sensor","switch"})
        scene=list(components["scene"].entities)[0]
        await scene._async_activate()
        self.assertIsNotNone(self.hass.states.get(scene.entity_id).state)
        self.assertEqual(self.calls[-1].service,"apply")
        scene_id=scene.entity_id
        await self.manager.async_save({**self.raw,"name":"New name","off_mode":"none"},1)
        await self.hass.async_block_till_done()
        self.assertEqual(self.manager.snapshot()["entity_ids"]["cozy"]["scene"],scene_id)
        self.assertEqual(len(list(components["switch"].entities)),0)
        self.assertIsNone(er.async_get(self.hass).async_get_entity_id("switch",DOMAIN,"cozy_switch"))
        await self.manager.async_save(self.raw,2)
        await self.hass.async_block_till_done()
        self.assertEqual(len(list(components["switch"].entities)),1)
        await self.manager.async_delete("cozy",3)
        await self.hass.async_block_till_done()
        for domain, component in components.items():
            self.assertEqual(len(list(component.entities)),0)
            self.assertIsNone(er.async_get(self.hass).async_get_entity_id(domain,DOMAIN,f"cozy_{domain}"))

    async def test_missing_attribute_can_be_repaired_by_activation(self):
        await self.manager.async_save(self.raw,0)
        self.hass.states.async_set("light.test_lamp","on",{})
        scene=SmartyScene(self.manager,"cozy","scene")
        scene.hass=self.hass
        self.assertEqual(self.manager.status("cozy")["state"],"off")
        self.assertTrue(scene.available)
        await scene.async_activate()
        self.assertEqual(self.calls[-1].service,"apply")
