// Original product-motion studies. All geometry is in a 640 × 360 view.
(() => {
  'use strict';
  const tau = 2 * Math.PI;
  const clamp = n => Math.min(1, Math.max(0, n));
  const linear = (n, a, b) => clamp((n - a) / (b - a));
  const smooth = (n, a, b) => {
    const v = linear(n, a, b);
    return v * v * (3 - 2 * v);
  };
  const ease = (n, a, b) => 1 - (1 - linear(n, a, b)) ** 3;
  const mix = (a, b, k) => a + (b - a) * k;
  const pulse = (t, a) => smooth(t, a - .022, a) - ease(t, a, a + .047);
  const ink = '#1c2024';
  function fill(c, color) {
    c.fillStyle = color;
    c.fill();
  }
  function stops(g, colors) {
    colors.forEach((col, i) => g.addColorStop(i / (colors.length - 1), col));
    return g;
  }
  function ramp(c, x, y, u, v, ...colors) {
    return stops(c.createLinearGradient(x, y, u, v), colors);
  }
  function glow(c, x, y, r, ...colors) {
    return stops(c.createRadialGradient(x, y, 0, x, y, r), colors);
  }
  function box(c, x, y, w, h, r, color) {
    c.beginPath();
    c.roundRect(x, y, w, h, r);
    fill(c, color);
  }
  function dot(c, x, y, r, color) {
    c.beginPath();
    c.arc(x, y, r, 0, tau);
    fill(c, color);
  }
  function line(c, color, width, ...pts) {
    c.beginPath();
    c.moveTo(pts[0], pts[1]);
    for (let i = 2; i < pts.length; i += 2) c.lineTo(pts[i], pts[i + 1]);
    c.lineWidth = width;
    c.strokeStyle = color;
    c.stroke();
  }
  function label(c, text, x, y, size, col, weight = 600, align = 'center') {
    c.font = Math.round(weight/100)*100 + ' ' + size + 'px -apple-system, "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif';
    c.textAlign = align;
    c.textBaseline = 'middle';
    c.fillStyle = col;
    c.fillText(text, x, y);
  }
  function pivot(c, x, y, s) {
    c.translate(x, y);
    c.scale(s, s);
    c.translate(-x, -y);
  }
  function floating(c, x, y, w, h, r, col) {
    c.save();
    c.shadowColor = 'rgba(20,18,38,0.19)';
    c.shadowBlur = 19;
    c.shadowOffsetY = 9;
    box(c, x, y, w, h, r, col);
    c.restore();
  }
  function cursor(c, x, y, press) {
    c.save();
    c.translate(x, y);
    const s = 1 - press * .2;
    c.scale(s, s);
    c.shadowColor = '#191d2640';
    c.shadowBlur = 7;
    c.shadowOffsetY = 4;
    line(c, 'white', 4, 0, 0, 12, 39, 18, 23, 35, 19, 0, 0);
    fill(c, ink);
    c.restore();
  }
  function selection(c, x, y, w, h, col) {
    c.lineWidth = 2;
    c.strokeStyle = col;
    c.strokeRect(x, y, w, h);
    for (const px of [x, x + w]) for (const py of [y, y + h]) {
      box(c, px - 4, py - 4, 8, 8, 1, '#fff');
      c.strokeRect(px - 4, py - 4, 8, 8);
    }
  }

  function share(c, t) {
    const chosen = ease(t, .26, .3) - smooth(t, .93, .995);
    const menu = ease(t, .5, .58) - smooth(t, .73, .785);
    const copied = ease(t, .778, .83) - smooth(t, .93, .995);
    const p = pulse(t, .26) + pulse(t, .50) + pulse(t, .72);
    box(c, 0, 0, 640, 360, 0, ramp(c, 0, 0, 570, 410, '#e3dcfa', '#c4cef5', '#9184ec'));
    c.save();
    pivot(c, 370, 176, 1 + .06 * chosen);
    floating(c, 64, 47, 512, 262, 23, '#fbfbff');
    label(c, '我的设计', 94, 89, 25, ink, 700, 'left');
    c.save();
    pivot(c, 484, 88, 1 - .065 * pulse(t, .5));
    box(c, 423, 65, 122, 46, 23, chosen ? '#5642d7' : ink);
    line(c, 'white', 2.7, 448, 88, 448, 97, 466, 97, 466, 88);
    line(c, 'white', 2.7, 457, 90, 457, 76, 452, 81);
    line(c, 'white', 2.7, 457, 76, 462, 81);
    label(c, '分享', 503, 89, 21, 'white');
    c.restore();
    c.save();
    pivot(c, 201, 207, 1 - .045 * pulse(t, .26));
    box(c, 97, 132, 206, 146, 10, ramp(c, 90, 132, 313, 279, '#35236e', '#8757f8', '#fe99d7'));
    c.save();
    c.translate(200, 205);
    c.rotate(.22 + .45 * chosen);
    for (let i = 0; i < 15; i++) {
      c.rotate(tau / 15);
      box(c, -5, -62, 10, 39, 5, '#fff9df');
    }
    c.restore();
    c.globalAlpha = chosen;
    selection(c, 90, 125, 220, 160, '#6949ea');
    c.restore();
    label(c, '春日海报', 341, 159, 25, ink, 700, 'left');
    label(c, '设计稿  /  横版', 341, 198, 17, '#6c6b7e', 500, 'left');
    for (let i = 0; i < 3; i++) {
      dot(c, 356 + 31 * i, 247, 20, 'white');
      dot(c, 356 + 31 * i, 247, 17, ['#674cdc','#fe99d7','#ffcf68'][i]);
    }
    if (menu > 0) {
      c.save();
      c.globalAlpha = menu;
      pivot(c, 485, 111, .83 + .17 * menu);
      floating(c, 304, 118, 242, 140, 16, 'white');
      label(c, '分享此设计', 326, 154, 21, ink, 650, 'left');
      pivot(c, 425, 211, 1 - .07 * pulse(t, .72));
      box(c, 320, 185, 210, 52, 12, '#eae6ff');
      box(c, 355, 198, 17, 21, 4, '#6650d4');
      box(c, 360, 202, 21, 25, 5, '#eae6ff');
      box(c, 362, 204, 17, 21, 4, '#6650d4');
      label(c, '复制链接', 442, 212, 22, '#4938a3', 650);
      c.restore();
    }
    if (copied > 0) {
      c.save();
      c.globalAlpha = copied;
      c.translate(0, 17 * (1 - copied));
      floating(c, 206, 240, 228, 61, 31, ink);
      dot(c, 246, 270, 16, '#c6f86b');
      line(c, ink, 3, 239, 270, 244, 275, 253, 265);
      label(c, '链接已复制', 333, 271, 23, '#fff');
      c.restore();
    }
    const a = smooth(t, .04, .247), b = smooth(t, .30, .49), d = smooth(t, .54, .71);
    const e = smooth(t, .77, .97);
    cursor(c, 122 + 101*a + 264*b - 60*d - 305*e,
      257 - 50*a - 114*b + 127*d + 37*e - 28*Math.sin(b*Math.PI), p);
    c.restore();
  }

  // A single continuous sunrise, first inside the editor and then full bleed.
  function coast(c, t) {
    const x = 323 + Math.sin(t * tau) * 7;
    const y = 155 - 53 * smooth(t, .01, .82);
    box(c, 0, 0, 640, 360, 0, ramp(c, 0, 0, 0, 201, '#5f6798', '#ed8880', '#ffc483', '#ffe3b5'));
    dot(c, x, y, 162, glow(c, x, y, 162, '#ffeea9', '#ffce7177', '#ffb45a00'));
    dot(c, x, y, 44, '#ffffd2');
    box(c, 0, 201, 640, 159, 0, ramp(c, 0, 201, 0, 360, '#ffb58c', '#b0788a', '#44395e'));
    for (let i = 0; i < 58; i++) {
      const depth = (i / 58) ** 1.7, w = 18 + 48 * Math.sin(i * 5.2) ** 2;
      const shift = Math.sin(i*6.89 + tau*t*3) * (8 + depth * 34);
      box(c, x + shift - w/2, 202 + depth*158, w, 1 + depth * 2, .7, '#ffeec799');
    }
    for (const side of [1, -1]) {
      c.save();
      if (side < 0) { c.translate(640, 0); c.scale(-1, 1); }
      for (let j = 0; j < 3; j++) {
        const base = 202 + j * 12, width = 296 - j * 68 - side * 24;
        c.beginPath();
        c.moveTo(0, base);
        for (let i = 0; i <= 60; i++) {
          const h = 68 + Math.sin(i*.19 + j*3 + side)*27 + Math.sin(i*.53)*8 + Math.cos(i*3.7)*2;
          c.lineTo(i/60 * width, base - h * (1 - i/60) ** .88);
        }
        c.closePath();
        fill(c, ['#c87878','#884f67','#463758'][j]);
      }
      c.restore();
    }
    for (let i = 0; i < 3; i++) {
      const u = 46 + t*527 - i*24, v = 98 - 47*t + (i===1 ? 10 : -4);
      const wing = 2 + Math.sin(t*tau*6 - i*.35)*3;
      line(c, '#483653', 1.9, u-8, v-wing, u, v, u+8, v-wing);
    }
  }
  function reveal(c,t) {
    box(c,0,0,640,360,0,ramp(c,0,0,610,350,'#32293f','#16161e'));
    if (t < .47) {
      c.save();
      pivot(c,320,168,1 + .22 * linear(t,.377,.47) ** 3);
      floating(c,77,22,486,316,19,'#fffaf2');
      for(let i=0;i<3;i++)dot(c,102+15*i,42,4.2,['#ee815f','#f9be4c','#7bc898'][i]);
      label(c,'动效工作台',320,42,17,ink,650);
      c.save();
      c.translate(122,58);
      c.scale(396/640,396/640);
      c.beginPath();c.roundRect(0,0,640,360,10);c.clip();
      coast(c,t);
      c.restore();
      const words = '让海上的太阳缓缓升起'.slice(0,4+Math.floor(6*linear(t,0,.26)));
      label(c,words,121,308,21,ink,600,'left');
      box(c,124+21*words.length,295,2,24,1,'#ed6447');
      box(c,417,288,100,38,19,t < .36 ? ink : '#e85842');
      label(c,'生成 ↗',467,308,17,'white');
      cursor(c,378+104*smooth(t,.16,.35),341-31*smooth(t,.16,.35),pulse(t,.36));
      c.restore();
    } else {
      c.save();
      pivot(c,320,165,1 + .28 * ease(t,.47,.6) + .07 * smooth(t,.58,.98));
      coast(c,t);
      c.restore();
    }
  }

  function tint(c,t) {
    const colors = ['#705bea','#f26049','#219e80','#246ce3'];
    const y = 174 - 49 * (ease(t,.12,.25) - smooth(t,.9,.995));
    const a = smooth(t,.296,.401), b = smooth(t,.48,.584), d = smooth(t,.66,.762);
    const chosen = t < .401 ? 0 : t < .584 ? 1 : t < .762 ? 2 : 3;
    const panel = ease(t,.12,.25) - smooth(t,.9,.995);
    const col = colors[t > .965 ? 0 : chosen];
    box(c,0,0,640,360,0,'#ebece7');
    dot(c,320,y,156,glow(c,320,y,156,col+'5a',col+'00'));
    c.save();
    c.translate(320,y);
    c.rotate(t * tau/16);
    for(let i=0;i<16;i++){
      c.rotate(tau/16);
      c.beginPath();
      c.moveTo(0,-30);
      c.bezierCurveTo(44,-24,105,-49,101,-9);
      c.bezierCurveTo(93,23,36,25,0,-30);
      fill(c,ramp(c,30,-29,42,19,'#ffffff',col,col,'#221839'));
    }
    c.restore();
    c.save();
    c.globalAlpha = smooth(t,.055,.12) - smooth(t,.88,.99);
    selection(c,208,y-110,224,220,'#555b66');
    c.restore();
    if (panel > 0) {
      c.save();
      c.translate(0,105*(1-panel));
      floating(c,124,257,392,75,22,'white');
      label(c,'填充',180,295,23,ink);
      line(c,'#d0d1d6',1,221,274,221,315);
      colors.forEach((tone,i)=>{
        const x = 264+i*67;
        if (i===chosen) {
          dot(c,x,295,27,tone);
          dot(c,x,295,24,'white');
        }
        dot(c,x,295,20,tone);
        if(i===chosen)line(c,'white',3,256+i*67,295,262+i*67,301,273+i*67,289);
      });
      c.restore();
    }
    const exit = smooth(t,.826,.978);
    const x = mix(408,267,smooth(t,.1,.27)) + 67*(a+b+d);
    cursor(c,mix(x,408,exit),mix(190,299,panel),pulse(t,.401)+pulse(t,.584)+pulse(t,.762));
  }

  function compare(c,t) {
    const stage = Math.min(2,Math.floor(t/.33));
    const local = t - stage*.33, p = pulse(local,.14);
    const spread = ease(local,.138,.317);
    box(c,0,0,640,360,0,glow(c,320,147,360,'#454a50','#21252a','#0c1013'));
    c.save();
    c.translate(320,148);
    c.scale(1,.59);
    for(let i=0;i<3;i++){
      const u=clamp(spread*1.24-i*.12);
      c.globalAlpha=.67*(1-u)*smooth(u,0,.08);
      c.beginPath();c.arc(0,0,116+u*204,0,tau);
      c.strokeStyle='#d7ff76';c.lineWidth=4-3*u;c.stroke();
    }
    c.restore();
    // Moulded key: a bevel, deep well, stem and cap share a single strike.
    floating(c,210,74,220,174,39,'#14181c');
    box(c,210,62,220,172,39,ramp(c,210,63,400,230,'#838b93','#434b54','#656a6f'));
    box(c,219,70,202,156,32,'#0c1015');
    c.save();
    c.translate(0,27*p);
    box(c,228,69,184,145,27,ramp(c,228,0,412,0,'#6f892e','#b7d04f','#7d9436'));
    box(c,228,49,184,128,29,ramp(c,236,45,406,179,'#f3ffb9','#daff70','#a5d438'));
    box(c,233,53,174,120,24,ramp(c,310,53,310,173,'#d2ef66','#dfff82'));
    line(c,'#354221',10,357,90,357,120,283,120);
    line(c,'#354221',10,304,99,283,120,304,141);
    c.restore();
    ['原声','加音效','再加音乐'].forEach((text,i)=>{
      const x=158+i*162;
      if (stage===i) box(c,x-72,275,144,49,25,'#daff77');
      label(c,text,x,301,22,stage===i ? ink : '#bbc1c6',650);
    });
  }

  const scenes = {H01:share,H02:reveal,H03:tint,H04:compare};
  window.paintLaunch = function(ctx,id,t){
    ctx.lineJoin='round';
    ctx.lineCap='round';
    scenes[id]?.(ctx,t);
  };
})();
