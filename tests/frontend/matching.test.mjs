import assert from 'node:assert/strict';
import { test } from 'node:test';
import { compositionError, refreshDemo, statusFor, targetsFor } from '../../frontend/matching.ts';

const room = { id: 'room', kind: 'room', targets: { 'light.a': { state: 'on', brightness: 100 }, 'light.b': { state: 'off' } } };
const light = (entity_id, state, attributes = {}) => ({ entity_id, state, attributes });
const snapshot = (lights, scenes = [room]) => ({ lights, scenes });

test('available lights determine Active while offline lights remain listed', () => {
  const data = snapshot([light('light.a', 'on', { brightness: 100 }), light('light.b', 'unavailable')]);
  assert.deepEqual(statusFor(room, data), { state: 'on', matched: 1, total: 2, unit: 'lights', available_lights: 1, unavailable_entities: ['light.b'] });
  data.lights[1].state = 'on';
  assert.equal(statusFor(room, data).state, 'off');
  data.lights[1].state = 'off';
  assert.equal(statusFor(room, data).state, 'on');
  assert.deepEqual(statusFor(room, data).unavailable_entities, []);
});

test('all missing or offline stays Off and missing attributes are not ignored', () => {
  for (const lights of [[], [light('light.a', 'unknown'), light('light.b', 'unavailable')]]) {
    const status = statusFor(room, snapshot(lights));
    assert.equal(status.state, 'off');
    assert.equal(status.available_lights, 0);
    assert.equal(status.unavailable_entities.length, 2);
  }
  const status = statusFor(room, snapshot([light('light.a', 'on'), light('light.b', 'off')]));
  assert.equal(status.state, 'off');
  assert.equal(status.available_lights, 2);
  assert.deepEqual(status.unavailable_entities, []);
});

test('master applies status across reachable rooms without an offline room blocking it', () => {
  const bedroom = { id: 'bedroom', kind: 'room', targets: { 'light.c': { state: 'on' } } };
  const master = { id: 'master', kind: 'master', children: ['room', 'bedroom'] };
  const data = snapshot([light('light.a', 'on', { brightness: 100 }), light('light.b', 'off'), light('light.c', 'unknown')], [room, bedroom, master]);
  assert.deepEqual(statusFor(master, data), { state: 'on', matched: 1, total: 2, unit: 'rooms', available_lights: 2, unavailable_entities: ['light.c'] });
  data.lights[2].state = 'off';
  assert.equal(statusFor(master, data).state, 'off');
});

const bath = { id: 'bath', name: 'Bath', kind: 'room', area_id: 'bath', targets: { 'light.sink': { state: 'on', brightness: 80 } } };
const bedroom = { id: 'bed', name: 'Bedtime', kind: 'room', area_id: 'bedroom', children: ['bath'], targets: { 'light.bed': { state: 'off' } } };
const suite = { id: 'suite', name: 'Suite', kind: 'room', area_id: 'bedroom', children: ['bed'] };
const evening = { id: 'evening', name: 'Evening', kind: 'master', children: ['suite', 'bath'] };
const nested = [bath, bedroom, suite, evening];

test('room scenes combine direct and nested lights, even with no direct lights or a child in the same room', () => {
  const data = snapshot([light('light.bed', 'off'), light('light.sink', 'on', { brightness: 80 })], nested);
  for (const scene of [bedroom, suite]) {
    assert.equal(compositionError(scene, data), '');
    assert.deepEqual(targetsFor(scene, data), { ...bedroom.targets, ...bath.targets });
    assert.deepEqual(statusFor(scene, data), { state: 'on', matched: 2, total: 2, unit: 'lights', available_lights: 2, unavailable_entities: [] });
  }
  const edited = { ...bath, targets: { 'light.sink': { state: 'on', brightness: 42 } } };
  data.scenes = [edited, bedroom, suite, evening];
  assert.equal(targetsFor(suite, data)['light.sink'].brightness, 42);
  const { statuses } = refreshDemo(data);
  assert.equal(statuses.suite.state, 'off');
  assert.equal(statuses.suite.matched, 1);
  assert.equal(statuses.evening.state, 'off');
});

