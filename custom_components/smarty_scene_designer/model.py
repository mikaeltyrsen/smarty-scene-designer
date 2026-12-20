"""Validated scene definitions and matching, independent of Home Assistant."""
from copy import deepcopy
from math import isfinite
import re

BRIGHTNESS_TOLERANCE = 8  # ~3% of 255
KELVIN_TOLERANCE = 150
HUE_TOLERANCE = 5
SATURATION_TOLERANCE = 5
ID_PATTERN = re.compile(r"^[a-zA-Z0-9_-]{1,80}$")
LIGHT_PATTERN = re.compile(r"^light\.[a-z0-9_]+$")


def number(value, minimum, maximum, label):
    if isinstance(value, bool) or not isinstance(value, (int, float)) or not isfinite(value) or not minimum <= value <= maximum:
        raise ValueError(f"{label} must be between {minimum} and {maximum}")
    return value


def validate_scene(raw):
    """Normalize an untrusted definition; only explicitly supported attributes survive."""
    if not isinstance(raw, dict):
        raise ValueError("Scene must be an object")
    scene_id = raw.get("id")
    if not isinstance(scene_id, str) or not ID_PATTERN.fullmatch(scene_id):
        raise ValueError("Invalid scene ID")
    name = raw.get("name", "")
    if not isinstance(name, str) or not name.strip() or len(name) > 80:
        raise ValueError("Give your scene a name of 1–80 characters")
    kind = raw.get("kind")
    if kind not in ("room", "master"):
        raise ValueError("Choose a room or master scene")
    icon = raw.get("icon", "mdi:palette")
    if icon not in ("mdi:palette", "mdi:sofa", "mdi:weather-night", "mdi:weather-sunset", "mdi:lightbulb", "mdi:movie", "mdi:home", "mdi:power"):
        icon = "mdi:palette"
    result = {"id": scene_id, "name": name.strip(), "kind": kind, "icon": icon,
              "transition": number(raw.get("transition", 1), 0, 60, "Transition")}
    children = raw.get("children", [])
    if not isinstance(children, list) or len(children) > 100:
        raise ValueError("Choose up to 100 room scenes")
    if any(not isinstance(child, str) or not ID_PATTERN.fullmatch(child) for child in children):
        raise ValueError("Invalid room scene ID")
    if len(set(children)) != len(children):
        raise ValueError("A room scene may only be selected once")
    if scene_id in children:
        raise ValueError("A scene cannot include itself")
    if children:
        result["children"] = children[:]
    elif kind == "master":
        raise ValueError("Choose at least one room scene")
    if kind == "room":
        area_id = raw.get("area_id")
        if not isinstance(area_id, str) or not area_id or len(area_id) > 120:
            raise ValueError("Choose a room")
        result["area_id"] = area_id
        if "device_filter" in raw:
            filters = raw["device_filter"]
            if not isinstance(filters, dict) or filters.get("selection") not in ("all", "selected", "unselected", "unavailable"):
                raise ValueError("Invalid device filter")
            areas = filters.get("areas")
            if areas is not None and (not isinstance(areas, list) or len(areas) > 200 or any(not isinstance(area, str) or len(area) > 120 for area in areas)):
                raise ValueError("Invalid device filter rooms")
            result["device_filter"] = {"areas": list(dict.fromkeys(areas)) if areas is not None else None,
                                       "selection": filters["selection"]}
        targets = raw.get("targets", {})
        if not isinstance(targets, dict) or len(targets) > 200:
            raise ValueError("Choose up to 200 lights")
        if not targets and not children:
            raise ValueError("Choose at least one light or room scene")
        result["targets"] = {}
        for entity_id, target in targets.items():
            if not isinstance(entity_id, str) or not LIGHT_PATTERN.fullmatch(entity_id) or not isinstance(target, dict) or target.get("state") not in ("on", "off"):
                raise ValueError("Each target must be a light with an on or off state")
            clean = {"state": target["state"]}
            if clean["state"] == "on":
                if "brightness" in target:
                    clean["brightness"] = round(number(target["brightness"], 1, 255, "Brightness"))
                if "color_temp_kelvin" in target and "hs_color" in target:
                    raise ValueError("Choose either temperature or color for each light")
                if "color_temp_kelvin" in target:
                    clean["color_temp_kelvin"] = round(number(target["color_temp_kelvin"], 1000, 40000, "Color temperature"))
                if "hs_color" in target:
                    hs = target["hs_color"]
                    if not isinstance(hs, (list, tuple)) or len(hs) != 2:
                        raise ValueError("Color needs hue and saturation")
                    clean["hs_color"] = [number(hs[0], 0, 360, "Hue"), number(hs[1], 0, 100, "Saturation")]
            result["targets"][entity_id] = clean
    off_mode = raw.get("off_mode", "none")
    if off_mode not in ("none", "lights_off", "scene"):
        raise ValueError("Invalid switch off action")
    result["off_mode"] = off_mode
    if off_mode == "scene":
        off_id = raw.get("off_scene_id")
        if not isinstance(off_id, str) or off_id == scene_id:
            raise ValueError("Select a different scene for the off action")
        result["off_scene_id"] = off_id
    return result


