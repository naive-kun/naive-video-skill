import * as T from 'three';
import { RoundedBoxGeometry } from 'desk/rounded';
import { RoomEnvironment } from 'desk/room';

const duration = 5;
const scene = new T.Scene();
scene.background = new T.Color('#efece4');
const canvas = document.getElementById('stage');
const camera = new T.PerspectiveCamera(24, 16 / 9, .1, 100);
const renderer = new T.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true });
renderer.setSize(config.width, config.width * 9 / 16, false);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = T.PCFSoftShadowMap;
renderer.toneMapping = T.ACESFilmicToneMapping;
renderer.toneMappingExposure = .85;

const room = new RoomEnvironment();
const generator = new T.PMREMGenerator(renderer);
scene.environment = generator.fromScene(room, .03).texture;
scene.environmentIntensity = .45;
room.dispose();
generator.dispose();
const sun = new T.DirectionalLight(0xffefd4, 2.52);
sun.position.set(-7, 12, -4);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
Object.assign(sun.shadow.camera, { left: -9, right: 9, top: 7, bottom: -7, near: 1, far: 29 });
sun.shadow.camera.updateProjectionMatrix();
sun.shadow.normalBias = .01;
sun.shadow.bias = -.00018;
const fill = new T.DirectionalLight(0xddeaff, .78);
fill.position.set(3, 4, 6);
scene.add(sun, fill, new T.HemisphereLight(0xf8fbff, 0xf3dfc9, .68));

const navy = '#192439', vermilion = '#ed421c';
const paint = (color, metalness = .08, roughness = .41) =>
  new T.MeshStandardMaterial({ color, metalness, roughness });
const porcelain = paint('#e8e7e0'), blue = paint(navy, .21, .32);
const silver = paint('#c0c3ca', .72, .28), red = paint(vermilion, .17, .27);
const graphite = paint('#131e2a'), glass = paint('#275663', .41, .12);
const parchment = paint('#fffbea'), kraft = paint('#d7a567');
const geometries = new Map();

function place(parent, obj, x, y, z) {
  obj.position.set(x, y, z);
  parent.add(obj);
  return obj;
}

function solid(parent, x, y, z, id, build, material) {
  if (!geometries.has(id)) geometries.set(id, build());
  const m = new T.Mesh(geometries.get(id), material);
  m.castShadow = m.receiveShadow = true;
  return place(parent, m, x, y, z);
}

function block(parent, m, x, y, z, w, h, d, r = .04) {
  return solid(parent, x, y, z, [w, h, d, r].join('/'),
    () => r ? new RoundedBoxGeometry(w, h, d, 2, r) : new T.BoxGeometry(w, h, d), m);
}

function pin(parent, m, x, y, z, r, h, axis) {
  const cyl = solid(parent, x, y, z, 'c' + [r, h], () => new T.CylinderGeometry(r, r, h, 32), m);
  if (axis) cyl.rotation[axis] = Math.PI / 2;
  return cyl;
}

function canvasMap(w, h, draw) {
  const image = document.createElement('canvas');
  image.width = w;
  image.height = h;
  draw(image.getContext('2d'), w, h);
  const map = new T.CanvasTexture(image);
  map.colorSpace = T.SRGBColorSpace;
  map.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  return map;
}

function print(parent, map, x, y, z, width, depth) {
  const m = new T.MeshBasicMaterial({ map, transparent: true, depthWrite: false, toneMapped: false });
  const panel = place(parent, new T.Mesh(new T.PlaneGeometry(width, depth), m), x, y, z);
  panel.rotation.x = -Math.PI / 2;
  return panel;
}

function text(g, str, x, y, size, width, color) {
  g.fillStyle = color;
  g.font = 'bold ' + size + 'px system-ui, sans-serif';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText(str, x, y, width);
}

function plaque(parent, name, x, y, z, w, d, color = navy) {
  const t = canvasMap(1024, 256, (g, width, height) => {
    text(g, name, width / 2, height / 2, 201, width * .97, color);
  });
  return print(parent, t, x, y, z, w, d);
}

