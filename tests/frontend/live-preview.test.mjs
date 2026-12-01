import assert from 'node:assert/strict';
import { test } from 'node:test';
import { LivePreview } from '../../frontend/live-preview.ts';

const on = brightness => ({state:'on', brightness});
const deferred = () => { let resolve, reject; const promise=new Promise((yes,no)=>{resolve=yes;reject=no;}); return {promise,resolve,reject}; };

test('stays off by default, coalesces edits, and does not resend unchanged lights', async () => {
  const calls=[];
  const preview=new LivePreview(async targets=>calls.push(targets), assert.fail);
  preview.update({'light.a':on(10)});
  await preview.flush();
  assert.equal(calls.length,0);
  preview.start({'light.a':on(20),'light.b':{state:'off'}});
  preview.update({'light.a':on(50),'light.b':{state:'off'}});
  await preview.flush();
  assert.deepEqual(calls,[{'light.a':on(50),'light.b':{state:'off'}}]);
  preview.update({'light.a':on(90),'light.b':{state:'off'}});
  await preview.flush();
  assert.deepEqual(calls[1],{'light.a':on(90)});
  preview.stop();
});

test('deselecting a light and stopping drop unsent previews', async () => {
  const calls=[];
  const preview=new LivePreview(async targets=>calls.push(targets), assert.fail);
  preview.start({'light.a':on(20),'light.b':on(30)});
  preview.update({'light.b':on(30)});
  await preview.flush();
  assert.deepEqual(calls,[{'light.b':on(30)}]);
  preview.update({'light.b':on(100)});
  preview.stop();
  await preview.flush();
  assert.equal(calls.length,1);
});

test('serializes requests and flush waits for the latest edits', async () => {
  const gate=deferred(); const sent=deferred(); const calls=[];
  const preview=new LivePreview(async targets=>{calls.push(targets); if(calls.length===1){sent.resolve(); await gate.promise;}},assert.fail);
  preview.start({'light.a':on(20)});
  const flushed=preview.flush();
  await sent.promise;
  preview.update({'light.a':on(100),'light.b':{state:'off'}});
  preview.update({'light.a':on(200),'light.b':{state:'off'}});
  assert.equal(calls.length,1);
  gate.resolve();
  assert.equal(await flushed,true);
  assert.deepEqual(calls,[{'light.a':on(20)},{'light.a':on(200),'light.b':{state:'off'}}]);
  preview.stop();
});

test('a failed preview stops pending commands and reports the failure', async () => {
  const errors=[]; let calls=0;
  const preview=new LivePreview(async()=>{calls++;throw new Error('Unavailable');},e=>errors.push(e.message));
  preview.start({'light.a':on(20)});
  assert.equal(await preview.flush(),false);
  preview.update({'light.a':on(90)});
  await preview.flush();
  assert.equal(calls,1);
  assert.deepEqual(errors,['Unavailable']);
});

test('a previous session failure cannot stop a new editor session', async () => {
  const gate=deferred(); const sent=deferred(); const calls=[];
  const preview=new LivePreview(async targets=>{calls.push(targets);if(calls.length===1){sent.resolve();await gate.promise;}},assert.fail);
  preview.start({'light.a':on(20)});
  const oldFlush=preview.flush(); await sent.promise;
  preview.stop(); preview.start({'light.b':on(80)});
  const newFlush=preview.flush(); gate.reject(new Error('Old request'));
  await oldFlush; assert.equal(await newFlush,true);
  assert.deepEqual(calls,[{'light.a':on(20)},{'light.b':on(80)}]);
  preview.stop();
});

test('throttled edits reach devices without requiring save', async () => {
  const sent=deferred();
  const preview=new LivePreview(async targets=>sent.resolve(targets),assert.fail);
  preview.start({'light.a':{state:'on',hs_color:[240,70]}});
  assert.deepEqual(await sent.promise,{'light.a':{state:'on',hs_color:[240,70]}});
  preview.stop();
});
