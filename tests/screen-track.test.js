const assert = require('node:assert/strict');
const test = require('node:test');
const {execFileSync} = require('node:child_process');
const path = require('node:path');
const vm = require('node:vm');
const root=path.join(__dirname,'..');
function build(file) {
  const source=execFileSync(process.env.PYTHON || (process.platform==="win32"?"python":"python3"),
    ['-B','-c','from screen_build import compile_asset;import sys,pathlib;print(compile_asset(pathlib.Path(sys.argv[1]))[0])',
     path.join(root,'examples','screen-motion',file)],{cwd:path.join(root,'tools'),encoding:'utf8'});
  const env={};vm.runInNewContext(source,env);
  return env.ScreenTracks;
}
test('Compiled proof follows the same GSAP clock under suppressed seeks',()=>{
  const tracks=build("MOTION_PLAN.json");
  for(const [i,id] of ['short','long'].entries()){
    const shot=tracks.create(id);
    assert.equal(shot.at(12).text("title"),'');
    assert.equal(shot.at(18).text("title"),'团');
    const tap=shot.event("press").f0;
    assert.equal(tap,77+30*i);
    assert.equal(shot.at(tap).cursor.press,1);
    assert.equal(shot.at(tap).progress("press"),1);
    assert.equal(shot.at(tap).progress("menu"),0);
    assert.equal(shot.at(tap).text("title"),shot.event("title").text);
    let now;
    const clock=shot.bind({fromTo(obj,init,dest,start){
      assert.equal(start,i*6);assert.equal(dest.duration,6);assert.equal(dest.localFrame,180);
    }},f=>now=f);
    for(const t of [112,8,tap,16,179,tap]){
      clock.localFrame=t+0.000002;
      assert.equal(now,t);
    }
    assert.throws(()=>shot.place({style:{}},tap),/recording/);
  }
  assert.throws(()=>tracks.create("missing"),/Unknown/);
});
test('Recording only changes the inner plane, never the pointer or media clock',()=>{
  const shot=build('recording.json').create('show-menu');
  const plane={style:{},currentTime:11};
  const zoom=shot.place(plane,40);
  const saved=plane.style.transform;
  assert.equal(plane.currentTime,11);
  assert.ok(zoom.camera.scale>1);
  assert.equal(zoom.cursor.visible,false);
  assert.equal(zoom.cursor.pulse,null);
  shot.place(plane,0);
  assert.match(plane.style.transform,/scale\(1\)/);
  shot.place(plane,40);
  assert.equal(plane.style.transform,saved);
});
