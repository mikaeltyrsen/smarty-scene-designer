import type { Light, Scene, Snapshot, Status, Target } from './types';
export function targetMatches(target: Target, light?: Light): boolean | null {
  if (light?.state == null || ['unknown', 'unavailable'].includes(light.state)) return null;
  if (light.state !== target.state) return false;
  if (target.state === 'off') return true;
  const attrs = light.attributes;
  for (const [key, tolerance] of [['brightness', 8], ['color_temp_kelvin', 150]] as const) {
    if (target[key] === undefined) continue;
    if (key === 'color_temp_kelvin' && attrs.color_mode && attrs.color_mode !== 'color_temp') return false;
    const current = attrs[key];
    if (typeof current !== 'number' || !Number.isFinite(current)) return null;
    if (Math.abs(current - target[key]!) > tolerance) return false;
  }
  if (target.hs_color) {
    if (['color_temp', 'white'].includes(attrs.color_mode || '')) return false;
    if (!attrs.hs_color || attrs.hs_color.some(v => !Number.isFinite(v))) return null;
    const delta = Math.abs(attrs.hs_color[0] - target.hs_color[0]) % 360;
    if (target.hs_color[1] > 5 && Math.min(delta, 360 - delta) > 5) return false;
    if (Math.abs(attrs.hs_color[1] - target.hs_color[1]) > 5) return false;
  }
  return true;
}

function sceneIndex(data: Snapshot, draft?: Scene) {
  const scenes = new Map(data.scenes.map(scene => [scene.id, scene]));
  if (draft) scenes.set(draft.id, draft);
  return scenes;
}

// An included scene may be reached through several branches. Only revisiting
// one on the current path is a cycle. Each scene contributes its lights once.
function resolve(root: Scene, scenes: Map<string, Scene>) {
  const targets: Record<string, Target> = {};
  const path = new Set<string>();
  const completed = new Set<string>();
  function visit(scene: Scene): string {
    if (path.has(scene.id)) return 'A scene cannot include itself, even through another scene.';
    if (completed.has(scene.id)) return '';
    path.add(scene.id);
    const children = scene.children ?? [];
    if (children.length > 100) return 'Choose up to 100 room scenes.';
    if (scene.kind === 'room') {
      const direct = Object.entries(scene.targets ?? {});
      if (direct.length > 200) return 'Choose up to 200 lights.';
      if (!direct.length && !children.length) return 'Select at least one light or room scene.';
      for (const [id, target] of direct) {
        if (Object.hasOwn(targets, id)) return `Two scenes control the same light (${id}). Include it in only one scene.`;
        targets[id] = target;
      }
    } else if (!children.length) return 'Choose at least one room scene.';
    if (new Set(children).size !== children.length) return 'Select each room scene only once.';
    const areas = new Set<string>();
    for (const id of children) {
      const child = scenes.get(id);
      if (!child) return 'A selected room scene no longer exists.';
      if (child.kind !== 'room') return 'Only room scenes can be included.';
      if (scene.kind === 'master' && child.area_id) {
        if (areas.has(child.area_id)) return 'Select only one scene per room in a master scene.';
        areas.add(child.area_id);
      }
      const error = visit(child);
      if (error) return error;
    }
    path.delete(scene.id);
    completed.add(scene.id);
    return '';
  }
  const error = visit(root);
  return { targets: error ? {} : targets, error };
}

export function compositionError(scene: Scene, data: Snapshot): string {
  const scenes = sceneIndex(data, scene);
  // An edit can introduce a conflict or leave an ancestor with only off targets.
  const parents = new Map<string, Scene[]>();
  for (const parent of scenes.values()) {
    for (const id of parent.children ?? []) {
      if (!parents.has(id)) parents.set(id, []);
      parents.get(id)!.push(parent);
    }
  }
  const affected = new Set([scene]);
  for (const current of affected) {
    const { targets, error } = resolve(current, scenes);
    const context = current === scene ? '' : `Check “${current.name || current.id}”. `;
    if (error) return context + error;
    if (current.off_mode === 'lights_off' && Object.values(targets).every(t => t.state === 'off')) {
      return context + 'An all-off scene needs a different off scene or no switch.';
    }
    for (const parent of parents.get(current.id) ?? []) affected.add(parent);
  }
  return '';
}

export function targetsFor(scene: Scene, data: Snapshot): Record<string, Target> {
  return resolve(scene, sceneIndex(data, scene)).targets;
}

function status(scene: Scene, scenes: Map<string, Scene>, lights: Map<string, Light>): Status {
  const { targets } = resolve(scene, scenes);
  const unavailable: string[] = [];
  let matched = 0, available = 0;
  for (const [id, target] of Object.entries(targets)) {
    const light = lights.get(id);
    if (light?.state == null || ['unknown', 'unavailable'].includes(light.state)) {
      unavailable.push(id);
      continue;
    }
    available++;
    if (targetMatches(target, light)) matched++;
  }
  const state = available > 0 && matched === available ? 'on' : 'off';
  let total = available + unavailable.length;
  if (scene.kind === 'master') {
    const children = scene.children ?? [];
    total = children.length;
    matched = children.filter(id => {
      const child = scenes.get(id);
      return child?.kind === 'room' && status(child, scenes, lights).state === 'on';
    }).length;
  }
  return { state, matched, total, unit: scene.kind === 'master' ? 'rooms' : 'lights', available_lights: available, unavailable_entities: unavailable };
}

export function statusFor(scene: Scene, data: Snapshot): Status {
  return status(scene, sceneIndex(data, scene), new Map(data.lights.map(light => [light.entity_id, light])));
}
export function refreshDemo(data: Snapshot): Snapshot {
  const scenes = sceneIndex(data), lights = new Map(data.lights.map(light => [light.entity_id, light]));
  return { ...data, statuses: Object.fromEntries(data.scenes.map(scene => [scene.id, status(scene, scenes, lights)])) };
}
export function hsToHex([h, s]: [number, number]): string {
  const sat = s / 100;
  const f = (n: number) => { const k = (n + h / 60) % 6; return Math.round(255 * (1 - sat * Math.max(0, Math.min(k, 4 - k, 1)))).toString(16).padStart(2, '0'); };
  return `#${f(5)}${f(3)}${f(1)}`;
}
export function hexToHs(hex: string): [number, number] {
  const [r, g, b] = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255);
  const max = Math.max(r, g, b), min = Math.min(r, g, b), d = max - min;
  const h = d === 0 ? 0 : max === r ? ((g - b) / d) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return [(h * 60 + 360) % 360, max === 0 ? 0 : (d / max) * 100];
}
