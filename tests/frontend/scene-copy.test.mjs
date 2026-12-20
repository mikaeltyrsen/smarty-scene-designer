import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createSceneCopy } from '../../frontend/scene-copy.ts';

test('a room copy requires a new name and keeps settings independent of the original',()=>{
  const source={id:'cozy',name:'Cozy',kind:'room',area_id:'living',icon:'mdi:sofa',transition:3,off_mode:'scene',off_scene_id:'night',targets:{'light.floor':{state:'on',brightness:90,hs_color:[40,60]}},device_filter:{areas:['living','bedroom'],selection:'all'}};
  const copy=createSceneCopy(source,'new-id');
  assert.deepEqual(copy,{...source,id:'new-id',name:''});
  copy.targets['light.floor'].brightness=200;
  copy.targets['light.floor'].hs_color[0]=180;
  copy.device_filter.areas.push('office');
  assert.equal(source.targets['light.floor'].brightness,90);
  assert.equal(source.targets['light.floor'].hs_color[0],40);
  assert.deepEqual(source.device_filter.areas,['living','bedroom']);
  assert.equal(source.name,'Cozy');
});

test('a room copy can remove an included scene without unlinking the original',()=>{
  const source={id:'bed',name:'Night',kind:'room',area_id:'bedroom',targets:{'light.lamp':{state:'off'}},children:['bath']};
  const copy=createSceneCopy(source,'new-bed');
  assert.deepEqual(copy.children,['bath']);
  copy.children.pop();
  assert.deepEqual(source.children,['bath']);
});

test('a master copy preserves room scene references without sharing the selection array',()=>{
  const source={id:'master',name:'Evening',kind:'master',icon:'mdi:home',transition:2,off_mode:'none',children:['living_cozy','bed_cozy']};
  const copy=createSceneCopy(source,'master-copy');
  assert.deepEqual(copy,{...source,id:'master-copy',name:''});
  copy.children.pop();
  assert.deepEqual(source.children,['living_cozy','bed_cozy']);
});
