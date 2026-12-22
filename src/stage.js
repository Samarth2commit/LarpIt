import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

const canvas = document.getElementById('gl'), host = document.getElementById('stage');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
export const scene = new THREE.Scene();
export const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 200);
scene.add(new THREE.HemisphereLight(0xffffff, 0xb79a72, 2.1));
const sun = new THREE.DirectionalLight(0xfff0d0, 2.2); sun.position.set(6, 12, 8); sun.castShadow = true;
Object.assign(sun.shadow.camera, { left: -16, right: 16, top: 16, bottom: -16 }); sun.shadow.mapSize.set(1024, 1024);
scene.add(sun, sun.target);
new ResizeObserver(() => {
  const w = host.clientWidth, h = host.clientHeight; if (!w || !h) return;
  renderer.setSize(w, h, false); camera.aspect = w / h; camera.fov = w / h < 1 ? 62 : 45; camera.updateProjectionMatrix();
}).observe(host);

let world = new THREE.Group(); scene.add(world);
const mats = new Map();
const mat = c => { if (!mats.has(c)) mats.set(c, new THREE.MeshLambertMaterial({ color: c })); return mats.get(c); };
export function box(w, h, d, c, x = 0, y = 0, z = 0, parent = world) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat(c));
  m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; parent.add(m); return m;
}
export function group(parent = world) { const g = new THREE.Group(); parent.add(g); return g; }
export function sign(text, w, h, bg, x, y, z, parent = world) {
  const c = document.createElement('canvas'); c.width = 512; c.height = 512 * h / w; const g = c.getContext('2d');
  g.fillStyle = bg; g.fillRect(0, 0, c.width, c.height); g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle';
  let s = c.height * .6; do { g.font = `bold ${s}px sans-serif`; s -= 4; } while (g.measureText(text).width > 470);
  g.fillText(text, 256, c.height / 2);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: t })); m.position.set(x, y, z); parent.add(m); return m;
}
export function newWorld(sky = 0xbfe3ee) {
  scene.remove(world); world.traverse(o => { o.geometry?.dispose(); o.material?.map?.dispose(); });
  world = new THREE.Group(); scene.add(world); scene.background = new THREE.Color(sky);
  lalit.root.position.set(0, 0, 0); lalit.root.rotation.set(0, 0, 0); lalit.root.visible = true; lalit.play('idle');
  sun.position.set(6, 12, 8); sun.target.position.set(0, 0, 0);
  return world;
}
export function look(px, py, pz, tx, ty, tz) { camera.position.set(px, py, pz); camera.lookAt(tx, ty, tz); }
export function followSun(x) { sun.position.x = x + 6; sun.target.position.x = x; }

