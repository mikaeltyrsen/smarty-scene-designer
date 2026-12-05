"""Core behavior tests; run without a Home Assistant installation."""
import importlib.util
from pathlib import Path
import unittest

spec = importlib.util.spec_from_file_location("scene_model", Path(__file__).parents[1] / "custom_components/smarty_scene_designer/model.py")
m = importlib.util.module_from_spec(spec)
spec.loader.exec_module(m)


def room(sid="cozy", area="living", targets=None, **kwargs):
    return m.validate_scene({"id": sid, "name": sid, "kind": "room", "area_id": area, "targets": targets or {"light.lamp": {"state": "on", "brightness": 100, "color_temp_kelvin": 2700}}, **kwargs})


def live(state="on", **attrs):
    return {"state": state, "attributes": attrs}


class MatchingTests(unittest.TestCase):
    def test_brightness_tolerance_boundary(self):
        target = {"state": "on", "brightness": 100}
        self.assertTrue(m.target_matches(target, live(brightness=108)))
        self.assertFalse(m.target_matches(target, live(brightness=109)))

    def test_temperature_and_mode(self):
        target = {"state": "on", "color_temp_kelvin": 2700}
        self.assertTrue(m.target_matches(target, live(color_temp_kelvin=2850, color_mode="color_temp")))
        self.assertFalse(m.target_matches(target, live(color_temp_kelvin=2851)))
        self.assertFalse(m.target_matches(target, live(color_temp_kelvin=2700, color_mode="hs")))

    def test_off_ignores_stale_attributes(self):
        self.assertTrue(m.target_matches({"state": "off", "brightness": 200}, live("off")))
        self.assertFalse(m.target_matches({"state": "on"}, live("off")))

    def test_unavailable_and_missing(self):
        for state in (None, live("unknown"), live("unavailable")):
            self.assertIsNone(m.target_matches({"state": "on"}, state))
        self.assertIsNone(m.target_matches({"state": "on", "brightness": 100}, live()))
        self.assertIsNone(m.target_matches({"state": "on", "brightness": 100}, live(brightness=float("nan"))))

    def test_hue_wrap_and_white(self):
        self.assertTrue(m.target_matches({"state": "on", "hs_color": [359, 80]}, live(hs_color=[1, 80])))
        self.assertFalse(m.target_matches({"state": "on", "hs_color": [359, 80]}, live(hs_color=[20, 80])))
        self.assertTrue(m.target_matches({"state": "on", "hs_color": [359, 0]}, live(hs_color=[180, 2])))
        self.assertFalse(m.target_matches({"state": "on", "hs_color": [40, 80]}, live(hs_color=[40, 80], color_mode="color_temp")))

    def test_only_saved_attributes_matter(self):
        self.assertTrue(m.target_matches({"state": "on"}, live(brightness=42, color_temp_kelvin=5000)))

    def test_master_uses_latest_child_and_partial_count(self):
        a = room(); b = room("bed", "bed", {"light.bed": {"state": "off"}})
        master = m.validate_scene({"id":"master", "name":"Evening", "kind":"master", "children":["cozy","bed"]})
        scenes = {s["id"]:s for s in (a,b,master)}
        states = {"light.lamp":live(brightness=100,color_temp_kelvin=2700), "light.bed":live("off")}
        self.assertEqual(m.scene_status(master, scenes, states), {"state":"on","matched":2,"total":2,"unit":"rooms","available_lights":2,"unavailable_entities":[]})
        a["targets"]["light.lamp"]["brightness"] = 200
        self.assertEqual(m.resolve_targets(master, scenes)["light.lamp"]["brightness"],200)
        self.assertEqual(m.scene_status(master, scenes, states)["matched"],1)
        states["light.bed"] = live("unavailable")
        self.assertEqual(m.scene_status(master, scenes, states)["state"],"off")
        a["targets"]["light.lamp"]["brightness"] = 100
        self.assertEqual(m.scene_status(master, scenes, states)["state"],"on")
        self.assertEqual(m.scene_status(master, scenes, states)["unavailable_entities"],["light.bed"])

    def test_offline_targets_do_not_block_reachable_lights_and_rejoin_status(self):
        scene = room(targets={"light.lamp":{"state":"on"}, "light.other":{"state":"off"}})
        states = {"light.lamp":live(), "light.other":live("unavailable")}
        status = m.scene_status(scene, {scene["id"]:scene}, states)
        self.assertEqual(status["state"], "on")
        self.assertEqual(status["available_lights"], 1)
        self.assertEqual(status["unavailable_entities"], ["light.other"])
        states["light.other"] = live("on")
        self.assertEqual(m.scene_status(scene, {}, states)["state"], "off")
        states["light.other"] = live("off")
        self.assertEqual(m.scene_status(scene, {}, states)["state"], "on")

    def test_no_reachable_lights_never_reports_active(self):
        scene = room()
        for states in ({}, {"light.lamp":live("unknown")}, {"light.lamp":live("unavailable")}):
            status = m.scene_status(scene, {}, states)
            self.assertEqual(status["state"], "off")
            self.assertEqual(status["available_lights"], 0)
            self.assertEqual(status["unavailable_entities"], ["light.lamp"])

    def test_missing_required_attribute_does_not_get_ignored(self):
        scene = room()
        status = m.scene_status(scene, {}, {"light.lamp":live()})
        self.assertEqual(status["state"], "off")
        self.assertEqual(status["available_lights"], 1)
        self.assertEqual(status["unavailable_entities"], [])

    def test_resolve_targets_does_not_mutate_definitions(self):
        s=room(); targets=m.resolve_targets(s,{s["id"]:s});targets["light.lamp"]["brightness"]=1
        self.assertEqual(s["targets"]["light.lamp"]["brightness"],100)