def validate_collection(scenes):
    """Validate each scene against the full collection, including edits to its children."""
    if len(scenes) > 500:
        raise ValueError("A maximum of 500 scenes is supported")
    names = set()
    for scene in scenes.values():
        key = (scene["kind"], scene.get("area_id"), scene["name"].casefold())
        if key in names:
            raise ValueError("A scene with that name already exists in this room")
        names.add(key)
        targets = _collect_targets(scene, scenes)
        if scene["off_mode"] == "scene" and scene["off_scene_id"] not in scenes:
            raise ValueError("The switch off scene no longer exists")
        if scene["off_mode"] == "lights_off" and all(t["state"] == "off" for t in targets.values()):
            raise ValueError("An all-off scene needs a different off scene or no switch")


def _collect_targets(scene, scenes):
    """Collect targets for read-only use, visiting each included scene once."""
    if not scene.get("children"):
        return scene["targets"]
    targets = {}
    path, visited = set(), set()

    def visit(current):
        scene_id = current["id"]
        if scene_id in path:
            raise ValueError("A scene cannot include itself through another scene")
        if scene_id in visited:
            # A different branch may already include this exact scene.
            return
        path.add(scene_id)
        direct = current.get("targets", {})
        if not targets.keys().isdisjoint(direct):
            raise ValueError("Selected room scenes control the same light")
        targets.update(direct)
        areas = set()
        for child_id in current.get("children", ()):
            child = scenes.get(child_id)
            if not child or child["kind"] != "room":
                raise ValueError("Choose existing room scenes to include")
            if current["kind"] == "master":
                if child["area_id"] in areas:
                    raise ValueError("Select only one scene per room")
                areas.add(child["area_id"])
            visit(child)
        path.remove(scene_id)
        visited.add(scene_id)

    visit(scene)
    return targets


def resolve_targets(scene, scenes):
    """Return an independent set of light instructions for the current definitions."""
    return deepcopy(_collect_targets(scene, scenes))


def target_matches(target, live):
    """Return True/False, or None when a device/required attribute is unavailable."""
    if not live or live.get("state") in ("unknown", "unavailable", None):
        return None
    if live["state"] != target["state"]:
        return False
    if target["state"] == "off":
        return True
    attrs = live.get("attributes", {})
    for key, tolerance in (("brightness", BRIGHTNESS_TOLERANCE), ("color_temp_kelvin", KELVIN_TOLERANCE)):
        if key not in target:
            continue
        if key == "color_temp_kelvin" and attrs.get("color_mode") not in (None, "color_temp"):
            return False
        current = attrs.get(key)
        if not isinstance(current, (int, float)) or not isfinite(current):
            return None
        if abs(current - target[key]) > tolerance:
            return False
    if "hs_color" in target:
        if attrs.get("color_mode") in ("color_temp", "white"):
            return False
        current = attrs.get("hs_color")
        if not isinstance(current, (list, tuple)) or len(current) != 2 or any(not isinstance(v, (int, float)) or not isfinite(v) for v in current):
            return None
        hue, saturation = target["hs_color"]
        delta = abs(current[0] - hue) % 360
        # Hue is immaterial for near-white colors.
        if saturation > SATURATION_TOLERANCE and min(delta, 360 - delta) > HUE_TOLERANCE:
            return False
        if abs(current[1] - saturation) > SATURATION_TOLERANCE:
            return False
    return True


def light_available(live):
    """Whether a light can receive commands, independently of its attributes."""
    return bool(live) and live.get("state") not in ("unknown", "unavailable", None)


def scene_status(scene, scenes, states):
    targets = _collect_targets(scene, scenes)
    unavailable = []
    matched = 0
    for eid, target in targets.items():
        live = states.get(eid)
        if not light_available(live):
            unavailable.append(eid)
        elif target_matches(target, live) is True:
            matched += 1
    available = len(targets) - len(unavailable)
    state = "on" if available and matched == available else "off"
    total, unit = len(targets), "lights"
    if scene["kind"] == "master":
        matched = sum(scene_status(scenes[child], scenes, states)["state"] == "on" for child in scene["children"])
        total, unit = len(scene["children"]), "rooms"
    return {"state": state, "matched": matched, "total": total, "unit": unit,
            "available_lights": available, "unavailable_entities": unavailable}
