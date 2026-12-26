// Original motion studies. The caller supplies a 640 × 360 drawing space and
// a normalized five-second clock. Every frame is independent and seekable.
(() => {
  'use strict';
  const ink='#101b31', slate='#203452', paper='#f7f5ec', lime='#d6f76e',
        coral='#ff663e', aqua='#60e5d6', mist='#abc0d5', tau=Math.PI*2;
  const sat=x=>Math.max(0,Math.min(1,x)), mix=(a,b,p)=>a+(b-a)*p;
  const smooth=x=>sat(x)**2*(3-2*sat(x)), out=x=>1-(1-sat(x))**3;
  const wave=x=>.5-.5*Math.cos(tau*x), seed=i=>wave(i*15.51341);
  const font='system-ui,"PingFang SC","Microsoft YaHei",sans-serif';

  window.paintC=(c,i,t)=>{
    const ease=(a,b)=>smooth((t-a)/(b-a)), step=(a,d)=>out((t-a)/d);
    const span=(a,b)=>sat((t-a)/(b-a));
    function group(fn){c.save();fn();c.restore()}
    function at(x,y,scale,angle,fn){
      group(()=>{c.translate(x,y);c.rotate(angle);c.scale(scale,scale);fn()});
    }
    function fade(alpha,fn){
      if(alpha>0)group(()=>{c.globalAlpha*=sat(alpha);fn()});
    }
    function box(x,y,w,h,col,r=0){
      c.fillStyle=col;
      if(!r)c.fillRect(x,y,w,h);
      else {c.beginPath();c.roundRect(x,y,w,h,r);c.fill()}
    }
    const bg=col=>box(0,0,640,360,col);
    function disk(x,y,r,col){
      c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,tau);c.fill();
    }
    function ring(x,y,r,col,w=2,p=1){
      c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.arc(x,y,r,-tau/4,tau*(p-.25));c.stroke();
    }
    function line(pts,col,w=2,solid=false){
      c.beginPath();c.moveTo(...pts[0]);
      for(const pt of pts.slice(1))c.lineTo(...pt);
      if(solid){c.fillStyle=col;c.fill()}else{c.strokeStyle=col;c.lineWidth=w;c.stroke()}
    }
    function txt(s,x,y,size,col=ink,weight=800,align='center'){
      c.textAlign=align;c.textBaseline='middle';c.fillStyle=col;
      c.font=weight+' '+size+'px '+font;c.fillText(s,x,y);
    }
    function mask(x,y,w,h,fn,r=0){
      group(()=>{c.beginPath();c.roundRect(x,y,w,h,r);c.clip();fn()});
    }
    function beam(x,y,r,col){
      const g=c.createRadialGradient(x,y,0,x,y,r);
      g.addColorStop(0,col);g.addColorStop(1,col.slice(0,7)+'00');box(x-r,y-r,2*r,2*r,g);
    }
    function grad(x,y,dx,dy,a,b){
      const g=c.createLinearGradient(x,y,dx,dy);
      g.addColorStop(0,a);g.addColorStop(1,b);return g;
    }
    function mark(x,y,r,col,rot=0){
      at(x,y,r,rot,()=>{
        for(let j=0;j<4;j++){
          c.rotate(tau/4);box(-.09,-.92,.52,.87,col,[.42,.42,.04,.42]);
        }
      });
    }
    // Four original paper landscapes. Large silhouettes give cuts depth.
    function land(k,drift=0){
      const [sky,sun,far,near,low]=[
        ['#ffd5a2',coral,'#e48354','#9d442f','#452438'],
        ['#a9efdf',paper,'#36a7a5','#195068',ink],
        [slate,lime,'#395677','#1d334b','#091221'],
        ['#d4e6ff',paper,'#8e93df','#5b4a9e','#2c2248']
      ][k%4];
      bg(grad(0,20,0,410,sky,sun));disk(430-76*(k%3)+drift*.08,121,66,sun);
      for(let z=0;z<3;z++){
        const pts=[[-40,390]];
        for(let x=-40;x<=680;x+=12){
          const u=x+drift*(z+1)+k*110;
          pts.push([x,162+z*65+50*Math.sin(u*.009+z*4)+16*Math.cos(u*.019+z)]);
        }
        line([...pts,[680,390]],[far,near,low][z],1,true);
      }
      for(let j=0;j<3;j++){
        const x=130+j*39+drift*.3,y=86-13*Math.sin(j*3+1);
        line([[x-9,y-4],[x,y],[x+8,y-5]],low,2);
      }
    }
    function chart(x,y,scale,dark,accent=dark?lime:coral,p=1){
      at(x,y,scale,0,()=>{
        const fg=dark?paper:ink;
        box(-172,-102,344,204,dark?slate:paper,19);
        mark(-137,-66,18,accent);txt('本周概览',-62,-66,20,fg);
        txt('7 天',125,-66,16,fg,600);
        for(let n=0;n<4;n++)box(-142,-24+n*33,284,1,dark?'#40516a':'#dddcd6');
        for(let n=0;n<9;n++){
          const h=[29,43,33,81,46,69,92,63,108][n]*out(p*1.4-n*.05);
          box(-140+n*32,74-h,22,h,n===8?accent:dark?'#7f9cbd':'#a2b6c5',5);
        }
      });
    }
    function rays(p,col){
      for(let n=0;n<42;n++)at(320,180,1,n*tau/42,()=>{
        const r=44+seed(n)*80+130*p;
        line([[r,0],[r+40+seed(n+1)*130,0]],col,1+seed(n)*4);
      });
    }
    function flash(p,col=paper){fade(p,()=>bg(col))}
    function title(s,size,color=paper){txt(s,320,180,size,color,900)}
    function strip(s,col,pitch=83,y=180,size=82){
      [...s].forEach((ch,n)=>txt(ch,320+(n-(s.length-1)/2)*pitch,y,size,col,900));
    }
    c.save();c.lineCap='round';c.lineJoin='round';c.beginPath();c.rect(0,0,640,360);c.clip();
    bg(ink);
    switch(i){
    case 101:{
      const a=ease(.19,.43),b=ease(.43,.75);
      at(320,180,1+(t<.43?.85*a:.45*(1-b)),0,()=>{
        c.translate(-320,-180);land(t<.43?0:1,t*28);
      });
      flash(ease(.34,.43)-ease(.45,.6),'#fff');break;
    }
    case 102:{
      const x=ease(.28,.57);
      for(let n=0;n<2;n++)at(640*(n-x),0,1,0,()=>{
        mask(0,0,640,360,()=>land(n+1,36*t));
      });
      fade(3*x*(1-x),()=>{for(let n=0;n<46;n++)box(780*seed(n)-360*x,8*n,245,2,paper)});
      break;
    }
    case 103:{
      land(2,28*t);const f=ease(.15,.87);
      at(320,180,1,(-1+f)*.12,()=>{
        const w=104+720*f,h=168+290*f;
        box(-w/2-5,-h/2-5,w+10,h+10,paper,29);
        mask(-w/2,-h/2,w,h,()=>{c.rotate((1-f)*.12);c.translate(-320,-180);land(0,-22*t)},24);
      });break;
    }
    case 104:{
      bg('#211b32');const p=span(.09,.43),v=1/(1+10*(1-p));
      at(320,180,1,-.25,()=>{
        for(let n=0;n<20;n++){
          c.rotate(tau/20);line([[40,0],[430,13],[430,-13]],n%2?coral:'#a12c42',1,true);
        }
      });
      at(320,180,1.4*v+.2*Math.sin(span(.43,.54)*Math.PI),-.18,()=>{
        c.transform(1,0,-.16,1,0,0);
        for(let k=20;k>=0;k-=2)txt('冲！',-k,6+k,139,k?ink:paper,1000);
      });flash(.65*wave(span(.39,.49)));break;
    }
    case 105:{
      const f=span(.1,.4),jerk=wave(span(.4,.49));
      bg(ink);ring(320,180,132,slate,20);ring(320,180,132,lime,10,.08+.87*f);
      fade(wave(span(.4,.71)),()=>rays(span(.4,.71),aqua));
      at(320,171+jerk*16,1+1.3*(1-f)**3-.16*jerk,-.12*(1-f),()=>{
        txt('98',0,0,134,lime,900);txt('最终得分',0,80,19,paper);
      });break;
    }
    case 106:{
      const p=span(.21,.77),v=out(p);
      at(320,180,1,t*.55,()=>{
        const spike=Array.from({length:28},(_,n)=>{
          const r=(n%2?64:160+seed(n)*60)*(.19+v*.81);
          return [r*Math.cos(n*tau/28),r*Math.sin(n*tau/28)];
        });
        line(spike,coral,1,true);disk(0,0,12+v*42,lime);
      });
      fade(1-p,()=>{rays(v,coral);ring(320,180,230*v,paper,10*(1-p)+1)});
      flash(.55*wave(span(.2,.28)));break;
    }
    case 107:{
      bg(paper);const f=ease(.1,.55)-ease(.76,.97);
      at(320,180,1,-.24,()=>{
        line([[-278,0],[278,0]],mist,1);
        for(let n=0;n<5;n++){
          const x=(n-2)*(27+76*f),r=[91,86,60,88,98][n];
          at(x,0,1,0,()=>{
            c.scale(.48,1);disk(-29,0,r,ink);box(-29,-r,29,2*r,ink);
            disk(0,0,r,[slate,coral,aqua,mist,slate][n]);ring(0,0,r-8,ink,3);
            disk(0,0,r*.65,ink);disk(5,0,r*.52,'#245975');disk(15,-18,13,aqua);
            ring(0,0,r*.79,paper,3,.33);
          });
        }
      });break;
    }
    case 108:{
      const p=ease(.08,.79);
      bg('#adcabe');
      at(320,180,1+4*p**3,-.65*(1-p),()=>{
        for(let x=-6;x<=6;x++)for(let y=-6;y<=6;y++){
          if(!x&&!y)continue;
          const X=x*81-30,Y=y*68-25;
          box(X+5,Y+7,60,50,'#799e9c');box(X,Y,60,50,seed(13*x+y)>.4?paper:mist,3);
          box(X+7,Y+7,21,15,slate);
        }
        disk(0,0,29,slate);ring(0,0,24,paper,2);txt('H',0,2,29,lime);
      });
      ring(320,180,72+15*wave(t*3),paper,2,.78);break;
    }
    case 109:{
      bg('#225c64');
      const x=92+460*(t<.31?t*1.45:t<.69?.45:.45+(t-.69)*1.77),y=276-152*Math.sin((x-92)/460*Math.PI);
      line([[0,298],[640,298]],paper,3);ring(85,298,130,paper,3);
      disk(x,y,38,coral);ring(x,y,36,ink,3);line([[x-36,y],[x+36,y]],ink,3);
      line([[x,y-36],[x,y+36]],ink,3);ring(x-48,y,36,ink,2,.33);
      fade(ease(.3,.35)-ease(.62,.69),()=>{
        ring(x,y,55,lime,5,step(.31,.22));line([[x+48,y+29],[401,209],[502,209]],lime,2);
        txt('最高点',457,188,24,paper);
      });break;
    }
    case 110:{
      const p=ease(.03,.46),x=95+225*p;
      for(let n=0;n<3;n++){
        const u=94+n*226;fade(.23,()=>chart(u,186,.59,true));
      }
      line([[70,-40],[178,-40],[x+153,318],[x-153,318]],grad(115,0,x,322,'#fffebb70','#ffffce00'),1,true);
      beam(x,182,191,'#ceef8e88');chart(320,187,.61+.29*p,false,coral,p);break;
    }
    case 111:case 112:case 113:{
      const p=wave(t),x=36+568*p;
      if(i===111){
        chart(320,180,1.32,true);beam(x,180,145,'#56ffe578');
        mask(x-79,0,158,360,()=>chart(320,180,1.32,false));
        box(x-79,39,2,282,aqua);box(x+77,39,2,282,aqua);
      }else if(i===112){
        for(let n=0;n<3;n++){
          const X=179+n*284-306*p;
          mask(X-133,61,266,250,()=>{
            c.translate(X-320,0);land(n,15*t);txt(['春','夏','秋'][n],320,193,80,paper);
          },16);
        }
        bg(grad(0,0,400,0,'#101b31ff','#101b3100'));beam(565,45,265,'#ffffc99a');
        line([[533,49],[598,49],[598,114]],lime,5);
      }else{
        const r=32+674*(ease(.03,.71)-ease(.78,1));
        chart(320,180,1.4,true);group(()=>{
          c.beginPath();c.arc(82,42,r,0,tau);c.clip();chart(320,180,1.4,false);
        });beam(82,42,196,'#fffbba82');ring(82,42,r,lime,3);
      }break;
    }
    case 114:{
      bg('#b8e2df');const p=ease(.03,.96);
      at(323,183,1,-.27,()=>{
        c.transform(.72,.06,-.23,.93,0,0);
        for(let n=0;n<3;n++){
          const x=388*(n-p*2);
          box(x-166,-89,344,204,'#4d9997',21);chart(x,0,1,n!==1,n===1?coral:lime);
        }
      });break;
    }
    case 115:{
      const bars=[[0,0,0,100],[0,0,50,67],[50,67,100,0],[100,0,100,100],
        [145,0,235,0],[235,0,235,100],[235,100,145,100],[145,100,145,0],
        [278,0,324,100],[324,100,370,0],[413,0,413,100],[413,0,499,0],[413,50,480,50],[413,100,499,100]];
      c.lineCap='square';
      bars.forEach(([x,y,X,Y],n)=>{
        const u=1-ease(n*.027,n*.027+.34)+ease(.81,.99);
        at(71+x+(seed(n+1)-.5)*360*u,130+y+(seed(n+9)-.5)*260*u,1,u*(n%3-1),()=>{
          line([[0,0],[X-x,Y-y]],n%3===0?aqua:paper,16);
        });
      });break;
    }
    case 116:{
      land(t<.44?3:1);const v=wave(span(.23,.63));
      if(!v)break;
      for(let n=0;n<18;n++){
        const x=(seed(n+Math.floor(t*20))-.5)*280*v;
        mask(0,n*20,640,20,()=>{
          c.translate(x,0);land((n%2&&v>.35)!==(t<.44)?3:1);
          fade(v*.44,()=>bg(n%2?coral:aqua));
        });
      }break;
    }
    case 117:{
      const a=t*tau,p=ease(.08,.22)-ease(.78,.92),u=mix(460*(t-.5),0,p);
      beam(320,180,258,'#295977');
      const bits=Array.from({length:24},(_,n)=>({
        x:320+u+Math.cos(n*2.4+a)*(118+94*seed(n)),y:45+270*seed(6+n),
        z:Math.sin(n*2.4+a),n
      }));
      bits.push({x:320+u,y:180,z:0,n:-1});
      bits.sort((a,b)=>a.z-b.z).forEach(({x,y,z,n})=>{
        if(n===-1){disk(x,y,79,coral);ring(x,y,71,paper,3,.56);mark(x,y,47,paper,a)}
        else at(x,y,1+z*.45,n+a,()=>line([[-16,-7],[4,12],[16,-8]],z>0?lime:mist,1,true));
      });break;
    }
    case 118:{
      const p=ease(.06,.81);bg(grad(0,60,0,330,slate,ink));
      at(320,182,3.2-2.96*p,0,()=>{
        for(let n=1;n<11;n++)ring(0,0,n*168,'#435676',3);
        beam(0,0,130,'#c6fa7942');disk(0,-26,17,paper);box(-23,-4,46,55,lime,17);
        box(-18,39,13,36,mist,6);box(5,39,13,36,mist,6);
      });break;
    }
    case 119:{
      for(let n=3;n>=0;n--){
        const z=n+1.8-3*t;
        if(z<.24)continue;
        at(320+86*Math.sin(n*3)/z,180,1/z,-.14+.12*n,()=>{
          c.globalAlpha*=smooth((z-.24)/.62);
          box(-238,-130,476,260,'#07131b',15);box(-238,-130,476,40,slate,15);
          [coral,lime,aqua].forEach((col,j)=>disk(-211+20*j,-110,6,col));
          ['> build scene','  tracks    06','  frames   150','> ready _'].forEach((s,j)=>txt(s,-199,-54+44*j,26,j%3?paper:lime,650,'left'));
        });
      }break;
    }
    case 120:{
      // Paint the moving landscape only into the two glyphs.
      c.clearRect(0,0,640,360);title('海 岸',199,ink);
      group(()=>{
        c.globalCompositeOperation='source-atop';land(1,180*t);
        c.globalCompositeOperation='destination-over';bg(paper);
      });
      txt('C O A S T',320,312,18,ink,600);break;
    }
    case 121:{
      const p=ease(.04,.55)-ease(.76,1);
      for(const side of [-1,1])at(320+side*(113+71*(1-p)),182+side*(1-p)*144,1,-side*(1-p)*.25,()=>{
        txt(side<0?'慢点':'看清',0,0,98,side<0?paper:lime);
      });break;
    }
    case 122:case 123:{
      const p=wave(t);
      function skin(dark){
        bg(dark?ink:'#ccdfda');chart(320,154,1.08,dark);
        box(278,281,84,43,dark?lime:ink,24);disk(dark?340:300,302,16,dark?ink:paper);
      }
      skin(false);group(()=>{
        c.beginPath();
        if(i===122){const x=p*893-108;c.moveTo(-200,0);c.lineTo(x+70,0);c.lineTo(x-70,360);c.lineTo(-200,360)}
        else c.arc(320,301,12+p*449,0,tau);
        c.clip();skin(true);
      });if(i===123)ring(320,301,12+p*449,lime,2);break;
    }
    case 124:{
      const p=(ease(.12,.35)+ease(.41,.64)+ease(.72,.95));
      line([[0,241],[640,241]],mist,2);line([[0,241],[320,241]],lime,5);
      for(let n=0;n<4;n++){
        const x=320+(n-p)*221,h=1-sat(Math.abs(n-p));
        disk(x,241,7+6*h,lime);ring(x,241,13+7*h,slate,3);
        txt('V'+(n+1)+'.0',x,288,24,paper);
        at(x,125,.47+.31*h,0,()=>chart(0,0,1,h<.5,coral,.5+n*.15));
      }break;
    }
    case 125:{
      const p=ease(.16,.58);
      land(1,19*t);flash(.5,ink);
      at(320-206*p,172-121*p,1-.71*p,0,()=>{
        box(-248,-70,496,140,lime,29);txt('第一章  启程',0,2,73);
      });fade(ease(.52,.78),()=>txt('沿海向南',320,198,77,paper));break;
    }
    case 126:{
      const n=Math.min(2,Math.floor(t*3)),p=t*3-n;
      at(320,180,1+p*.28,0,()=>{
        c.translate(-320,-180);land(n,50*p);flash(.27,ink);title(['启程','越过','抵达'][n],102);
      });box(0,0,640,34,ink);box(0,326,640,34,ink);break;
    }
    case 127:{
      land(t<.5?1:0,36*t);const x=1680*ease(.08,.92)-870;
      at(x,190,1,-.14,()=>{
        box(-20,-280,827,560,ink);box(0,-280,18,560,slate);
        for(let n=0;n<4;n++)box(729+20*n,-280,4,560,slate);
      });break;
    }
    case 128:{
      const p=ease(.03,.32)-ease(.49,.78);
      land(2);for(const s of [-1,1])at(320+s*(338+500*(1-p)),180,1,0,()=>{
        line([[-340,-180],[380,-180],[296,180],[-424,180]],s<0?aqua:coral,1,true);
        txt(s<0?'冷':'暖',-s*173,5,133,ink);
      });
      fade(ease(.29,.32)-ease(.43,.49),()=>{disk(320,180,53,ink);title('VS',43)});
      flash(.6*wave(span(.29,.36)));break;
    }
    case 129:{
      land(t<.5?2:0,24*t);const p=ease(.11,.89);
      group(()=>{
        c.globalCompositeOperation='screen';
        beam(-511+1630*p,102,460,'#fb3e0f');beam(-709+1987*p,331,467,'#ffb257');
        flash(wave(span(.35,.65)), '#fff4ce');
      });break;
    }
    case 130:{
      const p=span(.12,.74);
      land(3,41*t);at(320,180,1+10*p**4,0,()=>{
        ring(0,0,92,ink,44);
        group(()=>{c.beginPath();c.arc(0,0,70,0,tau);c.clip();
          c.scale(1/(1+10*p**4),1/(1+10*p**4));c.translate(-320,-180);land(1,-36*t);
        });
        txt('G',-186,3,296,ink,900);
      });break;
    }
    case 131:{
      bg('#dce9e3');box(112,24,416,56,paper,17);ring(148,51,9,ink,3);
      line([[154,57],[161,64]],ink,3);
      const s='海边日落'.slice(0,Math.floor(step(.04,.44)*4));
      txt(s+'│',186,52,23,ink,600,'left');
      ['山间日出','海边日落','海边灯塔'].forEach((str,n)=>{
        const match=str.startsWith(s),y=128+83*n-(n>0?ease(.06,.31)*83:0);
        fade(match?1:0,()=>{
          box(112,y-35,416,70,paper,13);
          at(128,y-27,.15,0,()=>land([2,0,1][n]));
          txt(str,245,y,22,ink,650,'left');txt('↗',493,y,24);
        });
      });
      const p=ease(.49,.82);
      fade(p*3,()=>mask(112,90,416,242*p,()=>{
        at(112,90,.65,0,()=>land(0,t*12));txt('海边日落',231,275,38,paper);
      },15));break;
    }
    case 132:case 133:case 134:case 135:{
      const chars='看见每一刻';
      if(i===134){
        const path=[];
        for(let x=0;x<=640;x+=8)path.push([x,180+58*Math.cos(x*.009)]);
        line(path,slate,3);
      }
      if(i===135){bg(paper);box(38,252,564,4,ink)}
      [...chars].forEach((ch,n)=>{
        let x=125+n*98,y=180,a=0;
        const u=span(.015+n*.065,.43+n*.065),h=1-out(u);
        const draw=()=>at(x,y,1,a,()=>txt(ch,0,0,85,i===135?(n===2?coral:ink):n===2?lime:paper));
        if(i===132){y+=120*h;mask(0,105,640,131,draw)}
        if(i===133){x+=h*(seed(n)-.5)*395;y+=h*(seed(n+4)-.5)*390;a=h*(n-2)*.83;draw()}
        if(i===134){
          x-=535*h;y+=58*Math.cos(x*.009);a=Math.atan(-.522*Math.sin(x*.009));draw();
        }
        if(i===135){
          const k=span(.01+n*.075,.59+n*.075);
          const b=k<.54?1-(k/.54)**2:.37*(1-k)*Math.abs(Math.sin((k-.54)*19));
          y=209-269*b;a=b*(n-2)*.46;draw();
        }
      });break;
    }
    case 136:case 137:{
      const s='听见这一拍',n=s.length;
      strip(s,slate,98,164,83);
      if(i===136){
        [...s].forEach((ch,k)=>{
          const p=wave(span(k*.155,k*.155+.3));
          at(124+98*k,164,1+.15*p,0,()=>{
            txt(ch,0,0,83,p>.3?lime:paper,Math.round(3+6*p)*100);
            c.lineWidth=.2+p*5;c.strokeStyle=c.fillStyle;c.strokeText(ch,0,0);
          });
        });
      }else{
        const p=ease(.03,.92);
        mask(0,0,75+490*p,360,()=>strip(s,aqua,98,164,83));
        box(75,241,490,4,slate);box(75,241,490*p,4,aqua);disk(75+490*p,243,8,aqua);
      }break;
    }
    case 138:{
      const err='视频粗减',fix='视频粗剪';
      const s=t<.5?err.slice(0,Math.min(4,Math.floor(t*16))):t<.64?fix.slice(0,-1):fix;
      box(76,122,488,116,slate,23);txt('›',123,174,53,mist);
      [...s].forEach((ch,n)=>txt(ch,207+66*n,180,56,n===3?(t<.5?coral:lime):paper));
      if(t>.27&&t<.5)box(378,214,56,5,coral);
      if(t<.66||wave(t*4)>.5)box(172+66*s.length,150,4,60,paper);break;
    }
    case 139:{
      const p=ease(.49,.92);
      at(320,180,1-.48*p,0,()=>{
        const v=1-ease(.35,.72);
        fade(v,()=>chart(0,0,v,true));
        for(const s of [-1,1]){
          const a=1-ease(s===1?.16:0,s===1?.52:.39);
          fade(a,()=>{
            const x=s*(240-90*(1-a));
            box(x-46,-102,92,204,paper,15);
            for(let n=0;n<4;n++)box(x-25,-75+n*46,50,18,n?mist:coral,7);
          });
        }
        fade(1-p,()=>{box(-286,-153+42*p,572,37,slate,11);disk(-255,-135+42*p,7,aqua)});
      });fade(ease(.51,.81),()=>mark(320,180,78,lime));break;
    }
    case 140:{
      const p=ease(.08,.71);
      beam(320,180,207,'#297c87');
      at(320,180,1+.35*Math.sin(Math.PI*p),p*tau/4,()=>{
        c.scale(Math.abs(Math.cos(p*tau/2))+.009,1);
        box(-84,-84,168,168,p<.5?paper:lime,42);
        if(p<.5){
          ring(-8,-9,35,ink,10);line([[20,19],[49,48]],ink,10);
        }else mark(0,0,65,ink,1.57*p);
      });fade(wave(span(.29,.76)),()=>ring(320,180,125+87*p,lime,3));break;
    }
    case 141:{
      const p=ease(.12,.66),w=488-329*p;
      box(320-w/2,144-44*p,w,72+88*p,paper,33+15*p);
      fade(1-p*2,()=>{txt('输入想法',199,182,25,slate);box(267,161,3,38,aqua)});
      at(520-200*p,180,1+1.55*p,p*tau,()=>{
        disk(0,0,25,lime);if(p<.5)line([[-10,0],[10,0],[1,-9],[10,0],[1,9]],ink,3);
        else mark(0,0,20,ink);
      });break;
    }
    case 142:{
      bg(paper);line([[60,295],[580,295]],mist,2);
      for(let n=0;n<14;n++){
        const x=70+36*n,h=(87+13*n+37*Math.sin(1.48*n))*step(.04*n,.37);
        box(x,295-h,27,h,grad(x,295-h,x,312,n%4===0?coral:lime,n%4===0?'#ffc099':'#1da9b3'),10);
      }break;
    }
    case 143:{
      const v=ease(.11,.29)+ease(.39,.58)+ease(.71,.9);
      txt('今天去',190,180,65,paper);
      box(308,122,230,114,lime,22);
      mask(309,124,228,110,()=>['海边','山顶','林间','远方'].forEach((s,k)=>{
        const p=110*(k-v);
        fade(.22*wave(3*v),()=>{txt(s,423,180+p-10,67);txt(s,423,180+p+10,67)});
        txt(s,423,180+p,67);
      }));break;
    }
    case 144:{
      box(58,78,524,204,slate,26);disk(100,115,7,coral);txt('正在聆听',164,115,19,paper);
      for(let k=0;k<53;k++){
        const x=88+k*8.8;
        const h=8+94*wave(k*.14+t*6)*(.18+.82*wave(k*.072+t*2))*Math.sin(k/52*Math.PI);
        box(x,198-h/2,5,h,k>35?lime:aqua,3);
      }break;
    }
    case 145:case 146:{
      const rects=[[67,42,296,112],[378,42,195,112],[67,168,146,150],[228,168,135,150],[378,168,195,150]];
      rects.forEach(([x,y,w,h],n)=>{
        const p=step(.12*n,.34),color=[lime,aqua,paper,coral,mist][n],wire=i===146;
        box(x,y,w,h,slate,18);
        if(wire){
          group(()=>{
            const d=(w+h)*2-29;
            c.beginPath();c.roundRect(x,y,w,h,18);c.strokeStyle=aqua;c.lineWidth=3;
            c.setLineDash([d,d]);c.lineDashOffset=d*(1-p);c.stroke();
          });
        }else fade(p,()=>box(x,y,w,h,color,18));
        fade(p,()=>{
          const col=wire?aqua:ink;
          if(n===0)txt('1,280',x+93,y+57,47,col);
          if(n===1)mark(x+w*.5,y+56,42,col,p);
          if(n===2||n===3)ring(x+w/2,y+h/2,36,col,11,p*(n===2?.75:.42));
          if(n===4)for(let j=0;j<6;j++){
            const H=p*[38,80,63,98,54,77][j];box(x+24+26*j,y+122-H,15,H,col,6);
          }
        });
      });break;
    }
    case 147:{
      const p=ease(.08,.4);
      if(t<.43){
        rays(p,slate);mark(186+83*p,180,73,lime,p*tau);txt('夏木',408+60*p,180,98,paper);
      }else{bg(paper);mark(320,180,99,ink)}
      flash(wave(span(.35,.54)),'#ffffff');break;
    }
    case 148:{
      land(0,21*t);for(let n=0;n<10;n++){
        const p=ease(.06*n,.06*n+.35);
        mask(n*64,0,64*p,360,()=>land(2,-17*t));
        if(p>0&&p<1)box(n*64+64*p,0,4,360,lime);
      }break;
    }
    case 149:{
      const p=ease(.13,.34)+ease(.48,.71);
      for(let n=-1;n<=3;n++){
        const x=320+(n-p)*393;
        at(x,170,.58,0,()=>{c.translate(-320,-180);land((n+4)%4,t*32)});
      }
      for(let n=-2;n<25;n++)for(const y of [40,289])box(n*33-p*393%33,y,19,12,paper,3);
      flash(.18,ink);txt(['出发','路上','归来'][Math.round(p)],320,178,68,paper);break;
    }
    case 150:{
      const p=ease(.09,.39)+ease(.49,.81);
      ['发现','连接','延伸'].forEach((s,n)=>{
        const u=n-p;
        if(Math.abs(u)>.94)return;
        at(320+400*u,180,1,u*1.2,()=>{
          if(n===0)disk(0,0,135,lime);
          if(n===1)box(-127,-127,254,254,aqua,36);
          if(n===2)line([[-152,0],[0,-151],[152,0],[0,151]],coral,1,true);
          txt(s,0,0,64);
        });
      });break;
    }
    }
    c.restore();
  };
})();
