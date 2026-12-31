(() => {
'use strict';
const $ = id => document.getElementById(id);
if (!window.MOTION_LIBRARY) return;
const {notes,catalog,local} = window.MOTION_LIBRARY;
const files = new Set(local);
const esc = value => String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const link = (label,url) => '<a target="_blank" rel="noopener noreferrer" href="'+esc(url)+'">'+esc(label)+' ↗</a>';
const paths = {
 plus:'M12 4v16M4 12h16', check:'M4 12l6 6L20 6',pause:'M8 5v14M16 5v14',play:'M6 4l13 8L6 20Z',
 expand:'M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5',close:'M5 5l14 14M5 19L19 5',
 prev:'M15 5l-7 7 7 7', next:'M9 5l7 7-7 7',
 muted:'M4 9h4l5-5v16l-5-5H4zM17 10l5 5m-5 0l5-5',audio:'M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8m3-11q7 7 0 14'
};
const icon=(name,w=17)=>'<svg aria-hidden="true" width="'+w+'" height="'+w+'" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[name]+'"/></svg>';
const categories={opening:'开场',typography:'文字',camera:'运镜',data:'数据',interaction:'录屏',
  'ui-entrance':'界面',transition:'转场',rhythm:'节奏',effects:'光效',outro:'收尾'};
const synonyms={证据:'数据',强调:'光效',产品:'产品',对比:'对比'};
const topics=['屏幕操作','机械桌面','录屏','口播','转场','运镜','文字','产品','数据','界面','对比','声音','光效','纪实','节奏','开场','收尾'];
const dataByRecipe=new Map(notes.filter(n=>n.recipe).map(n=>[n.recipe,n]));
const recipes = new Map(catalog.cards.map(c=>[c.name,c]));
const normalize=s=>s.toLowerCase().replace(/[\s\-_/]+/g,'');
const demoList=notes.map(n=>{
 const recipe=recipes.get(n.recipe);
 const tags=[synonyms[n.category]||n.category,...topics.filter(t=>n.tags.includes(t))];
 const match=normalize([n.id,n.title,n.source,n.category,n.tags,n.use,n.recipe,...tags,'中文示范',
  n.source==='HeyGen'?'HyperFrames 发布片':n.source==='Shotcraft'?'Video Shotcraft Remotion':'',
  recipe?.zh||'',n.links.map(l=>l.url.split('/').slice(2,5).join(' ')).join(' ')].join(' '));
 const localClip=n.clip?{url:'media/'+n.id+'.mp4',poster:'media/'+n.id+'.webp',cached:true}:{};
 return {id:n.id,key:n.id,title:n.title,kind:'demo',source:n.source,note:n,tags,match,...localClip};
});
let sequence=0;
const shotList=catalog.cards.flatMap(c=>c.previews.map(([key,name,path])=>{
 const id='P'+String(++sequence).padStart(3,'0'),note=dataByRecipe.get(c.name);
 const group=(c.tags||[c.category]);
 const tags=group.map(t=>categories[t]); const title=name==='试看'?c.zh:c.zh+' · '+name;
 const match=normalize([key,id,'Shotcraft Vincentwei1021 Video Shotcraft 配方短片 Remotion',
    title,c.name,c.directions[key],...tags,...group.map(t=>catalog.categories[t]),note?.tags||''].join(' '));
 const online=new URL(path,catalog.gallery).href;
 const cached=files.has(key);
 return {id,key,title,kind:'shot',source:'Shotcraft',tags,recipe:c,note:key===c.previews[0][0]?note:null,match,online,
  url:cached?'media/'+key+'.mp4':'',poster:cached?'media/'+key+'.webp':'',cached};
}));
// Put contrasting movements next to each other in the overview. The two
// source tabs keep their original order and IDs.
const featured=['R20','R21','R22','R12','R14','R15','R19','R04','V03','R05','S01','R08','R09','S04','H03','R10','R06','R07','R11'];
const rank=o=>featured.includes(o.key)?featured.indexOf(o.key):featured.length;
const all=[...demoList.slice().sort((a,b)=>rank(a)-rank(b)),...shotList];
const items=new Map(all.map(o=>[o.key,o]));
const grid=$('grid'),q=$('q'),modal=$('dialog');
const storageKey='naive-video-skill.gallery.selection.v1';
let selected=new Set(),persist=true,noticeTimer;
function readSelection(){
 try{const arr=JSON.parse(localStorage.getItem(storageKey)||'[]');return new Set(arr.filter(k=>items.has(k)))}
 catch {persist=false;return new Set()}
}
selected=readSelection();
let tab='all',filter='',beforeSaved=null,visibleItems=[],playing=!matchMedia('(prefers-reduced-motion: reduce)').matches;
let current=null;
function inform(message){
 clearTimeout(noticeTimer);$('notice').textContent=message;$('notice').hidden=false;
 noticeTimer=setTimeout(()=>{$('notice').hidden=true},2600);
}
function markButton(button,o){
 const chosen=selected.has(o.key);
 button.setAttribute('aria-pressed',String(chosen));
 button.setAttribute('aria-label',(chosen?'取消选择 ':'选择 ')+o.id+' '+o.title);
 button.innerHTML=icon(chosen?'check':'plus')+(chosen?'已选':'选用');
 button.closest('.card')?.classList.toggle('chosen',chosen);
}
function updateSelection(){
 const size=selected.size;
 $('savedCount').textContent=size;$('saved').setAttribute('aria-pressed',String(tab==='saved'));
 $('dock').hidden=!size||modal.open||tab==='saved';
 $('viewSaved').innerHTML='已选 <b>'+size+'</b> 个　查看已选 →';
 $('selTitle').textContent='已选 '+size+' 个'+(persist?' · 保存在当前浏览器':' · 请复制或导出保存');
 $('savedActions').hidden=tab!=='saved';
 $('copy2').disabled=$('download').disabled=!size;
 $('replay').disabled=!visibleItems.length;
 document.querySelectorAll('[data-pick]').forEach(btn=>markButton(btn,items.get(btn.dataset.pick)));
}
function pick(o){
 if(selected.has(o.key))selected.delete(o.key);else selected.add(o.key);
 try{localStorage.setItem(storageKey,JSON.stringify([...selected]));persist=true}
 catch{persist=false;if(!modal.open)inform('浏览器未能保存，请在已选中导出清单')}
 if(tab==='saved'&&!modal.open)render();else updateSelection();
}
function selectionText(){
 const entries=[...selected].map((key,i)=>{
  const o=items.get(key);
  return (i+1)+'. ['+o.id+'] '+o.title+(o.kind==='shot'?' ('+o.key+')':'');
 });
 return ['用 $talking-head-video-pipeline 参考以下动效，按口播和我提供的素材重新制作。',...entries,
  '按所选顺序匹配口播，保留原声。请先给我看预览，等我确认后再导出。'].join('\n');
}
async function copy(){
 const text=selectionText();
 try{await navigator.clipboard.writeText(text);inform('已复制，粘贴到剪辑对话即可')}
 catch{
  const ta=document.createElement('textarea');ta.value=text;ta.style.cssText='position:fixed;top:0;left:-999px';
  document.body.append(ta);ta.select();let ok=false;
  try{ok=document.execCommand('copy')}catch{}ta.remove();
  if(ok)inform('已复制，粘贴到剪辑对话即可');
  else{showText('复制所选镜头','<p>当前浏览器限制剪贴板写入。已全选下方清单，可以直接复制。</p><textarea readonly aria-label="所选镜头">'+esc(text)+'</textarea>');modal.querySelector('textarea').select()}
 }
}
$('copy').onclick=$('copy2').onclick=copy;
$('download').onclick=()=>{
 const a=document.createElement('a');a.download='动效画廊-已选镜头.txt';
 a.href=URL.createObjectURL(new Blob(['\ufeff',selectionText()],{type:'text/plain;charset=utf-8'}));
 document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),10000);
};
function changeTab(next){
 if(next==='saved'&&tab!=='saved'){beforeSaved={tab,filter,q:q.value,y:scrollY};q.value=''}
 tab=next;filter='';render();window.scrollTo(0,0);
}
function back(){
 if(!beforeSaved){changeTab('all');return}
 tab=beforeSaved.tab;filter=beforeSaved.filter;q.value=beforeSaved.q;render();window.scrollTo(0,beforeSaved.y);beforeSaved=null;
}
$('back').onclick=back;
$('saved').onclick=$('viewSaved').onclick=()=>tab==='saved'?back():changeTab('saved');
window.addEventListener('storage',e=>{if(e.key===storageKey){selected=readSelection();if(tab==='saved'&&!modal.open)render();else updateSelection()}});
function draw(canvas,o,t){
 try { window.drawMotionStudy(canvas,o.id,t) }
 catch(error) {
  const holder=canvas.parentElement;
  if(holder&&!holder.querySelector('.fail')){
   holder.insertAdjacentHTML('beforeend','<span class="fail">示意加载失败，请检查画廊文件是否完整。</span>');
   console.error(error);
  }
 }
}
const live=new Map();
let running=false,last=0;
function run(){
 if(!running&&playing&&!modal.open&&!document.hidden&&live.size){running=true;requestAnimationFrame(tick)}
}
function tick(now){
 if(!live.size||!playing||modal.open||document.hidden){running=false;last=0;return}
 if(!last||now-last>=31){
  for(const state of live.values()){
   if(!state.canvas)continue;
   state.time=(state.time+(last?Math.min(now-last,100):0)/5000)%1;
   draw(state.canvas,state.item,state.time);
  }
  last=now;
 }
 requestAnimationFrame(tick);
}
function syncPlayback(){
 for(const state of live.values()){
  if(!state.video)continue;
  if(!playing||modal.open||document.hidden)state.video.pause();
  else state.video.play().catch(()=>{});
 }
 $('toggleAuto').innerHTML=icon(playing?'pause':'play',15)+(playing?'暂停预览':'播放预览');
 $('toggleAuto').setAttribute('aria-pressed',String(playing));run();
}
function release(node){
 const state=live.get(node);
 if(state?.video){state.video.pause();state.video.removeAttribute('src');state.video.load();state.video.remove()}
 if(state?.canvas){node.dataset.at=state.time;state.canvas.remove()}
 live.delete(node);node.querySelector('.fail')?.remove();
}
const observer=new IntersectionObserver(entries=>{
 for(const {target:node,isIntersecting} of entries){
  if(!node.isConnected)continue;
  if(!isIntersecting){release(node);continue}
  if(live.has(node))continue;
  const item=items.get(node.dataset.open);
  if(!item.url){
    const canvas=document.createElement('canvas');canvas.width=640;canvas.height=360;node.prepend(canvas);
    const time=Number(node.dataset.at||.32);
    draw(canvas,item,time);live.set(node,{canvas,item,time});
  }else{
    const video=document.createElement('video');video.muted=true;video.loop=true;video.playsInline=true;
    video.preload='metadata';if(item.poster)video.poster=item.poster;
    video.onerror=()=>{if(node.contains(video)&&video.getAttribute('src'))node.insertAdjacentHTML('beforeend','<span class="fail">预览未能加载，点开查看来源</span>')};
    video.src=item.url;node.append(video);live.set(node,{item,video});
  }
 }
 syncPlayback();
},{rootMargin:'60px 0px'});
document.addEventListener('visibilitychange',syncPlayback);
$('toggleAuto').onclick=()=>{playing=!playing;syncPlayback()};
$('replay').onclick=()=>{
 for(const state of live.values()){
  if(state.video)state.video.currentTime=0;
  if(state.canvas){state.time=0;draw(state.canvas,state.item,0)}
 }
 last=0;playing=true;syncPlayback();
};
function render(){
 observer.disconnect();for(const node of live.keys())release(node);
 const words=q.value.trim().split(/\s+/).map(normalize);
 const found=o=>words.every(w=>o.match.includes(w));
 const choices=tab==='saved'?[...selected].map(k=>items.get(k)):tab==='demo'?demoList:tab==='shot'?shotList:all;
 const matching=choices.filter(found);
 const groups=topics.filter(c=>matching.some(o=>o.tags.includes(c)));
 if(!groups.includes(filter))filter='';
 visibleItems=matching.filter(o=>!filter||o.tags.includes(filter));
 grid.classList.toggle('compare',tab==='saved'&&visibleItems.length<=2);
 $('clearSearch').hidden=!q.value;
 $('filters').innerHTML=['',...groups].map(c=>'<button class="pill" data-filter="'+c+'" aria-pressed="'+(c===filter)+'">'+(c||'不限用途')+'</button>').join('');
 $('filters').hidden=!matching.length;
 document.querySelectorAll('[data-tab]').forEach(btn=>{
  const mode=btn.dataset.tab;
  btn.setAttribute('aria-pressed',String(tab===mode));
  const rows=mode==='all'?all:mode==='demo'?demoList:shotList;
  btn.innerHTML=({all:'全部',demo:'中文示范',shot:'配方示意'})[mode]+'<span>'+rows.filter(found).length+'</span>';
 });
 $('match').textContent=visibleItems.length+' 个效果';
 grid.innerHTML=visibleItems.map(o=>'<article class="card"><button class="stage" aria-label="放大预览 '+esc(o.id+' '+o.title)+'" data-open="'+esc(o.key)+'">'+
   (o.poster?'<img alt="" loading="lazy" src="'+esc(o.poster)+'">':'')+'<span class="expand">'+icon('expand')+'</span></button>'+
   '<div class="info"><button data-open="'+esc(o.key)+'"><strong>'+esc(o.title)+'</strong><span class="mark"><span class="mono">'+o.id+'</span>　'+esc(o.tags[0])+' · '+(o.kind==='demo'?'中文示范':o.cached?'本地预览':o.url?'原版预览':'配方示意')+'</span></button>'+
   '<button class="btn pick" data-pick="'+esc(o.key)+'"></button></div></article>').join('');
 if(!visibleItems.length){
  const none=tab==='saved'&&!selected.size;
  grid.innerHTML='<div class="empty"><h3>'+(none?'还没有选择镜头':'没有找到匹配的效果')+'</h3><p class="muted">'+
   (none?'在喜欢的动效下点「选用」，就能放到一起比较。':'试试「录屏」「转场」「聚光」或镜头编号。')+
   '</p><div class="flex"><button class="btn dark" id="reset">查看全部效果</button></div></div>';
  $('reset').onclick=()=>{q.value='';changeTab('all')};
 }
 updateSelection();grid.querySelectorAll('.stage').forEach(node=>observer.observe(node));
}
grid.onclick=e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.dataset.pick)pick(items.get(b.dataset.pick));else if(b.dataset.open)openPlayer(items.get(b.dataset.open));
};
document.querySelectorAll('[data-tab]').forEach(btn=>btn.onclick=()=>changeTab(btn.dataset.tab));
$('filters').onclick=e=>{
 const b=e.target.closest('[data-filter]');if(!b)return;
 filter=b.dataset.filter;render();[...$('filters').children].find(o=>o.dataset.filter===filter)?.focus({preventScroll:true});
};
q.oninput=()=>{filter='';render()};
$('clearSearch').onclick=()=>{q.value='';filter='';render();q.focus()};

