# Architecture

## Backend

`config_flow.py` installs a single UI-configured integration. `__init__.py` registers a local static module and admin-only sidebar panel, then forwards the scene, binary sensor, and switch platforms.

`SceneManager` stores a revisioned collection through Home Assistant's `Store`. Save and delete are serialized, validate a proposed collection, persist before publishing changes, and reject stale revisions. Each record has a stable opaque ID, a room or master kind, display name/icon, transition, and optional off action. Room records store HA area IDs and explicit light targets. Masters store room-scene IDs.

`model.py` is independent of HA. It validates definitions, rejects dangling/conflicting references, resolves masters, and computes tri-state matching. Missing required live attributes produce `unavailable`, not a false match. A master is unavailable if any required room cannot be checked.

`scene.*` applies saved states using `scene.apply`. `binary_sensor.*` and optional `switch.*` are push entities that recompute when watched lights change. Platform membership changes dynamically on save/delete; no restart is required for editing scenes. The panel and matching entities do not depend on the browser remaining open.

Activation checks missing/unavailable lights before sending device commands. HA scenes are not transactions across physical devices: a device or integration can still fail after preflight. Matching is authoritative and does not optimistically turn on just because an action was sent.

## Panel API

All commands require HA administrator authorization:

- `smarty_scene_designer/get`: revision, scene definitions, areas, lights, matching statuses, entity IDs.
- `smarty_scene_designer/save`: a `scene` object and expected `revision`.
- `smarty_scene_designer/delete`: `scene_id` and expected `revision`.

The panel subscribes to `smarty_scene_designer_updated` through its existing HA connection, coalesces notifications, and refreshes snapshots. Activation uses HA's standard `scene.turn_on` service and the actual registered entity ID.

## Frontend

Lit/TypeScript custom element `smarty-scene-designer`, with scoped CSS using HA theme variables. Native dialogs provide keyboard focus containment and Escape handling. Explicit light/dark overrides are local preferences; default mode inherits HA. Native SVG Material Design icons are bundled, with no remote assets.

The development `index.html` sets `demo` on the element. Demo definitions are only in local browser storage. The integration never sets that attribute; it begins empty and discovers actual HA rooms/lights. The build includes the demo adapter for local preview but does not initialize it in HA.

## Live Edit

The room editor can opt into transient `scene.apply` calls through the authenticated HA connection. It starts disabled for every editor session. A 150 ms throttle merges the latest changes by entity, serializes requests, removes deselected lights from pending work, and discards pending commands on stop/close/room changes/disconnect. Saving flushes the latest preview before persisting the definition. Preview uses zero transition for immediate feedback; saved activation still uses the configured transition. Already-dispatched device actions cannot be cancelled. Lights remain at the last previewed state, as explained beside the checkbox. Failures stop Live Edit and surface in the editor.
