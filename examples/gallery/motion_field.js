// Eight original, silent study shots. Times in seconds. No source-video pixels.
// A host may override the example copy, e.g. paintFieldNotes(ctx, 'R08', 0.5, {first:'开始练习'}).
(function(root){
'use strict';
const black='#172125', green='#72cd69', mint='#cdff86', ivory='#faf9f3', grey='#687375';
const PI=Math.PI, tau=PI*2;
const sat=u=>Math.min(1,Math.max(0,u)),mix=(a,b,t)=>a+(b-a)*t;
const step=(t,a,b)=>sat((t-a)/(b-a));
const ease=(t,a,b)=>{const x=step(t,a,b);return x*x*x*(10+x*(-15+6*x))};
const enter=(t,a,b)=>1-(1-step(t,a,b))**4;
const pulse=(t,a,b,c,d)=>ease(t,a,b)-ease(t,c,d);
const config={
 R04:{questions:['第一步点哪里？','到这一步就卡住了','这个入口在哪？','我也没找到按钮']},
 R05:{cue:'落地时，看前轮上方',result:'压下去，回弹一次'},
 R06:{steps:['复制内容','逐行分类','手工排版'],keep:'核对原文',title:'整理一份纪要'},
 R07:{title:'同一批记录，三次核对',labels:['第一次筛选','换个条件','人工复核'],values:[8,14,18]},
 R08:{first:'做出原型',second:'拿到订单',join:'就等于',tail:'？'},
 R09:{arc:'六 颗 骰 子'},
 R10:{eyebrow:'一次练习',title:'如何安排练习时间？'},
 R11:{label:'回到第一次测试',date:'第一版',item:'导出表格',value:'少了两行'}
};
function draw(c,key,progress,input={}){
 const s=c.getTransform().a/2,t=Math.min(1,Math.max(progress,0))*5,opt={...config[key],...input};
 c.save();c.scale(.5,.5);c.lineCap='round';c.lineJoin='round';
 function group(x,y,k,r,opacity,fn){if(k<=0||opacity<=0)return;c.save();c.translate(x,y);c.rotate(r);c.scale(k,k);c.globalAlpha*=sat(opacity);fn();c.restore()}
 function rect(x,y,w,h,r=0,color){if(w<=0||h<=0)return;c.beginPath();if(r)c.roundRect(x,y,w,h,r);else c.rect(x,y,w,h);if(color){c.fillStyle=color;c.fill()}else c.clip()}
 function circle(x,y,r,color){c.beginPath();c.arc(x,y,r,0,tau);if(color){c.fillStyle=color;c.fill()}else c.clip()}
 function oval(x,y,rx,ry,fill){c.beginPath();c.ellipse(x,y,rx,ry,0,0,tau);c.fillStyle=fill;c.fill()}
 function line(x,y,u,v,w,color){c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.lineWidth=w;c.strokeStyle=color;c.stroke()}
 function text(a,x,y,size,color,weight=600,align='center',mx=1210,face='"PingFang SC","Hiragino Sans GB",sans-serif'){
   c.font=weight+' '+size+'px '+face;c.fillStyle=color;c.textBaseline='middle';c.textAlign=align;
   const len=c.measureText(a).width;c.fillText(a,x,y,Math.min(len+2,mx));
 }
 function grad(x,y,u,v,...colors){let g=c.createLinearGradient(x,y,u,v);colors.forEach((a,i)=>g.addColorStop(i/(colors.length-1),a));return g}
 function shade(x,y,r,a,b){let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,a);g.addColorStop(1,b);return g}
 function fill(a){rect(0,0,1280,720,0,a)}
 function depth(blur,dy,alpha,fn){c.save();c.shadowColor='rgba(9,19,21,'+alpha+')';c.shadowOffsetY=dy*s;c.shadowBlur=blur*s;fn();c.restore()}
 function paper(x,y,w,h,curve,co){depth(24,13,.22,()=>rect(x,y,w,h,curve,co));rect(x,y+1,w,2,1,'#ffffff77')}
 function sign(x,y,k,col){group(x,y,k,0,1,()=>{circle(0,0,25,col);line(-11,0,-3,9,5,ivory);line(-3,9,12,-9,5,ivory)})}
 function ribbon(a,y=610){c.font='600 32px "PingFang SC",sans-serif';let w=Math.min(1060,c.measureText(a).width+58);rect(640-w/2,y-31,w,62,31,'#111b21ea');text(a,640,y,32,ivory,600,'center',w-35)}
 function stage(){
   fill(grad(0,0,1100,1000,'#efebde','#dfdbce','#c7c9c0'));
   fill(grad(160,60,700,940,'#ffffff48','#ffffff00','#5e553c19'));
   for(let i=0;i<4;i++)group(1200-i*186,-120,1,.38,.16,()=>rect(0,0,90,1260,0,grad(0,0,90,0,'#ffffff09','#ffffffdd','#ffffff20')))
 }
 function clip(x,y,r){
   group(x,y,1,r,1,()=>{depth(6,3,.18,()=>rect(-32,-5,64,33,5,grad(0,-5,0,28,'#444b4a','#101918')));
    for(let side of [-1,1]){line(side*23,4,side*16,-39,4,'#a4aaaa');line(side*23,4,side*16,-39,1,'white')}line(-16,-39,16,-39,4,'#a4aaaa')})
 }
 function cutout(x,y,w,h){rect(x,y,w,h,4,'#d6dcd9')}
 function R04(){
   stage();
   const wide=ease(t,1.05,2.16)-ease(t,4.43,5),z=mix(1.53,.94,wide);
   group(640,358,z,-.025+.025*wide,1,()=>{
    const notes=[
     [-208,-191,-.066,1.82,1,'#456b9f'],[242,188,-.047,2.05,2,'#b47254'],[241,-75,.057,2.35,3,'#7b688b'],[-127-(-127)*(1-wide),25*wide,.012,0,0,'#216c56']];
    for(const [x,y,r,at,j,tint] of notes){
      let a=j?pulse(t,at,at+.17,4.28,4.59):1;
      group(x,y-42*(1-a),j?.96+.04*a:1,r+.04*(1-a),a,()=>{
        const w=j?575:665;paper(-w/2,-64,w,128,6,grad(-300,-70,320,60,'#fff','#faf9f4'));
        circle(-w/2+63,0,34,tint);circle(-w/2+63,-8,10,'#ffffffde');oval(-w/2+63,15,17,9,'#ffffffde');
        const width=(j===0?(ease(t,.36,.81)-ease(t,4.18,4.69)):0)*240;
        if(width>0){group(-206,10,1,-.014,.86,()=>rect(0,-12,width,37,3,'#a6f78d'))}
        text(opt.questions[j],-w/2+124,0,j?40:54,black,j?500:600,'left',w-142);
        if(!j)text('示例',w/2-29,-35,17,grey,500,'right');
      })
    }
   });
 }
 function R05(){
   const zoom=pulse(t,1.25,1.71,3.86,4.29), a=pulse(t,0,.32,4.48,4.96);
   const land=1-ease(t,.6,1.12), replay=1-ease(t,2.05,2.38);
   const y=-77*(t<1.83?land:replay*ease(t,1.83,2.03));
   const bounce=24*pulse(t,2.34,2.51,2.52,2.78)-7*pulse(t,2.65,2.88,2.9,3.26);
   function scene(){
    fill(grad(0,0,0,530,'#b4d0d6','#e1e8de','#f6eef1'));
    circle(1015,189,93,'#fff7df');
    for(let i=0;i<14;i++){
     let x=i*113-80,h=83+(i*73)%115;
     rect(x,468-h,105,h,3,i%2?'#b5c6c6':'#a6b8bc');
     for(let j=0;j<4;j++)rect(x+13+j*22,485-h,11,h*.52,2,'#d6dfdf');
    }
    rect(0,455,1280,265,0,grad(0,455,0,720,'#93a6a4','#627879'));rect(0,458,1280,8,0,'#ecf2ea');
    for(let x=0;x<1400;x+=273)rect(x-38,608,172,7,1,'#c9d0c3');
    oval(645,505,452,20,'#23404844');
    group(0,y+bounce,1,0,1,()=>{
     c.beginPath();c.moveTo(208,406);c.lineTo(226,291);c.lineTo(313,280);c.quadraticCurveTo(356,174,449,170);
     c.lineTo(654,170);c.quadraticCurveTo(729,173,864,283);c.bezierCurveTo(967,290,1052,310,1076,369);
     c.lineTo(1081,432);c.lineTo(1016,448);c.lineTo(246,448);c.closePath();c.fillStyle=grad(0,168,0,445,'#f6ffbc','#b5f15a','#85ba32');
     depth(13,12,.15,()=>c.fill());rect(219,423,856,28,9,'#273533');
     c.beginPath();c.moveTo(346,284);c.quadraticCurveTo(382,191,452,190);c.lineTo(649,190);c.quadraticCurveTo(717,193,824,284);c.closePath();
     c.fillStyle=grad(531,170,615,317,'#65828d','#1a3840','#365861');c.fill();
     line(522,190,522,285,15,'#182829');line(525,298,524,420,2,'#598d3066');line(705,297,739,417,2,'#598d3066');
     rect(553,310,54,8,4,'#516b3a');rect(983,325,70,19,9,'#f9fff3');rect(224,309,31,36,7,'#b34934');
     for(const x of [381,889]){circle(x,434,98,'#1a2829');rect(x-15,342,30,64,7,'#c5caca');for(let k=0;k<4;k++)line(x-17,350+10*k,x+17,355+10*k,5,'#ffe684')}
    });
    for(const x of [381,889]){
     group(x,433+y,1,0,1,()=>{circle(0,0,72,'#192623');circle(0,0,55,'#435050');circle(0,0,47,'#c3cece');circle(0,0,35,'#283b3a');
     for(let j=0;j<6;j++)group(0,0,1,j*PI/3,1,()=>line(0,0,0,-43,11,'#cad4d4'));circle(0,0,14,'#1a2a2b')})
    }
   }
   scene();
   if(zoom>0){group(0,0,1,0,zoom,()=>{fill('#0a141d99');const w=mix(252,464,zoom),h=mix(125,285,zoom);
    c.save();rect(890-w/2,383-h/2,w,h,9);group(890,383,1+.58*zoom,0,1,()=>{c.translate(-890,-383);scene()});c.restore()})}
   group(0,0,1,0,a,()=>ribbon(t<2.33?opt.cue:opt.result));
 }
 function R06(){
   stage();
   // The notebook does not recenter when the other slips disappear.
   group(641,352,1,-.022,1,()=>{
     paper(-219,-230,438,473,18,'#253934');paper(-205,-240,416,464,11,ivory);
     for(let i=0;i<12;i++){circle(-178,-202+i*35,6,'#c5cac0');line(-220,-202+i*35,-178,-202+i*35,5,'#808984')}
     text(opt.title,9,-155,34,grey,500);line(-136,-104,158,-104,2,'#cfd3c8');
     text(opt.keep,6,-21,68,black,600,'center',342);
     for(let i=0;i<3;i++){circle(-125,56+i*40,4,'#c9cec3');line(-106,56+i*40,i===2?12:139,56+i*40,4,'#e2e5dc')}
     const hit=pulse(t,3.1,3.4,4.62,4.92);group(64,116,1.5-.5*hit,-.16,hit,()=>{
       rect(-103,-44,206,88,9,'#146850');text('本人确认',0,0,39,ivory);
     })
   });
   for(let j=0;j<3;j++){
     const x=[258,1014,216][j],y=[178,268,502][j],r=[-.107,.089,.048][j],start=1.11+j*.69;
     const gone=ease(t,start,start+.133)-ease(t,4.56+j*.07,4.79+j*.07);
     group(x,y,1-.035*gone,r,1-gone,()=>{
       const co=['#fff3bc','#d7e6fa','#ffe1cf'][j];
       paper(-167,-88,334,176,4,co);text('0'+(j+1),-130,-47,26,grey,600,'left');
       text(opt.steps[j],0,16,52,black,600,'center',302);
       if(j===1)clip(104,-75,.1);else group(99,-78,.9,.12,.65,()=>rect(-74,-14,148,31,1,'#fffefa'))
     });
   }
 }
 function R07(){
   fill(grad(0,0,0,720,'#18242b','#11191c'));
   const wide=ease(t,.87,1.82)-ease(t,4.48,5);
   group(640,359,1,0,ease(wide,.8,1),()=>{text(opt.title,0,-266,49,ivory);text('示例数据',0,286,24,'#9badaa',500)});
   for(let j=2;j>=0;j--){
     let x=640-381*wide+j*(381+179*(1-wide)), show=j?ease(wide,.902,1):1;
     let check=ease(t,2.7,3.26)-ease(t,4.22,4.62);
     group(x,370+wide*13,1.38-.38*wide,0,show,()=>{
       const last=j===2,edge=last?'#d7feb7':'#f3f5ef';
       paper(-170,-216,340,432,22,edge);text(opt.labels[j],0,-157,35,black);
       for(let i=0;i<20;i++){
         const ok=i<opt.values[j], d=enter(t,j*.245+i*.025+1.24,1.55+j*.245+i*.025);
         const v=j===0?1:d;let px=-112+(i%5)*56,py=-85+Math.floor(i/5)*48;
         circle(px,py,16,ok?'#c9d5cd':check>.5?'#ebbd9d':'#cbd1cf');
         if(!ok)circle(px,py,12,edge);
         if(ok&&v>.001)circle(px,py,16*v,last?'#23654c':'#33836a')
       }
       const count=last?2.35:j?1.98:.2;
       group(0,145,1,0,enter(t,count,count+.3),()=>text(opt.values[j]+' 条',0,0,55,last?'#145337':black,700));
     })
   }
 }
 function R08(){
   fill('#0b1114');fill(shade(639,325,765,'#354747','#10181a'));
   // Two lines frame the negative space. Reveal the link only once it is spoken.
   const a=.2+.8*enter(t,0,.43),b=enter(t,.84,1.21),m=enter(t,1.78,2.12),out=ease(t,4.49,5);
   group(640,352,1+.095*ease(t,.2,4.56),0,1-out,()=>{
    group(0,-129+10*(1-a),.95+.05*a,0,a,()=>text(opt.first,0,0,100,ivory,700,'center',950));
    group(0,129+10*(1-b),.95+.05*b,0,b,()=>{text(opt.second,0,0,100,ivory,700,'center',850);text(opt.tail,244,0,99,mint,700)});
    group(0,0,.76+.24*m,0,m,()=>{text(opt.join,0,0,52,mint,600,'center',231);
      line(-136,0,-136-87*m,0,2,'#afdbb7aa');line(136,0,136+87*m,0,2,'#afdbb7aa')})
   });
 }
 function R09(){
   fill(grad(0,0,1350,740,'#153839','#255e5b','#164340'));
   fill(shade(745,355,850,'#cee78b19','#062e39aa'));
   const u=ease(t,.08,4.95),angle=-.18+.34*u;
   const x=524+u*184,y=384-8*Math.sin(PI*u);
   group(x,y,.855+.045*u,angle,1,()=>{
     depth(44,33,.65,()=>circle(0,0,289,'#f5f6eb'));
     circle(0,0,286,grad(-212,-210,240,240,'#fefff8','#b2c6bc','#f3fcf6'));
     circle(0,0,270,'#225f73');circle(0,0,264,'#f2f1dc');
     circle(0,0,258,'#35788d');circle(0,0,256,shade(38,70,340,'#fffef3','#bed3d3'));
     circle(0,0,198,shade(-56,-67,276,'#dbe4d9','#fffef6'));
     for(let k=0;k<12;k++)group(0,0,1,k*PI/6,.58,()=>{
       for(let j=-2;j<=2;j++)group(0,-228,1,j*.63,1,()=>oval(0,-10,4,9,'#3b8294'));
       circle(0,-228,5,'#ecac51');
       for(let a=0;a<4;a++)circle(35+18*a,-226+(a+2)**2*.82,2,'#3b8294')
     });
     const placement=[[-96,-66,.34,3],[-15,-114,-.31,2],[78,-54,.13,6],[7,-11,-.21,4],[-71,56,.38,5],[39,91,-.26,1]];
     placement.forEach(([px,py,rot,v],j)=>{
       const g=t-.16-j*.098,a=step(g,0,.83),hop=a<1?Math.abs(Math.sin(a*PI*2.5))*(1-a)**1.7:0;
       if(g<0)return;
       const x0=mix(Math.sign(px||1)*98,px,enter(a,0,1)),y0=py-405*(1-a)**3-75*hop;
       group(x0,y0,1+hop*.24,rot+(j%2?1:-1)*(1-a)**2*3.7,step(g,0,.08),()=>{
        depth(10+hop*31,8+hop*34,.37,()=>rect(-36,-30,72,73,12,'#b3aca0'));
        rect(-36,-36,72,72,12,grad(-32,-38,35,39,'#fff','#f8f0e7'));
        const pip=(i,k)=>circle(i*19,k*19,v===1?10:6,v===1||v===4?'#d14834':'#193845');
        if(v%2)pip(0,0);if(v>=2){pip(-1,-1);pip(1,1)}if(v>=4){pip(1,-1);pip(-1,1)}if(v===6){pip(-1,0);pip(1,0)}
       })
     });
     const glyphs=[...opt.arc].filter(g=>g.trim());
     glyphs.forEach((g,i)=>{
       const f=pulse(t,1.53+.045*i,1.76+.045*i,3.84,4.19);
       const theta=(i-(glyphs.length-1)/2)*.355;
       group(0,0,1,theta,f,()=>group(0,-328-35*(1-f),1.22-.22*f,0,1,()=>text(g,0,0,61,ivory,700)));
     })
   });
 }
 function R10(){
   const move=step(t,0,5);
   if(t<1.94){
     stage();
     group(596+50*move,332,1.22,-.21,1,()=>{
       paper(-425,-218,850,429,31,'#c0c7c3');
       for(let row=0;row<5;row++)for(let col=0;col<11;col++){
        const px=-401+col*73,py=-181+row*75;
        const hit=col===6&&row===2?pulse(t,.61,.74,.87,1):0;
        rect(px,py+7,65,64,10,'#626b68');rect(px,py+6*hit,65,64,10,hit>.45?green:'#fdfdf7');
        text(('1234567890-QWERTYUIOP•ASDFGHJKL••ZXCVBNM•••••••••••••••')[row*11+col],px+32,py+32+hit*6,21,grey,600);
       }
     });
   }else if(t<3.51){
     fill(grad(0,0,1180,720,'#1f3335','#071016'));
     group(420-52*move,150,1+.09*move,0,1,()=>{
       text('完成进度 · 示例',-288,-6,45,'#d7dfd8',500,'left');
       text('75%',-295,114,142,ivory,700,'left');
       const pts=[[-275,317],[184,266],[646,198]],tw=enter(t,1.95,2.64);
       group(0,0,1,0,1,()=>{rect(-303,145,997*tw,235);
         for(let i=1;i<3;i++)line(...pts[i-1],...pts[i],6,mint);
         pts.forEach(([x,y],i)=>{circle(x,y,11,green);text(['起点','中途','现在'][i],x,y+46,27,ivory,500)})
       })
     })
   }else{
     stage();group(691+ease(t,3.5,5)*38,380,1,-.085,1,()=>{
       paper(-467,-239,947,547,12,ivory);clip(12,-215,.03);
       text('接下来做什么？',0,-102,53,black,600);
       line(-376,-40,368,-40,2,'#ced7d3');text('先把难点再练一遍',0,38,52,'#186b51',600);
       const a=enter(t,3.81,4.37);if(a>0)rect(-217,78,440*a,8,4,green)
     })
   }
   let active=pulse(t,.48,.81,3.93,4.3);
   group(0,0,1,0,active,()=>fill(grad(0,412,0,720,'#08142200','#081422ad')));
   group(92,553+24*(1-active),1,0,active,()=>{
     const w=201*enter(t,.5,.83);c.save();rect(0,0,w,43,3);rect(0,0,201,43,3,mint);
     text(opt.eyebrow,100,21,24,black,600,'center',186);c.restore();
     text(opt.title,-2,91,53,ivory,600,'left',1060)
   })
 }
 function R11(){
   fill(grad(0,0,1220,720,'#1c2a2e','#0b1114'));
   const turn=ease(t,.17,2.57), expand=ease(t,1.48,3.1), focus=pulse(t,2.56,2.92,4.41,4.83);
   const page=step(t,.73,1.95);
   // Transform the two edges of a screen separately. Recalculate every letter's size.
   const centre=465+175*turn, width=275+770*turn;
   const z=.94+.25*expand;
   const project=(x,y)=>[centre+(x-500)/1000*width*z,360+((y-270)*(1+(x-500)*.00042*(1-turn))+.04*(x-500)*(1-turn))*z];
   function polygon(x,y,w,h,color){
     c.beginPath();c.moveTo(...project(x,y));c.lineTo(...project(x+w,y));c.lineTo(...project(x+w,y+h));c.lineTo(...project(x,y+h));c.closePath();c.fillStyle=color;c.fill();
   }
   function label(str,x,y,f,color,op=1,align='left',mx=780){
     const [xx,yy]=project(x,y);group(xx,yy,z,0,op,()=>{c.scale(width/1045,1+(x-500)*.00042*(1-turn));text(str,0,0,f,color,600,align,mx)})
   }
   polygon(-18,-20,1036,585,'#667376');polygon(-15,-17,1030,578,'#11191c');polygon(0,0,1000,540,'#f8f8f2');
   polygon(0,0,1000,59,'#e3e7e4');
   for(let j=0;j<3;j++){const [x,y]=project(40+j*23,31);circle(x,y,7*z,['#cb6750','#dfb64f','#78b960'][j])}
   label('测试记录  /  示意',500,31,20,'#526368',1,'center');
   label(opt.label,69,126,43,black);
   polygon(67,176,866,2,'#d6dcd9');
   const lines=[['第三版','核对字段','待核对'],['第二版','检查空值','已修正'],[opt.date,opt.item,opt.value]];
   const idx=Math.min(2,Math.floor(page*3));
   const shift=Math.sin(page*3*PI)**2*26;
   for(let j=0;j<3;j++){
    const y=230+99*j-shift;
    if(j===2&&focus>.01)polygon(56,y-40,886*focus,79,'#caff9e');
    label(lines[j][0],76,y,25,grey);label(lines[j][1],300,y,32,black);
    if(j<=idx)label(lines[j][2],893,y,33,j===2?'#205436':black,1,'right',245);
    polygon(68,y+47,862,1,'#c5d0ca')
   }
   if(focus>.01){group(0,0,1,0,focus,()=>{const [x,y]=project(891,441);line(x-112*z,y+9*z,x,y+9*z,3,'#237634')})}
   if(t>4.66)group(0,0,1,0,ease(t,4.66,5),()=>fill('#10191c'))
 }
 const drawScene={R04,R05,R06,R07,R08,R09,R10,R11}[key];
 try{drawScene()}finally{c.restore()}
}
root.paintFieldNotes=draw;
})(window);
