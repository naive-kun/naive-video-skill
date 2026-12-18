/**
 * Read-only DOM geometry gate; no images, screenshots, media reads, or seeks.
 *
 * Node: const {checkExportLayout} = require('./export_layout_check.js');
 *       const report = await page.evaluate(checkExportLayout, {
 *         width: 3840, height: 2160, root: '#root', containers: ['#canvas'],
 *         time: 2, phase: 'hold', composition: {path: htmlPath, sha256: htmlHash},
 *         required: [{selector: '.caption', count: 1},
 *                    {selector: '.evidence', count: 2}]
 *       });
 * Browser script: globalThis.checkExportLayout(options).
 *
 * Seek the composition and await font/layout readiness BEFORE each call. Repeat
 * the same assertions after forward and backward seeks. This function has no
 * hidden timeline state. Sample HOLD stages, not exact entrance/exit endpoints.
 * For a deliberate transition, explicitly set phase: 'transition' and a lower
 * minVisibleRatio on that requirement. Select a cropped PiP's wrapper, or use
 * localClip: '#mask' for an oversized child inside an intentional inner mask.
 * localClip cannot excuse clipping by the root or its external ancestors.
 *
 * Coordinates are CSS pixels at the renderer's actual viewport, not the encoded
 * file's metadata. This gate uses axis-aligned bounds and ancestor overflow; it
 * does not prove media decoding, pixel visibility, font rendering, or occlusion
 * by overlapping siblings. Rounded masks are intentional and not pixel-tested.
 * composition is caller-supplied provenance: the host must hash the actual HTML
 * and bind all forward/reverse snapshots to that same file before delivery.
 */
