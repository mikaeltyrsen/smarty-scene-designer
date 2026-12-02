import type { Light, Scene, Snapshot, Status, Target } from './types';
export function targetMatches(target: Target, light?: Light): boolean | null {
  if (!light || ['unknown', 'unavailable'].includes(light.state)) return null;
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
export function statusFor(scene: Scene, data: Snapshot): Status {
  const targets = targetsFor(scene, data);
  const unavailable = Object.keys(targets).filter(id => !data.lights.some(light => light.entity_id === id && !['unknown', 'unavailable'].includes(light.state)));
  const reachable = Object.entries(targets).filter(([id]) => !unavailable.includes(id)).map(([id, target]) => targetMatches(target, data.lights.find(light => light.entity_id === id)) === true);
  const checks = scene.kind === 'master'
    ? (scene.children || []).map(id => { const child = data.scenes.find(s => s.id === id); return child ? statusFor(child, data).state === 'on' : false; })
    : Object.entries(targets).map(([id, target]) => targetMatches(target, data.lights.find(light => light.entity_id === id)) === true);
  return { state: reachable.length > 0 && reachable.every(Boolean) ? 'on' : 'off', matched: checks.filter(Boolean).length, total: checks.length, unit: scene.kind === 'master' ? 'rooms' : 'lights', available_lights: reachable.length, unavailable_entities: unavailable };
}
export function refreshDemo(data: Snapshot): Snapshot {
  return { ...data, statuses: Object.fromEntries(data.scenes.map(scene => [scene.id, statusFor(scene, data)])) };
}
export function targetsFor(scene: Scene, data: Snapshot): Record<string, Target> {
  return scene.kind === 'room' ? scene.targets || {} : Object.assign({}, ...(scene.children || []).map(id => data.scenes.find(s => s.id === id)?.targets || {}));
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
