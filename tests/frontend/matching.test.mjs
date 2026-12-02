import assert from 'node:assert/strict';
import { test } from 'node:test';
import { statusFor } from '../../frontend/matching.ts';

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
