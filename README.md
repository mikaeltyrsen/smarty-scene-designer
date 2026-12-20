# Smarty Scenes

A Home Assistant integration with independent room scenes, whole-home master scenes, and live Active/Off status. Everything runs locally in Home Assistant. No cloud account, API key, or separate server is required.

![Smarty Scenes in dark mode](docs/dark-theme.jpg)

[Light theme preview](docs/light-theme.jpg)

## What it does

- **Room scenes** let you select lights, capture their current settings, or set on/off, brightness, white temperature, and color.
- **Included scenes** let a room scene run other saved room scenes, with or without lights of its own. Later changes to an included scene carry through automatically.
- **Duplicate scenes:** use the copy icon on a room or master scene and enter a new name. The copy preserves settings, switch behavior, and device filters without changing lights.
- **Device filtering:** search the scene editor by device name, entity ID, or room. Choose multiple rooms from the checklist beside search, then filter selected/unselected devices or unavailable lights. Room and device filter selections are saved with each scene and restored when reopened. Hidden selections stay in the scene.
- **Master scenes** let you pick one scene per room. Each choice also runs the scenes it includes. The master's transition applies to all of those lights.
- **Live Edit** previews on/off, brightness, color, and temperature only on lights you select directly. It starts off for each editor session. Lights keep their last preview when you disable it or close the editor.
- **Live matching:** each scene gets a binary sensor that follows the actual lights, including manual changes. Masters show how many room scenes match.
- **Optional switches:** create a switch by choosing an off action: turn the included lights off, or activate another saved scene. Switching on applies the scene; switch state reflects the actual lights.
- **Native appearance:** automatically follows Home Assistant’s theme and light/dark mode. Responsive panel with one dropdown for scene types, active scenes, and individual rooms, plus search, editing, and deletion.
- **Persistent definitions:** stored through Home Assistant's storage API, included in Home Assistant backups. No generated YAML to maintain.

With **Live Edit** off, saving a scene does **not** change lights. **Activate** applies it. Live Edit applies selected room light settings immediately while you edit; the saved transition is used when activating the scene. The design panel requires a Home Assistant administrator; generated entities are ordinary HA entities usable in dashboards and automations.

## Install

Previously called Smarty Scene Designer. Existing installations update in place; scene data, entity IDs, and the sidebar URL remain compatible.

Home Assistant **2025.7 or newer** is required. Smarty Scenes is a **custom integration with a sidebar panel**.

**If you see “not a valid app repository,” you are in the Apps store.** Install this repository through **Marketplace** or **HACS**, using the steps below. The Apps store accepts separately packaged container applications, not `custom_components` integrations.

### Marketplace — Home Assistant 2026.11 and newer

1. Open **Settings → Marketplace → Add from link**.
2. Enter `https://github.com/mikaeltyrsen/smarty-scene-designer` (without a backslash before the colon).
3. Select **Add**. If asked for the content type, choose **Integration**.
4. Open **Smarty Scenes** and select **Install**. Follow any restart prompt.
5. Complete the integration setup when offered, or go to **Settings → Devices & services → Add integration → Smarty Scenes**.
6. Open **Smarty Scenes** in the sidebar.

