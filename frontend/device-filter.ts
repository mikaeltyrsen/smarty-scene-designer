import type { Light, Scene, Snapshot } from './types';

export type DeviceRow = { light: Light; missing: boolean };

/** Filter the editor list without changing selected targets or live device state. */
export function filterSceneDevices(data: Snapshot, scene: Scene, filter: string, query: string): DeviceRow[] {
  const known = new Set(data.lights.map(light => light.entity_id));
  const rows: DeviceRow[] = data.lights.map(light => ({ light, missing: false }));
  for (const id of Object.keys(scene.targets || {})) {
    if (!known.has(id)) rows.push({ light: { entity_id: id, name: id, area_id: scene.area_id, state: 'unavailable', attributes: {} }, missing: true });
  }
  const words = query.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);
  return rows.filter(({ light }) => {
    const selected = !!scene.targets?.[light.entity_id];
    const included = filter === 'all'
      || (filter === 'room' && light.area_id === scene.area_id)
      || (filter === 'selected' && selected)
      || (filter === 'unselected' && !selected)
      || (filter === 'unavailable' && ['unknown', 'unavailable'].includes(light.state))
      || (filter.startsWith('area:') && light.area_id === filter.slice(5));
    const area = data.areas.find(area => area.id === light.area_id)?.name || '';
    const text = `${light.name} ${light.entity_id} ${area}`.toLocaleLowerCase();
    return included && words.every(word => text.includes(word));
  });
}