test('a master counts direct room scenes but a shared descendant contributes its lights only once', () => {
  const data = snapshot([light('light.bed', 'off'), light('light.sink', 'unavailable')], nested);
  assert.equal(compositionError(evening, data), '');
  assert.deepEqual(targetsFor(evening, data), { ...bedroom.targets, ...bath.targets });
  assert.deepEqual(statusFor(evening, data), { state: 'on', matched: 1, total: 2, unit: 'rooms', available_lights: 1, unavailable_entities: ['light.sink'] });
  data.lights[0].state = 'unknown';
  assert.deepEqual(statusFor(evening, data), { state: 'off', matched: 0, total: 2, unit: 'rooms', available_lights: 0, unavailable_entities: ['light.bed', 'light.sink'] });
  data.lights[1] = light('light.sink', 'on', { brightness: 80 });
  assert.deepEqual(statusFor(evening, data), { state: 'on', matched: 2, total: 2, unit: 'rooms', available_lights: 1, unavailable_entities: ['light.bed'] });
});

test('invalid selections and cycles fail validation without recursing forever in the demo', () => {
  const data = snapshot([], nested);
  assert.match(compositionError({ ...suite, children: [] }, data), /light or room scene/);
  assert.match(compositionError({ ...evening, children: [] }, data), /at least one room scene/);
  for (const scene of [suite, evening]) {
    assert.match(compositionError({ ...scene, children: ['missing'] }, data), /no longer exists/);
    assert.match(compositionError({ ...scene, children: ['evening'] }, data), /Only room scenes/);
    assert.match(compositionError({ ...scene, children: ['bath', 'bath'] }, data), /only once/);
  }
  for (const child of ['bath', 'suite']) {
    const circular = { ...bath, children: [child] };
    assert.match(compositionError(circular, data), /itself/);
    assert.deepEqual(targetsFor(circular, data), {});
    assert.equal(refreshDemo(snapshot([], [circular, bedroom, suite, evening])).statuses.evening.state, 'off');
  }
});

test('only masters limit direct selections to one per room, including when a selected scene changes room', () => {
  const data = snapshot([], nested);
  const other = { ...bath, id: 'reading', area_id: 'bedroom', targets: { 'light.desk': { state: 'on' } } };
  const children = ['bed', 'reading'];
  data.scenes = [...nested, other];
  assert.equal(compositionError({ ...suite, children }, data), '');
  assert.match(compositionError({ ...evening, children }, data), /one scene per room/);
  assert.match(compositionError({ ...bath, area_id: 'bedroom' }, data), /Evening.*one scene per room/);
});

test('different scenes cannot own the same light, including conflicts introduced in an ancestor', () => {
  const other = { ...bath, id: 'desk', area_id: 'study', targets: { 'light.desk': { state: 'on' } } };
  const master = { ...evening, children: ['suite', 'desk'] };
  const data = snapshot([], [bath, bedroom, suite, other, master]);
  assert.equal(compositionError(master, data), '');
  assert.match(compositionError({ ...suite, targets: bath.targets }, data), /same light.*light.sink/);
  assert.match(compositionError({ ...bath, targets: other.targets }, data), /Evening.*same light.*light.desk/);
  assert.deepEqual(targetsFor(master, data), { ...bedroom.targets, ...bath.targets, ...other.targets });
});

test('a child edit can invalidate a room or master switch several levels up', () => {
  const off = { ...bath, targets: { 'light.sink': { state: 'off' } } };
  for (const ancestor of [suite, evening]) {
    const data = snapshot([], nested.map(s => s === ancestor ? { ...s, off_mode: 'lights_off' } : s));
    assert.equal(compositionError(bath, data), '');
    const error = compositionError(off, data);
    assert.ok(error.includes(ancestor.name));
    assert.match(error, /all-off/);
  }
  assert.match(compositionError({ ...off, off_mode: 'lights_off' }, snapshot([], nested)), /all-off/);
  assert.equal(compositionError(off, snapshot([], nested)), '');
});
