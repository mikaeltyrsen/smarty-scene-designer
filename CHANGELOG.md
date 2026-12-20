# Changelog

## 0.1.17

Room scenes can now include other saved room scenes alongside lights, or use only included scenes. The editor groups choices by room and shows which lights come from each selection. Activation, matching and switch actions use the latest saved settings. Shared scenes run once. The editor and integration reject circular links and conflicting lights. Live Edit previews only lights selected directly.

## 0.1.16

Add Duplicate to room and master scene cards. Enter a new name to create an independent copy with the same settings, switch action, and device filters. Master copies retain their room scene references. Cancelling creates nothing, and duplication does not activate lights.

## 0.1.15

Add device search and a room checklist beside it in the scene editor. Select multiple rooms, all rooms, or devices without a room, and narrow the list to selected, unselected, or unavailable lights. Room and device filter choices are saved with each scene and restored when reopened. Filtering preserves selected lights and does not trigger Live Edit. Missing saved devices remain searchable and removable.

## 0.1.14

Keep room scenes, master scenes, and switches usable when a light is offline. Activation and off actions skip unavailable, unknown, or missing lights; Live Edit also skips offline targets. Active/Off reflects available lights, with unavailable light names shown separately. All-offline scenes remain Off and report a clear error if activated through Home Assistant. Saved targets are preserved and automatically participate again when devices reconnect.

## 0.1.13

Restore scene, room, and active counter icons with fixed 24 × 24 px dimensions and a 1:1 aspect ratio. Icons retain their square proportions on desktop and mobile.

## 0.1.12

Remove the explanatory status card from the scenes view. Show Active and Off for scene status, and use active in the overview counter. Update the settings explanations to use the same labels.

## 0.1.11

Combine room and scene filtering into one dropdown beside Search and remove the internal navigation sidebar. The dropdown includes every Home Assistant room. New scenes use the selected room; Master creates a master scene. Settings has a Back to scenes button and preserves the selected filter and search.

## 0.1.10

Replace the scene filter tabs with a dropdown directly to the left of Search on mobile and desktop. Keep concise mobile options and full room/master labels on desktop. Filtering and search work together.

## 0.1.9

Rename the app to Smarty Scenes across the panel, Home Assistant sidebar, integration setup, device display, HACS listing, and documentation. Existing installations receive the new default integration title while custom titles are preserved. Existing scenes, entity IDs, storage, and URLs remain compatible.

## 0.1.8

Remove icons from the overview counters on all screen sizes, leaving the numbers and labels.

## 0.1.7

Polish mobile scene filters with equal-width segments, larger touch targets, and concise All, Room, Master, Active labels. Desktop keeps Room scenes and Master scenes. The Active filter shows scenes whose status is On.

## 0.1.6

Shorten the overview counters to scenes, rooms, and on, using the actual counts and singular scene/room where appropriate.

## 0.1.5

Remove the toolbar theme button and the settings color-mode selector. The panel always follows Home Assistant’s theme and light/dark mode, ignoring previously saved local overrides. The standalone demo follows the system color scheme.

## 0.1.4

Use On and Off for room and master scene status labels. Update the status filter, count, editor text, and help wording to match. Unavailable devices still show Unavailable.

## 0.1.3

Add an opt-in Live Edit checkbox to room scene editors. Preview selected lights as you change on/off, brightness, white temperature, or color, without saving the scene. Updates are throttled and serialized, and pending previews are cancelled when Live Edit is disabled, the editor closes, or the room changes. Save waits for the latest preview. Errors stop previewing and appear in the editor. Lights keep their last previewed state.

## 0.1.2

Room navigation now uses each Home Assistant area’s configured icon, including custom icon sets supported by Home Assistant. Areas without an icon keep the existing room fallback. Changes to area icons refresh automatically while the panel is open.

## 0.1.1

Fix New scene and New master doing nothing when Home Assistant is opened over local HTTP. Scene IDs now use a cryptographically random UUID fallback when the browser does not expose `crypto.randomUUID`. Editor-opening failures display an error instead of failing silently. The panel module URL is versioned to load the updated frontend after updating and restarting Home Assistant.

## 0.1.0

Initial version: Home Assistant sidebar panel, room/master scene editors, native scene entities, live matching binary sensors, optional switches with explicit off actions, persistent storage, admin-only editing, light/dark themes, responsive layouts, JSON reference export, and an isolated interactive demo.
