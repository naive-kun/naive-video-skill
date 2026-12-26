// Independent motion studies. 640 × 360 scene, no media assets or wall clock.
window.paintB = function paintB(c, i, t) {
  const N='#102339', D='#25435e', W='#f8f6ee', L='#cbf952', A='#ff6849', C='#59dcda', G='#9db4ba';
  const pal=[L,A,C,W], col=j=>pal[(j%4+4)%4], tau=2*Math.PI, {sin,cos,abs,floor}=Math;
  const sat=x=>Math.max(0,Math.min(1,x)), frac=x=>x-floor(x), hash=x=>frac(sin(x*83.2+1.4)*4213.763);
  const ease=x=>(x=sat(x),x*x*(3-2*x)), at=(a,b,z=t)=>ease((z-a)/(b-a));
  const pop=(a,b,z=t)=>{const x=sat((z-a)/(b-a))-1;return 1+2.55*x*x*x+1.55*x*x};
  const loop=(n=1)=>frac(n*t), wave=sin(t*tau), drift=cos(t*tau);
  const each=(n,f)=>{for(let j=0;j<n;j++)f(j)};
  function pose(x,y,r=0,s=1,h=s){c.save();c.translate(x,y);c.rotate(r);c.scale(s,h)}
  const end=()=>c.restore();
  function paint(f,st,l=2){if(f){c.fillStyle=f;c.fill()}if(st){c.lineWidth=l;c.strokeStyle=st;c.stroke()}}
  function path(x,y,w,h,r=0){c.beginPath();if(r)c.roundRect(x,y,w,h,r);else c.rect(x,y,w,h)}
  function box(x,y,w,h,f,r=0,st,l){path(x,y,w,h,r);paint(f,st,l)}
  function clip(x,y,w,h,r=0){c.save();path(x,y,w,h,r);c.clip()}
  function dot(x,y,r,f,st,l){c.beginPath();c.arc(x,y,Math.max(r,0),0,tau);paint(f,st,l)}
  function line(f,l,...p){c.beginPath();c.moveTo(p[0],p[1]);for(let j=2;j<p.length;j+=2)c.lineTo(p[j],p[j+1]);paint(null,f,l)}
  function poly(f,...p){c.beginPath();c.moveTo(p[0],p[1]);for(let j=2;j<p.length;j+=2)c.lineTo(p[j],p[j+1]);c.closePath();paint(f)}
  function label(s,x,y,z,f=N,st,l=2){
    c.font='900 '+z+'px "PingFang SC","Microsoft YaHei",Arial,sans-serif';
    c.textAlign='center';c.textBaseline='middle';
    if(st){c.lineWidth=l;c.strokeStyle=st;c.strokeText(s,x,y)}
    if(f){c.fillStyle=f;c.fillText(s,x,y)}
  }
  const bg=f=>box(-2,-2,644,364,f), fade=v=>{c.save();c.globalAlpha*=sat(v)};
  function star(x,y,r,f,a=0,k=4){
    pose(x,y,a);c.beginPath();
    each(2*k,j=>{const v=j%2?r*.29:r;c.lineTo(v*cos(j*tau/(2*k)),v*sin(j*tau/(2*k)))});
    c.closePath();paint(f);end()
  }
  function badge(x,y,r,j,f=col(j),ink=N){
    pose(x,y,0,r/32);box(-32,-32,64,64,f,17);
    switch((j%4+4)%4){
      case 0:star(0,0,23,ink,.18);break;
      case 1:line(ink,6,-14,2,-4,12,15,-11);break;
      case 2:dot(-6,0,12,null,ink,4);dot(6,0,12,null,ink,4);break;
      case 3:each(3,k=>box(-15+k*11,11-k*7-9,8,10+k*7,ink,3))
    }end()
  }
  function pill(s,x,y,w,h,f,ink=N){box(x-w/2,y-h/2,w,h,f,h/2);label(s,x,y,h*.44,ink)}
  function chart(x,y,w,h,f,v=0){
    each(8,j=>{const a=h*(.23+.58*j/8+.17*sin(1.8*j+v));box(x+j*w/8,y+h-a,w*.09,a,f,4)})
  }
  function page(x,y,s=1,a=0,j=0,blue=false){
    pose(x,y,a,s);
    const f=blue?D:W, ink=blue?C:N, u=blue?D:col(j);
    box(-133,-82,276,180,'#08172a44',15);box(-138,-90,276,180,f,15,ink);
    each(3,k=>dot(-118+k*12,-72,3,blue?C:col(k)));
    line(ink,1,-137,-56,137,-56);
    badge(-96,-16,20,j,u,ink);box(-64,-29,96,9,ink,4);box(-64,-9,56,6,G,3);
    box(-116,18,79,22,blue?C:N,12);box(-116,55,93,6,G,3);
    chart(2,-25,117,90,ink,j);dot(104,-36,10,blue?C:col(j+1));end()
  }
  function view(x,y,w,h,f,m=21){
    each(4,j=>{const sx=j%2?1:-1,sy=j<2?-1:1,u=x+w*.5*sx,v=y+h*.5*sy;
      line(f,4,u-sx*m,v,u,v,u,v-sy*m)})
  }
  function photo(x,y,w,h,j,a=0){
    pose(x,y,a);box(-w/2,-h/2,w,h,W,6);clip(-w/2+5,-h/2+5,w-10,h-10);
    box(-w/2,-h/2,w,h,col(j),0);
    dot((hash(j)-.5)*w*.6,-.16*h,Math.min(w,h)*.16,j%2?L:A);
    poly(D,-w/2,h/2,-w/2,h*.13,-w*.18,-h*.12,w*.28,h*.11,w/2,0,w/2,h/2);
    poly(N,-w/2,h/2,-w/2,h*.18,-w*.14,h*.29,w*.24,-h*.04,w/2,h*.13,w/2,h/2);
    end();end()
  }
  function chip(x,y,j,s=1,a=0){
    pose(x,y,a,s);box(-150,-34,300,68,W,14,N,2);
    badge(-116,0,22,j,col(j));box(-80,-11,88+j%4*12,9,N,4);box(-80,7,64,6,G,3);
    dot(116,0,12,N);line(L,3,111,0,115,4,122,-4);end()
  }
  function flash(x,y,v,f=L){
    each(22,j=>{const a=tau*j/22,r=65+v*126+hash(j)*40;line(f,1+hash(j)*4,x+r*cos(a),y+r*sin(a),x+(r+52*(1-v))*cos(a),y+(r+52*(1-v))*sin(a))})
  }
  c.save();c.lineCap='round';c.lineJoin='round';
  bg(N);
  switch(i){
    case 51: { // Break the letterforms into a deterministic field of grains.
      const letters=[[17,17,17,31,17,17,17],[31,4,4,4,4,4,31]];
      const u=at(.10,.47)-at(.53,.94);
      each(2,k=>each(35,j=>{
        if(!(letters[k][floor(j/5)] & 1<<(j%5)))return;
        each(25,d=>{
          const seed=1000*k+j*31+d,x=(j%5+6*k)*26+177+d%5*5.2,y=floor(j/5)*26+89+floor(d/5)*5.2;
          const m=ease(u*1.6-hash(seed+10)*.6),a=tau*hash(seed);
          box(x+cos(a)*m*170,y+sin(a)*m*137,5.4-m*2,5.4-m*2,m>.3?col(seed):k?C:L)
        })
      }));break
    }
    case 52: {
      bg(D);pose(320,176,-.17);c.transform(1,.05,-.53,.54,0,0);
      each(5,r=>each(6,k=>page(k*322-804+wave*235,r*225-449-138*drift,1.04,0,r+k)));end();break
    }
    case 53: {
      bg(W);const p=at(.12,.41)-at(.78,.97);
      box(320-175*p,180-57*p,350*p,114*p,L,57*p);
      label('#',184+24*p,183,76-17*p,A);
      label('灵感簿',356,181,68-10*p);star(487,107,28*sin(p*Math.PI),A,p);break
    }
    case 54: {
      each(40,j=>{const x=j%8,y=floor(j/8),v=at(.08*y+.025*x,.15+.08*y+.025*x)-at(.8,.99);
        badge(75+x*70,50+65*y,24+5*sin(v*Math.PI),j,v>.43?col(j+y):D,v>.43?N:G)});break
    }
    case 55: {
      bg(W);const z=loop(2),b=abs(sin(z*tau))*Math.pow(1-z,1.6);
      box(247+40*b,282,146-80*b,11,'#10233923',8);
      pose(320,201-b*113,.18*sin(z*tau*3)*(1-z),1-.16*b,1+.18*b);
      box(-68,-68,136,136,N,34);box(-39,-27,78,54,C,11);line(N,5,-32,-19,0,3,32,-19);
      dot(58,-58,27,A,W,5);label(1+floor(t*2),58,-57,27,W);end();break
    }
    case 56: {
      const v=loop(7),n=1+floor(t*7);
      pose(320,173,-.1,1+.28*(1-v)**4);label('× '+n,0,0,148,L);end();
      each(7,j=>box(174+j*43,272,34,8,j<n?A:D,3));fade(1-v);flash(320,180,v);end();break
    }
    case 57: {
      const v=loop(2),k=at(.06,.55,v),z=at(.55,.96,v);
      bg(v>.55&&v<.59?W:N);
      if(v>.54){star(320,180,246*(1-z),A,v*.5,15);star(320,180,138*(1-z),L,0,8);flash(320,180,z,C)}
      pose(320,180,0,1-.48*(k-z),1+.33*(k-z));
      dot(-237+182*(k-z),0,55,C,N,5);dot(237-182*(k-z),0,55,L,N,5);end();break
    }
    case 58: {
      each(8,j=>{const a=tau*j/8,x=211*cos(a),y=129*sin(a),u=loop(2)+j*.125,b=at(.02,.95,frac(u));
        line(D,3,320,180,320+x,180+y);dot(320+x*b,180+y*b,4,C);badge(320+x*(1-.85*b**5),180+y*(1-.85*b**5),22*(1-b**8),j)});
      dot(320,180,53+3*wave,N,L,3);star(320,180,36,L,t*tau);break
    }
    case 59: {
      bg(L);const p=at(.09,.4)-at(.8,.98);
      label('今天',320-168*p,180,124-61*p);
      ['去','看','海'].forEach((v,j)=>{const b=at(.12+.09*j,.35+.09*j)-at(.75,.93);
        fade(b);label(v,304+80*j,180+72*(1-b),62,N);end()});break
    }
    case 60: {
      bg(W);each(4,j=>{const x=116+136*j,v=at(.08*j,.4+.08*j)-at(.77,.97);
        label('山海来信'[j],x,180,88,null,'#ccd5d6',1);
        clip(x-55,126,110*v,111);label('山海来信'[j],x,180,88);end();
        if(v>0&&v<1)line(A,2,x-55+110*v,133,x-55+110*v,224)
      });break
    }
    case 61: {
      label('夜色微光',320,180,110,D);
      const x=320-245*drift;
      const g=c.createRadialGradient(x,180,8,x,180,128);g.addColorStop(0,'#cbf95255');g.addColorStop(1,'#cbf95200');bg(g);
      c.save();c.beginPath();c.arc(x,180,99,0,tau);c.clip();label('夜色微光',320,180,110,L);end();break
    }
    case 62: {
      const x=-154+794*loop(2),g=c.createLinearGradient(x,145,x+154,208);
      [C,'#87f5e3',W,'#87f5e3',C].forEach((f,j)=>g.addColorStop(j/4,f));
      label('流光',320,183,158,g);star(x+73,113,18,W,t*tau);break
    }
    case 63: {
      const q=at(.12,.7),x=-10+660*q;
      bg(W);label('清晨',320,180,126,N);clip(0,0,Math.max(0,x),360);bg(N);label('日落',320,180,126,A);end();
      line(L,9,x,0,x,360);dot(x,180-123*sin(t*tau),14,N,L,5);break
    }
    case 64: {
      label('出发之前',188,58,31,W);
      ['带上相机','检查电量','留足空间'].forEach((s,j)=>{
        const v=pop(.04+.14*j,.26+.14*j)-at(.83,.98),y=121+j*76;
        fade(v);pose(320,y+37*(1-v),0,.96+.04*v);
        box(-197,-30,394,60,W,13);badge(-163,0,19,1,col(j));label(s,-58,0,26);end();end()
      });break
    }
    case 65: {
      bg(C);const v=loop(3),p=pop(.02,.49,v),shift=at(.30,.57,v),press=sin(Math.PI*at(.31,.73,v));
      each(4,j=>{const u=3-j,s=1-.08*(u+shift);chip(320,159+39*(u+shift)+10*press,3+floor(3*t)-u,s)});
      chip(320,-64+223*p,4+floor(3*t),1.09-.09*p,.13*(1-p));break
    }
    case 66: {
      bg(W);const u=at(.02,.46)-at(.83,.98);
      clip(228,130,280*u,112);label('方寸之间',366,181,57);end();
      pose(320-u*148,180,(1-u)*1.57,1.5-.9*u);
      each(4,j=>{pose(0,0,j*tau/4);box(4,-72,68,68,j===3?N:col(j),21);end()});end();break
    }
    case 67: {
      each(3,j=>{const p=pop(.015+.12*j,.38+.12*j)-at(.79,.97);
        pose(320+(j-1)*119*p,180+88*(1-p)+15*abs(j-1),.26*(j-1)*p,Math.max(.025,p),1);
        box(-70,-101,140,202,W,11,N,3);box(-59,-90,118,180,col(j),7);
        star(0,0,45,N,.2+j,4+j);end()});
      star(411,84,29+18*wave,W,t*tau);star(180,239,26-15*wave,L,-t*tau);break
    }
    case 68: {
      bg(W);pose(320,181,-.045);
      const p=at(.06,.51)-at(.81,.98);
      each(5,j=>line(j===3?'#e2fa79':'#baeb48',8,-207,33+j*5,-207+(426-j*3)*p,36+j*4-8*p));
      label('值得记住',0,-8,92);if(p>0&&p<1){pose(-207+418*p,39,.66);box(-10,-14,20,14,N);box(-16,-102,32,90,A,4);end()}end();break
    }
    case 69: {
      bg(D);const p=at(.09,.46)-at(.67,.97);
      each(6,j=>{const a=j%3,b=floor(j/3),w=[132,284,132][a],x=[96,320,544][a];
        photo((126+194*a)*(1-p)+p*x,98+164*b,182*(1-p)+p*w,146,j,.06*sin(j)*(1-p))});break
    }
    case 70: {
      const v=at(0,.44),p=at(.25,.56)-at(.77,.97);
      fade(.12+.88*p);page(320,180,1.42);end();
      c.save();c.shadowBlur=18;c.shadowColor=C;c.setLineDash([1450*v,1500]);
      box(106,34,428,292,null,26,C,5);end();break
    }
    case 71: {
      const p=pop(.21,.66)-at(.82,1),a=1.65*wave*(1-p);
      pose(320,180,.12*a);
      c.transform(1,-.11*a,.16*a,1,0,0);
      box(-196,-132,392,264,D,23,C,4);
      each(4,j=>{const b=t*tau+j*1.57;dot(205*cos(b),144*sin(b),6,col(j))});
      page(0,-172*(1-p),1.28,.13*(p-1),1);end();break
    }
    case 72: {
      pose(320,180,-.11);
      ['拂晓','正午','黄昏'].forEach((s,j)=>{
        const y=(j-1)*107;
        box(-500,y-48,1000,96,col(j));
        each(8,k=>{const x=-720+k*202+(j%2?-1:1)*202*t;
          label(s,x,y,67);star(x+97,y,20,N,t*tau,6)})
      });end();break
    }
    case 73: {
      const a=at(.12,.68);
      label('在路上',320,180,50+20*a,W);
      each(10,j=>{const b=t*tau+j*tau/10;
        photo(320+(209+39*a)*cos(b),180+(112+19*a)*sin(b),79,62,j,.2*sin(b+.2))});break
    }
    case 74: {
      label('新生',320,184,182,null,C,3);
      const y=274-193*(.5-.5*drift);
      c.save();c.beginPath();c.moveTo(0,360);
      each(65,j=>c.lineTo(j*10,y+7*sin(.23*j+tau*t*3)));
      c.lineTo(640,360);c.clip();label('新生',320,184,182,L);end();break
    }
    case 75: {
      bg(C);const p=at(.52,.72);
      pose(320,180,-p*.07,1-.19*p);
      box(-262,-146,524,292,W,10);box(-249,-132,498,226,N,5);
      each(5,j=>{const b=pop(.06*j,.23+.06*j)-at(.84,.99);
        badge((j-2)*(88+83*(1-b)),-17-25*cos(j*1.6)+(j===2?0:j%2?-1:1)*300*(1-b),35,j)});
      label('下次见',0,119,26);end();fade(Math.max(0,1-abs(t-.58)*20));bg(W);end();break
    }
    case 76: {
      const p=at(.03,.56)-at(.77,.99);
      bg(C);const y=83+133*p;
      poly(D,0,154,160,59,244,148,367,84,546,156,640,104,640,360,0,360);
      dot(451,67,35,L);
      poly(N,0,y-21,640,y+9,640,360,0,360);
      pose(320,225+7*p,-.09+.09*p,1.54-.25*p,1.3-.62*p);
      c.transform(1,0,.33*p,1,0,0);page(0,0,1,0,1);end();break
    }
    case 77: {
      bg('#dfd5bd');
      each(10,j=>line('#cfc5ad',1,0,21+36*j,640,21+36*j));
      each(3,j=>{const v=j===0?1:pop(.12*j,.31+.12*j)-at(.79,.97);
        pose(145+174*j,182-(1-v)*328+(j===1?-30:17),(j-1)*.18+(1-v)*.27,1+.38*(1-v));
        box(-86+11*(1-v),-94+28*(1-v),185,221,'#10233928',5);
        photo(0,0,185,220,j);end()});break
    }
    case 78: {
      bg(A);label('你好',320,184,143,W);
      const p=at(.08,.52)-at(.70,.99);
      [-1,1].forEach(k=>{pose(k*328*p,0);clip(k<0?-1:320,0,322,360);bg(N);
        page(320,180,1.63);line(L,3,320,0,320,360);end();end()});break
    }
    case 79: {
      pose(320,180,.12);
      each(5,j=>each(5,k=>{
        const y=(k-2)*136+136*frac(t*(j%2?-1:1)+j*.25);
        page((j-2)*198,y,.677,0,j%3)}));end();break
    }
    case 80: {
      bg(W);
      const skew=[-36,188,378,674];
      each(3,j=>{
        const v=j===0?1:pop(.1*j,.26+.1*j)-at(.8,.98),x=skew[j],x1=skew[j+1];
        pose(0,(1-v)*400*(j%2?1:-1));c.beginPath();
        c.moveTo(x+58,0);c.lineTo(x1+49,0);c.lineTo(x1-55,360);c.lineTo(x-46,360);c.closePath();c.clip();bg(col(j));
        const mid=(x+x1)*.5;
        each(19,k=>{const a=k*tau/19;line(N,2,mid+88*cos(a),180+88*sin(a),mid+236*cos(a),180+236*sin(a))});
        star(mid,180,95,N,-t*.2,9);label('走起！'[j],mid+3,182,65,W);end()
      });break
    }
    case 81: {
      bg('#ece3ce');each(240,j=>dot(hash(j)*640,hash(j+300)*360,hash(j-80)+.3,'#83634725'));
      ['一张','旧','车票'].forEach((s,j)=>{
        const p=j===0?1:pop(.1*j,.21+.1*j)-at(.8,.98),x=[142,322,493][j];
        fade(p);pose(x,180,[-.07,.06,-.026][j],1+.65*(1-p));
        const w=j===1?105:176;box(-w/2,-58,w,116,null,5,j===1?A:N,4);
        label(s,0,1,73,j===1?A:N);end();end()});break
    }
    case 82: {
      const names=['相机','调色','剪辑','导出'],q=floor(4*t),p=at(.56,1,loop(4));
      box(74,136,492,88,D,22);view(320,180,506,103,C,14);
      clip(45,15,550,330);
      each(5,k=>{const j=(q+k+2)%4,d=k-2-p,y=180+d*92;
        fade(1-.50*abs(d));badge(165,y,31,j);label(names[j],314,y,41,W);star(466,y,15,col(j),t*tau);end()});end();break
    }
    case 83: {
      bg(W);label('让',106,180,62);label('更简单',459,180,56);
      box(156,131,196,98,N,49);clip(156,131,196,98,49);
      const words=['剪辑','排版','录音','设计'],q=floor(4*t),p=at(.42,.98,loop(4));
      each(2,j=>label(words[(q+j)%4],254,182+98*(j-p),53,L));end();break
    }
    case 84: {
      label('一起去',186,180,69,W);
      const q=floor(3*t),p=at(.49,1,loop(3)),words=['看海','露营','徒步'];
      each(2,k=>{const v=k?p:1-p;fade(v);pose(432+(k?1:-1)*(1-v)*54,179,0,.76+.24*v);
        pill(words[(q+k)%3],0,0,210,108,col((q+k)%3));end();end()});break
    }
    case 85: {
      bg(W);label('春风',320,180,126);
      const v=at(.04,.81);c.save();c.beginPath();
      each(54,j=>{const a=j*tau/54,r=hash(j)*258,x=276+r*cos(a),y=179+r*.63*sin(a),s=(146+44*hash(j+1))*sat(v*1.4-.41*hash(j));
        c.moveTo(x+s,y);c.arc(x,y,s,0,tau)});
      c.clip();bg(N);label('夜雨',320,180,126,C);end();break
    }
    case 86: {
      bg(D);box(68,42,504,276,W,21);
      photo(193,180,209,229,2);
      const p=j=>at(.08*j,.22+.08*j)-at(.84,.99);
      fade(p(0));label('海边散步',415,102,34);end();
      fade(p(1));pill('晴天',367,155,85,39,L);pill('海岸',462,155,85,39,C);end();
      each(3,j=>box(327,197+19*j,(206-j*36)*p(j+2),7,G,3));
      fade(p(5));pill('收藏路线',428,275,203,43,N,W);end();break
    }
    case 87: {
      box(4,4,313,173,L,15);box(323,4,313,173,W,15);
      box(4,183,313,173,C,15);box(323,183,313,173,A,15);
      star(161,90,65,N,t*tau,6);chart(373,39,221,103,N,t*tau);
      each(3,k=>dot(106+55*k,269+34*sin(t*tau+2*k),21,N));
      label(Math.round(50-47*drift)+'%',479,271,62);break
    }
    case 88: {
      each(3,j=>{const a=frac(t+j/3);fade(1-a);dot(320,180,75+a*250,null,C,2);end()});
      ['拍摄','滤镜','回放','保存','分享','剪辑'].forEach((s,j)=>{
        const a=j*tau/6,v=pop(.04*j,.27+.04*j)-at(.79,.98),x=320+220*cos(a)*v,y=180+142*sin(a)*v;
        line(G,2,320,180,x,y);pill(s,x,y,101,45,col(j))});
      box(252,63,136,234,W,22,N,5);photo(320,178,127,182,2);dot(320,278,9,N);box(298,75,44,5,N,4);break
    }
    case 89: {
      each(27*15,j=>{const x=(j%27-13)*24,y=(floor(j/27)-7)*24,d=Math.hypot(x,y),u=(1+cos(.053*d-t*tau*2))*.5;
        dot(320+x,180+y,1.8+u**3*8.7,d<1?W:u>.87?L:u>.47?C:D)});break
    }
    case 90: {
      bg('#d3e5e4');const q=floor(t*3),p=pop(.13,.88,loop(3));
      each(4,j=>{const d=2-j+p,k=q+j;
        pose(320+(j===3?1-p:0)*402,167-13*d,.08*d,1-.04*d);
        box(-167,-102,334,216,'#12223222',8);box(-172,-111,334,216,W,7,N,1.5);
        pill(['旅行手记','周末计划','山野观察'][k%3],-78,-70,135,43,col(k));
        line(N,2,-141,-33,137,-33);chart(-141,-6,139,84,N,k);
        each(5,h=>box(12,-7+17*h,120-h%2*36,7,G,3));end()
      });break
    }
    case 91: {
      bg(W);const n=t<.22?0:t<.38?1:t<.52?2:t<.8?3:0;
      pose(320,180,n===2?-.08:0,[1,1.6,2.8,1.23][n]);
      line(G,2,-300,60,295,60);
      dot(0,0,68,A);star(0,0,51,N,.34*t,6);dot(0,0,19,L);
      badge(-191,19,42,2);badge(190,18,42,0);end();view(320,180,563,294,N);break
    }
    case 92: {
      bg(W);const v=loop(3),s=sin(15*v)*Math.exp(-v*4);
      pose(320,180,.04*s,1+.17*abs(s));
      label('出发！',33*s,9*s,123,A);label('出发！',-33*s,-10*s,123,C);
      label('出发！',0,0,123,N);end();break
    }
    case 93: {
      const p=pop(.15,.53)-at(.78,.98),u=at(.08,.31)-at(.81,.99);
      box(130,23,380,313,D,26);chip(320,96-30*u,3);
      chip(320,177+45*u,2);chip(320,257+40*u,0);
      chip(320,-51+195*p,1,1.27-.27*p,.15*(1-p));break
    }
    case 94: {
      const z=t<.45?floor(t*14)/14:t;
      line(D,3,26,277,615,277);
      each(8,j=>{const f=z-(7-j)*.013,x=64+512*f,y=240-abs(sin(f*2.99*Math.PI))*132;
        if(f<0)return;fade((j+1)**2/64);
        pose(x,y,7*f);box(-29,-29,58,58,j===7?L:C,15);dot(-8,-7,8,N);end();end()});
      each(18,k=>box(64+k*30,313,k<8?5:10,k<8?14:7,k/18<=t?L:D,3));break
    }
    case 95: {
      const x=98+444*(.5-.5*drift);
      photo(320,180,430,244,2);view(320,180,482,286,W);
      clip(107,60,426,240);const g=c.createLinearGradient(x-58,0,x+58,0);
      g.addColorStop(0,'#cbf95200');g.addColorStop(.5,'#cbf952bf');g.addColorStop(1,'#cbf95200');bg(g);end();
      line(L,3,x,43,x,317);dot(x,43,5,L);dot(x,317,5,L);break
    }
    case 96: {
      page(320,180,1.54);
      const x=87+466*at(0,.77);
      [[173,156,78,78,'入口'],[287,139,155,42,'主题'],[409,241,182,92,'趋势']].forEach(([u,y,w,h,s])=>{
        const v=at(u-26,u+26,x)-at(.84,1);
        fade(v);view(u,y,w,h,A,13);pill(s,u,y+h/2+17,78,34,N,L);end()});
      fade(1-at(.75,.87));line(C,5,x,32,x,328);end();break
    }
    case 97: {
      bg(D);each(17,j=>line('#345673',1,j*40,0,j*40,360));each(10,j=>line('#345673',1,0,j*40,640,j*40));
      const y=15+332*at(.02,.75);page(320,180,1.53,0,0,true);
      clip(74,0,492,y);page(320,180,1.53);end();
      line(L,4,76,y,564,y);
      each(3,j=>{const p=at(.1+j*.1,.37+j*.1);fade(1-p);
        badge(59+115*p,72+j*91+(90-j*91)*p,21,j);end()});break
    }
    case 98: {
      bg(W);const p=1-(1-at(0,.66))**3,offset=(1-p)*672;
      clip(45,12,550,336);each(15,j=>{
        const y=180+(j-10)*84+offset;
        if(y<-40||y>406)return;
        box(70,y-37,500,74,j===10?N:'#e4ebea',12);
        label('v2.'+j,140,y,24,j===10?L:N);
        label(['优化提示','修复显示','新增预览','更新排版'][j%4],327,y,25,j===10?W:N);
        badge(520,y,21,j)
      });end();break
    }
    case 99: {
      const p=1-(1-at(0,.52))**2,s=at(.34,.52),x0=320+(1-p)*957;
      each(13,j=>{const x=x0+(j-8)*137;
        if(x>-90&&x<720)badge(x,180,j===8?49:40,j,j===8?L:D,j===8?N:G)});
      view(320,180,262-127*s,251-116*s,C,28);
      each(2,j=>line(C,3,320,40+250*j,320,65+250*j));
      fade(s);pill('已锁定',320,315,112,40,C);end();break
    }
    case 100: {
      const q=floor(t*3),v=at(.22,.83,loop(3)),k=(q+1)%3,zoom=sin(v*Math.PI);
      const x=170+150*(q+v*(k-q));
      bg(col(v<.5?q:k));pose(320+(320-x)*zoom*.45,180,0,1+zoom*.45);
      box(-238,-56,476,112,N,56);
      box(x-393,-45,146,90,W,45);
      ['早晨','午后','傍晚'].forEach((s,j)=>label(s,(j-1)*150,0,32,abs(j*150+170-x)<73?N:W));end();break
    }
  }
  c.restore();
};
