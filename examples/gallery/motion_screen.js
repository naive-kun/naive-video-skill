// Three screen studies. Each row below is a five-second, 30 fps example.
// Event frames are output of tools/screen_motion.py, including the title,
// approach and press events from examples/screen-motion/MOTION_PLAN.json.
(() => {
  'use strict';
  const tracks = [
    {"node_id": "R20", "start": 0, "end": 5, "fps": 30, "width": 640, "height": 360, "frames": 150, "mode": "illustration", "events": [
      {"id": "go", "kind": "move", "from": [110, 190], "to": [473, 110], "at": 12, "dur": 39, "arc": -56, "f0": 12, "f1": 51, "peak": 31},
      {"id": "tap", "kind": "click", "ref": "go", "offset": 3, "point": [473, 110], "target": [440, 78, 66, 64], "result": [295, 151, 212, 121], "approach": "go", "feedback": "show", "zoom": 1, "dur": 0, "f0": 54, "f1": 54, "peak": 54},
      {"id": "show", "kind": "feedback", "ref": "tap", "offset": 2, "dur": 71, "f0": 56, "f1": 127, "peak": 91},
      {"id": "clear", "kind": "move", "from": [473, 110], "to": [539, 174], "ref": "show", "edge": "start", "dur": 17, "arc": -14, "f0": 56, "f1": 73, "peak": 64}
    ]},
    {"node_id": "R21", "start": 0, "end": 5, "fps": 30, "width": 640, "height": 360, "frames": 150, "mode": "illustration", "events": [
      {"id": "go", "kind": "move", "from": [247, 241], "to": [527, 113], "at": 16, "dur": 34, "arc": -24, "f0": 16, "f1": 50, "peak": 33},
      {"id": "tap", "kind": "click", "ref": "go", "offset": 4, "point": [527, 113], "target": [449, 93, 113, 40], "result": [387, 144, 175, 108], "approach": "go", "feedback": "show", "zoom": 2.0, "dur": 0, "f0": 54, "f1": 54, "peak": 54},
      {"id": "show", "kind": "feedback", "ref": "tap", "offset": 3, "dur": 55, "f0": 57, "f1": 112, "peak": 84},
      {"id": "clear", "kind": "move", "from": [527, 113], "to": [570, 163], "ref": "show", "edge": "start", "dur": 17, "arc": -14, "f0": 57, "f1": 74, "peak": 65}
    ]},
    {"node_id": "short", "start": 0, "end": 5, "fps": 30, "width": 1080, "height": 648, "frames": 150, "mode": "illustration", "events": [
      {"id": "title", "kind": "type", "at": 13, "text": "团队例会纪要", "step": 5, "dur": 30, "f0": 13, "f1": 43, "peak": 28},
      {"id": "approach", "kind": "move", "ref": "title", "edge": "end", "offset": -4, "dur": 34, "from": [355, 420], "to": [891, 275], "arc": -69, "f0": 39, "f1": 73, "peak": 56},
      {"id": "press", "kind": "click", "ref": "approach", "edge": "end", "offset": 4, "point": [891, 275], "target": [846, 233, 92, 84], "result": [551, 329, 391, 248], "approach": "approach", "zoom": 1.55, "dur": 0, "f0": 77, "f1": 77, "peak": 77}
    ]},
    {"node_id": "long", "start": 0, "end": 5, "fps": 30, "width": 1080, "height": 648, "frames": 150, "mode": "illustration", "events": [
      {"id": "title", "kind": "type", "at": 13, "text": "团队例会纪要与下周的计划", "step": 5, "dur": 60, "f0": 13, "f1": 73, "peak": 43},
      {"id": "approach", "kind": "move", "ref": "title", "edge": "end", "offset": -4, "dur": 34, "from": [355, 420], "to": [891, 275], "arc": -69, "f0": 69, "f1": 103, "peak": 86},
      {"id": "press", "kind": "click", "ref": "approach", "edge": "end", "offset": 4, "point": [891, 275], "target": [846, 233, 92, 84], "result": [551, 329, 391, 248], "approach": "approach", "zoom": 1.55, "dur": 0, "f0": 107, "f1": 107, "peak": 107}
    ]},
  ];

  const library = globalThis.ScreenTrack.build({version: 1, tracks});
  const pointer = library.create('R20', {cursorSize: 37, color: '#163032'});
  const camera = library.create('R21', {cursorSize: 25, color: '#152742'});
  const before = library.create('short'), after = library.create('long');
  const unit = v => Math.min(1, Math.max(0, v));
  const ramp = (t, a, b) => unit((t-a)/(b-a));
  const smooth = (t, a, b) => {
    const u = ramp(t,a,b);
    return u*u*(3-2*u);
  };
  const ink = '#172a37', white = '#ffffff', mint = '#97f4c6';

  function paintScreen(c, id, progress) {
    const f = Math.min(149, unit(progress)*150);
    const scale = Math.abs(c.getTransform().a) || 1;
    const box = (x,y,w,h,r,col) => {
      c.beginPath();
      if (r) c.roundRect(x,y,w,h,r);
      else c.rect(x,y,w,h);
      c.fillStyle=col; c.fill();
    };
    const grad = (x,y,w,h,a,b) => {
      const g=c.createLinearGradient(x,y,x+w,y+h);
      g.addColorStop(0,a);g.addColorStop(1,b);return g;
    };
    const dot=(x,y,r,col)=>{
      c.beginPath();c.arc(x,y,r,0,2*Math.PI);c.fillStyle=col;c.fill();
    };
    const font='"PingFang SC","Microsoft YaHei","Noto Sans SC",sans-serif';
    function text(s,x,y,px,col=ink,weight=600,align='left'){
      c.fillStyle=col;c.font=weight+' '+px+'px '+font;c.textBaseline='middle';
      c.textAlign=align;c.fillText(s,x,y);
    }
    function stroke(pts,col,width=2){
      c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));
      c.strokeStyle=col;c.lineWidth=width;c.lineCap='round';c.lineJoin='round';c.stroke();
    }
    function raised(x,y,w,h,r,fill,depth=1){
      c.save();c.shadowColor='rgba(13,29,43,.22)';
      c.shadowBlur=scale*17*depth;c.shadowOffsetY=scale*7*depth;
      box(x,y,w,h,r,fill);c.restore();
    }
    function dots(x,y){
      ['#ff7c69','#ffc252','#39c891'].forEach((v,i)=>dot(x+i*16,y,5.2,v));
    }
    function folder(x,y,k){
      c.save();c.translate(x,y);c.scale(k,k);
      box(0,0,26,15,4,'#ee962b');box(0,6,64,38,5,'#ee962b');
      box(4,9,56,26,3,white);box(0,14,64,32,5,grad(0,14,5,32,'#ffd66c','#ffaf30'));c.restore();
    }
    function button(s,x,y,paint){
      const k = 1-.12*s.cursor.press + .035*Math.sin(ramp(f,55,62)*Math.PI);
      c.save();c.translate(x,y);c.scale(k,k);paint();c.restore();
    }
    function popup(s,x,y,paint) {
      const e=s.event('show'),k=ramp(f,e.f0-1,e.f0+9);
      const alpha=unit(k*2)*(1-smooth(f,e.f1+6,e.f1+18));
      if(!alpha)return;
      const d=k-1,open=1+2.35*d*d*d+1.35*d*d;
      c.save();c.globalAlpha*=alpha;c.translate(x,y);c.scale(.89+.11*open,.66+.34*open);c.translate(-x,-y);
      paint();c.restore();
    }
    function cursorStudy(ctx,s) {
      box(0,0,640,360,0,grad(0,0,490,360,'#1c5256','#0e242e'));
      raised(49,39,542,282,20,'#eff6f6');
      dots(79,63);
      text('项目文件',103,113,30);
      box(99,161,158,111,14,'#dbe9e9');folder(148,183,.93);
      text('设计稿',178,250,17,'#416566',600,'center');
      button(s,473,110,()=>{
        box(-33,-32,66,64,17,grad(0,-32,10,64,'#008778','#006459'));
        stroke([[-13,0],[13,0]],white,4);stroke([[0,-13],[0,13]],white,4);
      });
      // The dotted trail samples the actual path, including the turn of the tip.
      const fade = 1-smooth(f,52,67);
      for(let i=0;i<17 && fade>0;i++){
        const p=18+i*1.66;
        if(f<p)continue;
        const at=pointer.at(p).cursor;
        dot(at.x,at.y,1.9+1.6*smooth(f-p,15,0),'rgba(0,112,100,'+(.67*fade)+')');
      }
      popup(s,470,142,()=>{
        raised(295,151,212,121,15,white,.88);
        box(318,169,20,26,4,'#4284ee');
        stroke([[323,178],[332,178]],white);stroke([[323,184],[329,184]],white);
        text('新建文档',355,183,21);
        stroke([[314,211],[486,211]],'#e0e9ef',1.4);
        folder(315,230,.44);text('新建文件夹',355,241,21);
      });
    }
    function landscape(x,y,w,h){
      c.save();c.beginPath();c.roundRect(x,y,w,h,11);c.clip();
      c.translate(x,y);
      box(0,0,w,h,0,grad(0,0,0,h,'#616dfa','#f5c0b0'));
      dot(.65*w,.39*h,h*.24,'#ffe4a4');
      for (const [col,points] of [
        ['#7664be',[[0,.57],[.27,.36],[.71,.74],[.95,.48],[1,.5]]],
        ['#423d92',[[0,.8],[.38,.63],[.53,.67],[.87,.38],[1,.49]]],
        ['#29265d',[[0,.55],[.12,.59],[.58,.88],[1,.69]]]
      ]) {
        c.beginPath();c.moveTo(0,h);
        points.forEach(([u,v])=>c.lineTo(u*w,v*h));
        c.lineTo(w,h);c.closePath();c.fillStyle=col;c.fill();
      }
      c.restore();
    }
    function cameraStudy(ctx,s){
      box(0,0,640,360,0,grad(0,0,560,360,'#ecd5bc','#cc9e92'));
      raised(38,33,564,294,18,'#fffdf9');
      dots(66,58);
      text('视频工作台',80,108,23);
      landscape(80,144,264,148);
      box(385,93,44,40,11,'#ece8f9');
      stroke([[396,110],[407,101],[418,110]],'#5948ae',2.6);
      stroke([[407,102],[407,118]],'#5948ae',2.6);
      stroke([[396,117],[396,122],[418,122],[418,117]],'#5948ae',2.3);
      button(s,506,113,()=>{
        box(-57,-20,113,40,11,'#5847bc');
        text('导出',-32,1,18,white);
        stroke([[15,-3],[21,3],[27,-3]],white,2.6);
      });
      c.save();c.globalAlpha *= 1-smooth(f,53,56)+smooth(f,130,137);
      text('山间日落',387,181,21);
      text('1920 × 1080',387,216,15,'#6c7488');
      text('30 fps',387,243,15,'#6c7488');
      c.restore();
      popup(s,506,133,()=>{
        raised(387,144,175,108,12,white,.7);
        text('导出格式',405,166,13,'#6c7488');
        box(397,180,154,29,7,'#eeeafe');
        text('MP4',406,195,17,'#5943be',700);
        stroke([[527,194],[532,199],[541,189]],'#5943be',2.2);
        text('MOV',406,228,17,ink,600);
      });
    }
    function timingStudy(){
      const hue='#b4b1ff', peach='#ffca7a';
      box(0,0,640,360,0,grad(0,0,260,340,'#1b2837','#101726'));
      text('多写 6 个字',33,39,26,white,650);
      text('点击后移 1 秒',605,39,24,mint,650,'right');
      const x=frame=>37+frame*(563/150);
      for(const [i,shot] of [before,after].entries()){
        const s=shot.at(f), title=shot.event('title'), move=shot.event('approach'), hit=shot.event('press');
        const y=i?211:91;
        text(i?'改后':'原文',36,y,17,'#acc0cf');
        text(s.text('title')||'…',104,y,23,white,600);
        const state=f<hit.f0?(f<move.peak?'输入':'切近'):'点击';
        const col=f<hit.f0?(f<move.peak?mint:hue):peach;
        if(f>=move.peak) {
          box(461,y-18,143,35,10,col);
          text(state+'  F'+(f>=hit.f0?hit.f0:move.peak),532,y,18,'#192536',700,'center');
        }
        const a=y+30;
        box(37,a,563,37,8,'#304051');
        const bars=[[title.f0,move.peak,mint,'输入'],[move.peak,hit.f0,hue,'切近'],[hit.f0,hit.f0+23,peach,'点击']];
        for (const [start,end,color,name] of bars) {
          const w=x(end)-x(start)-3;
          c.save();c.globalAlpha*=.74+.26*smooth(f,start-3,start+1);
          box(x(start),a,w,37,7,color);
          text(name,x(start)+w/2,a+19,18,'#152332',700,'center');
          c.restore();
        }
      }
      const px=x(f);
      for(const y of [121,241]){
        stroke([[px,y-6],[px,y+42]],'#0b1426',5);
        stroke([[px,y-6],[px,y+42]],white,2.6);
        dot(px,y-6,4,white);
      }
      const a=x(before.event('press').f0),b=x(after.event('press').f0);
      const u=ramp(f,before.event('press').f0,after.event('press').f0);
      if(u>0){
        stroke([[a,305],[a,313],[a+(b-a)*u,313],[a+(b-a)*u,305]],peach,2.6);
        text('+'+Math.round(u*30)+' 帧',(a+b)/2,334,18,peach,650,'center');
      }
    }
    if(id==='R20')pointer.paint(c,f,cursorStudy);
    else if(id==='R21')camera.paint(c,f,cameraStudy);
    else if(id==='R22')timingStudy();
    else throw new RangeError('Invalid screen study ID');
  }
  window.paintScreen=paintScreen;
})();
