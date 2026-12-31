'use strict';
const assert = require('node:assert/strict');
const test = require('node:test');
const fs = require('node:fs');
const vm = require('node:vm');
const { create } = require('../templates/screen-motion.js');

function sample() {
  return {
    node_id: 'steps', width: 1200, height: 800, fps: 30, mode: 'illustration',
    start: 2, end: 6, frames: 120,
    events: [
      { kind: 'move', id: 'reach', from: [240, 620], to: [910, 200], f0: 6, f1: 30, peak: 18, arc: -80 },
      { kind: 'click', id: 'press', point: [910, 200], target: [870, 150, 90, 90],
        result: [715, 260, 340, 210], approach: 'reach', feedback: 'read', f0: 30, f1: 30, peak: 30 },
      { kind: 'feedback', id: 'read', f0: 33, f1: 86, peak: 59 }
    ]
  };
}

function near(x, y) { assert.ok(Math.abs(x - y) < 1e-7, x + ' != ' + y); }

function checkBounds(runtime, state, track, boxes) {
  const v = state.camera;
  assert.ok(v.scale >= 1 && v.scale <= 4 && v.x >= 0 && v.y >= 0);
  assert.ok(v.x + track.width / v.scale <= track.width + 1e-6);
  assert.ok(v.y + track.height / v.scale <= track.height + 1e-6);
  for (const [x, y, w, h] of boxes) {
    const a = runtime.project(x, y, state), b = runtime.project(x + w, y + h, state);
    assert.ok(a.x >= -1e-6 && a.y >= -1e-6);
    assert.ok(b.x <= track.width + 1e-6 && b.y <= track.height + 1e-6);
  }
}

test('browser entry, random-access playback, shared hotspots and stable hold', () => {
  const scope = vm.createContext({});
  vm.runInContext(fs.readFileSync(require.resolve('../templates/screen-motion.js'), 'utf8'), scope);
  assert.equal(typeof scope.ScreenMotion.create, 'function');
  const track = sample(), runtime = create(track);
  const click = track.events[1];
  const frames = Array.from({length: track.frames}, (_, i) => runtime.at(i));
  assert.equal(frames[18].camera.scale, 1);
  assert.ok(frames[20].camera.scale > 1);
  assert.ok(frames[30].camera.scale > 1.4);
  assert.equal(frames[30].cursor.press, 1);
  assert.ok(frames[30].cursor.scale < 1 && frames[34].cursor.scale > 1);
  assert.equal(frames[86].cursor.angle, 0);
  assert.deepEqual(frames[29].camera, frames[86].camera);
  assert.equal(frames[94].camera.scale, 1);
  for (let i = frames.length - 1; i >= 0; i--) {
    const s = runtime.at(i);
    assert.deepEqual(s, frames[i]);
    checkBounds(runtime, s, track, [click.target, click.result, [s.cursor.x, s.cursor.y, 0, 0]]);
  }
  assert.equal(runtime.at(-3).frame, 0);
  assert.equal(runtime.at(300).frame, 119);
  assert.throws(() => runtime.at(NaN), TypeError);
});

test('camera and cursor drawing share the projected hotspot without scaling the glyph', () => {
  const runtime = create(sample(), {cursorSize: 45, color: '#39ba78'});
  const s = runtime.at(30), calls = [];
  const ctx = new Proxy({globalAlpha: 1}, {
    get(target, key) { return key in target ? target[key] : (...args) => calls.push([key, ...args]); }
  });
  runtime.applyCamera(ctx, s);
  const [[, sx, sy], [, tx, ty]] = calls;
  calls.length = 0;
  runtime.drawCursor(ctx, s);
  const tip = calls.find(c => c[0] === 'translate');
  near(tip[1], (910 + tx) * sx);
  near(tip[2], (200 + ty) * sy);
  const ring = calls.find(c => c[0] === 'arc');
  near(tip[1], ring[1]);
  near(tip[2], ring[2]);
  near(calls.find(c => c[0] === 'scale')[1], 45 * s.cursor.scale);
  assert.equal(calls.filter(c => c[0] === 'save').length, calls.filter(c => c[0] === 'restore').length);
  assert.equal(ctx.fillStyle, '#39ba78');
});

