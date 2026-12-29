// Eight original tabletop and foreground studies, keyed to a five-second clock.
// The figures and objects are drawn here. All motion is a pure function of time.
(function (root) {
  'use strict';

  const navy = '#19243e', dark = '#101725', slate = '#475775', red = '#e64225';
  const cream = '#fffcf1', mint = '#52b593';
  const pi = Math.PI;
  const unit = x => Math.min(1, Math.max(0, x));
  const ramp = (t, a, b) => unit((t - a) / (b - a));
  function smooth(t, a, b) {
    const u = ramp(t, a, b);
    return u * u * (3 - 2 * u);
  }
  function spring(t, a, b) {
    const v = ramp(t, a, b) - 1;
    return 1 + v * v * (2.55 * v + 1.55);
  }

  function paintDesk(c, id, progress) {
    const t = unit(progress) * 5;
    const scale = Math.abs(c.getTransform().a) || 1;
    const ease = (a, b) => smooth(t, a, b);
    function at(x, y, k, rotation, fn, opacity = 1) {
      if (k <= 0 || opacity <= 0) return;
      c.save();
      try {
        c.translate(x, y);
        c.rotate(rotation);
        c.scale(k, k);
        c.globalAlpha *= unit(opacity);
        fn();
      } finally { c.restore(); }
    }
    function grad(x, y, w, h, ...colors) {
      const fill = c.createLinearGradient(x, y, x + w, y + h);
      colors.forEach((col, i) => fill.addColorStop(i / (colors.length - 1), col));
      return fill;
    }
    function glow(x, y, r, color) {
      const g = c.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, color);
      g.addColorStop(1, 'rgba(255,120,30,0)');
      rect(x - r, y - r, 2 * r, 2 * r, 0, g);
    }
    function shadow(fn, blur = 13, dx = 3, dy = 8, color = 'rgba(30,26,34,.28)') {
      c.save();
      c.shadowBlur = blur * scale;
      c.shadowOffsetX = dx * scale;
      c.shadowOffsetY = dy * scale;
      c.shadowColor = color;
      fn();
      c.restore();
    }
    function rect(x, y, w, h, r, paint) {
      c.beginPath();
      if (r) c.roundRect(x, y, w, h, r);
      else c.rect(x, y, w, h);
      c.fillStyle = paint;
      c.fill();
    }
    function dot(x, y, r, col) {
      c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, 2 * pi); c.fill();
    }
    function stroke(x, y, x1, y1, col, w = 1) {
      c.strokeStyle = col; c.lineWidth = w;
      c.beginPath(); c.moveTo(x, y); c.lineTo(x1, y1); c.stroke();
    }
    function label(str, x, y, size, color, width, weight = 800) {
      c.font = weight + ' ' + size + 'px "Helvetica Neue", "PingFang SC", "Microsoft YaHei", sans-serif';
      c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillStyle = color;
      c.fillText(str, x, y, width);
    }
    function relief(str, x, y, size, col, width) {
      const depth = Math.ceil(size / 26);
      c.save();
      c.fillStyle = col;
      c.font = '900 ' + size + 'px "PingFang SC", "Microsoft YaHei", sans-serif';
      c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineWidth = size * .032;
      const shade = col === red ? '#9e2a20' : '#0d1423';
      shadow(() => c.fillText(str, x, y + depth, width), 11, 3, 7);
      for (let j = depth; j >= 0; --j) {
        c.fillStyle = c.strokeStyle = j ? shade : col;
        c.strokeText(str, x + j * .52, y + j, width);
        c.fillText(str, x + j * .52, y + j, width);
      }
      c.restore();
    }
    function screw(x, y, r = 4) {
      dot(x, y + 1, r + 1, '#707683');
      dot(x, y, r, grad(x - r, y - r, r, r * 2, cream, '#acafae'));
      stroke(x - .55 * r, y + .41 * r, x + .55 * r, y - .41 * r, slate, 1.3);
    }
    function shell(x, y, w, h, r = 10, depth = 12) {
      shadow(() => rect(x, y + depth, w, h, r, dark), 15, 4, 10);
      rect(x, y + depth * .69, w, h, r, grad(x, y, w, 0, '#878882', '#cbc8be', '#8d9097'));
      rect(x, y + 3, w, h, r, '#b4b4ac');
      rect(x, y, w, h, r, grad(x, y, w * .2, h, '#fffffd', '#edece8', '#d1d1cd'));
      stroke(x + r, y + 1, x + w - r, y + 1, '#fff', 1.2);
    }
    function sheet(x, y, k, rot, flip = 1) {
      at(x, y, k, rot, () => {
        c.scale(1, flip);
        shadow(() => rect(-29, -37, 58, 74, 2, cream), 7, 2, 4);
        rect(-23, -29, 19, 6, 1, navy);
        rect(12, -29, 11, 6, 1, red);
        for (let i = 0; i < 5; i++) rect(-23, -16 + 6 * i, i % 2 ? 31 : 46, 2, 1, '#adb6bb');
        for (let j = 0; j < 9; j++) rect(-23 + j * 2.4, 20, j % 2 ? 1.5 : .8, 8, 0, slate);
        c.beginPath(); c.arc(13, 20, 9, 0, pi * 2);
        c.strokeStyle = red; c.lineWidth = 1.7; c.stroke();
        stroke(9, 18, 17, 18, red, 1.5); stroke(9, 22, 17, 22, red, 1.5);
      });
    }

    function desktop() {
      rect(0, 0, 640, 360, 0, grad(0, 0, 106, 385, '#e2dfd4', '#f9f7ef', '#e4e0d5'));
      for (let i = -1; i < 27; i++) {
        const col = i % 4 ? '#2b40560b' : '#2b405615';
        stroke(i * 25 + 12, 0, i * 25 + 12, 360, col, .75);
        if (i < 15) stroke(0, 25 * i + 5, 640, 25 * i + 5, col, .75);
      }
      at(105, 86, 1, 0, () => {
        c.strokeStyle = '#27355d24'; c.lineWidth = .9;
        for (const r of [49, 86, 91]) { c.beginPath(); c.arc(0, 0, r, 0, 2 * pi); c.stroke(); }
        c.beginPath();
        for (let i = 0; i < 96; i++) {
          c.rotate(pi / 48); c.moveTo(86, 0); c.lineTo(i % 6 ? 81 : 72, 0);
        }
        c.stroke();
      });
      at(573 + 12 * Math.sin(.85 * t), 66, 1, -.51, () => {
        for (const x of [-176, 15, 206]) {
          rect(x - 30, -365, 60, 760, 0, grad(x - 30, 0, 60, 0, '#25345400', '#25345423', '#25345400'));
        }
        rect(-590, -3, 1180, 80, 0, grad(0, -3, 0, 80, '#1b305300', '#1b30531d', '#1b305300'));
      });
      for (let i = 0; i < 50; i++) rect(439 + i * 4, 322, 1, i % 5 ? 4 : 9, 0, '#1524444a');
    }

    // A cut-paper bust and raised hands provide two separate occluding contours.
    function bust(x, y, k) {
      at(x, y, k, 0, () => {
        shadow(() => {
          c.beginPath(); c.moveTo(-166, 274);
          c.bezierCurveTo(-143, 182, -154, 155, -90, 134);
          c.lineTo(-36, 116); c.lineTo(36, 116); c.lineTo(90, 134);
          c.bezierCurveTo(154, 155, 143, 182, 166, 274);
          c.fillStyle = grad(-129, 105, 225, 95, '#535f74', navy, dark); c.fill();
        });
        dot(0, 125, 38, dark);
        rect(-28, 63, 56, 85, 24, grad(0, 82, 0, 64, '#aa6747', '#e7b48c'));
        for (let side of [-1, 1]) dot(61 * side, 41, 13, '#d4946a');
        rect(-65, -39, 130, 144, 56, grad(-56, 15, 115, 70, '#f9d6ad', '#edb389', '#c98055'));
        c.beginPath(); c.moveTo(-68, 35);
        c.bezierCurveTo(-81, -44, -48, -72, 8, -63);
        c.quadraticCurveTo(30, -72, 57, -53); c.lineTo(75, -58);
        c.quadraticCurveTo(74, -47, 58, -40);
        c.quadraticCurveTo(79, -16, 64, 29); c.lineTo(49, -13);
        c.bezierCurveTo(26, 3, -12, -2, -38, -14);
        c.quadraticCurveTo(-47, -10, -68, 35); c.fillStyle = dark; c.fill();
        for (const side of [-1, 1]) {
          dot(25 * side, 37, 5, navy);
          stroke(36 * side, 19, 19 * side, 18, navy, 4);
        }
        stroke(-13, 73, 12, 73, '#8e4e3e', 4);
        stroke(-10, 205, 60, 205, '#8191aa', 2);
        stroke(48, 184, 48, 203, red, 6);
      });
    }
    function palm(x, y, k, angle, side) {
      at(x, y, k, angle, () => {
        c.scale(side, 1);
        const skin = grad(-53, 0, 102, 23, '#daa37c', '#fcd3a8', '#e8a47a');
        shadow(() => rect(-31, 59, 61, 208, 10, navy), 7);
        rect(-24, 10, 48, 65, 17, skin);
        for (let i = 0; i < 4; i++) {
          const h = [69, 78, 66, 48][i];
          at(-28 + i * 18.5, -8, 1, (i - 1.2) * .095, () =>
            rect(-9, -h, 18, h + 26, 9, grad(-9, 0, 18, 0, '#da986a', '#fbd0a2', '#f0b387')));
        }
        rect(-38, -19, 76, 74, 29, skin);
        at(-19, 27, 1, -.83, () => rect(-11, -64, 23, 76, 11, '#f2bb8d'));
        rect(-30, 63, 60, 13, 4, cream); rect(-30, 73, 60, 6, 2, red);
      });
    }
    function separate() {
      const k = spring(t, .22, 1.05), move = ease(1.48, 2.57), end = ease(4.38, 5);
      const spread = 41 + 60 * k + 101 * move - 149 * end;
      for (const s of [-1, 1]) {
        at(320 + s * spread, 103 + 19 * (1 - k), .74 + .26 * k, 0, () =>
          relief(s < 0 ? '前' : '后', 0, 0, 143, navy, 145), 1 - end);
      }
      bust(320, 153 - k * 6 + 3 * Math.sin(2 * t), 1.05);
      const dist = 123 + 101 * move - 101 * end;
      for (const s of [-1, 1]) palm(320 + s * dist, 284 - move * 32 + end * 43, .85, s * .16, s);
    }
    function lift() {
      const k = spring(t, .5, 1.5), rise = ease(1.58, 2.67), end = ease(4.41, 5);
      const x = 284 + 145 * k + 16 * rise;
      at(x, 184 + 56 * (1 - k) - rise * 79 + 28 * end, .68 + k * .32, 0, () =>
        relief('人', 0, 0, 179, red, 190), 1 - end);
      bust(175 + 10 * k, 154 - rise * 7, 1.15);
      palm(358 + 80 * k, 336 - 135 * k + rise * 57 + end * 84, 1.06, .43, 1);
    }


    function counter() {
      const reveal = spring(t, .64, 1.54);
      at(320, 183 + (1 - reveal) * 47, .72 + .28 * reveal, 0, () => {
        shell(-205, -119, 410, 223, 26, 19);
        for (const side of [-1, 1]) {
          const x = side === 1 ? 199 : -232;
          rect(x, -34, 33, 71, 6, grad(x, -34, 0, 71, navy, slate, dark));
          for (let j = 0; j < 10; j++) rect(x, -30 + 6 * j, 32, 1.7, .8, '#ffffff35');
          rect(x + (side === 1 ? 28 : -1), -29, 6, 61, 2, red);
          screw(side * 181, -94); screw(side * 181, 81);
        }
        label('示例', 0, -95, 19, slate, 106);
        rect(-179, -74, 358, 143, 12, '#b3b4af');
        rect(-177, -72, 354, 139, 11, dark);
        const face = (x, value, upper) => {
          rect(x - 42, -65, 84, 126, 6, grad(0, -65, 0, 126, '#374461', navy, '#2b3551'));
          label(String(value), x, 2, 99, upper ? cream : '#e3e6ef', 77, 800);
        };
        for (let j = 0; j < 3; j++) {
          const x = -127 + j * 90, goal = [1, 2, 8][j];
          const count = [5, 7, 9][j], q = ease(1.44, 2.74 + j * .41) * count;
          const whole = Math.floor(q), v = q - whole;
          const current = (goal + 10 + whole - count) % 10;
          for (const half of [-1, 1]) {
            c.save();
            c.beginPath(); c.rect(x - 43, half < 0 ? -66 : -2, 86, 64); c.clip();
            face(x, half < 0 && v ? (current + 1) % 10 : current, half < 0);
            const f = Math.cos(pi * v);
            if (half * f < 0) {
              c.translate(0, -2); c.scale(1, Math.abs(f)); c.translate(0, 2);
              face(x, half < 0 ? current : (current + 1) % 10, half < 0);
              at(0, 0, 1, 0, () => rect(x - 42, -65, 84, 126, 5, dark), (1 - Math.abs(f)) * .57);
            }
            c.restore();
          }
          stroke(x - 42, -2, x + 42, -2, dark, 2.4);
          for (const s of [-1, 1]) rect(x + s * 38 - 2, -8, 5, 12, 2, '#949fb2');
        }
        rect(101, -65, 68, 126, 6, grad(0, -65, 0, 126, '#fa6045', red, '#bd2d1a'));
        label('份', 135, -1, 44, cream, 54);
        for (let j = 0; j < 16; j++) rect(-55 + j * 7, 82, 3, 11, 1.5, '#92989f');
      });
      for (let i = 0; i < 18; i++) {
        const side = i % 2 ? 1 : -1;
        const k = ramp(t, i * .033, i * .033 + 1.1);
        const x = 320 + side * (20 + (i * 43) % 132 + k * k * 378);
        const y = 186 + 72 * Math.sin(4.6 * i) - 123 * Math.sin(pi * k) + 98 * k;
        if (k < 1) sheet(x, y, 1.69 - k * .81, .61 * i + k * side * 2.7, .99 - .8 * Math.sin(pi * k));
      }
    }

    // Two runs of one set. Drive and brake use the same distance function.
    function station(x, warehouse) {
      at(x, 160, 1, 0, () => {
        shell(-73, 9, 146, 94, 11, 11);
        for (const s of [-1, 1]) screw(61 * s, 89, 3.2);
        shadow(() => rect(-54, -42, 108, 118, 4, grad(0, -46, 0, 120, '#ede9de', '#c8ccd3')), 8, 2, 5);
        if (warehouse) {
          c.beginPath();
          c.moveTo(-62, -42); c.lineTo(0, -85); c.lineTo(62, -42);
          c.lineTo(62, -30); c.lineTo(-62, -30); c.closePath();
          c.fillStyle = grad(0, -83, 0, 54, '#516084', navy); c.fill();
          rect(-14, -57, 28, 14, 2, red);
          rect(-38, -23, 76, 100, 2, dark);
          for (let j = 0; j < 4; j++)
            rect(-34, -20 + 10 * j, 68, 10, 2, grad(0, j * 10 - 20, 0, 10, '#e5e7ed', '#989ea7'));
          for (const x of [-31, 1]) {
            rect(x, 44, 29, 28, 2, '#ddaf6d');
            rect(x + 11, 44, 7, 11, 0, '#fff2cf');
            rect(x + 3, 61, 13, 6, 0, '#fff7df');
          }
        } else {
          rect(-46, -82, 22, 44, 2, navy);
          rect(-48, -85, 26, 7, 1, red);
          rect(-60, -55, 120, 14, 3, navy);
          for (let i = 0; i < 3; i++) {
            rect(-43 + 31 * i, -31, 25, 43, 2, grad(0, -32, 0, 44, navy, slate));
            stroke(-31 + 31 * i, -28, -31 + 31 * i, 10, '#c4c6c9', 2);
            stroke(-43 + 31 * i, -10, -18 + 31 * i, -10, '#c4c6c9', 2);
          }
          rect(-35, 23, 70, 54, 3, navy);
          rect(-26, 31, 52, 36, 1, slate);
          rect(-31, 46, 62, 10, 1, '#080c16');
          rect(-21, 16, 42, 4, 1, red);
        }
        label(warehouse ? '仓库' : '工作室', 0, 88, 19, navy, 86);
      });
    }
    function belt(brake) {
      const entering = ease(0, .74);
      const closed = brake ? spring(t, 1.19, 1.81) : 0;
      const speed = 107;
      // Each following paper brakes slightly later and leaves a gap in the queue.
      function travel(i) {
        const start = 1.49 + i * .14;
        const dt = ramp(t, start, start + .60);
        return speed * (brake && t > start ? start + .60 * (dt - .5 * dt * dt) : t);
      }
      const distance = travel(0);
      const zoom = brake ? ease(2.26, 3.64) : ease(1.8, 4.6);
      at(320 + 23 * (1 - entering) - 13 * zoom, 180, .92 + .08 * entering + .065 * zoom, 0, () => {
        c.translate(-320, -180);
        const gateX = 386;
        shell(118, 176, 405, 83, 8, 10);
        for (let i = 0; i < 23; i++) {
          const x = 126 + i * 17;
          rect(x, 179, 16, 72, 4, grad(x, 0, 16, 0, '#9296a2', '#fcfbf2', '#aaaab0', '#646877'));
          const a = distance / 7 + i * .2;
          if (Math.cos(a) > 0) stroke(x + 8 + Math.sin(a) * 6, 185, x + 8 + Math.sin(a) * 6, 245, '#111b3033', 2);
        }
        rect(121, 247, 397, 9, 3, navy);
        for (let i = 0; i < 12; i++) dot(150 + 31 * i, 251, 1.6, '#ccd0d6');
        c.save(); c.beginPath(); c.rect(140, 143, 365, 105); c.clip();
        for (let i = 0; i < 9; i++) {
          const x = 152 + travel(i) - i * 89;
          if (x > 101 && x < 536) sheet(x, 203, .98, -.04);
        }
        c.restore();
        station(95, false);
        station(545, true);
        if (brake) {
          at(gateX, 173, 1, 0, () => {
            rect(-13, -28, 26, 44, 5, navy);
            rect(-10, -41, 20, 15, 6, closed > .7 ? red : '#aab0b4');
            if (closed > .7) glow(0, -34, 24, '#ff5334cc');
            // Forward hinge, viewed from above. A lowered arm crosses the paper path.
            shadow(() => {
              const farY = -77 + 157 * closed;
              const x1 = -8, x2 = 8;
              stroke(0, 0, 0, farY, '#86241b', 20);
              stroke(0, 0, 0, farY, red, 16);
              for (let k = 0; k < 4; k++)
                stroke(x1, farY * (.18 + k * .24), x2, farY * (.18 + k * .24), cream, 6);
            }, 5, 3, 5);
            screw(0, 0, 6);
          });
        }
        const amount = brake ? ease(1.61, 2.15) : ease(.3, .92);
        at(305, 82 - 15 * (1 - amount), .91 + .09 * amount, 0, () =>
          relief(brake ? '等待复核' : '直接通过', 0, 0, 48, brake ? red : navy, 207), amount);
        for (let i = 0; i < 3; i++) {
          const x = 297 + 19 * i, y = 291;
          const col = brake && closed > .9 ? '#b6b7b2' : Math.floor(t * 5) % 3 === i ? red : slate;
          stroke(x, y - 6, x + 7, y, col, 3); stroke(x, y + 6, x + 7, y, col, 3);
        }
      });
    }

    function toggle() {
      const shift = smooth(t, 1.02, 2.06);
      const night = ease(2.39, 3.38);
      const pan = 1 - Math.cos(pi * t / 5);
      at(313 + 7 * pan, 178 - 8 * pan, .95 + .045 * pan, -.058 + .046 * pan, () => {
        shell(-227, -108, 454, 206, 21, 18);
        for (const x of [-201, 201]) for (const y of [-86, 78]) screw(x, y, 5);
        rect(-169, -8, 338, 43, 22, grad(0, -9, 0, 43, '#7b8389', '#f8f9f4'));
        rect(-165, -4, 330, 34, 18, grad(0, 0, 0, 28, '#050819', '#303b52'));
        for (let i = 0; i <= 38; i++) {
          const x = -143 + i * 7.5;
          stroke(x, 44, x, i % 5 ? 49 : 55, '#80909d', 1.6);
        }
        relief('手动', -103, -68, 32, navy, 90);
        relief('自动', 103, -68, 32, red, 90);
        for (const side of [-1, 1]) {
          dot(side * 148, 71, 7, '#616879');
          dot(side * 148, 70, 5, shift * side > -.5 && (side < 0 || shift > .5) ? (side === 1 ? red : mint) : '#131923');
        }
        const x = -139 + 278 * shift;
        at(x, 21, 1, 0, () => {
          shadow(() => dot(0, 0, 19, dark), 7);
          dot(0, -4, 17, grad(-17, 0, 34, 0, '#555869', cream, '#696d77'));
          rect(-7, -28, 14, 25, 3, grad(-7, 0, 14, 0, '#778899', cream, '#7f8188'));
          const ball = c.createRadialGradient(-13, -45, 1, -4, -36, 31);
          ball.addColorStop(0, '#fff6de'); ball.addColorStop(.2, '#fc7650');
          ball.addColorStop(.63, red); ball.addColorStop(1, '#8d1e15');
          shadow(() => dot(0, -31, 25, ball), 14, 15, 21, 'rgba(4,13,22,.32)');
        });
      });
      at(0, 0, 1, 0, () => {
        rect(0, 0, 640, 360, 0, grad(0, 0, 615, 360, '#0c1a45ca', '#19306977', '#031534b0'));
        glow(464, 233, 144, '#ff451890');
        glow(464, 233, 57, '#ff4523ae');
        at(313 + 7 * pan, 178 - 8 * pan, .95 + .045 * pan, -.058 + .046 * pan, () => {
          label('手动', -103, -68, 32, '#939fb6', 90, 900);
          label('自动', 103, -68, 32, '#fff1d0', 90, 900);
          dot(148, 70, 5, '#ffdfba');
        });
      }, night);
    }


    function printer() {
      const feed = ease(1.35, 3.86);
      const z = 1.06 - .16 * feed;
      at(320, 180, z, 0, () => {
        c.translate(-320, -158 - 67 * feed);
        shadow(() => rect(127, 141, 386, 92, 15, navy), 13, 3, 10);
        c.save(); c.beginPath(); c.rect(0, -15, 640, 188); c.clip();
        for (let j = 0; j < 3; j++) {
          const x = j - 1, k = ease(.34 + .21 * j, 1.54 + .21 * j);
          sheet(320 + 98 * x * (1 - .36 * k), 86 + x * x * 21 + 116 * k, 1.23 - .34 * k, x * .32 * (1 - k));
        }
        c.restore();
        const bottom = 181 + 199 * feed;
        if (bottom > 181) {
          c.save();
          c.beginPath(); c.rect(179, 182, 282, 215); c.clip();
          shadow(() => rect(192, 175, 256, bottom - 175, 3, cream));
          label('资料汇总', 320, bottom - 142, 23, navy, 206);
          rect(208, bottom - 122, 224, 14, 1, navy);
          for (let row = 0; row < 5; row++) {
            const y = bottom - 108 + row * 18;
            rect(208, y, 224, 17, 0, row % 2 ? '#f0eee6' : '#dee3e7');
            for (let col = 0; col < 3; col++) {
              rect(218 + 74 * col, y + 6, 24 + (row * 31 + col * 11) % 37, 5, 1,
                row === 2 && col === 1 ? red : slate);
            }
          }
          c.restore();
        }
        const roller = grad(0, 138, 0, 64, '#4a586a', '#dce4ec', '#fffdf6', '#a2aeb9', '#4c5462');
        rect(142, 138, 352, 66, 16, roller);
        for (let j = 0; j < 10; j++) {
          const x = 177 + j * 30;
          rect(x, 138, 14, 66, 0, grad(0, 138, 0, 66, dark, slate, navy, dark));
          const theta = 12 * feed + ease(0, 1.2) * 6 + j * .2;
          if (Math.cos(theta) > 0) stroke(x + 2, 171 + Math.sin(theta) * 29, x + 12, 171 + Math.sin(theta) * 29, '#eef8ff77', 2);
        }
        for (const x of [120, 469]) {
          shell(x, 125, 52, 91, 12, 9);
          screw(x + 26, 139);
          dot(x + 26, 174, 16, dark);
          dot(x + 26, 171, 13, red);
          at(x + 26, 171, 1, 9 * feed + 3 * ease(0, 1.2), () => stroke(3, 0, 10, 0, cream, 2));
        }
      });
    }

    function keyIcon(index, x, y) {
      c.save();
      c.strokeStyle = cream; c.lineWidth = 2.8;
      if (index === 0) {
        c.beginPath(); c.arc(x, y, 18, 0, 2 * pi); c.stroke();
        label('¥', x, y + 2, 24, cream, 23);
      } else if (index === 1) {
        c.beginPath(); c.moveTo(x - 20, y - 1); c.lineTo(x + 20, y - 16);
        c.lineTo(x + 9, y + 18); c.lineTo(x - 2, y + 7); c.closePath(); c.stroke();
        stroke(x - 2, y + 7, x + 20, y - 16, cream, 2.8);
      } else {
        c.beginPath(); c.moveTo(x - 14, y - 17); c.lineTo(x + 4, y - 17);
        c.lineTo(x + 14, y - 7); c.lineTo(x + 14, y + 18); c.lineTo(x - 14, y + 18); c.closePath(); c.stroke();
        stroke(x + 4, y - 17, x + 4, y - 7, cream, 2.8);
        stroke(x + 4, y - 7, x + 14, y - 7, cream, 2.8);
        for (const h of [0, 7]) stroke(x - 7, y + h, x + 7, y + h, cream, 2.8);
      }
      c.restore();
    }
    function keypad() {
      const wide = ease(2.59, 3.45);
      const focusX = 149 * (ease(.59, 1.07) + ease(1.53, 2.04) - 1);
      at(320, 183, 2.23 - 1.26 * wide, -.042 * (1 - wide), () => {
        c.translate(-focusX * (1 - wide), 39 * (1 - wide));
        shell(-248, -138, 496, 267, 21, 14);
        for (const x of [-222, 222]) {
          screw(x, -115, 5); screw(x, 106, 5);
        }
        for (let i = 0; i < 3; i++) {
          const p = i * .95 + .25;
          const press = Math.sin(pi * ramp(t, p, p + .42)) ** 2;
          const lit = ease(p + .12, p + .24);
          const x = 149 * (i - 1), y = -43 + press * 9;
          rect(x - 71, -104, 142, 138, 14, dark);
          rect(x - 68, y - 56, 136, 117, 12, '#10172c');
          shadow(() => rect(x - 67, y - 60, 134, 113, 11, grad(x, y - 60, 14, 111, '#344361', navy)), 5, 1, 3);
          stroke(x - 55, y - 58, x + 55, y - 58, '#97a7bf', 1.5);
          keyIcon(i, x, y - 26);
          const active = 1 - smooth(Math.abs(x - focusX), 67, 116);
          at(x, y + 16, 1, 0, () => label(['动钱', '发消息', '改文件'][i], 0, 0, 26, cream, 119), Math.max(active, wide));
          rect(x - 15, y + 35, 30, 4, 2, '#75809a');
          if (lit > 0) at(x, y + 37, 1, 0, () =>
            shadow(() => rect(-15, -2, 30, 4, 2, '#ffcb84'), 8, 0, 0, '#ff6f2d'), lit);
        }
        const press = Math.sin(pi * ramp(t, 3.75, 4.21)) ** 2;
        const y = 75 + 8 * press;
        rect(-143, 49, 286, 66, 12, navy);
        rect(-138, 53, 276, 58, 10, '#8c241c');
        shadow(() => rect(-138, y - 27, 276, 52, 10, grad(0, y - 27, 0, 52, '#ff7550', red)), 4, 1, 3);
        stroke(-127, y - 25, 127, y - 25, '#ffcfab', 1.8);
        at(0, y, 1, 0, () => label('自己确认', 0, 0, 30, cream, 187), smooth(wide, .55, .85));
        for (const side of [-1, 1]) {
          stroke(side * 91, y, side * 113, y, cream, 2);
          for (let j = 0; j < 5; j++) rect(side * (164 + j * 9), 68, 4, 23, 2, '#939aa0');
        }
      });
    }

    c.save();
    try {
      c.lineJoin = c.lineCap = 'round';
      desktop();
      switch (id) {
        case 'R12': separate(); break;
        case 'R13': counter(); break;
        case 'R14': belt(false); break;
        case 'R15': belt(true); break;
        case 'R16': toggle(); break;
        case 'R17': lift(); break;
        case 'R18': printer(); break;
        case 'R19': keypad(); break;
      }
    } finally {
      c.beginPath();
      c.restore();
    }
  }

  root.paintDesk = paintDesk;
})(window);
