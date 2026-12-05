import assert from 'node:assert/strict';
import { test } from 'node:test';
import { filterSceneDevices, sceneDeviceFilter } from '../../frontend/device-filter.ts';

const scene = { area_id:'living', targets:{'light.floor':{state:'on'},'light.bed':{state:'off'},'light.removed':{state:'off'}} };
const data = { areas:[{id:'living',name:'Living room'},{id:'bedroom',name:'Bedroom'}], lights:[
  {entity_id:'light.floor',name:'Floor lamp',area_id:'living',state:'on'},
  {entity_id:'light.table',name:'Table lamp',area_id:'living',state:'unavailable'},
  {entity_id:'light.bed',name:'Bedside',area_id:'bedroom',state:'off'},
  {entity_id:'light.unassigned',name:'Spare',area_id:null,state:'unknown'},
] };
const options = filter => ({areas:filter==='room'?['living']:filter.startsWith('area:')?[filter.slice(5)]:null,selection:['selected','unselected','unavailable'].includes(filter)?filter:'all'});
const ids = (filter,query='') => filterSceneDevices(data,scene,options(filter),query).map(row=>row.light.entity_id);

test('room and selection filters include the appropriate devices across rooms',()=>{
  assert.deepEqual(ids('room'),['light.floor','light.table','light.removed']);
  assert.deepEqual(ids('area:bedroom'),['light.bed']);
  assert.deepEqual(ids('selected'),['light.floor','light.bed','light.removed']);
  assert.deepEqual(ids('unselected'),['light.table','light.unassigned']);
  assert.equal(ids('all').length,5);
});

test('search combines with filters and supports names, entity IDs, rooms and multiple words',()=>{
  assert.deepEqual(ids('all','  LAMP living  '),['light.floor','light.table']);
  assert.deepEqual(ids('selected','light.bed'),['light.bed']);
  assert.deepEqual(ids('room','bedroom'),[]);
  assert.deepEqual(ids('all','no such light'),[]);
});

test('offline, unknown and missing saved devices remain discoverable',()=>{
  assert.deepEqual(ids('unavailable'),['light.table','light.unassigned','light.removed']);
  const [row] = filterSceneDevices(data,scene,options('selected'),'removed');
  assert.equal(row.missing,true);
  assert.equal(row.light.entity_id,'light.removed');
});

test('filtering never changes scene selection or source lights',()=>{
  const before=JSON.stringify({scene,data});
  for(const filter of ['room','all','selected','unselected','unavailable','area:bedroom']) ids(filter,'floor');
  assert.equal(JSON.stringify({scene,data}),before);
  assert.deepEqual(ids('selected'),['light.floor','light.bed','light.removed']);
});

test('multiple room choices combine with selection and include unassigned devices only when requested',()=>{
  const filters={areas:['living','bedroom'],selection:'selected'};
  assert.deepEqual(filterSceneDevices(data,scene,filters,'').map(row=>row.light.entity_id),['light.floor','light.bed','light.removed']);
  assert.deepEqual(filterSceneDevices(data,scene,{areas:[''],selection:'all'},'').map(row=>row.light.entity_id),['light.unassigned']);
  assert.equal(filterSceneDevices(data,scene,{areas:[],selection:'all'},'').length,0);
});

test('saved room selections take priority over the scene room and old scenes get a default',()=>{
  assert.deepEqual(sceneDeviceFilter(scene),{areas:['living'],selection:'all'});
  const saved={...scene,device_filter:{areas:['living','bedroom'],selection:'unavailable'}};
  const restored=JSON.parse(JSON.stringify(saved));
  assert.deepEqual(sceneDeviceFilter(restored),saved.device_filter);
  assert.deepEqual(sceneDeviceFilter({...scene,device_filter:{areas:null,selection:'all'}}),{areas:null,selection:'all'});
});
