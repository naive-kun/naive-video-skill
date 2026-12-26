// Original demonstrations, drawn entirely in a 640 × 360 design space.
// Every frame can be scrubbed, including the two wipes and the audio cue.
(() => {
  const PI = Math.PI, ink = '#1b2021', lime = '#c4f66c', cream = '#faf8f0';
  const mix = (a,b,u) => a+(b-a)*u;
  const unit = (v,a=0,b=1) => Math.max(0,Math.min(1,(v-a)/(b-a)));
  const ease = (v,a,b) => { const u=unit(v,a,b); return u*u*(3-2*u); };
  const smooth = (v,a,b) => { const u=unit(v,a,b); return u<.5 ? 8*u**4 : 1-8*(1-u)**4; };
  const bump = (v,a,b,c) => ease(v,a,b)-ease(v,b,c);
  const wobble = v => (Math.sin(v*57.2)+Math.sin(v*17.3)+Math.sin(v*10.1))/3;
  function painter(c) {
    const group = (x,y,s,fn,alpha=1) => {
      if (alpha<=0 || s<=0) return;
      c.save(); c.translate(x,y); c.scale(s,s); c.globalAlpha*=unit(alpha); fn(); c.restore();
    };
    const gradient = (x,y,X,Y,...colors) => {
      const g=c.createLinearGradient(x,y,X,Y);
      colors.forEach((color,i)=>g.addColorStop(i/(colors.length-1),color));
      return g;
    };
    function box(x,y,w,h,r,color) {
      c.beginPath(); c.roundRect(x,y,w,h,r);
      if (color) { c.fillStyle=color; c.fill(); }
      else c.clip();
    }
    const fill = color => { c.fillStyle=color; c.fillRect(0,0,640,360); };
    function orb(x,y,r,color) {
      c.beginPath(); c.arc(x,y,r,0,2*PI); c.fillStyle=color; c.fill();
    }
    function glow(x,y,r,color) {
      const g=c.createRadialGradient(x,y,0,x,y,r);
      g.addColorStop(0,color); g.addColorStop(1,color.slice(0,7)+'00'); orb(x,y,r,g);
    }
    function line(x,y,X,Y,w,color) {
      c.beginPath(); c.moveTo(x,y); c.lineTo(X,Y);
      c.lineWidth=w; c.lineCap='round'; c.strokeStyle=color; c.stroke();
    }
    function shape(color,...points) {
      c.fillStyle=color; c.beginPath(); c.moveTo(points[0],points[1]);
      for (let i=2;i<points.length;i+=2) c.lineTo(points[i],points[i+1]);
      c.closePath(); c.fill();
    }
    function text(str,x,y,size,color=ink,align='center',weight=650,face='system-ui') {
      const standardWeight=Math.round(weight/100)*100;
      c.font=standardWeight+' '+size+'px '+face+', "PingFang SC", "Hiragino Sans GB", sans-serif';
      c.textAlign=align; c.textBaseline='middle'; c.fillStyle=color; c.fillText(str,x,y);
    }
    const micro = (str,x,y,color=ink,size=13,align='left') => text(str,x,y,size,color,align,600,'Menlo');
    function shadow(x,y,w,h,r,color,blur=24) {
      c.save(); c.shadowColor='#10132236'; c.shadowOffsetY=7; c.shadowBlur=blur;
      box(x,y,w,h,r,color); c.restore();
    }
    const cursor = (x,y,s) => group(x,y,s,()=>{
      c.shadowColor='#11192855'; c.shadowBlur=7; c.shadowOffsetY=4;
      c.beginPath(); c.moveTo(0,0);
      [[9,40],[17,26],[29,44],[36,39],[24,22],[40,20]].forEach(([a,b])=>c.lineTo(a,b));
      c.closePath(); c.lineJoin='round'; c.lineWidth=5; c.strokeStyle='white'; c.stroke();
      c.shadowBlur=0; c.shadowOffsetY=0; c.fillStyle='#111515'; c.fill();
    });
    function tick(x,y,s,color) {
      line(x-8*s,y,x-2*s,y+6*s,3*s,color); line(x-2*s,y+6*s,x+9*s,y-7*s,3*s,color);
    }

    // S01. Camera and cursor are independent. The pointer lands first.
    function pointer(t) {
      const cam=smooth(t,.12,.39)-smooth(t,.72,.95);
      const fly=ease(t,.075,.31)-ease(t,.75,.96);
      const down=bump(t,.4,.42,.475), done=ease(t,.465,.55)-ease(t,.78,.94);
      const zoom=1+1.18*cam;
      const cameraX=mix(320,517,cam),cameraY=mix(180,83,cam);
      fill(gradient(70,0,530,360,'#9cace4','#e3dff4','#b3a6de'));
      group(320-cameraX*zoom,180-cameraY*zoom,zoom,()=>{
        shadow(34,28,572,304,19,cream);
        text('剪辑台',60,72,22,ink,'left',780);
        micro(' /  旅行手记',146,72,'#747582',15);
        line(56,107,580,107,1,'#dcdcdc');
        group(517,72,1-.09*down,()=>{
          box(-63,-23,126,46,12,ink);
          box(-61,-22,122,43,11,done>.35?lime:ink);
          if(done>.35){ tick(-37,0,.85,ink);text('已导出',10,0,17); }
          else {text('导出视频',-9,0,17,cream);text('↗',41,0,18,lime);}
        });
        box(56,123,305,180,11,gradient(0,123,0,303,'#7394b2','#fab186','#b06450'));
        group(0,0,1,()=>{
          box(56,123,305,180,11);
          orb(256,205,40,'#ffe0a0');
          shape('#875f6d',56,218,134,191,221,246,326,213,362,231,362,304,56,304);
          shape('#453c51',56,260,153,230,190,251,277,275,361,246,361,304,56,304);
          shape('#272943',56,241,187,280,215,277,361,305,56,305);
          micro('01  /  日落',76,148,cream);
        });
        text('画面设置',386,145,19,ink,'left');
        ['尺寸','帧率','质量'].forEach((v,i)=>{
          const y=191+43*i;
          text(v,386,y,16,'#575857','left',500);
          box(450,y-16,130,33,8,'#eeeee7');
          micro(['16 : 9','30 fps','高'][i],463,y,ink,15);
          line(555,y-2,560,y+3,1.8,'#898c85'); line(560,y+3,565,y-2,1.8,'#898c85');
        });
      });
      const x=320+(mix(278,550,fly)-cameraX)*zoom;
      const y=180+(mix(238,82,fly)-cameraY)*zoom-30*Math.sin(PI*fly);
      const ping=unit(t,.42,.56);
      if(ping>0 && ping<1)group(x,y,1,()=>{
        c.beginPath(); c.arc(0,0,12+46*ping,0,2*PI);
        c.lineWidth=4; c.strokeStyle='#94bb4f'; c.stroke();
      },1-ping);
      cursor(x,y,1-.26*down);
    }

    function checklist(t) {
      const phase=2*PI*t, reveal=[ease(t,0,.11),ease(t,.20,.32),ease(t,.47,.59)];
      const vanish=ease(t,.83,.985);
      fill(gradient(120,0,530,350,'#7abbb1','#cfcac0','#876f95'));
      glow(126+58*Math.sin(phase),242,270,'#e9f899');
      glow(527,138+50*Math.sin(phase),241,'#ffad8c');
      glow(385,360,236,'#6c65ab');
      const height=133+61*(reveal[1]+reveal[2]);
      group(320,180-height/2+20*vanish,1-.05*vanish,()=>{
        shadow(-193,0,386,height,24,'#ffffffdc');
        box(-165,21,122,32,16,'#d9f8c8');text('剪辑清单',-104,37,18,'#295b32');
        micro((reveal[2]>.4?'03':reveal[1]>.4?'02':'01')+' / 03',160,37,'#738379',14,'right');
        ['选出关键镜头','对准口播节奏','给结果留时间'].forEach((v,i)=>{
          const start=[0,.20,.47][i], rise=reveal[i], y=91+61*i;
          const a=i===0?1:rise;
          if(i && a>0)line(-160,y-31,160,y-31,1,'#20282715');
          group(-145,y+10*(1-rise),1-.10*(1-rise)+.04*bump(t,start+.07,start+.115,start+.17),()=>{
            orb(0,0,18,'#285438');text(i+1,0,0,19,'white');
            text(v,37,0,28,ink,'left',700);
            if(t>start+.16)tick(286,0,ease(t,start+.16,start+.24),'#56a15a');
          },a);
        });
      },1-vanish);
    }

    function scroll(t) {
      fill('#302527');
      const stop=ease(t,.285,.385)-ease(t,.81,.89);
      const amount=(1-(1-unit(t,.04,.36))**3)-smooth(t,.84,1);
      const names=['整理素材','检查原声','标出口播','确定构图','剪去停顿','匹配字幕','添加章节','对齐音效','预览确认','导出成片','检查画面','复核音画','整理归档'];
      const center=1+8*amount;
      for(let i=0;i<names.length;i++){
        const y=180+74*(i-center);
        if(y< -38||y>398)continue;
        const focus=i===9?stop:0;
        group(320,y,1+.065*focus,()=>{
          box(-240,-30,480,60,11,focus>.25?'#ffa581':'#f4eae0');
          micro('09 · '+String(i+1).padStart(2,'0'),-214,0,'#49393c',16);
          text(names[i],-86,0,24,'#2c2224','left',670);
          micro(String(9+Math.floor(i/4)).padStart(2,'0')+':'+String(i%4*13+6).padStart(2,'0'),199,0,'#684e47',16,'right');
          if(focus>.25)tick(217,0,1,'#302328');
        },1-(i===9?0:stop*.46));
      }
      fill(gradient(0,0,0,360,'#302527cf','#30252700','#30252700','#30252700','#302527cf'));
      for (const sign of [-1,1]) {
        group(320+sign*(297-17*stop),180,stop,()=>shape('#ff9869',-sign*10,0,sign*6,-10,sign*6,10));
      }
    }

    // One deterministic illustrated landscape. The grade wipe never changes geometry.
    function coast(t,grade,night=false) {
      const palette=night?['#101b42','#795589','#ef9287','#fff8dc','#685475','#493e68','#2e3254','#182541','#111c35','#ffe5a7']:
       grade?['#758bbc','#f8b28a','#ffd580','#ffffcb','#b47379','#825870','#453952','#263449','#162639','#ffe1a7']:
       ['#787a7c','#bdbec0','#dfdfde','#fcfcfc','#999a9d','#7c7d80','#5b5c61','#313238','#18191c','#e7e7e7'];
      const [sky,mid,low,sun,far,hill,sea,deep,near,spark]=palette;
      const X=365+18*Math.sin(2*PI*t);
      fill(gradient(0,0,0,230,sky,mid,low));
      if(night)for(let i=0;i<52;i++)orb((i*83)%640,(i*41)%138,.6+(i%3)*.24,'#fff9e4a8');
      glow(X,139,126,sun+'73'); orb(X,139,night?31:53,sun);
      for(let i=0;i<4;i++){
        const pts=[-8,230];
        for(let x=-8;x<655;x+=7){
          const slope=1-Math.abs(Math.cos(x*.0049));
          const y=78+31*i+79*slope+13*Math.sin(x*.03+i*5)+5*wobble(x*.1+12*i);
          pts.push(x,y);
        }
        shape([far,hill,sea,deep][i],...pts,654,230);
      }
      box(0,210,640,150,0,gradient(0,210,0,360,mid,hill,sea));
      for(let i=0;i<58;i++){
        const y=212+2.45*i, shift=Math.sin(i*132+2*PI*t);
        const x=X+shift*(11+i*.87), span=8+Math.abs(Math.sin(i*77+PI*t*2))*32;
        line(x-span,y,x+span,y,1.7,spark+'93');
      }
      shape(deep,0,147,45,150,96,187,198,222,274,243,0,260);
      shape(near,0,287,111,306,240,360,0,360);
      shape(near,640,227,506,265,452,320,241,360,640,360);
      group(505,267,1,()=>{
        shape(cream,-12,0,-7,-64,7,-64,13,0);
        box(-11,-80,22,19,1,near);box(-7,-77,14,10,1,spark);
        shape(near,-16,-80,0,-92,16,-80);
        box(-15,-63,30,4,1,near);box(-3,-20,6,18,3,near);box(-2,-46,4,7,2,near);
      });
      for(let i=0;i<3;i++){
        const x=209+37*i+25*Math.sin(2*PI*t), y=67+21*Math.cos(i*5);
        line(x-8,y-3,x,y+1,2,deep); line(x,y+1,x+7,y-5,2,deep);
      }
    }
    function wipe(t) {
      const split=640*(.28+.48*ease(t,.06,.21)-.06*ease(t,.21,.285)-.37*ease(t,.39,.76)-.05*ease(t,.86,1));
      coast(t,true);
      group(0,0,1,()=>{box(0,0,split,360,0);coast(t,false);});
      ['原图','调色后'].forEach((v,i)=>{
        const x=i?555:80;
        box(x-50,28,100,36,18,'#10181abd');text(v,x,46,18,cream);
      });
      line(split,0,split,360,3,cream);
      orb(split,180,22,cream);
      for(const d of [-1,1]){
        line(split+d*5,175,split+d*10,180,2.5,ink);line(split+d*10,180,split+d*5,185,2.5,ink);
      }
    }

    // The broad post covers the entire view at each actual cut.
    function hiddenCut(t) {
      const dusk=t<.435||t>=.925;
      coast(t,true,dusk);
      const offset=-(t*480)%160;
      for(let j=0;j<6;j++)box(offset+j*160,311,7,55,1,'#0d1523');
      box(0,303,640,13,0,'#0d1523');box(0,301,640,3,0,'#65788c');
      for (const cut of [.435,.925]) {
        const x=640-1390*unit(t,cut-.132,cut+.132);
        if(x>=640 || x<=-750)continue;
        box(x,0,750,360,0,gradient(x,0,x+750,0,'#101722','#283343','#0e1421'));
        for(let i=0;i<=2;i++){
          const edge=x+15+354*i;
          line(edge,0,edge,360,4,'#354256');
          for(let y=40;y<=360;y+=90)orb(edge+9,y,4,'#52606b');
        }
      }
    }
    function chapter(t) {
      fill(gradient(0,0,640,360,'#121a1d','#253e38'));
      glow(522,248,290,'#6b9a5f72');
      const slide=smooth(t,.29,.465)-smooth(t,.833,.997);
      const doc=ease(t,.382,.513)-ease(t,.79,.93);
      group(320,214+45*(1-doc),.90+.10*doc,()=>{
        shadow(-268,-107,536,214,16,'#f8f8ef');
        text('今天拍什么？',-235,-58,29,ink,'left',750);
        line(-235,-23,235,-23,1,'#c6c9b8');
        ['天亮前，沿着海岸出发。','去找那座看得见日出的灯塔。'].forEach((v,i)=>{
          const prog=unit(t,.43+i*.124,.55+i*.124), width=24*prog*v.length;
          text(v.slice(0,Math.floor(prog*v.length)),-235,15+i*51,24,ink,'left',500);
          if(prog<1 && (i===0||prog>0))box(-234+width,1+i*51,3,28,1,'#498736');
        });
      },doc);
      group(mix(320,119,slide),mix(180,58,slide),1-.565*slide,()=>{
        box(-190,-56,380,112,23,lime);
        text('写好脚本',0,0,73,'#14201a','center',840);
      });
    }
    function voice(t) {
      const level=ease(t,.025,.087)-ease(t,.356,.405)+ease(t,.512,.558)-ease(t,.747,.803);
      const submit=ease(t,.798,.872)-ease(t,.94,1);
      fill(gradient(20,16,600,350,'#302747','#15132d'));
      glow(310,177,240+54*level,'#8d64ed65');
      group(320,186,1,()=>{
        const w=mix(502,74,submit);
        box(-w/2,-58,w,116,58,'#f5efff');
        for(let i=0;i<64;i++){
          const p=i/63, x=(p-.5)*(w-74), phase=i*.23+t*33;
          const height=4+level*(1-submit)*(16+67*Math.abs(wobble(phase*.2)))*Math.sin(p*PI)**.46;
          box(x-2,-height/2,4,height,2,i%6===0?'#4c3784':'#6343bf');
        }
        if(submit>.92){ orb(0,0,30,lime);tick(0,0,1.25,ink); }
      });
      const phrase=t<.15?'今天':t<.276?'今天去':'今天去海边';
      text(t>.62?'今天去海边，拍日出':t>.54?'今天去海边，拍':phrase,320,77,33,cream);
      const status=submit>.9?'已提交':level>.1?'正在听':'停顿';
      text(status,320,291,19,'#dfd5fc');
    }
    function click(t) {
      fill(gradient(0,0,600,340,'#422b27','#171719'));
      const hit=bump(t,.37,.42,.52), cue=ease(t,.412,.42)-ease(t,.55,.76);
      glow(320,119,200+cue*42,'#ff785445');
      group(320,110,1,()=>{
        box(-81,-46,162,94,21,'#6b3b2b');
        const y=-66+hit*19;
        box(-81,y,162,48-y,20,gradient(0,y,0,45,'#fa9d74','#984332'));
        box(-81,y,162,87,20,gradient(0,y,0,y+87,'#ffd4a7','#ff9569'));
        text('确认',0,y+43,34,'#421f1b','center',760);
        if(cue>0)group(0,0,1,()=>{
          for(const side of [-1,1])for(let i=-1;i<=1;i++){
            const x=side*(112+(t-.42)*100);line(x,26*i,x+20*side,39*i,4,'#ffcaa4');
          }
        },cue);
        cursor(37+88*(1-ease(t,.05,.34)+ease(t,.73,.97)),5+hit*12+32*(1-ease(t,.05,.34)+ease(t,.73,.97)),1-hit*.17);
      });
      const x=320+440*(.42-t);
      box(55,221,530,104,15,'#161719');
      group(0,0,1,()=>{
        box(55,221,530,104,15);
        for(let i=-96;i<100;i++){
          const X=x+4*i, h=2.4+Math.exp(-Math.abs(i)/(i<0?2.4:12))*(i===0?77:20+47*Math.abs(Math.sin(i*2.2)));
          box(X-1.35,273-h/2,2.7,h,1.35,X<=320?'#ffa377':'#c1ada6');
        }
      });
      line(320,208,320,336,2,cue>.3?lime:cream);
      shape(cream,313,206,327,206,320,215);
    }
    // R01–R03. One original speaker, separate set, type and subject planes.
    function studio(t,mode) {
      const seconds=t*5, data=mode===2, pair=mode===3;
      const enter=ease(t,.02,.12), leave=ease(t,.22,.42);
      const camera=1+(data ? .11 : pair ? .06 : .19)*(enter-leave);
      const board=data?ease(t,.24,.33)-ease(t,.84,.94):0;
      const corner=data?ease(t,.31,.42)-ease(t,.795,.895):0;
      const gest=pair?bump(t,.18,.35,.55)-bump(t,.45,.63,.84):0;
      const hand=mode===1?bump(t,.46,.62,.8):0;
      const path=(d,color)=>{c.fillStyle=color;c.fill(new Path2D(d))};
      const shade='#102e32', skin='#efac80', rust='#bb664b';
      const slide=(x,y,s,fn)=>group(x,y+10*(1-s),.94+.06*s,fn,s);
      group(320*(1-camera),134*(1-camera),camera,()=>{
        fill(gradient(0,0,640,320,'#f8f1dd','#d2e0d9','#acc5bf'));
        shape('#ffffff38',0,0,255,0,0,280);
        shape('#ffffff3a',0,310,282,0,354,0,31,360,0,360);
        box(546,0,94,360,0,'#87a8a0');
        for(let i=0;i<8;i++)box(553+i*12,0,3,360,0,'#48716d54');
        line(0,278,540,278,3,'#738f8533');
        box(0,282,640,78,0,'#8a6953');
        box(0,275,640,10,0,'#b59270');
        box(52,235,56,40,8,'#ae664c');
        for(let k=0;k<5;k++)group(80,238,1,()=>{
          c.rotate((k-2)*.52);
          path('M0 0 Q-19 -29 0 -52 Q19 -34 0 0',k%2?'#548873':'#3f6956');
        });
        if(mode===1){
          const show=ease(t,.41,.5)-ease(t,.81,.91), gap=103+79*ease(t,.54,.72);
          for(const d of [-1,1])group(320+d*gap,140+16*(1-show),.78+.22*show,()=>{
            text(d===-1?'差':'距',0,0,159,shade,'center',900);
          },show);
        }
        if(pair)for(const d of [-1,1]){
          const start=d<0?.19:.45,show=ease(t,start,start+.085)-ease(t,.83,.93);
          slide(320+d*184,136,show,()=>{
            text(d<0?'广角':'特写',0,0,61,shade,'center',900);
            const open=ease(t,start+.04,start+.15);
            box(-51*open,44,102*open,6,3,d<0?'#209663':'#bd6130');
          });
        }
      });
      if(data)group(0,0,1,()=>{
        fill(gradient(0,0,640,360,'#163b37','#081d25'));
        shadow(32,42,390,245,20,'#f8f6ed');
        text('100 张照片',55,76,23,shade,'left',750);
        text('示意',395,76,14,'#50665b','right');
        const extra=ease(t,.52,.594);
        for(let i=0;i<100;i++){
          const j=(i*43+21)%100, x=60+j%10*16.5,y=111+Math.floor(j/10)*16.3;
          const on=i<10?ease(t,.33+i*.008,.38+i*.008):i<20?ease(t,.52+(i-10)*.008,.57+(i-10)*.008):0;
          orb(x,y,4.9,'#d4ded5');
          if(on)orb(x,y,6.6*on,i<10?'#198957':'#da6b38');
        }
        const clear=ease(t,.765,.81);
        slide(242,133,ease(t,.402,.46)-clear,()=>text('近景 10 张',0,0,23,'#176442','left',800));
        slide(242,178,extra-clear,()=>text('远景 10 张',0,0,23,'#a04523','left',800));
        slide(242,235,ease(t,.59,.65)-clear,()=>text('只找回一半',0,0,23,shade,'left',800));
      },board);
      // Figure is drawn last. Scale about the lower edge to keep the torso grounded.
      const size=camera*(1-.44*corner);
      group(320+210*corner,360+226*(camera-1)*(1-corner),size,()=>{
        const nod=2*Math.sin(seconds*4.2),tilt=.04*Math.sin(seconds*3.1)+.06*gest;
        path('M-119 10 Q-110 -90 -85 -104 Q-59 -119 0 -126 Q59 -119 85 -104 Q110 -90 119 10Z',gradient(0,-130,0,0,'#366364','#123338'));
        box(-25,-157,50,58,20,skin);
        path('M-25 -151 H25 V-120 Q-5 -119 -25 -131Z',rust);
        path('M-39 -118 Q0 -85 39 -118 Q20 -60 -22 -92Z','#0c3036');
        group(gest*-5,-195+nod,1,()=>{
          c.rotate(tilt);
          for(const d of [-1,1])orb(60*d,10,13,'#d88766');
          box(-60,-70,120,139,52,skin);
          path('M-58 4 Q-80 -35 -58 -61 Q-50 -87 -11 -84 Q45 -98 61 -57 Q78 -34 58 1 L46 -35 Q30 -48 6 -36 Q-12 -23 -50 -28Z',shade);
          path('M-49 -60 Q-24 -88 29 -70 Q6 -71 -12 -58 Q-35 -46 -49 -60','#315453');
          for(const d of [-1,1]){
            const x=27*d;
            line(x-9,-9,x+9,-10,4,shade);
            c.beginPath();c.arc(x,6,21,0,2*PI);c.lineWidth=3.3;c.strokeStyle=shade;c.stroke();
            const blink=1-.94*(bump(t,.14,.158,.179)+bump(t,.7,.716,.734));
            line(x+gest*-3,6-3*blink,x+gest*-3,6+3*blink,5,shade);
            line(x-14,0,x-9,-5,3,'#fff6e585');
          }
          line(-6,3,6,3,3,shade);
          path('M0 10 L-5 23 L4 23Z','#ce7859');
          box(-12,35,24,4+7*Math.sin(seconds*9)**2,5,'#843f36');
        });
        for(const d of [-1,1]){
          const lift=pair?Math.max(0,-gest*d):d>0?hand:0;
          const x=d*(97+53*lift),y=52-(pair?176:219)*lift;
          line(d*78,-75,d*93,-10,48,'#255254');
          line(d*93,-10,x,y+22,38,'#376767');
          group(x,y,1,()=>{
            c.rotate(.14*d+lift*.15*d);
            box(-16,-23,32,51,16,skin);
            for(let k=0;k<4;k++)line(-12+8*k,-14,-12+8*k,-26-(k===2?11:4)*lift,7,skin);
            line(-10*d,7,-22*d,-7,10,skin);
          });
        }
      });
      const label=data?(t<.285?'先看看这些照片':t<.56?'从一百张里选二十张':t<.86?'近景远景各十张':'你更喜欢哪一种？'):
        pair?(t<.44?'先用广角交代环境':'再用特写看细节'):
        t<.39?'同一个场景':'差距是怎么拉开的？';
      c.font='700 18px system-ui,"PingFang SC",sans-serif';
      const width=c.measureText(label).width+36;
      box(320-width/2,306,width,39,9,'#0b2025ef');
      text(label,320,326,18,cream);
    }
    return {S01:pointer,S02:checklist,S03:scroll,S04:wipe,S05:hiddenCut,S06:chapter,S07:voice,S08:click,
      R01:t=>studio(t,1),R02:t=>studio(t,2),R03:t=>studio(t,3)};
  }
  const views=new WeakMap();
  window.paintShots=function(ctx,id,t){
    if(!views.has(ctx))views.set(ctx,painter(ctx));
    views.get(ctx)[id]?.(t);
  };
})();