// Sound is opt-in and synthesized locally. Each cue starts at its visible action.
let audio=null;
const cues={
 S01:[[.42,'click']],S02:[[.085,'tap']],S08:[[.42,'click']],
 H01:[[.26,'click'],[.5,'click'],[.72,'click'],[.78,'tap']],
 H02:[[.36,'click']],H03:[[.401,'tap'],[.584,'tap'],[.762,'tap']],
 H04:[[.14,'dry'],[.47,'dry'],[.47,'pop'],[.69,262],[.75,330],[.80,'dry'],[.80,'pop'],[.81,392],[.87,523]],
 V04:[.10,.25,.40,.55,.70,.85].map((t,i)=>[t,[262,392,330,440,523,392][i]])
};
function playTone(action){
 if(!audio||audio.state!=='running')return;
 const time=audio.currentTime;
 const sound=(freq,endFreq,vol,duration,type='sine')=>{
  const osc=audio.createOscillator(),gain=audio.createGain();osc.type=type;
  osc.frequency.setValueAtTime(freq,time);osc.frequency.exponentialRampToValueAtTime(endFreq,time+duration);
  gain.gain.setValueAtTime(.00001,time);gain.gain.exponentialRampToValueAtTime(vol,time+.003);
  gain.gain.exponentialRampToValueAtTime(.00001,time+duration);
  osc.connect(gain);gain.connect(audio.destination);osc.start(time);osc.stop(time+duration+.01);
 };
 if(typeof action==='number'){sound(action,action,.125,.49);sound(action*2,action*2,.04,.23)}
 else if(action==='pop')sound(200,850,.14,.17);
 else if(action==='tap')sound(720,910,.09,.14);
 else{sound(1600,340,action==='dry'?.04:.115,.05,'triangle');sound(280,100,.11,.065)}
}
function readTime(t){return (Number.isFinite(t)?t:0).toFixed(1)}
let stopPlayer=()=>{};
function player(o){
 const canvas=$('largeCanvas'),video=$('largeVideo'),scrub=$('scrub'),timer=$('timer'),volume=$('volume');
 const playBtn=$('play'),speed=$('speed');
 let time=0,duration=5,unmuted=false,play=true,rate=1,lastNow=0,frameId=0,closed=false;
 const isSound=!!cues[o.id];
 function state(){
  playBtn.innerHTML=icon(play?'pause':'play',19);playBtn.setAttribute('aria-label',play?'暂停':'播放');
  volume.innerHTML=icon(unmuted?'audio':'muted',20);volume.title=unmuted?'静音':'试听音效';
  volume.setAttribute('aria-label',volume.title);volume.setAttribute('aria-pressed',String(unmuted));
  volume.hidden=!isSound && !(video && (video.audioTracks?.length || video.mozHasAudio || video.webkitAudioDecodedByteCount>0));
 }
 function update(){
  if(canvas)draw(canvas,o,time/5);
  timer.textContent=readTime(time)+' / '+readTime(duration)+'s';
  scrub.value=duration?Math.round(time/duration*1000):0;
 }
 function tick(now){
  if(closed)return;
  if(play&&!document.hidden){
   if(canvas){
    const before=time/5;
    time=(time+Math.min((now-(lastNow||now))*.001,.1)*rate)%5;
    const after=time/5;
    if(unmuted)for(const [t,tone] of cues[o.id]||[]){
      if(after>=before?t>before&&t<=after:t>before||t<=after)playTone(tone);
    }
   }else time=video.currentTime;
   update();
  }
  lastNow=now;frameId=requestAnimationFrame(tick);
 }
 function tryPlay(){if(video)video.play().catch(()=>{if(!closed&&video.paused){play=false;state()}})}
 function toggle(){play=!play;if(video){if(play)tryPlay();else video.pause()}state()}
 playBtn.onclick=toggle;$('player').onclick=toggle;
 speed.onchange=()=>{rate=Number(speed.value);if(video)video.playbackRate=rate};
 volume.onclick=async()=>{
  unmuted=!unmuted;
  if(video)video.muted=!unmuted;
  else if(unmuted){
   try{if(!audio)audio=new AudioContext();await audio.resume()}catch{unmuted=false;volume.title='此浏览器未能开启声音'}
   if(unmuted){time=0;play=true;lastNow=0}
  }
  state();
 };
 scrub.oninput=()=>{time=duration*Number(scrub.value)/1000;if(video&&Number.isFinite(video.duration))video.currentTime=time;update()};
 if(video){
  video.muted=true;video.loop=true;
  video.onloadedmetadata=()=>{duration=video.duration;update()};
  video.onplaying=state;
  video.ontimeupdate=()=>{if(volume.hidden&&video.webkitAudioDecodedByteCount>0)state()};
  video.onerror=()=>{
   if(closed)return;play=false;state();
   $('player').insertAdjacentHTML('beforeend','<span class="fail">预览文件缺失或无法播放，可点击下方的原版视频。</span>');
   for(const ctrl of [playBtn,scrub,speed,volume])ctrl.disabled=true;
   $('player').onclick=null;
  };
  if(o.poster)video.poster=o.poster;
  video.src=o.url;tryPlay();
 }
 state();update();frameId=requestAnimationFrame(tick);
 stopPlayer=()=>{closed=true;cancelAnimationFrame(frameId);if(video){video.pause();video.removeAttribute('src');video.load()}};
}
function openDialog(textOnly,meta){
 modal.classList.toggle('textmode',textOnly);
 $('prev').hidden=$('next').hidden=textOnly||visibleItems.length<=1;
 $('meta').textContent=meta;
 if(!modal.open)modal.showModal();
 modal.scrollTop=0;syncPlayback();updateSelection();
}
function showText(title,html){
 $('detail').innerHTML='<div class="textblock"><h2 id="dialogtitle">'+esc(title)+'</h2>'+html+'</div>';
 openDialog(true,'动效画廊');
}
function openPlayer(o){
 stopPlayer();current=o;
 const n=o.note,clip=o.kind==='shot';
 const details=clip?'<p class="adapt"><b>动作顺序</b><br>'+esc(o.recipe.directions[o.key])+'。</p>':n?'<p class="muted">'+esc(n.use)+'</p>':'';
 let copy=n?'<p class="adapt"><b>怎么借鉴</b><br>'+esc(n.adapt)+'</p><h3>'+(/^R(?:1[2-9]|2[0-2])$/.test(o.id)?'示范怎么动':'原例怎么动')+'</h3><p>'+esc(n.motion)+'</p><h3>声音怎么配</h3><p>'+esc(n.sound)+'</p><h3>什么时候换做法</h3><p>'+esc(n.limit)+'</p>':'';
 let links=clip?link('原版视频（联网）',o.online)+link('镜头配方',catalog.source.split('gallery/api/')[0]+o.recipe.source)+link('在线画廊',catalog.gallery+'#'+o.recipe.name):
  n.links.map(l=>link(l.label,l.url)).join('')+(n.recipe?link('在线画廊',catalog.gallery+'#'+n.recipe):'');
 if(/^R2[0-2]$/.test(o.id)){
  const sample=o.id==='R21'?'recording.json':'MOTION_PLAN.json';
  copy+='<h3>用到自己的操作演示</h3><p>选用后把清单交给 Codex，按素材和口播重新定时。</p><p><a target="_blank" rel="noopener" href="../../references/screen-motion.md">屏幕操作指南 ↗</a>　<a target="_blank" rel="noopener" href="../screen-motion/'+sample+'">查看示例参数 ↗</a></p>';
 }
 if(o.id==='R14'||o.id==='R15'){
  copy+='<h3>改成自己的三维场景</h3><p>这段是二维示意。用本机已有的 Three.js 可以生成能改字、切换和拖动的立体模型。</p><p><a href="../desk-3d/README.md" target="_blank" rel="noopener">查看 R14 / R15 三维制作说明 ↗</a></p>';
 }
 const src=clip?(o.cached?'Shotcraft · 本地预览':o.url?'Shotcraft · 原站视频':'配方示意 · 独立绘制 · 5 秒'):o.url?'本地参考片段':'原创中文示范 · 5 秒';
 const hint=clip?'离线示意用于看动作，和原版画面有差别。联网时仅从 Shotcraft 读取所选短片。':o.url?'参考来源 · '+esc(o.source):'参考来源 · '+esc(o.source)+'。'+(cues[o.id]?' 点扬声器试听本地模拟音效。':' 本段为无声示范。');
 const swap=clip&&!o.cached?'<button id="online" class="btn">'+(o.url?'切回离线示意':'对照原版（联网）')+'</button>':'';
 $('detail').innerHTML='<div class="detailgrid"><section class="left"><div id="player" class="player" style="cursor:pointer">'+
 (o.url?'<video id="largeVideo" playsinline muted loop></video>':'<canvas width="1280" height="720" id="largeCanvas"></canvas>')+
 '</div><div class="playerbar"><button id="play" aria-label="播放"></button><input type="range" id="scrub" min="0" max="1000" value="0" aria-label="播放进度"><span id="timer"></span><select id="speed" aria-label="播放速度"><option value=".25">0.25×</option><option value=".5">0.5×</option><option value="1" selected>1×</option><option value="1.5">1.5×</option></select><button id="volume"></button></div></section>'+
 '<div class="details"><span class="mono">'+esc(src)+'</span><h2 id="dialogtitle">'+esc(o.title)+'</h2>'+details+
 '<button class="btn pick" id="playerPick" data-pick="'+esc(o.key)+'"></button>'+swap+'<p class="muted">'+hint+'</p>'+copy+
 '<div class="links">'+links+'</div></div></div>';
 $('playerPick').onclick=()=>pick(o);
 openDialog(false,o.id+'　·　'+(visibleItems.indexOf(o)+1)+' / '+visibleItems.length);
 player(o);
 if(swap) $('online').onclick=()=>{
  o.url=o.url?'':o.online;
  render();
  openPlayer(o);
  $('online').focus({preventScroll:true});
 };
}
function step(n){
 if(!current||visibleItems.length<2)return;
 openPlayer(visibleItems[(visibleItems.indexOf(current)+n+visibleItems.length)%visibleItems.length]);
}
for(const key of ['prev','next','close'])$(key).innerHTML=icon(key);
$('prev').onclick=()=>step(-1);$('next').onclick=()=>step(1);$('close').onclick=()=>modal.close();
modal.addEventListener('close',()=>{
 stopPlayer();current=null;$('detail').replaceChildren();
 if(tab==='saved')render();else{updateSelection();syncPlayback()}
});
modal.onclick=e=>{if(e.target===modal){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()}};
document.addEventListener('keydown',event=>{
 if(['INPUT','TEXTAREA','SELECT'].includes(event.target.tagName))return;
 if(modal.open&&current){
  if(event.key==='ArrowLeft')step(-1);
  if(event.key==='ArrowRight')step(1);
 }else if(!modal.open&&event.key==='/'){event.preventDefault();q.focus()}
});
$('about').onclick=()=>showText('来源与使用', '<p>卡片默认静音循环，点画面放大，可慢放或拖动。点「选用」后到右上角看已选，复制清单发给剪辑对话。</p>'+
 '<p class="muted">选择只保存在当前浏览器、当前页面，浏览器设置可能限制保存。换设备前请导出清单。选择不会自动发送或改动任何视频。</p>'+
 '<section><b>中文示范</b><p>按笔记重新绘制，音效本地合成，示意文字和数据仅供预览。参考来源包括 '+link('Vibe Motion','https://github.com/vibe-motion/skills')+'、'+link('HeyGen HyperFrames','https://github.com/heygen-com/hyperframes-launches')+'、'+link('守拙视频工程','https://github.com/Shouzhuo03/Shouzhuo-Video-Projects')+'、Shotcraft 和口播镜头练习。</p></section>'+
 '<section><b>配方示意</b><p>'+link('Video Shotcraft',catalog.gallery)+' 的 '+catalog.cards.length+' 张配方，展开为 '+shotList.length+' 个可选版本。示意动画为独立绘制，点击「对照原版」才加载对应原站短片。'+link('原目录',catalog.source)+' · '+link('许可证','./SHOTCRAFT-LICENSE.txt')+' · '+link('来源与改动','./NOTICE.md')+'</p><p>这里只作选镜参考，正式剪片时采用自己的素材与声音，另核具体素材许可。</p></section>'+
 '<section><b>想直接套用模板？</b><p>本页提供动作参考。打开 <a href="../effects.html">课堂选镜页</a> 可选择可编辑的模板。</p></section>');
$('summary').innerHTML='<strong>'+all.length+'</strong> 个动效参考 · 选好后复制清单，让 Codex 按你的素材重制';
$('footer').textContent='配方示意依据 Video Shotcraft 目录独立绘制。原版仅在主动联网时播放。　/ 键搜索，放大后用 ← → 切换。';
// A shareable filter only sets the search value. It never selects a clip.
function applySearchLink(){
  const params = new URLSearchParams(location.hash.slice(1));
  if (!params.has('q')) return;
  q.value=params.get('q').slice(0,120);
  filter='';
  changeTab('all');
}
window.addEventListener('hashchange',applySearchLink);
if(new URLSearchParams(location.hash.slice(1)).has('q')) applySearchLink();
else render();
syncPlayback();
})();
