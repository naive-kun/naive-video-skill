/* A synthetic file manager, used only for the two-screen comparison. */
function ScreenStudy(canvas,key) {
  const c=canvas.getContext("2d",{alpha:false});
  const control=ScreenTracks.create(key,{cursorSize:51,color:"#162442"});
  const plain=ScreenTracks.create(key,{camera:false,cursor:false});
  const get=control.event;
  const ev=get("title"), move=get("approach"), hit=get("press"), result=get("menu");
  const baseline=ScreenTracks.get("short").events.find(e=>e.id==="press").f0;
  const delay=hit.f0-baseline, extended=key==="long";
  const longer=Array.from(ev.text).length-Array.from(ScreenTracks.get("short").events.find(e=>e.id==="title").text).length;
  const change=delay===30 && longer===6?"多写六个字，点击顺延一秒":"改动文字，后续动作重新对齐";
  const ui="#203042", gray="#627488", blue="#1e63dd",mint="#a6f8c8";
  const font='"PingFang SC","Microsoft YaHei","Noto Sans SC",sans-serif';
  const box=(x,y,w,h,r,fill,stroke)=>{
    c.beginPath();c.roundRect(x,y,w,h,r);
    if(fill){c.fillStyle=fill;c.fill()}
    if(stroke){c.strokeStyle=stroke;c.lineWidth=1.5;c.stroke()}
  };
  const text=(s,x,y,size,fg,weight=500,align="left",family=font)=>{
    c.fillStyle=fg;c.font=weight+' '+size+'px '+family;c.textAlign=align;c.textBaseline="middle";c.fillText(s,x,y);
  };
  const line=(points,color,width=2)=>{
    c.strokeStyle=color;c.lineWidth=width;c.lineCap="round";c.lineJoin="round";c.beginPath();
    points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.stroke();
  };
  function dot(x,y,r,fill){c.fillStyle=fill;c.beginPath();c.arc(x,y,r,0,2*Math.PI);c.fill()}
  function icon(name,x,y,col=ui,k=1){
    c.save();c.translate(x,y);c.scale(k,k);c.lineWidth=2.5;c.strokeStyle=col;
    if(name==="folder"){
      c.beginPath();c.moveTo(-15,-8);c.quadraticCurveTo(-15,-12,-10,-12);c.lineTo(-4,-12);c.lineTo(1,-7);c.lineTo(12,-7);c.quadraticCurveTo(16,-7,16,-3);c.lineTo(16,8);c.quadraticCurveTo(16,12,12,12);c.lineTo(-11,12);c.quadraticCurveTo(-15,12,-15,8);c.closePath();c.fillStyle=col;c.fill();
      line([[-14,-3],[15,-3]],"rgba(255,255,255,.7)",1.6);
    } else if(name==="doc"){
      box(-11,-14,22,28,4,null,col);line([[-5,-5],[5,-5]],col);line([[-5,1],[5,1]],col);line([[-5,7],[1,7]],col);
    } else if(name==="copy"){box(-6,-6,18,18,4,null,col);line([[-11,5],[-13,3],[-13,-10],[-10,-13],[3,-13],[5,-11]],col,2.4)}
    else if(name==="down"){line([[0,-13],[0,6]],col,2.8);line([[-7,-1],[0,6],[7,-1]],col,2.8);line([[-13,5],[-13,12],[13,12],[13,5]],col,2.8)}
    else if(name==="star"){let pts=[];for(let i=0;i<=10;i++){let a=i*Math.PI/5,r=i%2?7:15;pts.push([Math.sin(a)*r,-Math.cos(a)*r])}line(pts,col,2.3)}
    else if(name==="clock"){c.beginPath();c.arc(0,0,13,0,7);c.stroke();line([[0,-8],[0,1],[6,5]],col)}
    else if(name==="plus"){line([[-13,0],[13,0]],col,3.4);line([[0,-13],[0,13]],col,3.4)}
    c.restore();
  }
  function screen(s,styled){
    c.fillStyle="#fff";c.fillRect(0,0,1080,648);
    box(0,0,344,648,0,"#f1f5fa");
    ["#ff7164","#ffbd44","#37c985"].forEach((col,i)=>dot(50+i*32,45,10,col));
    text("工作空间",44,126,23,gray,620);
    ["项目文件","最近使用","我的收藏"].forEach((name,i)=>{
      const y=198+i*77;
      if(!i)box(23,y-33,296,66,15,"#dce9ff");
      icon(["folder","clock","star"][i],64,y,i?gray:blue,1.06);
      text(name,99,y,27,i?ui:blue,600);
    });
    line([[45,427],[297,427]],"#dbe2ea");
    dot(55,489,7,"#4996ed");text("会议资料",82,489,24,gray);
    dot(55,553,7,"#f8a43b");text("设计稿",82,553,24,gray);
    text("文件名称",431,63,26,gray,600);
    box(431,98,513,97,18,"#f9fbff",s.frame<move.f0+8?"#5394f7":"#d6dfeb");
    icon("doc",469,147,blue,1.04);
    let value=s.text("title");
    text(value||"输入文件名",500,148,31,value?ui:"#96a4b7",600);
    if(s.frame<move.f0+6){
      const cx=500+(value?c.measureText(value).width:0);
      line([[cx,130],[cx,165]],blue,2.8)
    }
    for (let i=0;i<2;i++){
      box(432+i*202,233,184,84,18,"#eef4ff");
      text(i?"分享":"打开",524+i*202,275,30,blue,600,"center")
    }
    const press=styled?s.cursor.press:0;
    c.save();c.translate(891,275);c.scale(1-.096*press,1-.096*press);
    box(-45,-42,92,84,18,press>.2?"#1040a8":blue);
    icon("plus",0,0,"white",1.34);c.restore();
    const age=s.frame-result.f0;
    if(age>=0){
      let k=Math.max(0,Math.min(1,(age+1)/8));
      const pop=1+2.15*(k-1)**3+1.15*(k-1)**2;
      c.save();c.translate(892,319);c.scale(.97+.03*pop,.85+.15*pop);c.translate(-892,-319);
      c.globalAlpha=Math.min(1,k*1.9);
      c.shadowColor="#1a324231";c.shadowBlur=28;c.shadowOffsetY=9;
      box(552,330,389,246,23,"#fff","#dce4ef");c.shadowColor="transparent";
      ["复制链接","导出文件","移动到…"].forEach((label,i)=>{
        const y=379+i*74;
        icon(["copy","down","folder"][i],601,y,gray,.95);text(label,642,y,29,ui,580);
        text(["⌘ C","⌘ E","⇧ M"][i],902,y,21,"#76869a",500,"right");
      });c.restore()
    }
  }
  function draw(f){
    c.setTransform(2,0,0,2,0,0);
    const g=c.createLinearGradient(0,0,1920,1080);g.addColorStop(0,"#17292d");g.addColorStop(.7,"#0c171b");g.addColorStop(1,"#10251f");
    c.fillStyle=g;c.fillRect(0,0,1920,1080);
    text(extended?change:"先看清加号，再看菜单",72,85,55,"#f3f7f6",690);
    text(extended?"后面的动作一起移动，镜头总长仍是 6 秒。":"同一个操作，比较固定全景和自动取景。",74,154,29,"#b2c6c4",500);
    text(extended?"02   /   02":"01   /   02",1848,79,33,mint,600,"right","Menlo,monospace");
    text("动画示意  ·  30 fps",1848,146,23,"#a3b6b4",500,"right");
    let current;
    [0,1].forEach(i=>{
      const x=i?983:72, y=274;
      text(i?"B   弧线移动 · 自动运镜":"A   直线移动 · 固定全景",x,224,31,i?mint:"#dae3e3",640);
      c.save();c.translate(x,y);c.scale(864/1080,864/1080);c.beginPath();c.roundRect(0,0,1080,648,27);c.clip();
      if(i)current=control.paint(c,f,(ctx,s)=>screen(s,true));
      else{
        const base=plain.paint(c,f,(ctx,s)=>screen(s,false));
        const m=f>=get("away").f0?get("away"):move;
        const p=base.progress(m.id);
        const x=m.from[0]+(m.to[0]-m.from[0])*p,y=m.from[1]+(m.to[1]-m.from[1])*p;
        c.save();c.translate(x,y);c.beginPath();for (const [a,b] of [[0,0],[32,27],[20,28],[28,42],[20,46],[12,30],[3,40]])c.lineTo(a,b);
        c.closePath();c.lineWidth=4;c.strokeStyle="white";c.stroke();c.fillStyle=ui;c.fill();c.restore()
      }
      c.restore();
    });
    text(current.camera.scale.toFixed(2)+" ×",1845,225,24,mint,600,"right","Menlo,monospace");
    const t=Math.floor(f+1e-5);
    const labels=[[ev.f0,'输入文件名'],[move.f0,'移向加号'],[move.peak,'镜头切近'],[hit.f0,'按下加号'],[result.f0+7,'读菜单'],[result.f1,'回到全景']];
    const label=labels.filter(a=>t>=a[0]).pop();
    text(label?label[1]:"准备输入",74,863,36,mint,640);
    text("点击时刻  "+(hit.f0/30).toFixed(2)+" 秒"+(delay?"    "+(delay>0?"+":"")+delay+" 帧":""),1848,864,30,"#e8f3ee",570,"right");
    const pos=v=>84+1745*v/180;
    box(84,928,1745,7,3.5,"#41514f");if(t)box(84,928,1745*t/180,7,3.5,"#9fefc4");
    [[ev.f0,"输入"],[move.f0,"移动"],[move.peak,"推近"],[hit.f0,"点击"],[result.f1,"拉回"]].forEach(([k,l])=>{
      const x=pos(k), done=t>=k;dot(x,931,10,done?mint:"#7f9694");
      text(l,x,985,27,done?"#eefaf4":"#abbcba",580,"center");
      text("F"+k,x,1025,20,done?mint:"#90a6a4",500,"center","Menlo,monospace");
    });
    dot(pos(t),931,15,"#fff");dot(pos(t),931,7,"#13a16d");
    text("F"+String(t).padStart(3,'0'),1840,987,24,"#d9e9e4",500,"right","Menlo,monospace");
  }
  return {control,draw};
}
