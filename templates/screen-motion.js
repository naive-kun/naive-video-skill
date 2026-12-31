// Frame-local screen direction for a compiled MOTION_PLAN node. No playback clock.
(function (root) {
  'use strict';

  const clamp = (x, lo, hi) => Math.max(lo, Math.min(x, hi));
  const ease = t => t * t * t * (10 + t * (6 * t - 15));
  const progress = (t, a, b) => b <= a ? Number(t >= a) : clamp((t - a) / (b - a), 0, 1);
  const full = () => ({ x: 0, y: 0, scale: 1 });

  // A quadratic path with symmetric, zero-velocity endpoints. The control
  // point stays on the desktop even for a large arc near the edge.
  function pathFor(move, width, height) {
    const [x, y] = move.from;
    const dx = move.to[0] - x, dy = move.to[1] - y;
    const length = Math.hypot(dx, dy);
    const arc = move.arc ?? -Math.sign(dx || dy) * Math.min(length * .065, height * .085);
    const offset = length ? 2 * arc / length : 0;
    const cx = clamp(x + dx / 2 - dy * offset, 0, width) - x;
    const cy = clamp(y + dy / 2 + dx * offset, 0, height) - y;
    const uAt = frame => ease(progress(frame, move.f0, move.f1));
    function point(u) {
      return [x + u * (2 * (1 - u) * cx + u * dx), y + u * (2 * (1 - u) * cy + u * dy)];
    }
    function position(frame) {
      const u = uAt(frame);
      const [px, py] = point(u);
      const tilt = clamp(2 * (cx + u * (dx - 2 * cx)) / (width * .3), -1, 1);
      return { x: px, y: py, angle: .26 * tilt * 4 * u * (1 - u) };
    }
    function include(bounds, first, last) {
      const lo = uAt(first), hi = uAt(last);
      bounds.add(...point(lo));
      bounds.add(...point(hi));
      // Include both possible interior extrema rather than sampling frames.
      for (const t of [cx / (2 * cx - dx), cy / (2 * cy - dy)]) {
        if (lo < t && t < hi) bounds.add(...point(t));
      }
    }
    return { ...move, position, include };
  }

  function boundsOf(width, height) {
    return {
      left: width, right: 0, top: height, bottom: 0,
      add(x, y, w = 0, h = 0) {
        this.left = Math.min(this.left, x);
        this.top = Math.min(this.top, y);
        this.right = Math.max(this.right, x + w);
        this.bottom = Math.max(this.bottom, y + h);
      },
      fit(margin, limit) {
        const scale = Math.min(limit, width / (this.right - this.left + 2 * margin),
          height / (this.bottom - this.top + 2 * margin));
        if (scale < 1.06) return full();
        const w = width / scale, h = height / scale;
        return {
          x: clamp((this.left + this.right - w) / 2, 0, width - w),
          y: clamp((this.top + this.bottom - h) / 2, 0, height - h),
          scale
        };
      }
    };
  }

  // A shot must contain both the action and the response throughout the
  // reading interval. Nearby clicks share one stable, possibly wider view.
  function planShots(track, moves, clicks, margin) {
    const { width, height, fps } = track;
    const byId = new Map(track.events.map(e => [e.id, e]));
    const enter = Math.max(1, Math.round(fps * .16));
    const exit = Math.max(1, Math.round(fps * .25));
    const requests = clicks.map(click => {
      const approach = byId.get(click.approach), response = byId.get(click.feedback);
      const begin = approach ? approach.peak : Math.max(0, click.f0 - enter);
      const hold = Math.max(click.f1, response ? response.f1 : click.f0 + Math.round(fps * .55));
      return { begin, hold, click };
    }).sort((a, b) => a.begin - b.begin);

    const shots = [];
    for (const { begin, hold, click } of requests) {
      let s = shots[shots.length - 1];
      if (!s || begin > s.hold + exit) {
        s = { begin, settled: begin + enter, hold, limit: 4, box: boundsOf(width, height) };
        shots.push(s);
      }
      s.settled = Math.min(s.settled, click.f0);
      s.hold = Math.max(s.hold, hold);
      s.limit = Math.min(s.limit, click.zoom ?? 2.25);
      s.box.add(...click.target);
      s.box.add(...click.result);
      s.box.add(...click.point);
    }
    for (const s of shots) {
      for (const move of moves) {
        if (move.f1 >= s.begin && move.f0 < s.hold) move.include(s.box, s.begin, s.hold);
      }
      s.view = s.box.fit(margin, s.limit);
      s.finish = s.hold + exit;
    }
    return shots;
  }

  function cameraAt(shots, frame, cursor, track, margin) {
    const s = shots.find(shot => shot.begin <= frame && frame < shot.finish);
    if (!s) return full();
    const v = s.view;
    if (frame >= s.settled && frame <= s.hold) return { ...v };
    const t = frame < s.settled ? progress(frame, s.begin, s.settled)
      : 1 - progress(frame, s.hold, s.finish);
    // Interpolate the viewport edges together so that no edge goes offscreen.
    let k = ease(t);
    if (frame > s.hold && cursor.visible) {
      // A short exit move can overtake the pullback. Widen just enough
      // to keep the tip in frame, leaving the reading interval untouched.
      const { width, height } = track;
      const inset = margin * .5;
      const limit = (edge, gap) => edge > 0 ? clamp((gap - inset) / edge, 0, 1) : 1;
      k = Math.min(k, limit(v.x, cursor.x), limit(v.y, cursor.y),
        limit(width - width / v.scale - v.x, width - cursor.x),
        limit(height - height / v.scale - v.y, height - cursor.y));
    }
    return { x: k * v.x, y: k * v.y, scale: 1 / (1 - k * (1 - 1 / v.scale)) };
  }

  function project(x, y, state) {
    const c = state.camera;
    return { x: (x - c.x) * c.scale, y: (y - c.y) * c.scale };
  }

  function applyCamera(ctx, state) {
    const { x, y, scale } = state.camera;
    ctx.scale(scale, scale);
    ctx.translate(-x, -y);
  }

  function create(track, options = {}) {
    const { width, height, fps, frames, mode, events } = track;
    if (![width, height, fps, frames].every(v => Number.isFinite(v) && v > 0) ||
        !Array.isArray(events) || !['illustration', 'recording'].includes(mode)) {
      throw new TypeError('Expected a compiled screen motion track');
    }
    const size = options.cursorSize ?? Math.min(width, height) * .055;
    const margin = options.margin ?? Math.min(width, height) * .055;
    if (!Number.isFinite(margin) || margin < 0 || !Number.isFinite(size) || size <= 0) {
      throw new RangeError('Use a nonnegative margin and a positive cursorSize');
    }
    const color = options.color ?? '#142329';
    const canDraw = mode === 'illustration' && options.cursor !== false;
    const chronological = kind => events.filter(e => e.kind === kind).sort((a, b) => a.f0 - b.f0);
    const moves = chronological('move').map(e => pathFor(e, width, height));
    const clicks = chronological('click');
    const shots = options.camera === false ? [] : planShots(track, moves, clicks, margin);

    function cursorAt(frame) {
      let move, click;
      for (const m of moves) { if (m.f0 > frame) break; move = m; }
      for (const c of clicks) { if (c.f0 > frame) break; click = c; }
      let pos;
      if (click && (!move || click.f0 >= move.f0)) {
        pos = { x: click.point[0], y: click.point[1], angle: 0 };
      } else if (move || moves.length) {
        pos = (move || moves[0]).position(frame);
      }
      const age = click ? (frame - click.f0) / fps : Infinity;
      const press = 1 - ease(clamp(age / .10, 0, 1));
      const rebound = age < .21 ? Math.sin(Math.PI * clamp((age - .05) / .16, 0, 1)) ** 2 : 0;
      return {
        ...(pos || { x: 0, y: 0, angle: 0 }), visible: Boolean(pos && canDraw),
        scale: 1 - .19 * press + .075 * rebound, press,
        pulse: canDraw && age < .32 ? { x: click.point[0], y: click.point[1], t: age / .32 } : null
      };
    }

    function at(frame) {
      if (!Number.isFinite(frame)) throw new TypeError('A local frame number is required');
      frame = clamp(frame, 0, frames - 1);
      const cursor = cursorAt(frame);
      return { frame, camera: cameraAt(shots, frame, cursor, track, margin), cursor };
    }

    // Call after restoring the desktop transform. Both the click and arrow
    // use source coordinates. The arrow keeps its screen size through a zoom.
    function drawCursor(ctx, state) {
      const c = state.cursor;
      if (!canDraw || !c.visible) return;
      const tip = project(c.x, c.y, state);
      const s = size * c.scale;
      ctx.save();
      if (c.pulse) {
        const p = project(c.pulse.x, c.pulse.y, state);
        const u = c.pulse.t;
        ctx.save();
        ctx.globalAlpha *= .78 * (1 - u) ** 2;
        ctx.beginPath();
        ctx.arc(p.x, p.y, size * (.18 + .94 * (1 - (1 - u) ** 3)), 0, Math.PI * 2);
        ctx.strokeStyle = color;
        ctx.lineWidth = size * .068;
        ctx.stroke();
        ctx.restore();
      }
      ctx.translate(tip.x, tip.y);
      ctx.rotate(c.angle);
      ctx.scale(s, s);
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(.74, .60);
      ctx.lineTo(.46, .62);
      ctx.lineTo(.63, .92);
      ctx.lineTo(.46, 1);
      ctx.lineTo(.29, .69);
      ctx.lineTo(.08, .91);
      ctx.closePath();
      ctx.strokeStyle = 'rgba(0,0,0,.28)';
      ctx.lineWidth = .155;
      ctx.stroke();
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = .108;
      ctx.stroke();
      ctx.fillStyle = color;
      ctx.fill();
      ctx.restore();
    }
    return { at, drawCursor, applyCamera, project };
  }

  const api = { create };
  root.ScreenMotion = api;
  if (typeof module === 'object' && module.exports) module.exports = api;
})(globalThis);
