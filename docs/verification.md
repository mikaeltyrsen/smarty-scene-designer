# Verification

## 0.1.17

The production build passed strict TypeScript checks, 27 frontend tests, 26 model tests and 14 isolated Home Assistant runtime tests. Nested scene coverage includes shared descendants, conflicting targets, circular references, status, offline lights, transitions, switch actions, deleting referenced scenes and preserving links across reloads and older editor saves.

Tested the production panel in Chrome at 1080 × 810 and 375 × 720 with simulated devices. Added a room scene to another, saved, reloaded, activated, checked the combined status, and removed the link. Also tested a room with only included scenes and rejection of an empty scene. A simulated Home Assistant connection verified that the picker waits for a compatible backend, saving sends scene IDs without device commands, Live Edit previews only direct targets, and unlinking sends an explicit empty list.

## Earlier versions

Verified on November 30, 2026.

## Automated

- TypeScript strict checking and Vite production build pass.
- 6 Live Edit tests cover opt-in behavior, grouped slider changes, request ordering, deselection/cancellation, error handling across editor sessions, and automatic previews without saving.
- 3 frontend tests cover valid UUID generation without `crypto.randomUUID`, UUID version/variant bits, and the native secure-context path.
- 16 independent model tests pass: brightness/temperature tolerance boundaries, color-mode checks, circular hue, near-white colors, ignored off-state attributes, unavailable/missing values, master aggregation, latest-child resolution, immutable expansion, input validation, duplicate names, shared-light conflicts, and invalid references/off actions.
- 10 runtime tests pass against Home Assistant 2026.2.3: actual Store persistence/reload, stale-revision rejection, failed-save atomicity, scene and switch service calls, matching after manual changes, unavailable-device preflight, referenced-scene deletion protection, admin authorization, native entity registration, dynamic add/remove, switch membership changes, stable IDs after rename, scene activation timestamps, and reapplying scenes to repair missing reported attributes.
- The isolated Python environment reports no broken dependencies.
- CI repeats the frontend/model checks, verifies the committed frontend bundle, and runs the Home Assistant runtime tests on Linux.

The runtime suite uses a real HA core, registries, storage and entity platforms, with captured device service handlers. It does not send commands to physical devices. HA 2026.2.3 emits one upstream aiohttp inheritance deprecation warning.

## Browser

Verified through the local demo:

- Empty-name validation, selecting lights, choosing color mode, configuring an optional switch, and saving a room scene.
- Activating the scene produces matching status; a simulated manual light change clears it.
- Creating a master with two selected rooms, leaving others unchanged, activating it, and seeing the master match.
- Search, room navigation, settings, demo reset, and saved demo data across reloads.
- Both light and dark appearances; room-card and editor layouts at phone and desktop widths. No horizontal page overflow observed at the tested 390px and 1440px viewport widths.
- No browser console errors observed.

Screenshots: [dark](dark-theme.jpg), [light](light-theme.jpg).

For 0.1.1, tested the old and updated production bundles on an HTTP origin with `isSecureContext === false` and no `crypto.randomUUID`. The old bundle failed to open New scene with a TypeError. The updated bundle opened and saved both room and master scenes, and reopened the saved room scene for editing without new console errors.

For 0.1.3, exercised the production frontend in a browser with a simulated HA connection: no service calls before opt-in; enabling Live Edit applies selected targets; brightness, Kelvin, hue/saturation, and on/off edits send `scene.apply` with zero transition; disabling stops calls; saving preserves the definition; reopening starts with Live Edit off. No physical devices were used.

For 0.1.7, checked All, Room, Master, and Active filters in the browser demo at 390px, narrow-screen layout at 320px, and desktop labels at 1440px. Mobile segments are equal width with 44px touch targets, and the 320px page has no horizontal overflow. Keyboard activation selects Active and shows only On scenes; browser console reports no errors.

For 0.1.10, verified the filter dropdown and Search share a row at 320px and 390px; both controls are 44px high and there is no horizontal overflow at 320px. Active plus a Cozy search returns only On Cozy scenes. Master returns two demo masters, desktop Room scenes returns 15 room scenes, and selection survives resizing to 1440px. No browser console errors observed.

For 0.1.11, verified one dropdown includes all five demo rooms and the global scene filters, with no internal nav element at mobile or desktop widths. Bedroom filters to its three scenes and preselects Bedroom in New scene. Settings/Back preserves the room and search. Master opens the master editor on mobile; Active still returns only On scenes. Checked 320px without overflow and 1440px without the sidebar; no console errors.

## Remaining checks on an installed home

For 0.1.2, verified area icon metadata against a real Home Assistant area registry, including an area without an icon, changing an icon, and clearing it. The frontend uses Home Assistant’s native `ha-icon` renderer for configured navigation icons. Build, frontend/model checks, and all 10 runtime tests pass. Custom icon rendering still requires the corresponding icon set to be available in the installed Home Assistant frontend.

This version has not been installed on the owner's running Home Assistant instance. Confirm the config-flow/sidebar installation on that instance, theme inheritance with the chosen HA theme, actual device transitions/color reporting, and behavior with vendor-specific group light entities. HACS custom-repository installation has been packaged but has not been exercised through a live HACS instance.