// Printed worktop, penumbra and very light construction marks.
const sheet = canvasMap(2048, 2048, (g, w, h) => {
  g.fillStyle = '#efece4';
  g.fillRect(0, 0, w, h);
  g.strokeStyle = 'rgba(33,52,73,.18)';
  for (const [x, y] of [[540, 850], [1460, 1270]]) {
    g.save();
    g.translate(x, y);
    for (const r of [66, 143, 167]) {
      g.beginPath();
      g.arc(0, 0, r, 0, Math.PI * 2);
      g.stroke();
    }
    for (let i = 0; i < 120; i++) {
      g.rotate(Math.PI / 60);
      g.beginPath();
      g.moveTo(168, 0);
      g.lineTo(i % 5 ? 174 : 184, 0);
      g.stroke();
    }
    g.restore();
  }
  for (let n = 0; n < 130; n++) {
    g.fillStyle = 'rgba(30,51,72,.24)';
    g.fillRect(380 + n * 10, 738, 1.2, n % 10 ? 7 : 18);
  }
  g.save();
  g.translate(1024, 1024);
  g.rotate(-.46);
  g.filter = 'blur(15px)';
  g.fillStyle = 'rgba(19,34,56,.14)';
  g.fillRect(-1200, -390, 2400, 82);
  g.fillRect(442, -1100, 52, 2200);
  g.fillRect(-623, -1100, 51, 2200);
  g.restore();
});
const table = new T.Mesh(new T.PlaneGeometry(31, 31), new T.MeshStandardMaterial({ map: sheet }));
table.rotation.x = -Math.PI / 2;
table.receiveShadow = true;
scene.add(table);
const shadowMap = canvasMap(512, 256, g => {
  g.filter = 'blur(19px)';
  g.fillStyle = 'rgba(16,25,44,.4)';
  g.fillRect(46, 26, 420, 204);
});
print(scene, shadowMap, 0, .005, 0, 8.3, 2.68);

// Both buildings contain a real slot. A slip disappears under the roof at either end.
function dock(x, name) {
  const p = place(scene, new T.Group(), x, 0, 0);
  print(p, shadowMap, 0, .01, 0, 3.42, 3.68);
  block(p, blue, 0, .21, 0, 2.54, .39, 2.85, .089);
  block(p, silver, 0, .462, 0, 2.52, .123, 2.84);
  block(p, porcelain, 0, .568, 0, 2.49, .12, 2.84);
  for (const z of [-1.12, 1.1]) block(p, blue, 0, .793, z, 2.35, .34, .38);
  block(p, porcelain, 0, 1.05, 0, 2.4, .25, 2.63);
  for (const dx of [-.91, .91]) pin(p, silver, dx, 1.18, 1.1, .06, .03);
  plaque(p, name, 0, .018, 1.96, 2.57, .73);
  return p;
}

const left = dock(-4.4, config.left);
for (const [x, h] of [[-.45, 1.84], [.48, 1.04]]) {
  const depth = 1.77;
  block(left, porcelain, x, 1.175 + h / 2, -.13, .87, h, depth);
  block(left, blue, x, 1.19 + h, -.13, .93, .101, depth + .06);
  block(left, silver, x, 1.26 + h, -.13, .5, .12, .84);
  for (let sill = .19; sill < h - .1; sill += .36) {
    block(left, glass, x, 1.2 + sill, .759, .716, .192, .03, .011);
    if (x > 0) block(left, glass, .917, 1.2 + sill, -.13, .03, .192, 1.53, .01);
  }
}
const right = dock(4.4, config.right);
block(right, porcelain, 0, 1.83, -.18, 2.12, 1.3, 1.96);
const front = new T.Shape();
front.moveTo(-1.235, 0);
front.lineTo(0, .77);
front.lineTo(1.235, 0);
front.closePath();
solid(right, 0, 2.48, -1.256, 'roof', () => new T.ExtrudeGeometry(front,
  { depth: 2.222, bevelSize: .041, bevelThickness: .037, bevelSegments: 3 }), blue);
pin(right, red, 0, 2.758, 1.02, .128, .05, 'x');
block(right, graphite, 0, 1.776, .821, 1.55, 1.19, .054);
for (let k = 0; k < 5; k++) block(right, silver, 0, 2.245 - k * .119, .866, 1.42, .103, .06, .013);
for (const x of [-.71, -.16, .57]) {
  block(right, kraft, x, 1.418, 1.013, .488, .49, .531, .018);
  block(right, parchment, x, 1.421, 1.013, .098, .497, .543, 0);
}

// The rollers rotate in the feed direction. Their axle markers reveal the rotation.
const belt = place(scene, new T.Group(), 0, .53, 0);
block(belt, blue, 0, -.202, 0, 6.43, .313, 1.92);
const rollers = [];
for (let i = 0; i < 25; i++) {
  const roller = place(belt, new T.Group(), (i - 12) * .25, 0, 0);
  pin(roller, i % 2 ? silver : porcelain, 0, 0, 0, .12, 1.92, 'x');
  pin(roller, graphite, 0, 0, .978, .078, .056, 'x');
  block(roller, silver, 0, 0, 1.008, .084, .015, .014, 0);
  rollers.push(roller);
}
for (const z of [-.964, .964]) block(belt, porcelain, 0, -.195, z, 6.47, .17, .086, .01);

const pivotX = .765;
const post = place(scene, new T.Group(), pivotX, 0, 1.083);
block(post, blue, 0, .511, 0, .389, 1.01, .414, .074);
const beam = place(post, new T.Group(), 0, .969, 0);
block(beam, red, 0, 0, -1.07, .214, .293, 2.271);
for (let i = 0; i < 5; i++) block(beam, parchment, 0, 0, -.31 - i * .409, .226, .304, .162, .018);
pin(post, silver, 0, .967, 0, .252, .495, 'z');
const lamp = paint('#e84022');
pin(post, lamp, 0, .967, .226, .148, .08, 'x');

