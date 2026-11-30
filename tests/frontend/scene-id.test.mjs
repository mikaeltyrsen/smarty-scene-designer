import assert from 'node:assert/strict';
import { webcrypto } from 'node:crypto';
import { test } from 'node:test';
import { createSceneId } from '../../frontend/scene-id.ts';

const uuidV4 = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;

test('creates valid distinct scene IDs when HTTP does not expose randomUUID', () => {
  const httpCrypto = { getRandomValues: array => webcrypto.getRandomValues(array) };
  assert.equal(httpCrypto.randomUUID, undefined);
  const ids = Array.from({ length: 1000 }, () => createSceneId(httpCrypto));
  ids.forEach(id => assert.match(id, uuidV4));
  assert.equal(new Set(ids).size, ids.length);
});

test('sets UUID version and variant while preserving random bytes', () => {
  const source = { getRandomValues: array => array.fill(255) };
  assert.equal(createSceneId(source), 'ffffffff-ffff-4fff-bfff-ffffffffffff');
});

test('retains the native secure-context implementation and its receiver', () => {
  const source = {
    randomUUID() { assert.equal(this, source); return 'native-id'; },
    getRandomValues() { throw new Error('Native path should be used'); },
  };
  assert.equal(createSceneId(source), 'native-id');
  assert.match(createSceneId(webcrypto), uuidV4);
});
