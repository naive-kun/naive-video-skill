const test = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const {checkExportLayout} = require('../tools/export_layout_check.js');

// Dependency-free DOM geometry fixtures. These execute the serialized browser
// function, not a regex or a copy of its algorithm. Real browser layout remains
// a separate integration gate in the consuming project's export environment.
function fixture({outerWidth = 3840, outerHeight = 2160} = {}) {
  const elements = [];
  function node(id, parent, x, y, width, height, css = {}) {
    const element = {
      id, tagName: id.toUpperCase(), parentElement: parent,
      rect: {left: x, top: y, right: x + width, bottom: y + height, width, height},
      offsetWidth: width, offsetHeight: height, clientWidth: width, clientHeight: height,
      clientLeft: 0, clientTop: 0,
      css: {display: 'block', visibility: 'visible', opacity: '1', overflowX: 'visible', overflowY: 'visible', ...css},
      getBoundingClientRect() { return this.rect; },
      contains(other) { for (let e = other; e; e = e.parentElement) if (e === this) return true; return false; },
    };
    elements.push(element); return element;
  }
  const html = node('html', null, 0, 0, outerWidth, outerHeight, {overflowX: 'hidden', overflowY: 'hidden'});
  const body = node('body', html, 0, 0, outerWidth, outerHeight, {overflowX: 'hidden', overflowY: 'hidden'});
  const root = node('root', body, 0, 0, 3840, 2160, {overflowX: 'hidden', overflowY: 'hidden'});
  const canvas = node('canvas', root, 0, 0, 3840, 2160);
  const media = node('media', canvas, 0, 0, 3840, 2160);
  const caption = node('caption', canvas, 660, 1800, 2400, 200);
  const context = {
    innerWidth: 3840, innerHeight: 2160, devicePixelRatio: 1,
    getComputedStyle: element => element.css,
    document: {documentElement: html, body,
      querySelectorAll(selector) {
        if (selector === '[') throw new Error('Invalid selector');
        if (selector === '.evidence') return elements.filter(e => e.id.startsWith('evidence'));
        if (selector === '.captions') return elements.filter(e => e.id.startsWith('caption'));
        return elements.filter(e => '#' + e.id === selector);
      }},
  };
  const check = vm.runInNewContext('(' + checkExportLayout.toString() + ')', context);
  const options = {width: 3840, height: 2160, root: '#root', containers: ['#canvas'],
    phase: 'hold', required: [{selector: '#media', count: 1}, {selector: '#caption', count: 1}]};
  return {node, context, check, options, html, body, root, canvas, media, caption};
}
const codes = report => report.errors.map(error => error.code);

test('full-resolution viewport, ancestors, scaled canvas and subtitle pass', () => {
  const f = fixture();
  f.canvas.offsetWidth = 1280; f.canvas.offsetHeight = 720;
  f.canvas.clientWidth = 1280; f.canvas.clientHeight = 720;
  f.canvas.css.overflowX = f.canvas.css.overflowY = 'hidden';
  const result = f.check(f.options);
  assert.equal(result.ok, true, JSON.stringify(result.errors));
  assert.equal(result.framesExtracted, 0);
  assert.equal(result.screenshotsTaken, 0);
});

test('4K root under 1280x720 overflow ancestors fails and catches clipped subtitle', () => {
  const f = fixture({outerWidth: 1280, outerHeight: 720});
  const result = f.check(f.options);
  assert.equal(result.ok, false);
  assert.ok(codes(result).includes('root-not-clipped'));
  assert.ok(codes(result).includes('container-coverage'));
  const caption = result.errors.find(e => e.code === 'required-visible-count' && e.selector === '#caption');
  assert.equal(caption.actual, 0);
});

