import type { Scene, Snapshot, Target } from './types';
import { refreshDemo } from './matching';
export const DEMO_KEY = 'smarty-scene-designer-demo-v1';
export function createDemo(): Snapshot {
  const areas = [{id:'living_room',name:'Living room'},{id:'bedroom',name:'Bedroom'},{id:'kitchen',name:'Kitchen'},{id:'office',name:'Office'},{id:'hallway',name:'Hallway'}];
  const lightNames: Record<string,string[]> = {living_room:['Floor lamp','Sofa lamp','Ceiling light'],bedroom:['Bedside left','Bedside right','Bedroom ceiling'],kitchen:['Kitchen pendants','Counter lights'],office:['Desk lamp','Office ceiling'],hallway:['Entrance light','Hallway ceiling']};
  const lights = areas.flatMap(area => lightNames[area.id].map((name, i) => ({ entity_id:`light.${area.id}_${i+1}`, name, area_id:area.id, state:'on', attributes:{brightness:102,color_temp_kelvin:2700,color_mode:'color_temp',supported_color_modes:['color_temp','hs'],min_color_temp_kelvin:2000,max_color_temp_kelvin:6500} })));
  const scenes: Scene[] = areas.flatMap((area, index) => ['Relax','Cozy','Good night'].map((name, i) => {
    const targets: Record<string,Target> = Object.fromEntries(lights.filter(l => l.area_id === area.id).map((light,j) => [light.entity_id, i === 2 ? {state:'off'} : {state:'on',brightness:i === 0 ? 102 : j === 0 ? 64 : 38,color_temp_kelvin:i === 0 ? 2700 : 2200}]));
    return {id:`${area.id}_${i}`,name,kind:'room',area_id:area.id,icon:i===0?'mdi:sofa':i===1?'mdi:weather-sunset':'mdi:weather-night',targets,transition:2,off_mode:i===2?'none':'lights_off'};
  }));
  scenes.push({id:'master_evening',name:'Evening at home',kind:'master',icon:'mdi:weather-sunset',children:areas.map(a=>`${a.id}_1`),transition:2,off_mode:'lights_off'}, {id:'master_goodnight',name:'Good night',kind:'master',icon:'mdi:weather-night',children:areas.map(a=>`${a.id}_2`),transition:3,off_mode:'none'});
  // Start with a believable mix of live room states.
  for (const light of lights) {
    if (['living_room','bedroom'].includes(light.area_id)) {
      const target = scenes.find(s=>s.id===`${light.area_id}_1`)!.targets![light.entity_id];
      Object.assign(light.attributes, target);
    }
  }
  return refreshDemo({revision:0,scenes,areas,lights,statuses:{},entity_ids:{}});
}
export function loadDemo(): Snapshot {
  try { const saved = localStorage.getItem(DEMO_KEY); if(saved) { const data = JSON.parse(saved); if(Array.isArray(data.scenes)&&Array.isArray(data.lights)&&Array.isArray(data.areas)) return refreshDemo(data); } } catch { /* Recover a corrupted demo without affecting HA. */ }
  return createDemo();
}