Marketplace may ask you to connect GitHub before adding a custom repository. See [Home Assistant's custom-repository instructions](https://www.home-assistant.io/integrations/marketplace/#custom-repositories).

### HACS — older Home Assistant versions

1. Open **HACS** in the sidebar, then **⋮ → Custom repositories**.
2. Add `https://github.com/mikaeltyrsen/smarty-scene-designer` as an **Integration**.
3. Download **Smarty Scenes** and restart Home Assistant.
4. Go to **Settings → Devices & services → Add integration** and search for **Smarty Scenes**.
5. Confirm setup, then open **Smarty Scenes** in the sidebar.

The frontend is prebuilt and included in the repository. Users do not need Node.js. This repository uses the custom-integration layout accepted by Marketplace/HACS; it has not been submitted to the default catalog. Installation through a live Marketplace/HACS instance has not yet been verified.

### Manual installation

Copy `custom_components/smarty_scene_designer` into your Home Assistant configuration's `custom_components` directory. Restart Home Assistant, then add the integration through **Devices & services**. Do not add anything to `configuration.yaml`.

Assign lights to rooms under Home Assistant **Areas**. Smarty Scenes discovers those areas and the lights' supported controls. The editor can also show lights from other rooms.

## Example

To have a bedroom scene also run a bathroom scene, save the bathroom scene first. Edit **Bedroom → Good night**, keep the bedroom lights selected, then choose **Included scenes → Add a scene… → Bathroom → Good night**. Select **Save scene**. Activate the bedroom scene to apply both rooms together with the bedroom transition. You can still run the bathroom scene independently.

Remove a link with the × beside its name and save. The included scene remains available in its own room. Before downgrading to an older version, remove all links from room scenes and give each room scene at least one direct light. Older versions cannot read these links.

For a whole-home routine, you can also create a master scene.

```text
Living room: Relax · Cozy · Good night
Bedroom:     Relax · Cozy · Good night
Kitchen:     Cooking · Cozy · Off

Evening at home (master)
  Living room → Cozy
  Bedroom     → Relax
  Kitchen     → Cozy
```

Saving Living room / Cozy creates entities resembling:

```text
scene.smarty_living_room_cozy
binary_sensor.smarty_living_room_cozy_matching
switch.smarty_living_room_cozy              # only with an off action
```

Home Assistant may suffix entity IDs to avoid collisions. Exact IDs appear in the scene editor after saving. IDs remain stable when scene names change, and can be renamed through HA's entity settings.

Both room and master scenes are native `scene.*` entities. Automations can call `scene.turn_on` on either kind. The integration looks up all included scenes by ID and applies their combined settings in one operation. An included scene's own switch action runs only when you switch that scene off separately.

## What “matching” means

| Setting | Comparison |
| --- | --- |
| On/off | Exact |
| Brightness | Within 8 on HA's 0–255 scale (about 3%) |
| White temperature | Within 150 K, while in temperature mode |
| Color | Within 5° hue and 5% saturation; circular hue distance |
| An off light | Ignore stale brightness/color values |
| Offline, unknown, or missing device | Skipped; listed separately on the scene card |
| Missing required attribute on an available light | Off until the saved setting can be verified |
| Master scene | Every available light across its selected rooms uses the saved settings |

A scene is Active when at least one light is available and every available light uses its saved settings. Offline lights do not block activation, switch off actions, or Live Edit. Scene cards list the unavailable lights, and generated entities expose `available_lights` and `unavailable_entities` attributes. If every light is offline, status stays Off and activation reports that no lights are available. Saved targets remain intact: a reconnected light participates in status immediately and receives its settings on the next activation; reconnection does not automatically change lights.

Only explicitly saved attributes are checked. A light with unspecified brightness can match at any brightness. Hue is ignored for near-white colors. Multiple scenes can match simultaneously; there is no forced “one active scene” state. During a light transition, matching may remain off until devices report their final settings. Device capability limits and color conversion can affect matching.

A scene cannot include itself, even indirectly. A light can have only one set of instructions in a combined scene. If two branches include the same saved scene, its lights apply once. If two different scenes target the same light, remove the overlap before saving. Avoid combining a light group and its individual members, since Home Assistant exposes the group as a separate light entity.

A switch's off action is a device action, not a forced status override. If that action leaves settings which still match the scene, its switch can remain on. An all-off scene cannot use “turn included lights off” as its own off action.

## Data and permissions

Scene definitions and revisions use HA's supported `Store` API. Edits are validated on the server. Revision checks prevent a stale browser editor from overwriting another editor's changes. Deletion is blocked while another scene refers to the definition. Deleting a scene also removes its generated entities; update any external automations or dashboards that used them.

The panel reuses Home Assistant's authenticated connection. It never asks for or stores an HA access token. It makes no external requests. The standalone demo stores sample definitions and simulated lights in browser local storage; demo data never reaches Home Assistant.

**Export scene definitions** downloads JSON for inspection or reference. JSON import is not implemented in v0.1. Use Home Assistant backups for restoration. Existing HA scenes are not imported; Smarty Scenes manages its own scene library. The initial editor supports lights; climate, covers, media players, and scheduled scenes are not yet supported.

## Development

Node.js 22.12+ (or 24) and Python 3.11+ for pure model tests:

```sh
npm ci
npm run dev
# Open http://127.0.0.1:5173 — interactive demo, no real lights
npm run check
npm run build
```

The Lit custom element receives `hass` from Home Assistant when loaded as a panel. Its demo adapter uses the same UI with simulated device states. The build writes a single self-contained JS module to the integration's `frontend/` directory. Commit that file when updating the UI.

Runtime tests require the Home Assistant dependencies and a Python version supported by that HA release; see `requirements-test.txt`:

```sh
python -m venv .venv
.venv/bin/pip install -r requirements-test.txt
.venv/bin/python -m pytest tests/runtime -q
```

See [architecture](docs/architecture.md) for the integration's API and lifecycle, and [verification](docs/verification.md) for tested behavior and remaining device-level checks.
