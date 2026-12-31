// Browser-independent smoke coverage. Validate the drawing commands, not pixels.
const assert = require('node:assert/strict');
const test = require('node:test');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const gallery = path.resolve(__dirname, '../examples/gallery');
const source = file => fs.readFileSync(path.join(gallery, file), 'utf8');
const scripts = [...source('index.html').matchAll(/<script src="([\w.\/-]+)"/g)].map(m => m[1]);

test('all gallery IDs draw with finite coordinates and valid gradient stops', () => {
  const context = vm.createContext({Path2D: class {}});
  context.window = context;
  for (const file of scripts) {
    const program = new vm.Script(source(file), {filename: file});
    if (file !== 'gallery.js') program.runInContext(context);
  }
  const { MOTION_LIBRARY: data, drawMotionStudy } = context.window;
  const ids = data.notes.map(n => n.id);
  let index = 0;
  for (const card of data.catalog.cards) {
    for (const [key] of card.previews) {
      assert.ok(card.directions[key]);
      ids.push('P' + String(++index).padStart(3, '0'));
    }
  }
  assert.equal(ids.length, 189);
  assert.deepEqual(Array.from(data.local), []);
  for (const id of ids) {
    let depth = 0, paints = 0;
    const gradient = {addColorStop(stop, color) {
      assert.ok(stop >= 0 && stop <= 1, id);
      if (color.startsWith('#')) assert.match(color, /^#(?:[a-f\d]{3,4}|[a-f\d]{6}|[a-f\d]{8})$/i, id);
    }};
    const ctx = new Proxy({
      globalAlpha: 1,
      getTransform() { return {a: 1}; },
      save() { ++depth; },
      restore() { assert.ok(--depth >= 0, id); },
      measureText(s) { return {width: String(s).length * 12}; }
    }, {get(obj, name) {
      if (name in obj) return obj[name];
      return (...args) => {
        for (const arg of args) if (typeof arg === 'number') assert.ok(Number.isFinite(arg), id + '.' + name);
        if (/Gradient$/.test(name)) return gradient;
        if (/^(fill|stroke)/.test(name)) ++paints;
      };
    }});
    const canvas = { width: 640, height: 360, getContext: () => ctx };
    for (const progress of [0, .18, .32, .5, .72, .94, 1]) {
      drawMotionStudy(canvas, id, progress);
      assert.equal(depth, 0, id);
    }
    assert.ok(paints > 0, id);
  }
});