class ValidationTests(unittest.TestCase):
    def test_device_filter_is_preserved_and_validated(self):
        filters = {"areas":["living","bedroom","living",""], "selection":"selected"}
        scene = room(device_filter=filters)
        self.assertEqual(scene["device_filter"], {"areas":["living","bedroom",""],"selection":"selected"})
        self.assertEqual(filters["areas"], ["living","bedroom","living",""])
        for areas in (None, []):
            self.assertEqual(room(device_filter={"areas":areas,"selection":"all"})["device_filter"]["areas"], areas)
        for invalid in (None, {}, {"areas":"living","selection":"all"}, {"areas":[1],"selection":"all"}, {"areas":[],"selection":"bad"}):
            with self.subTest(invalid=invalid), self.assertRaises(ValueError):
                room(device_filter=invalid)

    def test_normalizes_off_and_whitespace(self):
        scene=m.validate_scene({**room(),"name":"  Cozy  ","targets":{"light.lamp":{"state":"off","brightness":100}}})
        self.assertEqual(scene["name"],"Cozy")
        self.assertEqual(scene["targets"]["light.lamp"],{"state":"off"})

    def test_invalid_inputs(self):
        for patch in ({"name":" "},{"transition":float("nan")},{"transition":-1},{"transition":True},{"kind":"other"},{"targets":{}},{"targets":{"switch.bad":{"state":"on"}}},{"targets":{"light.lamp":{"state":"on","brightness":256}}},{"targets":{"light.lamp":{"state":"on","hs_color":[0,101]}}},{"targets":{"light.lamp":{"state":"on","color_temp_kelvin":2700,"hs_color":[0,10]}}}):
            with self.subTest(patch=patch), self.assertRaises(ValueError):
                m.validate_scene({**room(),**patch})

    def test_duplicate_names_are_per_room(self):
        a=room();b=room("b","bed");b["name"]=a["name"]
        m.validate_collection({"cozy":a,"b":b})
        b["area_id"]="living"
        with self.assertRaises(ValueError):m.validate_collection({"cozy":a,"b":b})

    def test_master_rejects_two_scenes_in_same_room(self):
        a=room();b=room("b",targets={"light.b":{"state":"off"}})
        master=m.validate_scene({"id":"master","name":"Master","kind":"master","children":["cozy","b"]})
        with self.assertRaisesRegex(ValueError,"one scene per room"):m.validate_collection({"cozy":a,"b":b,"master":master})

    def test_master_rejects_overlapping_lights(self):
        a=room();b=room("b","bed")
        master=m.validate_scene({"id":"master","name":"Master","kind":"master","children":["cozy","b"]})
        with self.assertRaisesRegex(ValueError,"same light"):m.validate_collection({"cozy":a,"b":b,"master":master})

    def test_missing_references_and_nested_masters(self):
        master=m.validate_scene({"id":"master","name":"Master","kind":"master","children":["missing"]})
        with self.assertRaises(ValueError):m.validate_collection({"master":master})
        master["children"]=["master"]
        with self.assertRaises(ValueError):m.validate_collection({"master":master})
        a=room(off_mode="scene",off_scene_id="missing")
        with self.assertRaises(ValueError):m.validate_collection({"cozy":a})

    def test_off_switch_on_all_off_scene_rejected(self):
        a=room(targets={"light.lamp":{"state":"off"}},off_mode="lights_off")
        with self.assertRaisesRegex(ValueError,"all-off"):m.validate_collection({"cozy":a})

    def test_off_scene_cannot_reference_itself(self):
        with self.assertRaises(ValueError):room(off_mode="scene",off_scene_id="cozy")


if __name__ == "__main__":unittest.main()