test('wrong viewport or root dimensions are not excused by otherwise visible elements', () => {
  const f = fixture();
  f.context.innerWidth = 1280;
  f.root.rect.width = 1280; f.root.rect.right = 1280;
  const result = f.check(f.options);
  assert.ok(codes(result).includes('viewport-size'));
  assert.ok(codes(result).includes('root-size'));
});

test('second requested evidence image must exist and be actually visible', () => {
  const f = fixture();
  f.node('evidence-1', f.canvas, 100, 100, 1200, 1400);
  f.options.required.push({selector: '.evidence', count: 2});
  assert.equal(f.check(f.options).errors.find(e => e.selector === '.evidence' && e.code === 'required-visible-count').actual, 1);
  const second = f.node('evidence-2', f.canvas, 2200, 100, 1200, 1400, {opacity: '0'});
  assert.equal(f.check(f.options).ok, false);
  second.css.opacity = '1';
  assert.equal(f.check(f.options).ok, true);
});

test('subtitle hidden on an ancestor fails the visible count', () => {
  const f = fixture();
  const layer = f.node('caption-layer', f.canvas, 0, 0, 3840, 2160, {opacity: '0'});
  f.caption.parentElement = layer;
  const result = f.check(f.options);
  assert.equal(result.ok, false);
  assert.equal(result.errors.find(e => e.selector === '#caption' && e.code === 'required-visible-count').actual, 0);
});

test('rounded PiP wrapper and explicitly declared internal crop are allowed', () => {
  const f = fixture();
  const mask = f.node('pip-mask', f.canvas, 80, 1480, 500, 500,
    {overflowX: 'hidden', overflowY: 'hidden', borderRadius: '50%'});
  f.node('pip-video', mask, -80, 1480, 820, 500);
  f.options.required.push({selector: '#pip-mask', count: 1},
    {selector: '#pip-video', count: 1, localClip: '#pip-mask'});
  assert.equal(f.check(f.options).ok, true);
  delete f.options.required.at(-1).localClip;
  assert.ok(codes(f.check(f.options)).includes('required-visible-region'));
});

test('local crop cannot mask an external root clipping failure', () => {
  const f = fixture({outerWidth: 1280, outerHeight: 720});
  const mask = f.node('pip-mask', f.canvas, 80, 100, 500, 500, {overflowX: 'hidden', overflowY: 'hidden'});
  f.node('pip-video', mask, -80, 100, 820, 500);
  f.options.required = [{selector: '#pip-video', count: 1, localClip: '#pip-mask'}];
  assert.ok(codes(f.check(f.options)).includes('root-not-clipped'));
});

test('partially visible entrance must be explicitly marked as transition', () => {
  const f = fixture();
  f.node('entering', f.canvas, 3740, 100, 400, 300);
  const requirement = {selector: '#entering', count: 1};
  f.options.required.push(requirement);
  assert.ok(codes(f.check(f.options)).includes('required-visible-region'));
  requirement.minVisibleRatio = 0.2;
  assert.ok(codes(f.check(f.options)).includes('visibility-policy'));
  requirement.phase = 'transition';
  assert.equal(f.check(f.options).ok, true);
});

test('repeated forward and reverse states do not reuse stale visibility results', () => {
  const f = fixture();
  const image = f.node('evidence-1', f.canvas, 100, 100, 800, 800);
  for (const time of [0, 2, 4, 2, 0]) {
    const visible = time === 2;
    image.css.display = visible ? 'block' : 'none';
    f.options.time = time;
    f.options.required = [{selector: '#evidence-1', count: visible ? 1 : 0}];
    assert.equal(f.check(f.options).ok, true);
  }
});

test('invalid selectors and non-ancestor crop declarations return machine errors', () => {
  const f = fixture();
  f.options.required.push({selector: '[', count: 1});
  assert.ok(codes(f.check(f.options)).includes('selector-valid'));
  f.options.required = [{selector: '#caption', count: 1, localClip: '#root'}];
  assert.ok(codes(f.check(f.options)).includes('local-clip-valid'));
});
