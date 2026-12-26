// Original silent sketches. Positions use a 640 × 360 logical canvas.
(() => {
  'use strict';
  const ink='#11213a', night='#0b182c', milk='#f6f4e9', lime='#cefa68', sun='#ff694b',
    sky='#63e3df', stone='#afbed0', blue='#535fde', white='#ffffff';
  const colors=[lime,sky,sun,milk];
  const {sin,cos,PI,floor,abs,min,max,pow}=Math, tau=2*PI;
  const clip=v=>max(0,min(1,v));
  const mix=(x,y,f)=>x+(y-x)*f;
  const rnd=i=>{const u=sin(42.31*i+9.23)*1276.434;return u-floor(u)};
  const smooth=x=>x*x*(3-2*x);
  const phase=(t,a,b)=>clip((t-a)/(b-a));
  const ring=(x,y,r,a)=>[x+cos(a)*r,y+sin(a)*r];
  const font='-apple-system, BlinkMacSystemFont, "PingFang SC", "Microsoft YaHei", sans-serif';

  window.paintA=function(c,i,t){
    const u=(a=0,b=1)=>phase(t,a,b), e=(a,b)=>smooth(u(a,b));
    const pop=(a,b)=>{const v=1-u(a,b);return 1+1.58*v*v-2.58*v*v*v};
    const cycle=t*tau, beat=sin(cycle), wave=(1-cos(cycle))/2;
    function group(x,y,fn,s=1,a=0,opacity=1,sy=s){
      if(opacity<=0||abs(s)<.0001||abs(sy)<.0001)return;
      c.save(); c.translate(x,y); c.rotate(a); c.scale(s,sy); c.globalAlpha*=clip(opacity);
      fn(); c.restore();
    }
    function box(x,y,w,h,r=0){
      c.beginPath();
      if(!r)c.rect(x,y,w,h);
      else c.roundRect(x,y,w,h,min(abs(w)/2,abs(h)/2,r));
    }
    function rect(x,y,w,h,color,r=0){
      if(w<=0||h<=0)return;
      c.fillStyle=color;
      if(!r)c.fillRect(x,y,w,h);
      else{box(x,y,w,h,r);c.fill()}
    }
    function mask(x,y,w,h,fn,r=0){
      c.save(); box(x,y,w,h,r); c.clip(); fn(); c.restore();
    }
    function dot(x,y,r,color){
      if(r<=0)return;
      c.beginPath(); c.arc(x,y,r,0,tau); c.fillStyle=color; c.fill();
    }
    function stroke(color,w=2){
      c.lineWidth=w; c.strokeStyle=color; c.stroke();
    }
    function line(x,y,X,Y,color,w=2){
      c.beginPath(); c.moveTo(x,y); c.lineTo(X,Y); stroke(color,w);
    }
    function arc(x,y,r,a,b,color,w=2){
      c.beginPath(); c.arc(x,y,r,a,b); stroke(color,w);
    }
    function shape(points,color){
      c.beginPath(); c.moveTo(...points[0]);
      for(let k=1;k<points.length;k++)c.lineTo(...points[k]);
      c.closePath(); c.fillStyle=color; c.fill();
    }
    function text(str,x,y,size,color,align='center',weight=760){
      c.fillStyle=color; c.font=weight+' '+size+'px '+font; c.textAlign=align; c.textBaseline='middle';
      c.fillText(String(str),x,y);
    }
    function grad(x,y,X,Y,stops){
      const g=c.createLinearGradient(x,y,X,Y);
      stops.forEach((col,k)=>g.addColorStop(k/(stops.length-1),col)); return g;
    }
    function glow(x,y,r,col){
      const g=c.createRadialGradient(x,y,0,x,y,r);
      g.addColorStop(0,col); g.addColorStop(1,col.slice(0,7)+'00'); rect(x-r,y-r,2*r,2*r,g);
    }
    function pill(label,x,y,color=lime,w=104){
      rect(x-w/2,y-19,w,38,color,20); text(label,x,y+1,17,ink);
    }
    function cursor(x,y,color=ink,name=''){
      group(x,y,()=>{
        shape([[0,0],[11,34],[17,20],[32,15]],white);
        shape([[3,4],[11,28],[16,18],[26,15]],color);
        if(name)pill(name,57,39,color,84);
      });
    }
    function lines(x,y,w,n=4,gap=19,color='#d4dce3'){
      for(let j=0;j<n;j++)rect(x,y+j*gap,w*(j===n-1 ? .56 : 1),7,color,4);
    }
    function frame(x,y,w,h,col=ink,p=21){
      for(const dx of [-1,1])for(const dy of [-1,1]){
        const X=x+dx*w/2,Y=y+dy*h/2;
        line(X,Y,X-p*dx,Y,col,4); line(X,Y,X,Y-p*dy,col,4);
      }
    }
    function avatar(k,r=54){
      c.save(); c.beginPath(); c.arc(0,0,r,0,tau); c.clip(); c.scale(r/54,r/54);
      rect(-54,-54,108,108,colors[k%4]);
      const skin=['#ffc393','#a36444','#e6a36d','#ffd7bc'][k%4];
      dot(0,59,38,[blue,ink,milk,sun][k%4]);
      dot(0,-9,28,ink); if(k%2===1)dot(-19,-29,14,ink);
      rect(-21,-22,42,46,skin,21); rect(-8,15,16,16,skin,7);
      group(-7,-22,()=>rect(-19,-8,38,15,ink,8),1,-.3);
      for(let j of [-8,8]){dot(j,-2,2,ink);if(k===2)arc(j,-2,7,0,tau,ink,1.8)}
      arc(1,6,6,.27,2.6,ink,2); c.restore();
    }
    function bars(x,y,color=ink,v=1){
      [27,42,35,67,88,66,103].forEach((n,j)=>rect(x+j*20,y-n*v,13,n*v,color,4));
    }
    // Reusable original miniature posters. No bitmap inputs.
    function poster(k,w=154,h=200){
      const j=k%4;
      group(-w/2,-h/2,()=>{
        rect(0,0,154,200,colors[j],13);
        text(['WAVE','RISE','FLOW','FORM'][j],13,26,23,ink,'left',850);
        mask(12,51,130,111,()=>{
          rect(12,51,130,111,ink);
          for(let m=0;m<7;m++){
            if(j===0)arc(75,156,22+m*11,-PI,0,lime,6);
            if(j===1)line(-16+m*24,161,38+m*24,51,sky,13);
            if(j===2)dot(24+18*m,106+sin(m*.93)*27,17,sun);
            if(j===3)group(77,107,()=>rect(-7,-47,14,94,milk,6),1,m*PI/7);
          }
        },6);
        rect(14,179,57,5,ink,3); dot(134,181,4,ink);
      },w/154,0,1,h/200);
    }
    function documentPage(){
      rect(-122,-139,244,278,white,15);
      text('春日计划',-96,-102,24,ink,'left');
      rect(-96,-76,52,7,sun,4); lines(-96,-43,188,4);
      rect(-96,42,192,72,'#e5ebf5',9);
      group(-78,103,()=>bars(0,0,blue,.75),1,0,1,.72);
    }
    function dashboard(){
      rect(-226,-131,452,262,white,16);
      for(let j=0;j<3;j++)dot(-205+16*j,-111,4,colors[2-j]);
      rect(-208,-88,104,201,ink,11); lines(-191,-39,64,6,21,'#5b6b83');
      rect(-191,-67,35,8,lime,5);
      text('每周概览',-81,-65,19,ink,'left');
      rect(-81,-39,289,151,'#edf1f7',9);
      bars(-59,90,blue); text('72%',139,23,32,ink); lines(109,60,63,2,14,stone);
    }
    c.save(); c.lineJoin='round'; c.lineCap='round';
    rect(0,0,640,360,ink);
    switch(i){
      case 1:{
        const labels=['今日进度','待整理','已完成'];
        rect(70,42,500,276,milk,20);
        rect(96,66,34,14,ink,7);
        for(let j=0;j<3;j++){
          const f=pop(.02+j*.07,.22+j*.07);
          group(167+153*j,196,()=>{
            rect(-68,-92,136,184,white,12);
            rect(-53,-75,106,63,colors[j],8);
            lines(-51,43,101,2,13);
            const n=floor(6*u(.29+j*.1,.54+j*.1));
            text(labels[j].slice(0,n),-50,15,19,ink,'left');
            if(n<labels[j].length)rect(-51+n*19,5,3,19,blue);
            else text([12,3,9][j],0,-41,32,ink);
          },f);
        }
        break;
      }
      case 2:{
        const f=e(.2,.58)-e(.77,1);
        rect(0,0,640,360,grad(0,0,640,360,[night,blue]));
        glow(40+560*f,170+90*beat,320,sky);
        group(320,180,()=>{
          rect(-341,-205,682,410,grad(-200,0,220,140,[lime,sky]));
          glow(163*beat,15,210,white);
          text('晴朗',0,0,72,ink);
        },max(.015,abs(cos(PI*f))),0,f>.5?1:0,1);
        if(f<=.5)group(320,180,()=>text('夜色',0,0,72,milk),cos(PI*f),0,1,1);
        break;
      }
      case 3:{
        const gap=8+49*wave;
        rect(0,0,640,360,milk);
        for(let j=-1;j<=1;j++)group(320+j*(116+gap),133,()=>poster(j+1,116,151));
        line(179,271,461,271,stone,6); line(179,271,179+282*wave,271,ink,6);
        dot(179+282*wave,271,12,ink); dot(179+282*wave,271,5,lime);
        text(Math.round(gap)+' px',510,271,19,ink);
        cursor(181+282*wave,279,blue); break;
      }
      case 4:{
        const n=t*4, f=floor(n)+smooth(phase(n%1,.33,.94));
        mask(97,78,446,197,()=>{
          for(let j=-1;j<=5;j++){
            const dx=j-f, a=1-min(1,abs(dx));
            group(320+dx*151,174,()=>avatar((j+4)%4,73),.7+.3*a,0,.36+.64*a);
          }
        });
        frame(320,174,167,171,lime);
        for(let j=0;j<4;j++)dot(293+j*18,297,4,Math.round(f)%4===j?lime:stone);
        break;
      }
      case 5:{
        glow(320,179,301,'#27586b');
        for(let j=9;j>=0;j--){
          const z=j+.65-(10*t)%1, s=1.86/(.6+z);
          const index=(j+floor(t*10))%10, dx=(index%2?1:-1)*124;
          group(320+dx*s,180+sin(index*4)*52*s,()=>poster(index),s*.72,.07*sin(index),clip((9-z)/4),s);
        }
        break;
      }
      case 6:{
        const f=e(.22,.245)+e(.47,.495)-2*e(.83,.98);
        group(320,180,()=>avatar(2,92),1+.57*f);
        frame(320,180,340,250,milk,31); dot(126,56,6,sun);
        for(const v of [.22,.47,.83])group(0,0,()=>rect(0,0,640,360,milk),1,0,t<v?0:.81*(1-phase(t,v,v+.066)));
        break;
      }
      case 7:{
        const v=4*t,j=floor(v)%4;
        rect(0,0,640,360,colors[j]);
        for(let k=0;k<4;k++)rect(80+k*122,54,110,5,k<=j?ink:'#00000025',3);
        const p=smooth(phase(v%1,0,.28));
        group(320,174,()=>text(['收集','筛选','组合','出发'][j],0,0,97,ink),1.21-.21*p,-.05*(1-p));
        text(['COLLECT','SELECT','COMPOSE','GO'][j],320,273,17,ink); break;
      }
      case 8:{
        const x=82+476*wave;
        rect(0,0,640,360,milk);
        function scene(full){
          rect(64,38,512,284,full?blue:'#d8dfe6',15);
          dot(391,149,76,full?lime:'#c0c9d3');
          for(let j=0;j<2;j++)shape([[64,315],[64,257],[210+j*151,131+j*40],[462,279-j*44],[576,160+j*57],[576,314]],full?[sky,ink][j]:['#a7b4c4','#8a9db1'][j]);
        }
        scene(true); mask(64,38,x-64,284,()=>scene(false));
        line(x,39,x,321,white,4); dot(x,180,24,white); text('↔',x,180,26,ink);
        break;
      }
      case 9:{
        for(let k=0;k<4;k++){
          const y=63+78*k;
          c.beginPath(); c.moveTo(95,y); c.bezierCurveTo(325,y,258,180,475,180); stroke('#486079',2);
          rect(68,y-22,45,44,colors[k],10);
          const f=(2*t+.07*k)%1, v=1-f;
          dot(95*v**3+975*v*v*f+774*v*f*f+475*f**3,mix(y,180,smooth(f)),8,colors[k]);
        }
        const b=sin(t*2*tau)**12;
        glow(477,180,87+20*b,'#35e4cf95');
        group(477,180,()=>{rect(-57,-57,114,114,lime,28);text('合并',0,1,29,ink)},1+.09*b);
        break;
      }
      case 10:{
        const words=['让','灵感','发生'];
        dot(302,103,4,sky); dot(320,103,4,lime); dot(338,103,4,sun);
        for(let k=0;k<3;k++){
          const f=e(.025+k*.11,.33+k*.11)-e(.78,.98);
          group([130,274,455][k],180+17*(1-f),()=>{
            if(f<.995)c.filter='blur('+(1-f)*8+'px)';
            text(words[k],0,0,70,k===1?lime:milk);
          },1,0,.16+.84*f);
        }
        break;
      }
      case 11:{
        rect(0,0,640,360,lime);
        for(let k=0;k<3;k++){
          const f=k?e(k*.26-.11,k*.26+.21):1;
          const next=e(k*.26+.15,k*.26+.47);
          group(0,360*(1-f)-70*next,()=>{
            rect(0,0,640,378,[lime,sky,sun][k],17);
            text(['发现','记录','分享'][k],81,183,72,ink,'left'); dot(465,180,83,ink);
            text(['✦','＋','↗'][k],465,184,71,milk);
          });
        }
        break;
      }
      case 12:{
        const s=pop(.06,.46)-e(.8,1), gap=39+186*s;
        mask(320-gap+17,90,gap*2-34,180,()=>text('留点空间',320,185,68,milk));
        text('{',320-gap,170,127,lime); text('}',320+gap,170,127,lime); break;
      }
      case 13:{
        const f=pop(.12,.47)-e(.85,1);
        group(320,180,()=>{dashboard();cursor(-75+209*e(.26,.64),74-52*e(.26,.64),blue)},1.21-.33*f);
        frame(320,180,573-149*f,319-62*f,lime,31);
        break;
      }
      case 14:{
        rect(0,0,640,360,milk);
        const p=e(.02,.63)-e(.78,1);
        frame(320,180,494,204,'#afbaa9',17);
        text('P R I N T',320,272,14,ink);
        for(let k=0;k<15;k++){
          const x=108+rnd(k)*31;
          line(x,137+k*6,x+min(394,p*458)*(1-.09*rnd(k+20)),132+k*6,ink,8);
        }
        mask(110,100,425*p,154,()=>text('墨  印',320,181,63,milk));
        group(475,128,()=>{rect(-25,-25,50,50,sun,6);text('印',0,2,29,milk)},1.5-.5*pop(.43,.71),.11,e(.41,.5));
        break;
      }
      case 15:{
        rect(0,0,640,360,milk);
        for(let k=0;k<3;k++){
          const f=e(.05+.09*k,.48+.09*k)-e(.78,1);
          const w=mix(434,153,f),h=mix(59,207,f);
          group(320+(k-1)*171*f,180+(k-1)*77*(1-f),()=>{
            rect(-w/2,-h/2,w,h,white,11);
            const size=mix(36,123,f);
            rect(-w/2+14,-h/2+12,size,size,colors[k],9);
            group(0,0,()=>bars(-48,-2,ink,.63),.7,0,f);
            text(['草案','编辑','校对'][k],mix(-148,-54,f),mix(0,66,f),22,ink,'left');
          });
        }
        break;
      }
      case 16:{
        pill('主题',105,180,sky,120);
        for(let k=0;k<3;k++){
          const y=80+k*101,f=e(.02+k*.07,.28+k*.07);
          c.beginPath();c.moveTo(165,180);c.bezierCurveTo(222,180,205,y,264,y);
          c.setLineDash([165*f+.1,300]);stroke(sky);c.setLineDash([]);
          group(308,y,()=>pill(['起点','方法','结果'][k],0,0),pop(.12+k*.07,.36+k*.07));
          for(let j=-1;j<=1;j+=2){
            const v=e(.25+.07*k,.52+.07*k);
            line(360,y,360+108*v,y+18*j*v,stone,2);
            group(498,y+18*j,()=>rect(-35,-11,70,22,milk,8),v);
          }
        }
        break;
      }
      case 17:{
        const s=cos(PI*(e(.11,.52)-e(.73,1)));
        group(320,180,()=>{
          rect(-150,-96,300,192,s>0?milk:lime,21);
          dot(0,-22,36,ink);text(s>0?'?':'✓',0,-21,42,white);
          text(s>0?'还有什么？':'自动归档',0,49,27,ink);
        },max(.035,abs(s)),sin(tau*t)*.08,1,1);
        break;
      }
      case 18:{
        for(let j=0;j<5;j++)line(78+j*102,318-j*35,157+j*102,291-j*35,'#647a8e',3);
        for(let j=4;j>=0;j--){
          const p=pop(.05*j-.08,.28+.05*j)-e(.81,1);
          group(mix(320,117+102*j,p),mix(-95,245-35*j,p),()=>{
            c.transform(1,-.32,0,1,0,0); poster(j,118,136);
          },.61+.15*p,(1-p)*PI*.7,1,1);
        }
        break;
      }
      case 19:{
        for(let j=0;j<4;j++){
          const p=j===0?1:pop(.105*j,.36+.105*j)-e(.84,1);
          group(327+482*(1-p)+(j-1.5)*17,170+40*(1-p),()=>{
            rect(-95,-114,190,240,night,15);poster(j,181,231);
          },1,(1-p)*.7+(j-1.5)*.19);
        }
        break;
      }
      case 20:{
        c.beginPath();c.ellipse(320,214,215,71,0,0,tau);stroke('#546479');
        const cards=Array.from({length:6},(_,k)=>({k,a:cycle+k*tau/6}));
        cards.sort((a,b)=>sin(a.a)-sin(b.a));
        for(const {k,a} of cards){
          const s=.78+.28*sin(a);
          group(320+205*cos(a),170+65*sin(a),()=>poster(k,124,154),s*(1-.33*abs(cos(a))),0,.76+.24*sin(a),s);
        }
        break;
      }
      case 21:{
        text('Hz',73,61,18,sky); text((48+7*beat).toFixed(1),555,61,29,milk,'right');
        line(68,192,572,192,stone,1);
        for(let j=0;j<=42;j++)line(68+j*12,286,68+j*12,j%7?289:296,stone,1);
        for(let k=0;k<3;k++){
          c.beginPath();
          for(let j=0;j<=504;j+=2){
            const amp=sin(j*PI/504)*(73+23*cos(j/63-cycle*3));
            const y=192+amp*sin(j/26-cycle*5+k*.43);
            if(!j)c.moveTo(j+68,y);else c.lineTo(j+68,y);
          }
          stroke(['#385274',sky,lime][k],k+1);
        }
        break;
      }
      case 22:{
        rect(0,0,640,360,milk);
        for(let j=0;j<160;j++){
          const k=j%4, n=floor(j/4),f=e(rnd(j)*.22,.62)-e(.74,1);
          const [x,y]=ring(320,180,148*Math.sqrt(rnd(j+43)),j*2.4);
          const X=117+k*117+(n%5)*15,Y=124+floor(n/5)*16;
          dot(mix(x,X,f),mix(y,Y,f),5.8,[blue,ink,sun,'#1ba694'][k]);
        }
        break;
      }
      case 23:{
        rect(0,0,640,360,milk);
        const f=pop(.2,.43)-e(.78,1);
        const s=mix(96,24,f);
        text('月趋势',108,48,21,ink,'left');
        for(let j=0;j<=4;j++){
          const y=289-j*51;
          line(112,y,552,y,'#c7cfd2',1);text(Math.round(s*j/4),96,y,15,ink,'right');
        }
        [7,13,12,17,15,21,22].forEach((n,j)=>{
          const h=204*n/s;
          rect(136+j*58,289-h,37,h,j===6?sun:blue,5);
        });
        break;
      }
      case 24:{
        const p=e(.22,.32)-e(.8,1);
        for(let j=0;j<9;j++){
          const x=168+(j%3)*152,y=107+floor(j/3)*73;
          group(x,y,()=>pill(['图片','文字','视频','字幕','音效','配乐','开场','转场','结尾'][j],0,0,j===4?lime:milk,128),j===4?1+.18*p:1,0,j===4?1:1-.83*p);
        }
        cursor(395-53*e(.01,.22),258-70*e(.01,.22)+7*e(.22,.25)-7*e(.25,.28),blue);break;
      }
      case 25:{
        rect(0,0,640,360,milk);
        text('第一幕',320,184,70,ink);
        for(let j=0;j<4;j++){
          const r=430*(e(j*.055,.56+j*.055)-e(.79,1));
          dot(320,180,r,[sun,lime,sky,ink][j]);
          if(j===3&&r>1){
            c.save();c.beginPath();c.arc(320,180,r,0,tau);c.clip();
            text('第二幕',320,184,70,white);c.restore();
          }
        }
        break;
      }
      case 26:{
        const f=.15+.85*(e(0,.5)-e(.64,.97));
        for(let j=8;j>=0;j--){
          const d=j*f;
          group(320+(d-3.65*f)*54,180-(d-3.2*f)*16,()=>{
            rect(-87,-112,174,226,night,16);
            poster(0,165,216);
          },1.08/(1+.14*d),-.09,1-.078*d);
        }
        break;
      }
      case 27:{
        rect(92,53,456,254,milk,14);
        group(316,177,()=>{
          const f=e(.21,.55);
          dot(-49*f,0,61,blue);dot(49*f,0,61,sun);
          text('共创',0,1,33,milk);
          frame(0,0,145+96*f,146,ink,12);
        });
        cursor(145+90*wave,83+37*wave,sky,'小青');
        cursor(488-86*wave,193+58*beat,lime,'阿林');
        cursor(185+55*beat,246-39*wave,sun,'桔子'); break;
      }
      case 28:{
        const a=(t*3)%1, n=3-floor(t*3)%3;
        for(let j=0;j<54;j++){
          const theta=tau*j/54-PI/2,r=126+phase(a,.78,1)**2*(15+106*rnd(j));
          dot(...ring(320,180,r,theta),j%3===0?4.5:2.5,j/54<a?sky:'#425c74');
        }
        arc(320,180,105,-PI/2,tau*a-PI/2,lime,7);
        text(n,320,184,127,milk);break;
      }
      case 29:{
        const p=e(.11,.69)-e(.76,1);
        group(320-145*(1-p)*2.65,180-23*(1-p)*2.65,dashboard,mix(2.65,1,p));
        break;
      }
      case 30:{
        const p=pop(.21,.4)-e(.72,.98);
        const kick=sin(u(.29,.5)*PI*9)*(1-u(.29,.5))*9;
        group(320+kick,180-kick*.4,()=>{
          dot(0,0,72,sun);text('现在',0,3,46,milk);
          for(let j=0;j<12;j++){
            const a=j*tau/12;
            line(...ring(0,0,87,a),...ring(0,0,98+14*p,a),lime,4);
          }
        },.91+.76*p);
        break;
      }
      case 31:{
        const p=e(.035,.55)-e(.71,.93),cam=e(.15,.66)-e(.78,1);
        rect(0,0,640,360,milk);
        group(0,0,()=>{
          for(let k=0;k<5;k++)group(80+k*182-445*cam,164+sin(k*2)*30,()=>poster(k,146,197));
          cursor(92+537*p-445*cam,175-77*sin(p*PI),sun);
        });
        break;
      }
      case 32:{
        for(let j=0;j<18;j++){
          const y=243+5*j;
          c.beginPath();
          for(let x=0;x<=640;x+=8){
            const h=pow(sin(PI*x/640),2)*(132+36*sin(x/39+j*.2-cycle)+17*cos(x/21-j*.3+cycle));
            const Y=y-h+16*sin(j*.27+x*.01);
            if(x)c.lineTo(x,Y);else c.moveTo(x,Y);
          }
          stroke(grad(0,0,640,0,['#3b5878',j%6===0?lime:sky,'#3b5878']),1.5);
        }
        for(let j=0;j<6;j++){
          const start=64+j*100, p=(2*t+.16*j)%1;
          c.beginPath(); c.moveTo(start,30); c.bezierCurveTo(start,100,320,40,320,147);
          stroke('#9fc6db57',1.5);
          dot(mix(start,320,smooth(p)),30*(1-p)**3+300*(1-p)**2*p+120*(1-p)*p*p+147*p**3,4,lime);
        }
        break;
      }
      case 33:{
        for(let j=0;j<5;j++){
          const f=pop(j*.095,.33+j*.095)-e(.77,1);
          group(mix(-94,320+(j-2)*72,f),mix(357,172+12*abs(j-2),f)-65*sin(PI*f),()=>{
            rect(-75,-96,150,203,night,14);
            rect(-72,-101,144,198,milk,14);
            const col=j%2?sun:ink;
            text(['A','K','Q','J','A'][j],-46,-74,24,col);
            text(['♣','♥','♠','♦','♣'][j],0,-4,66,col);
          },1,(j-2)*.18+(1-f)*2.3);
        }
        break;
      }
      case 34:{
        rect(0,0,640,360,grad(0,0,0,330,[sky,milk]));
        dot(490-43*wave,90,49,sun);
        for(let k=0;k<4;k++){
          const pts=[[-10,363]];
          for(let x=-10;x<=650;x+=10){
            const X=x+(k+1)**2*30*wave;
            pts.push([x,142+45*k+26*sin(X/(61+14*k)) + 12*sin(X/27+k*4)]);
          }
          pts.push([650,363]); shape(pts,['#93bcb8','#5a949c','#286372',ink][k]);
        }
        for(let j=0;j<9;j++){
          const x=j*162-714*wave;
          shape([[x-36,356],[x,202+18*sin(j)],[x+36,356]],night);
        }
        break;
      }
      case 35:{
        const p=e(.03,.42)-e(.77,1);
        group(320-146*p,180,documentPage,1-.09*p);
        ['数据来源','分析思路','结论摘要'].forEach((s,j)=>{
          const f=pop(.15+.12*j,.48+.12*j)-e(.8,1);
          group(451+245*(1-f),112+68*j,()=>pill(s,0,0,colors[j],157),1,(1-f)*.41,f);
        });
        break;
      }
      case 36:{
        rect(80,44,480,272,milk,16);
        text('备忘录',119,82,24,ink,'left');
        line(119,107,517,107,stone,1);
        const rows=['今天的散步路线','从公园出发，沿河向北。','在桥头等日落。'];
        let remaining=floor(1+26*u(.01,.86));
        for(let j=0;j<3;j++){
          const y=145+45*j;
          text(rows[j].slice(0,remaining),119,y,24,ink,'left',530);
          if(remaining<=rows[j].length){
            if(t<.81||sin(cycle*6)>.05)rect(122+remaining*24,y-14,3,28,sun);
            break;
          }
          remaining-=rows[j].length;
        }
        break;
      }
      case 37:{
        rect(0,0,640,360,milk);
        text('记下',177,181,53,ink);text('关键点',363,181,57,ink);
        const p=e(.04,.6);
        c.beginPath(); c.ellipse(364,181,123,63,-.09,-1.85,-1.85+p*6.57); stroke(sun,6);
        line(267,250,267+186*e(.5,.73),250-8*e(.5,.73),sun,4);break;
      }
      case 38:{
        rect(0,0,640,360,'#e9edeb');
        const f=e(.08,.49)-e(.66,.96);
        for(let j=10;j>=0;j--){
          const size=101+(2.5*j+8)*f;
          c.beginPath();c.ellipse(322+45*f,268+f*19,size,9+(j+4)*f,0,0,tau);
          c.fillStyle='rgba(12,29,42,'+(.097-.074*f)+')';c.fill();
        }
        group(320,213-f*77,()=>{
          rect(-126,-72,252,155,ink,18);rect(-126,-75,252,153,white,18);
          group(-72,-10,()=>avatar(2,32));
          text('轻轻抬起',-22,-19,24,ink,'left');lines(-22,9,116,2,14);
          rect(-102,48,204,7,blue,4);
        },1+.1*f,-.075*f);
        break;
      }
      case 39:{
        for(let k=4;k>=0;k--){
          const j=(floor(t*5)+k)%5, p=1-(k+1-(t*5)%1)/5;
          const s=.17/(1.03-p);
          group(320+sin(j*8)*62*s,180+cos(j*tau*2/5)*95*s,()=>{
            text(['观察','提问','行动','创作','出发'][j],0,0,72,colors[j%4]);
          },s,0,clip((p-.11)*1.7)*clip((1-p)*13));
        }
        break;
      }
      case 40:{
        function art(){
          rect(-158,-119,316,238,sun);
          dot(66,4,94,lime);
          text('夏日',-48,-23,79,ink);
          text('S U M M E R',-56,57,21,ink);
        }
        for(let j=0;j<12;j++){
          const k=j%4,l=floor(j/4),x=-158+k*79,y=-119+l*79.4;
          const f=1-e(.23*rnd(j),.35+.31*rnd(j+8))+e(.82,1);
          group(320+(rnd(j+13)-.5)*394*f,180+(rnd(j+5)-.5)*260*f,()=>{
            mask(x-.35,y-.35,80,80,art);
          },1-.35*f,(rnd(j+2)-.5)*f*1.5);
        }
        break;
      }
      case 41:{
        const x=138+364*wave,y=179+47*sin(2*cycle);
        for(let j=0;j<15;j++){
          const xx=62+j%5*130,yy=68+111*floor(j/5);
          arc(xx,yy,16,0,tau,'#3e526b',2);
        }
        dot(x,y,31,sun); dot(x,y,13,milk);
        const p=e(.12,.37)-e(.77,1);
        const X=mix(320,x,p), Y=mix(180,y,p);
        frame(X,Y,299-207*p,225-133*p,lime);
        line(X-9,Y,X+9,Y,ink,2); line(X,Y-9,X,Y+9,ink,2);
        if(p>.98)text('锁定',X,Y-65,17,lime);
        break;
      }
      case 42:{
        const f=clip(pop(.04,.46)-e(.52,.77)*.72-e(.85,1)*.28);
        for(let j=0;j<=50;j++){
          const a=PI*(1+j/50);
          line(...ring(320,244,j%5?134:122,a),...ring(320,244,144,a),j/50<f?lime:stone,j%5?1:4);
        }
        line(320,244,...ring(320,244,109,PI*(1+f)),sun,7);
        dot(320,244,16,sun);dot(320,244,7,ink);
        text(String(Math.round(100*f)).padStart(3,'0'),320,299,40,milk);break;
      }
      case 43:{
        const v=30+47*(e(.02,.66)-e(.77,1));
        rect(59,117,522,130,milk,15);
        mask(59,117,522,130,()=>{
          for(let j=0;j<=110;j++){
            const x=320+(j-v)*14;
            line(x,118,x,j%5?143:162,ink,j%5?1:3);
            if(j%5===0)text(j,x,203,24,ink);
          }
        });
        line(320,112,320,251,sun,4);shape([[305,94],[335,94],[320,117]],sun);
        text(v.toFixed(1),320,292,37,milk);break;
      }
      case 44:{
        rect(0,0,640,360,grad(0,0,640,360,[ink,blue]));
        glow(440+95*beat,206,166,'#99f6f399');glow(143,103,150,'#f28bc578');
        rect(65,128,510,103,'#ffffff25',52);
        box(65,128,510,103,52);stroke('#ffffff77',1.5);
        for(let j=0;j<11;j++){
          const h=7+44*abs(sin(j*1.7+cycle*6))*sin((1+j)*PI/12);
          rect(103+7*j,180-h/2,4,h,lime,2);
        }
        const n=floor(12*u(.01,.79));
        text('请帮我记录这一刻的想法'.slice(0,n),205,182,27,white,'left');
        rect(208+min(11,n)*27,163,3,35,lime);break;
      }
      case 45:{
        const j=floor(3*t)%3, f=(t*3)%1;
        const words=['准备就绪','正在连接','连接成功'];
        const offset=1-smooth(phase(f,0,.32));
        for(let k=0;k<16;k++){
          const y=123+7*k, x=320+offset*(rnd(k+floor(t*35))-.5)*127;
          mask(0,y,640,7.2,()=>{
            if(offset>.02)text(words[j],x+22*offset,180,74,sun);
            text(words[j],x,180,74,colors[j]);
          });
        }
        for(let k=0;k<3;k++)rect(248+k*51,258,44,5,k===j?colors[j]:'#4e6077',3);
        break;
      }
      case 46:{
        rect(0,0,640,360,night);
        for(let j=0;j<19;j++){
          const a=cycle+(j*2.39);
          const x=320+cos(a)*233*sin(j*3.4)+33*cos(j*4+cycle);
          const y=180+sin(a)*124*cos(j*2.2);
          const r=5+12*rnd(j), col=[sky,lime,'#91b4ff'][j%3];
          glow(x,y,r*5,col+'55'); glow(x,y,r*1.8,col);
          dot(x,y,r*.32,white);
        }
        break;
      }
      case 47:{
        for(let j=0;j<3;j++){
          const f=(t*2+j*.24)%1;
          const at=p=>[83+475*p,258-151*p*(1-p)*(5-j*1.72)];
          for(let k=0;k<65;k++){
            const v=k/65,a=at(v),b=at(v+1/65),d=f-v;
            line(...a,...b,d>0&&d<.2?colors[j]:'#3f5267',d>0&&d<.2?4-13*d:1.5);
          }
          glow(...at(f),27,colors[j]);dot(...at(f),5,white);
        }
        dot(83,258,12,milk);dot(558,258,12,milk);break;
      }
      case 48:{
        const pts=[[91,199],[243,116],[389,245],[549,143]];
        const phaseTotal=(t*2)%1*3;
        for(let k=0;k<3;k++){
          const [x,y]=pts[k],[X,Y]=pts[k+1];
          const at=p=>[mix(x,X,p),mix(y,Y,p)-239*p*(1-p)];
          c.beginPath(); c.moveTo(x,y);
          c.quadraticCurveTo((x+X)/2,(y+Y)/2-119.5,X,Y); stroke(phaseTotal>k+1?sky:'#4c6079');
          if(phaseTotal>=k&&phaseTotal<k+1){
            const p=phaseTotal-k;
            glow(...at(p),30,white);dot(...at(p),7,lime);
          }
        }
        pts.forEach(([x,y],j)=>{
          const v=clip(1-abs(j-phaseTotal)*2);
          glow(x,y,41+24*v,colors[j]+'bb');dot(x,y,13+6*v,colors[j]);
        });
        break;
      }
      case 49:{
        rect(0,0,640,360,grad(0,0,640,310,[blue,sky]));
        glow(99+303*wave,85+58*beat,319,'#cbff70cc');
        group(0,0,()=>{
          rect(0,0,640,360,grad(0,0,640,360,['#ff8267','#e266aa',blue]));
          glow(463+84*beat,220,397,'#ffc957bf');
        },1,0,wave);
        text('渐入佳境',320,180,65,ink);break;
      }
      case 50:{
        const x=-230+1100*t;
        const fill=grad(x-184,0,x+184,0,['#64768f',sky,lime,white,sun,'#64768f']);
        text('点亮灵感',320,182,92,fill);
        glow(x,180,103,'#c9fa7325');
        break;
      }
    }
    c.restore();
  };
})();