function checkExportLayout(options = {}) {
  const checks = [];
  const add = (code, ok, details = {}) => checks.push({code, ok, ...details});
  const finish = () => ({
    kind: 'final-layout-verification', schema_version: '1.0',
    ok: checks.every(check => check.ok), checks,
    errors: checks.filter(check => !check.ok),
    target: {width: options.width, height: options.height},
    composition: options.composition || null,
    time: options.time ?? null, phase: options.phase || 'hold',
    framesExtracted: 0, screenshotsTaken: 0,
    scope: 'DOM geometry and ancestor overflow only; not pixel-level visual verification',
  });
  const width = options.width, height = options.height;
  add('target-size', Number.isFinite(width) && width > 0 && Number.isFinite(height) && height > 0);
  if (!checks[0].ok) return finish();
  const tolerance = options.tolerance ?? 0.5;
  const opacityThreshold = options.opacityThreshold ?? 0.01;
  add('options', Number.isFinite(tolerance) && tolerance >= 0 &&
    Number.isFinite(opacityThreshold) && opacityThreshold >= 0 && opacityThreshold < 1 &&
    ['hold', 'transition'].includes(options.phase || 'hold') &&
    Array.isArray(options.required || []) && Array.isArray(options.containers || []));
  if (!checks.at(-1).ok) return finish();

  const view = {left: 0, top: 0, right: width, bottom: height, width, height};
  const style = element => getComputedStyle(element);
  const label = element => element.id ? '#' + element.id : element.tagName.toLowerCase();
  const bounds = element => {
    const value = element.getBoundingClientRect();
    return Object.fromEntries(['left', 'top', 'right', 'bottom', 'width', 'height'].map(key => [key, value[key]]));
  };
  const area = rect => Math.max(0, rect.right - rect.left) * Math.max(0, rect.bottom - rect.top);
  const intersect = (a, b, x = true, y = true) => ({
    left: x ? Math.max(a.left, b.left) : a.left,
    top: y ? Math.max(a.top, b.top) : a.top,
    right: x ? Math.min(a.right, b.right) : a.right,
    bottom: y ? Math.min(a.bottom, b.bottom) : a.bottom,
  });
  const clipAxes = element => {
    const s = style(element);
    return [/^(hidden|clip|scroll|auto)$/.test(s.overflowX), /^(hidden|clip|scroll|auto)$/.test(s.overflowY)];
  };
  const clipBounds = element => {
    const r = bounds(element);
    const sx = element.offsetWidth ? r.width / element.offsetWidth : 1;
    const sy = element.offsetHeight ? r.height / element.offsetHeight : 1;
    const left = r.left + element.clientLeft * sx, top = r.top + element.clientTop * sy;
    return {left, top, right: left + element.clientWidth * sx, bottom: top + element.clientHeight * sy};
  };
  function displayed(element) {
    if (['hidden', 'collapse'].includes(style(element).visibility)) return false;
    let opacity = 1;
    for (let ancestor = element; ancestor; ancestor = ancestor.parentElement) {
      const s = style(ancestor);
      if (s.display === 'none' || s.contentVisibility === 'hidden') return false;
      opacity *= Number(s.opacity);
    }
    return opacity > opacityThreshold;
  }
  function geometry(element, localClip) {
    const rect = bounds(element);
    const reference = localClip ? intersect(rect, clipBounds(localClip)) : rect;
    let visible = intersect(reference, view);
    const clips = [];
    for (let ancestor = element.parentElement; ancestor; ancestor = ancestor.parentElement) {
      const [x, y] = clipAxes(ancestor);
      if (!x && !y) continue;
      const before = area(visible), clip = clipBounds(ancestor);
      visible = intersect(visible, clip, x, y);
      clips.push({element: label(ancestor), x, y, bounds: clip, areaRemoved: before - area(visible)});
    }
    const visibleArea = displayed(element) ? area(visible) : 0;
    return {element: label(element), rect, reference, visible, clips,
      displayed: displayed(element), visibleArea,
      visibleRatio: area(reference) ? visibleArea / area(reference) : 0,
      localClip: localClip ? label(localClip) : null};
  }
  function select(selector) {
    if (typeof selector !== 'string' || !selector) {
      add('selector-valid', false, {selector}); return [];
    }
    try { return Array.from(document.querySelectorAll(selector)); }
    catch (error) { add('selector-valid', false, {selector, message: error.message}); return []; }
  }
  const covers = rect => rect.left <= tolerance && rect.top <= tolerance &&
    rect.right >= width - tolerance && rect.bottom >= height - tolerance;
  add('viewport-size', Math.abs(innerWidth - width) <= tolerance && Math.abs(innerHeight - height) <= tolerance,
    {expected: {width, height}, actual: {width: innerWidth, height: innerHeight}});
  if (options.deviceScaleFactor !== undefined) add('device-scale-factor',
    Math.abs(devicePixelRatio - options.deviceScaleFactor) < 0.001,
    {expected: options.deviceScaleFactor, actual: devicePixelRatio});
  const roots = select(options.root || '#root');
  add('root-count', roots.length === 1, {actual: roots.length});
  if (roots.length !== 1) return finish();
  const root = roots[0], rootRect = bounds(root);
  add('root-size', Math.abs(rootRect.width - width) <= tolerance && Math.abs(rootRect.height - height) <= tolerance &&
    Math.abs(rootRect.left) <= tolerance && Math.abs(rootRect.top) <= tolerance, {actual: rootRect});
  const rootGeometry = geometry(root);
  add('root-not-clipped', rootGeometry.displayed && covers(rootGeometry.visible), {geometry: rootGeometry});

  const containers = new Set([document.documentElement, document.body, root]);
  for (const selector of options.containers || []) {
    const matches = select(selector);
    add('container-count', matches.length === 1, {selector, actual: matches.length});
    matches.forEach(element => containers.add(element));
  }
  for (const element of containers) {
    if (!element) continue;
    const g = geometry(element);
    add('container-coverage', g.displayed && covers(g.visible), {geometry: g});
  }
  for (const item of options.required || []) {
    const valid = item && typeof item.selector === 'string' && Number.isInteger(item.count) && item.count >= 0;
    add('requirement-valid', Boolean(valid), {selector: item?.selector});
    if (!valid) continue;
    const phase = item.phase || options.phase || 'hold';
    const minimum = item.minVisibleRatio ?? 1;
    const policyValid = ['hold', 'transition'].includes(phase) && Number.isFinite(minimum) &&
      minimum > 0 && minimum <= 1 && (phase === 'transition' || minimum === 1);
    add('visibility-policy', policyValid, {selector: item.selector, phase, minVisibleRatio: minimum});
    if (!policyValid) continue;
    let mask = null;
    if (item.localClip) {
      const masks = select(item.localClip);
      mask = masks.length === 1 ? masks[0] : null;
      const maskValid = mask && mask !== root && root.contains(mask);
      add('local-clip-valid', Boolean(maskValid), {selector: item.selector, localClip: item.localClip});
      if (!maskValid) continue;
    }
    const matched = select(item.selector), visible = [];
    for (const element of matched) {
      const withinRoot = root.contains(element);
      add('required-within-root', withinRoot, {selector: item.selector, element: label(element)});
      if (!withinRoot) continue;
      if (mask && !mask.contains(element)) {
        add('local-clip-ancestor', false, {selector: item.selector, element: label(element)}); continue;
      }
      const g = geometry(element, mask);
      if (g.visibleArea <= 0) continue;
      visible.push(g);
      const reference = g.reference, clipped = g.visible;
      const full = clipped.left <= reference.left + tolerance && clipped.top <= reference.top + tolerance &&
        clipped.right >= reference.right - tolerance && clipped.bottom >= reference.bottom - tolerance;
      add('required-visible-region', minimum === 1 ? full : g.visibleRatio >= minimum,
        {selector: item.selector, phase, minVisibleRatio: minimum, geometry: g});
    }
    add('required-visible-count', visible.length === item.count,
      {selector: item.selector, expected: item.count, matched: matched.length, actual: visible.length});
  }
  return finish();
}

if (typeof module !== 'undefined' && module.exports) module.exports = {checkExportLayout};
else globalThis.checkExportLayout = checkExportLayout;