// Lalit. A box stand-in until public/models/lalit.glb exists. Every scene uses play(name), so swapping needs no other change.
function standIn() {
  const root = new THREE.Group(), body = group(root), L = {};
  const limb = (w, h, d, c, x, y, foot) => { const p = group(body); p.position.set(x, y, 0); box(w, h, d, c, 0, -h / 2, 0, p); if (foot) box(w * 1.1, .1, d * 1.7, foot, 0, -h, .06, p); return p; };
  box(.46, .56, .27, 0x2463b0, 0, 1.06, 0, body); sign('5', .22, .26, '#2463b0', 0, 1.08, .137, body);
  const head = group(body); head.position.set(0, 1.36, 0); box(.32, .33, .3, 0xb97a50, 0, .19, 0, head); box(.36, .13, .34, 0x1c1512, 0, .39, -.01, head);
  box(.04, .05, .01, 0x111111, -.07, .2, .152, head); box(.04, .05, .01, 0x111111, .07, .2, .152, head);
  L.al = limb(.13, .55, .14, 0xb97a50, -.31, 1.32); L.ar = limb(.13, .55, .14, 0xb97a50, .31, 1.32);
  L.ll = limb(.18, .74, .2, 0x34414f, -.12, .79, 0xf2f2f2); L.lr = limb(.18, .74, .2, 0x34414f, .12, .79, 0xf2f2f2);
  return { root, body, head, ...L };
}
const rig = standIn();
export const lalit = {
  root: new THREE.Group(), clip: 'idle', speed: 1, t: 0, mixer: null, actions: {}, current: null,
  play(name, speed = 1) {
    this.speed = speed; if (this.clip === name && this.t) { if (this.current) this.current.timeScale = speed; return; }
    this.clip = name; this.t = 0.0001;
    if (this.mixer) {
      const want = { idle: ['idle'], walk: ['walk', 'run'], run: ['run', 'walk'], jump: ['jump', 'run'], fall: ['fall', 'idle'], brush: ['brush', 'idle'], cheer: ['cheer', 'celebrat', 'victory', 'jump', 'idle'] }[name] || [name];
      const key = want.map(w => Object.keys(this.actions).find(k => k.includes(w))).find(Boolean) || Object.keys(this.actions)[0];
      const next = this.actions[key]; if (!next) return;
      if (next !== this.current) { next.reset().fadeIn(.15).play(); this.current?.fadeOut(.15); this.current = next; }
      next.timeScale = speed;
    }
  },
  update(dt) {
    this.t += dt * this.speed; this.mixer?.update(dt); if (this.mixer) return;
    const { body, head, al, ar, ll, lr } = rig, t = this.t, s = Math.sin;
    [head, al, ar, ll, lr].forEach(p => p.rotation.set(0, 0, 0)); body.position.y = 0; body.rotation.set(0, 0, 0);
    if (this.clip === 'idle') { body.position.y = s(t * 2.4) * .012; al.rotation.z = -.08; ar.rotation.z = .08; }
    if (this.clip === 'walk' || this.clip === 'run') {
      const f = this.clip === 'run' ? 12 : 7, a = this.clip === 'run' ? 1 : .55, k = s(t * f) * a;
      ll.rotation.x = k; lr.rotation.x = -k; al.rotation.x = -k; ar.rotation.x = k; body.position.y = Math.abs(s(t * f)) * .06; body.rotation.x = a * .13;
    }
    if (this.clip === 'jump') { ll.rotation.x = -.9; lr.rotation.x = .5; al.rotation.x = ar.rotation.x = -2.5; }
    if (this.clip === 'fall') { al.rotation.z = -1.6 - s(t * 14) * .5; ar.rotation.z = 1.6 + s(t * 14) * .5; ll.rotation.x = s(t * 14) * .7; lr.rotation.x = -ll.rotation.x; }
    if (this.clip === 'brush') { ar.rotation.set(-1.75, 0, -.62 + s(t * 16) * .16); head.rotation.z = s(t * 8) * .06; }
    if (this.clip === 'cheer') { al.rotation.z = -2.7 + s(t * 10) * .25; ar.rotation.z = 2.7 - s(t * 10) * .25; body.position.y = Math.abs(s(t * 6)) * .22; }
  },
};
lalit.root.add(rig.root); scene.add(lalit.root);

(async () => {
  const url = 'models/lalit.glb', r = await fetch(url, { method: 'HEAD' }).catch(() => null);
  if (!r?.ok || r.headers.get('content-type')?.includes('html')) return;   // no model yet: keep the stand-in
  try {
    const { scene: m, animations } = await new GLTFLoader().loadAsync(url);
    m.updateMatrixWorld(true);
    const b = new THREE.Box3().setFromObject(m), k = 1.75 / (b.max.y - b.min.y); m.scale.multiplyScalar(k); m.position.y -= b.min.y * k;
    m.traverse(o => { if (o.isMesh) { o.castShadow = true; o.frustumCulled = false; } });
    lalit.root.remove(rig.root); lalit.root.add(m);
    if (animations.length) { lalit.mixer = new THREE.AnimationMixer(m); animations.forEach(a => (lalit.actions[a.name.toLowerCase()] = lalit.mixer.clipAction(a))); }
    const c = lalit.clip; lalit.clip = ''; lalit.play(c, lalit.speed);
  } catch (e) { console.warn('Could not load lalit.glb, keeping the stand-in', e); }
})();

export function vehicle(kind, parent) {
  const g = group(parent);
  if (kind === 'auto') { box(1.7, .55, 1.1, 0x23834a, 0, .55, 0, g); box(1.25, .75, 1.05, 0xf2c230, -.12, 1.15, 0, g); box(.05, .45, .8, 0x253341, .53, 1.2, 0, g); }
  if (kind === 'car') { box(2.4, .6, 1.2, 0xd8402f, 0, .55, 0, g); box(1.3, .5, 1.1, 0x34495c, -.1, 1.05, 0, g); }
  if (kind === 'bus') { box(5.2, 1.9, 1.35, 0xc9382b, 0, 1.3, 0, g); box(4.6, .6, 1.39, 0xcfe8f0, 0, 1.65, 0, g); }
  const len = { auto: 1.7, car: 2.4, bus: 5.2 }[kind];
  for (const x of [-len * .32, len * .32]) box(.42, .42, 1.3, 0x1b1b1b, x, .25, 0, g);
  return { g, len };
}
export const render = () => renderer.render(scene, camera);