const ticketMap = canvasMap(560, 730, (g, w, h) => {
  g.fillStyle = '#fffef8';
  g.fillRect(0, 0, w, h);
  g.fillStyle = vermilion;
  g.fillRect(0, 0, w, 19);
  text(g, config.paper, w / 2, 141, 110, w * .92, navy);
  for (let n = 0; n < 6; n++) {
    g.fillStyle = n % 2 ? '#b1babd' : '#75808e';
    g.fillRect(58, 245 + 51 * n, n % 2 ? 414 : 310, 18);
  }
  g.beginPath();
  g.strokeStyle = vermilion;
  g.lineWidth = 12;
  g.arc(407, 532, 81, 0, Math.PI * 2);
  g.stroke();
  g.fillStyle = navy;
  for (let j = 0; j < 25; j++) g.fillRect(53 + j * 9, 621, 3 + j % 4, 58);
});
const slips = Array.from({ length: 4 }, () => {
  const slip = place(scene, new T.Group(), 0, .685, 0);
  block(slip, parchment, 0, 0, 0, 1.146, .047, 1.492, .016);
  print(slip, ticketMap, 0, .026, 0, 1.14, 1.483);
  return slip;
});
const pass = plaque(scene, config.pass_label, 0, .015, -5.71, 6.55, 2.06);
const hold = plaque(scene, config.hold_label, 0, .017, -5.71, 6.55, 2.06, vermilion);

const clamp = x => Math.min(1, Math.max(0, x));
function ease(t, start, end) {
  const p = clamp((t - start) / (end - start));
  return p * p * (3 - 2 * p);
}

function render(t, shot) {
  const stopped = shot === 'R15';
  const close = stopped ? ease(t, 1.18, 1.96) : 0;
  beam.rotation.x = (1 - close) * 1.45;
  lamp.color.set(close > .8 ? vermilion : '#36b982');
  lamp.emissive.copy(lamp.color).multiplyScalar(.54);
  pass.visible = !stopped;
  hold.visible = stopped;
  // The leading edge remains clear of the arm when the belt stops.
  const speed = 1.74;
  const initial = -3.818;
  const stopX = pivotX - .113 - 1.146 / 2 - .067;
  const travel = stopped ? Math.min(speed * t, stopX - initial) : speed * t;
  slips.forEach((slip, i) => {
    slip.position.x = initial + travel - 1.51 * i;
    slip.visible = Math.abs(slip.position.x) <= 3.815;
  });
  for (const roller of rollers) roller.rotation.z = -travel / .12;
  const u = ease(t, 0, duration);
  const theta = (-12 + u * 21) * Math.PI / 180;
  const pitch = (43 - u * 6) * Math.PI / 180;
  const distance = 20.9 - u * 1.23;
  camera.position.set(distance * Math.cos(pitch) * Math.sin(theta), .28 + distance * Math.sin(pitch),
    distance * Math.cos(pitch) * Math.cos(theta));
  camera.lookAt(0, .28, 0);
  camera.rotateZ((u - .5) * .052);
  renderer.render(scene, camera);
}

const play = document.getElementById('play'), scrub = document.getElementById('time');
const clock = document.getElementById('clock');
const choices = [...document.querySelectorAll('[data-shot]')];
let shot = config.shot, time = 0, raf;
function pause() {
  cancelAnimationFrame(raf);
  raf = undefined;
  play.textContent = '播放';
}
function update(seconds, mode) {
  if (!Number.isFinite(seconds) || !['R14', 'R15'].includes(mode)) {
    throw new TypeError('Expected seconds and R14 or R15');
  }
  time = clamp(seconds / duration) * duration;
  shot = mode;
  render(time, shot);
  scrub.value = time;
  clock.textContent = time.toFixed(2) + ' / 5.00';
  for (const b of choices) b.setAttribute('aria-pressed', String(b.dataset.shot === shot));
}
function seek(seconds, mode = shot) {
  pause();
  update(seconds, mode);
}

play.onclick = () => {
  if (raf !== undefined) return pause();
  const start = performance.now() - (time >= duration ? 0 : time * 1000);
  play.textContent = '暂停';
  function tick(now) {
    update((now - start) / 1000, shot);
    if (time < duration) raf = requestAnimationFrame(tick);
    else pause();
  }
  raf = requestAnimationFrame(tick);
};
for (const b of choices) b.onclick = () => seek(time, b.dataset.shot);
scrub.oninput = () => seek(Number(scrub.value));
if (new URLSearchParams(location.search).has('clean')) document.body.classList.add('clean');
await document.fonts.ready;
seek(0);
document.getElementById('error').hidden = true;
window.desk = { canvas, duration, seek, get time() { return time; }, get shot() { return shot; } };
