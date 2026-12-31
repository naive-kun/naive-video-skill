/* Bind compiled tracks to one existing screen layer. The owner controls media time. */
(function (root) {
  "use strict";
  function build(plan) {
    if (plan.version !== 1 || !Array.isArray(plan.tracks)) throw Error("Unsupported screen track data");
    const byId = new Map(plan.tracks.map(t => [t.node_id,t]));
    function get(id) {
      if (!byId.has(id)) throw Error("Unknown screen_motion node: " + id);
      return byId.get(id);
    }
    function create(id, options={}) {
      const track = get(id);
      const rig = root.ScreenMotion.create(track, options);
      const events = new Map(track.events.map(e=>[e.id,e]));
      function event(key) {
        if (!events.has(key)) throw Error(id + ": missing event " + key);
        return events.get(key);
      }
      function at(frame) {
        const f = Math.max(0,Math.min(track.frames-1,frame));
        const state = rig.at(f);
        function progress(key) {
          const e = event(key);
          if (e.f1 === e.f0) return +(f >= e.f0);
          return Math.min(1,Math.max(0,(f-e.f0)/(e.f1-e.f0)));
        }
        function text(key) {
          const e = event(key);
          if (e.kind !== "type") throw Error(key + " is not a type event");
          return Array.from(e.text).slice(0,Math.max(0,Math.floor((f-e.f0)/e.step))).join("");
        }
        return {...state, frame:f, event, progress, text};
      }
      function paint(ctx,frame,world) {
        const s=at(frame);
        ctx.save();
        try {
          ctx.beginPath(); ctx.rect(0,0,track.width,track.height); ctx.clip();
          ctx.save();
          try { rig.applyCamera(ctx,s); world(ctx,s); } finally {ctx.restore();}
          rig.drawCursor(ctx,s);
        } finally {ctx.restore();}
        return s;
      }
      // Transform an untransformed inner plane, never the video clock or the caption layer.
      function place(plane,frame) {
        if (track.mode !== "recording") throw Error("place() requires recording mode");
        const s=at(frame), {x,y,scale}=s.camera;
        plane.style.transformOrigin="0 0";
        plane.style.transform="translate("+(-100*x*scale/track.width)+"%,"+(-100*y*scale/track.height)+"%) scale("+scale+")";
        return s;
      }
      // A property setter also runs on GSAP seek(time, true) with callbacks suppressed.
      function bind(tl, render) {
        let now=0;
        const clock={
          get localFrame(){return now;},
          set localFrame(f){
            now=f;
            const whole=Math.abs(f-Math.round(f))<0.0001 ? Math.round(f) : f;
            render(Math.min(track.frames-1,Math.max(0,whole)));
          }
        };
        render(0);
        tl.fromTo(clock,{localFrame:0},{localFrame:(track.end-track.start)*track.fps,
          duration:track.end-track.start,ease:"none",immediateRender:false,lazy:false},track.start);
        return clock;
      }
      return {track, rig, at, paint, place, bind, event};
    }
    return {get,create};
  }
  root.ScreenTrack = {build};
  if (typeof module !== "undefined" && module.exports) module.exports=root.ScreenTrack;
})(globalThis);
