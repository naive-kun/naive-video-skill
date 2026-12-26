// Five original, frame-seekable demonstrations. All positions are in a 640 × 360 viewport.
(() => {
  'use strict';
  const {sin, cos, PI, sqrt, exp} = Math;
  const TAU = 2 * PI, rad = PI / 180;
  const mix = (a,b,u) => a + (b-a)*u;
  const clamp = x => Math.max(0,Math.min(1,x));
  function step(x,a,b) {
    const u = clamp((x-a)/(b-a));
    return u*u*(3-2*u);
  }
  function stops(gradient, colors) {
    colors.forEach((color,i) => gradient.addColorStop(i/(colors.length-1),color));
    return gradient;
  }
  function rect(c,x,y,w,h,fill,r=0) {
    c.fillStyle = fill;
    if (!r) return c.fillRect(x,y,w,h);
    c.beginPath(); c.roundRect(x,y,w,h,r); c.fill();
  }
  function orb(c,x,y,r,fill) {
    c.beginPath(); c.arc(x,y,r,0,TAU); c.fillStyle=fill; c.fill();
  }
  function glow(c,x,y,r,colors) {
    orb(c,x,y,r,stops(c.createRadialGradient(x,y,0,x,y,r),colors));
  }
  function label(c,s,x,y,size,color,weight=700,align='center') {
    c.fillStyle=color;
    c.font=Math.round(weight/100)*100+' '+size+'px "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", system-ui, sans-serif';
    c.textAlign=align;c.textBaseline='middle';c.fillText(s,x,y);
  }
  function stroke(c,color,width=1) {
    c.lineWidth=width; c.strokeStyle=color; c.stroke();
  }
  // Seeded samples keep dust, stars and orbiting particles stable when scrubbing.
  let seed=31;
  const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  const dust = Array.from({length:340},()=>[random(),random(),random(),random()]);

  function spotlight(c,t) {
    const travel = step(t,.03,.58) - step(t,.84,1);
    const x=127+292*travel+12*sin(TAU*t), width=110+17*travel;
    rect(c,0,0,640,360,stops(c.createLinearGradient(0,0,0,360),['#0d1018','#272a31','#10121a']));
    glow(c,x,183,228,['#ffa75b42','#dd92561c','#f4984600']);
    c.save();
    c.transform(1,0,(x-282)/250,1,x,180);
    const cone=stops(c.createLinearGradient(-width,0,width,0),[
      '#ffdb8900','#ffe6ab44','#ffedb958','#ffedbd44','#ffdb8900']);
    c.beginPath();c.moveTo(-width*.45,-190);c.lineTo(width*.45,-190);
    c.lineTo(width*1.55,155);c.lineTo(-width*1.55,155);c.closePath();c.clip();
    rect(c,-190,-190,380,340,cone);
    c.restore();
    for (const [u,v,r,p] of dust) {
      const y=((v+t)%1)*330, px=u*640+10*sin(TAU*(p+t));
      const k=clamp(1-Math.abs(px-x-(y-180)*(x-282)/250)/width);
      if(k>.05)orb(c,px,y,.35+r,'rgba(255,242,186,'+k*.74+')');
    }
    c.save(); c.translate(x,278); c.scale(1,.15);
    glow(c,0,0,width*1.5,['#fff1bc88','#ffdb8e2d','#ffd98800']); c.restore();
    const ink=stops(c.createLinearGradient(x-width*1.18,0,x+width*1.18,0),[
      '#919094','#f2db98','#fffce3','#f2db98','#919094']);
    c.save();
    c.shadowColor='#15141170';c.shadowOffsetY=7;c.shadowBlur=16;
    label(c,'只看重点',320,179,107,ink,900);
    c.restore();
    c.save();
    c.beginPath();c.ellipse(x,177,width*.9,103,0,0,TAU);c.clip();
    c.shadowColor='#ffdb7080';c.shadowBlur=19;
    label(c,'只看重点',320,179,107,ink,900);
    c.restore();
  }

  function chart(c,t) {
    const values=[16,23,30,27,39,63,75,68,84,89];
    const h=step(t,.91,1);
    const points=values.map((v,i)=>{
      const start=.015+.06*i+(i>6?.12:0);
      const p=i===0?1:step(t,start,start+.14)*(1-h);
      return [79+i*54,276-v*1.91*p,p];
    });
    const current=points.reduce((n,p,i)=>p[2]>.975?i:n,0);
    const [px,py]=points[current];
    rect(c,0,0,640,360,'#f7f5e9');
    label(c,'新增记录',50,47,23,'#232d29',700,'left');
    label(c,'示例数据',586,46,17,'#55635c',500,'right');
    label(c,values[current].toString(),48,97,62,'#1b3029',800,'left');
    label(c,'条',138,110,21,'#566a5e',600,'left');
    for (let i=0;i<4;i++) {
      const y=276-25*i*1.91;
      rect(c,49,y,542,1,'#d7ddcd');
    }
    const pivot=step(t,.42,.47)*(1-step(t,.7,.76));
    points.forEach(([x,y,p],i)=>{
      if (p>0) {
        const bar=stops(c.createLinearGradient(0,y,0,277),i===5?
          ['#ff7147','#ff9961']:['#8bcc83','#c1e89d']);
        rect(c,x-15,y+1,30,276-y,bar,Math.min(6,p*7));
      }
      label(c,'0'.concat(i+1).slice(-2),x,302,15,i===current?'#112b1e':'#66726a',i===current?800:500);
    });
    label(c,'日',588,302,15,'#66726a',500,'left');
    c.beginPath();c.moveTo(points[0][0],points[0][1]);
    for(let i=1;i<points.length;i++){
      const [x,y,p]=points[i], [x0,y0]=points[i-1];
      if (p>0) c.lineTo(mix(x0,x,p),mix(y0,y,p));
    }
    c.lineJoin='round';stroke(c,'#254b3a',3);
    points.forEach(([x,y,p],i)=>{
      if(p>.55){orb(c,x,y,5.8,'#274538');orb(c,x,y,2.6,'#fff');}
    });
    const [bx,by]=points[5];
    if(pivot>0){
      c.save(); c.globalAlpha=pivot;
      const top=by-68+12*(1-pivot);
      rect(c,bx-74,top,148,40,'#20362f',10);
      label(c,'06 日 · 63 条',bx,top+20,19,'#f5f7ec',700);
      rect(c,bx-1,top+40,2,by-top-45,'#20362f');
      orb(c,bx,by,10,'#fff');orb(c,bx,by,7,'#f35832'); c.restore();
    } else orb(c,px,py,9,'#254b3a39');
  }

  // Original simplified coastline contours (longitude, latitude). Sample on a sphere
  // once, then reproject the visible hemisphere for each frame of the camera move.
  const shores=[
    [-9,37,-9,43,-2,43,-1,46,-5,48,2,51,8,54,9,57,11,56,11,54,15,54,20,55,22,58,28,60,23,60,24,65,19,62,17,58,12,56,11,59,6,58,5,62,10,64,16,69,26,71,32,70,40,69,42,66,34,66,40,64,46,67,59,69,67,69,68,73,77,71,86,74,101,77,111,74,122,73,131,71,138,72,145,72,155,71,161,69,174,70,183,66,176,64,171,60,164,60,163,56,157,51,156,55,160,61,151,59,142,59,137,55,140,50,141,47,134,42,130,42,129,36,127,34,125,38,124,41,121,40,123,37,119,36,122,32,121,28,118,24,111,21,109,18,108,21,106,20,109,14,105,9,103,12,100,14,100,8,104,2,102,1,98,8,98,15,94,16,92,21,89,22,83,17,80,14,78,8,75,12,72,19,68,23,66,25,59,25,56,27,52,27,49,30,48,29,51,25,55,25,57,26,60,22,58,18,51,15,44,13,40,19,35,28,33,30,35,36,29,36,26,39,28,41,24,41,24,37,22,36,20,40,15,44,12,45,15,42,18,40,16,38,12,41,9,44,5,43,3,42,0,40,-1,38,-5,36],
    [-17,15,-15,23,-10,27,-6,35,1,36,10,37,12,33,19,31,24,32,32,31,36,23,43,12,51,12,49,6,43,-1,40,-5,40,-13,35,-20,35,-25,27,-33,19,-35,15,-29,12,-19,13,-12,9,-4,9,4,6,5,1,5,-6,5,-10,6,-14,10],
    [-5,50,1,51,1,53,-2,55,-3,58,-6,58,-5,55,-3,53,-5,52],
    [-10,51,-6,52,-6,55,-9,54],[-24,64,-22,67,-14,66,-15,63],
    [43,-25,45,-17,49,-12,50,-17,47,-24],
    [130,32,131,34,136,35,139,38,141,41,142,38,139,35,135,34,131,31],
    [140,42,142,46,146,43,144,42],[120,22,121,25,122,25,121,22],
    [120,19,123,18,124,13,126,9,125,6,122,8,123,12,120,14],
    [95,6,105,-2,106,-6,101,-4],[105,-6,114,-7,115,-9,107,-8],
    [109,2,117,7,119,3,117,-3,114,-4,109,-1],
    [113,-22,118,-19,122,-18,126,-14,135,-12,139,-17,143,-10,147,-18,153,-26,150,-35,142,-39,136,-34,131,-32,116,-35],
    [79,9,81,9,82,6,80,6]
  ];
  const lakes=[
    [28,42,31,45,35,45,39,47,41,43,37,42,33,42],
    [47,46,50,47,53,45,51,42,54,39,53,37,49,38,49,42]
  ];
  function inside(poly,x,y){
    let hit=false;
    for(let i=0,j=poly.length-2;i<poly.length;j=i,i+=2) {
      if((poly[i+1]>y)!==(poly[j+1]>y) &&
         x<(poly[j]-poly[i])*(y-poly[i+1])/(poly[j+1]-poly[i+1])+poly[i]) hit=!hit;
    }
    return hit;
  }
  function sphere(lon,lat){
    return [cos(lat*rad)*sin(lon*rad),sin(lat*rad),cos(lat*rad)*cos(lon*rad)];
  }
  let land;
  function atlas(){
    const points=[];
    for(let lat=-39;lat<78;lat+=1.42){
      for(let lon=-25;lon<182;lon+=1.42/cos(lat*rad)){
        if(shores.some(p=>inside(p,lon,lat))&&!lakes.some(p=>inside(p,lon,lat))){
          points.push(sphere(lon,lat));
        }
      }
    }
    return points;
  }
  const departure=sphere(-9.14,38.72),arrival=sphere(121.47,31.23);
  const angle=Math.acos(departure.reduce((dot,v,i)=>dot+v*arrival[i],0));
  function globe(c,t){
    land ||= atlas();
    const p=step(t,.08,.76), turn=step(t,0,.84)-step(t,.86,1);
    const cx=320,cy=202,R=184+9*sin(turn*PI);
    const a=(34+43*turn)*rad,b=(34+4*sin(turn*PI))*rad;
    const ca=cos(a),sa=sin(a),cb=cos(b),sb=sin(b);
    function project([x,y,z],r=R){
      const q=x*sa+z*ca;
      return [cx+r*(x*ca-z*sa),cy-r*(y*cb-q*sb),y*sb+q*cb];
    }
    function flight(u){
      const s=sin((1-u)*angle)/sin(angle),e=sin(u*angle)/sin(angle);
      return project(departure.map((v,i)=>s*v+e*arrival[i]),R*(1+.31*sin(PI*u)));
    }
    rect(c,0,0,640,360,'#060f20');
    for (const [u,v,r] of dust) rect(c,u*640,v*360,1.5*r,1.5*r,'#abcaff99');
    glow(c,cx,cy,R*1.39,['#427aff','#296ff4','#2356be8a','#165cdb00']);
    c.save();c.beginPath();c.arc(cx,cy,R,0,TAU);c.clip();
    rect(c,0,0,640,360,stops(c.createRadialGradient(249,106,20,320,202,R),['#2963a8','#153f76','#0c244f','#041127']));
    c.beginPath();
    for(let i=0;i<33;i++){
      let prev=false;
      for(let j=0;j<=90;j++){
        const point=i<17?sphere(j*4-180,10*i-80):sphere((i-17)*22.5,j*2-90);
        const [x,y,z]=project(point);
        if(z>=0){if(prev)c.lineTo(x,y);else c.moveTo(x,y);}
        prev=z>=0;
      }
    }
    stroke(c,'#d4e8ff25',.85);
    c.fillStyle='#a8e0f6';
    for(const v of land){
      const [x,y,z]=project(v);
      if(z<=0)continue;
      const w=1.4+1.86*z;
      c.fillRect(x-w/2,y-w/2,w,w);
    }
    rect(c,0,0,640,360,stops(c.createLinearGradient(163,61,416,344),['#6dbdff12','#06215b1a','#020c2bc2']));
    orb(c,cx,cy,R,stops(c.createRadialGradient(cx,cy,R*.91,cx,cy,R),['#a1edff00','#6dc1fa16','#c8f3ffac']));
    c.restore();
    c.save();c.globalAlpha=1-step(t,.865,.99);
    c.beginPath();
    for(let i=0;i<=80;i++)c.lineTo(...flight(i/80).slice(0,2));
    c.setLineDash([3,5]);stroke(c,'#dceeff88',1.5);c.setLineDash([]);
    c.beginPath();
    for(let i=0;i<=80;i++)c.lineTo(...flight(p*i/80).slice(0,2));
    c.shadowBlur=9; c.shadowColor='#faa02f';stroke(c,'#ffce66',3);
    c.shadowBlur=0;
    const [x,y]=flight(p);
    glow(c,x,y,19,['#fffbbc','#ffae4485','#ef803000']);orb(c,x,y,4.2,'white');
    c.restore();
    ['里斯本','上海'].forEach((s,i)=>{
      const [x,y]=flight(i);
      const w=30+s.length*21;
      const emphasis=i?p:1-p;
      orb(c,x,y,10+emphasis*5,'#fbc55a55');orb(c,x,y,6,'#fcfffb');orb(c,x,y,3.9,'#fd8936');
      rect(c,x-w/2,y+18,w,36,'#061632e8',18);
      label(c,s,x,y+36,21,emphasis>.45?'#ffdf81':'#f2f7ff');
    });
  }

  const flecks=Array.from({length:1850},(_,i)=>[i*TAU/1850,TAU*random(),random(),random()]);
  function resonance(c,t){
    // Audio cues at .10, .25, .40, .55, .70 and .85. Decay tails wrap across the seam.
    const phase=t*TAU;
    let pulse=0;
    for(let i=0;i<6;i++){
      const age=(t-.1-.15*i+1+1e-9)%1;
      pulse+=exp(-age*21)*(.87+.13*cos(i*2));
    }
    rect(c,0,0,640,360,'#100c20');
    glow(c,267,154,266,['#462884','#271749be','#23174300']);
    glow(c,404,218,187,['#bc488654','#7d266633','#1e133100']);
    c.save();c.globalCompositeOperation='lighter';
    for(const [u,v,r] of dust) rect(c,u*640,v*360,r*1.6,r*1.6,'#e7c5ff45');
    const spin=phase, yaw=.45*sin(phase), cy=cos(yaw),sy=sin(yaw);
    const colors=['#8757ffa0','#ad84ffa0','#e68dffc0','#ffbdcfdb','#ffe7dce8'];
    // A moving, twisting tube with a dense central strand and beat-driven scatter.
    for(const [a,b,u,v] of flecks) {
      const q=b+2*spin+a*4;
      const r=128+24*sin(a*3+phase)+pulse*11;
      const spread=(8+38*u*u+40*v*pulse)*(.69+.28*cos(5*a+phase));
      const x=(r+cos(q)*spread)*cos(a);
      const y=(r+cos(q)*spread)*sin(a);
      const z=40*sin(3*a-phase*2)+24*cos(2*a+phase)+spread*sin(q);
      const xx=x*cy-z*sy,zz=x*sy+z*cy;
      const yy=.47*y-.88*zz,depth=.88*y+.47*zz;
      const scale=520/(550-depth),k=clamp(.53+depth/365+.1*sin(q)+.09*pulse);
      const size=(.62+1.85*k+.3*pulse)*scale;
      const px=320+1.32*xx*scale,py=180+yy*scale;
      rect(c,px,py,size,size,colors[Math.min(4,Math.floor(k*5))]);
      if(v>.97) rect(c,px-size,py-size,3*size,3*size,'#f39bff36');
    }
    c.restore();
  }

  function print(c,x,y,k,t){
    c.save();c.translate(x,y);c.scale(k,k);
    rect(c,-115,-145,230,290,'#fff0c9');
    c.beginPath(); c.rect(-105,-135,210,270); c.clip();
    rect(c,-105,-135,210,270,stops(c.createLinearGradient(0,-135,0,72),['#ff8050','#ffc485','#fee9ac']));
    orb(c,42,2,40,'#fff3cc');
    label(c,'山 海 之 间',0,-86,30,'#2a3541',800);
    label(c,'S U M M E R    T R I P',0,-55,11,'#523834',600);
    ['#e89054','#bc6350','#4a6877','#284354'].forEach((color,i)=>{
      c.beginPath();c.moveTo(-106,140);
      for(let xx=-106;xx<=106;xx+=2){
        const u=xx*.04+i*5+.11*i*sin(t*TAU);
        c.lineTo(xx,14+15*i+19*cos(u*.7)+6*sin(u*2.1)+1.8*sin(u*5));
      }
      c.lineTo(106,140);c.closePath();c.fillStyle=color;c.fill();
    });
    rect(c,-106,70,212,68,stops(c.createLinearGradient(0,70,0,137),['#638591','#183b51']));
    for(const [u,v,r] of dust.slice(0,110)){
      const xx=42+(.5-u)*(22+v*96)+5*sin(t*TAU+u*8);
      rect(c,xx,72+v*63,3+r*14,1.2,'#ffdfa28a');
    }
    c.restore();
  }
  function poster(c,t){
    rect(c,0,0,640,360,'#ffe7ca');
    for(let i=0;i<3;i++) {
      const y=160+i*65;
      c.beginPath(); c.moveTo(0,y);
      c.bezierCurveTo(210,y-140+60*sin(TAU*t),340,y+185,640,y-78);
      c.lineTo(640,360); c.lineTo(0,360); c.closePath();
      c.fillStyle=['#ffd094','#ffad6f','#ff8153'][i];c.fill();
    }
    const open=step(t,.07,.225), done=step(t,.54,.71);
    const mode=open-done;
    if(mode<1) {
      const k=1-mode*.5+.025*sin(t*TAU);
      for(const side of [-1,1]){
        c.save();
        c.translate(320+side*(233+mode*180),207+mode*130);
        c.rotate(.18*side);
        c.globalAlpha=.47;
        print(c,0,0,k*.8,t);c.restore();
      }
      c.save();
      c.translate(320,180+mode*335*(done>0?1:-1));
      c.rotate((1-done)*(-.21*open)+.02*sin(TAU*t));
      c.fillStyle='#24130331';c.shadowBlur=24;c.shadowOffsetY=14;c.shadowColor='#7d341958';
      c.fillRect(-115*k,-145*k,230*k,290*k); c.shadowBlur=0;c.shadowOffsetY=0;
      print(c,0,0,k,t); c.restore();
    }
    if(mode>0) {
      c.save(); c.globalAlpha=mode;
      c.translate(320,180+215*(1-open)-208*done);
      rect(c,-236,-61,472,132,'#69201219',30);
      rect(c,-236,-72,472,132,'#fffaf1',30);
      const phrase='做一张夏日旅行海报';
      const text=phrase.slice(0,Math.floor(step(t,.12,.33)*phrase.length));
      label(c,text,-202,-10,31,'#30281f',700,'left');
      if(t<.39)rect(c,-198+c.measureText(text).width,-28,2.8,35,'#f26835');
      const tap=step(t,.325,.367)-step(t,.367,.41);
      orb(c,163,-7,35-5*tap,'#24231e');
      c.beginPath(); c.moveTo(163,6); c.lineTo(163,-20); c.moveTo(151,-8);
      c.lineTo(163,-20); c.lineTo(175,-8); stroke(c,'#fff6de',3.5);
      rect(c,-191,31,378*step(t,.37,.55),5,'#fa703e',2.5);
      c.restore();
    }
  }
  const scenes={V01:spotlight,V02:chart,V03:globe,V04:resonance,V05:poster};
  window.paintVibe=function(ctx,id,t){scenes[id]?.(ctx,clamp(t));};
})();