test('recordings and disabled pointers never receive synthetic marks', () => {
  for (const runtime of [create({...sample(), mode: 'recording'}), create(sample(), { cursor: false })]) {
    for (const f of [0, 18, 30, 31.5, 85]) {
      const s = runtime.at(f);
      assert.equal(s.cursor.visible, false);
      assert.equal(s.cursor.pulse, null);
      runtime.drawCursor(null, s);
    }
    assert.ok(runtime.at(30).camera.scale > 1);
  }
  const disabled = create(sample(), {camera: false});
  assert.deepEqual(disabled.at(30).camera, {x: 0, y: 0, scale: 1});
});

test('adjacent clicks share a conservative view and distant controls force a wide view', () => {
  const track = sample(), click = track.events[1];
  track.events.push({...click, id: 'next', approach: null, feedback: null, f0: 90, f1: 90,
    point: [1005, 240], target: [1000, 215, 100, 75], zoom: 1.4});
  const merged = create(track);
  near(merged.at(30).camera.scale, 1.4);
  assert.deepEqual(merged.at(90).camera, merged.at(30).camera);
  track.events[3].result = [0, 0, 1200, 800];
  assert.equal(create(track).at(30).camera.scale, 1);
});

test('geometry remains in bounds at source edges, with a large arc or tiny durations', () => {
  for (const [x, y] of [[0, 0], [1190, 0], [1190, 790], [0, 790]]) {
    for (const arc of [-1800, 0, 1800]) {
      const track = sample(), [move, click] = track.events;
      move.arc = arc;
      move.to = click.point = [x + 5, y + 5];
      click.result = click.target = [x, y, 10, 10];
      const runtime = create(track, {margin: 0});
      for (let i = 0; i < 119; i += .5) {
        const s = runtime.at(i);
        checkBounds(runtime, s, track, [click.target, [s.cursor.x, s.cursor.y, 0, 0]]);
      }
    }
  }
  const sampleTrack = sample();
  sampleTrack.events = [{...sampleTrack.events[1], f0: 0, f1: 0, peak: 0,
    approach: undefined, feedback: undefined}];
  assert.ok(create(sampleTrack).at(0).camera.scale > 1);
});

test('straight movement, symmetric signed curves and tracks without a cursor', () => {
  const track = sample();
  track.events = [{...track.events[0], from: [100, 500], to: [900, 500]}];
  for (const arc of [-120, 0, 120]) {
    track.events[0].arc = arc;
    const runtime = create(track);
    near(runtime.at(18).cursor.y, 500 + arc);
    near(runtime.at(18).cursor.x, 500);
    near(runtime.at(11).cursor.y, runtime.at(25).cursor.y);
    near(runtime.at(11).cursor.x + runtime.at(25).cursor.x, 1000);
  }
  track.events = [];
  const empty = create(track);
  assert.equal(empty.at(40).cursor.visible, false);
  assert.deepEqual(empty.at(40).camera, {x: 0, y: 0, scale: 1});
  assert.throws(() => create(track, {cursorSize: 0}), RangeError);
  assert.throws(() => create(track, {margin: -2}), RangeError);
});

test('a fast move leaving the panel remains visible during the pullback', () => {
  const track = sample();
  track.events.push({id: 'away', kind: 'move', from: [910, 200], to: [20, 650],
    f0: 86, f1: 90, peak: 88});
  const runtime = create(track);
  assert.deepEqual(runtime.at(86).camera, runtime.at(30).camera);
  for (let f = 86; f < 95; f += .25) {
    const s = runtime.at(f);
    checkBounds(runtime, s, track, [[s.cursor.x, s.cursor.y, 0, 0]]);
  }
});
