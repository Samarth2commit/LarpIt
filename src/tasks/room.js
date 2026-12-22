// Task 2. Drag the mess aside with the mouse or a finger, then click the four things.
import * as THREE from 'three';
import { box, ball, cyl, dome, ring, pill, ext, group, live, bake, still, sign, newWorld, look, camera, aim, puff, glow } from '../stage.js';
import { lalit } from '../people.js';
import { sfx } from '../audio.js';

const JUNK = {
  Blanket(g) { ball(.62, 0x6d5bb0, 0, .2, 0, g, 1.05, .5, .9); ball(.42, 0x7f6cc4, .25, .33, .1, g, 1, .5, .9); ball(.36, 0x5e4d9e, -.3, .3, -.12, g, 1, .55, 1); },
  Pillow(g) { box(1.25, .3, .95, 0xf4efe4, 0, .24, 0, g); box(.9, .34, .6, 0xffffff, 0, .25, 0, g); box(1.27, .06, .97, 0x4f86a8, 0, .24, 0, g); },
  Laundry(g) { [[0, .18, 0, 0xd8604a], [.33, .15, .16, 0xf2c230], [-.33, .16, -.1, 0x3fa7b5], [.06, .38, .05, 0xffffff], [-.12, .2, .32, 0x8b4fa8], [.22, .18, -.3, 0x2c8a55]].forEach(([x, y, z, c]) => ball(.34, c, x, y, z, g, 1.15, .6, 1)); },
  Books(g) { [[0x8a5a2b, 0], [0x2463b0, .1], [0xd8402f, -.08], [0xe5a52a, .05]].forEach(([c, r], i) => { const b = group(g); b.position.y = .1 + i * .15; b.rotation.y = r * 3; box(1.1 - i * .06, .14, .85, c, 0, 0, 0, b); box(1.06 - i * .06, .09, .82, 0xfffaf0, .04, 0, .01, b); }); },
  Towel(g) { for (let i = 0; i < 6; i++) box(.2, .24, .95, i % 2 ? 0xffffff : 0x2f8277, -.5 + i * .2, .16, 0, g); box(1.1, .2, .5, 0x3a9a8d, 0, .34, 0, g); },
  Bag(g) { box(1.05, .6, .8, 0x3f4a57, 0, .34, 0, g); box(.7, .34, .2, 0x566474, 0, .28, .42, g); box(1.07, .07, .3, 0xe5892a, 0, .5, 0, g); ring(.2, .035, 0x2b333d, 0, .68, 0, g, Math.PI); },
  Bucket(g) { cyl(.5, .58, .75, 0xd8402f, 0, .38, 0, g, 22); cyl(.59, .59, .08, 0xb5321f, 0, .06, 0, g, 22); ring(.42, .02, 0xdfe6ea, 0, .5, .3, g, Math.PI); },
  Hoodie(g) { box(.95, .26, .85, 0x51713a, 0, .18, 0, g); ball(.32, 0x5e8245, 0, .3, -.3, g, 1.2, .6, .8); pill(.13, .6, 0x51713a, .52, .16, .1, g).rotation.x = 1.2; pill(.13, .6, 0x51713a, -.52, .16, .1, g).rotation.x = 1.3; },
  Pizza(g) { box(1.15, .16, 1.15, 0xc99a5b, 0, .1, 0, g); box(1.16, .03, 1.16, 0xe9d2a4, 0, .19, 0, g); cyl(.36, .36, .02, 0xd8402f, 0, .215, 0, g, 24); cyl(.28, .28, .025, 0xf2c230, 0, .217, 0, g, 24); for (const [x, z] of [[.1, .1], [-.12, .04], [.02, -.13]]) cyl(.06, .06, .03, 0xb5321f, x, .22, z, g, 10); },
  Bedsheet(g) { ball(.58, 0xe26d8f, 0, .16, 0, g, 1.1, .45, .95); ball(.35, 0xf08fab, .3, .26, -.15, g, 1, .55, 1); for (let i = 0; i < 5; i++) ball(.05, 0xffffff, -.35 + i * .17, .4 - Math.abs(i - 2) * .03, .15, g); },
  Helmet(g) { dome(.55, 0x24508a, 0, .08, 0, g, .56); cyl(.4, .4, .05, 0x24508a, 0, .16, .42, g, 20); for (let i = 0; i < 3; i++) ring(.46, .02, 0xdfe6ea, 0, .1 + i * .1, .08, g, Math.PI).rotation.x = Math.PI / 2; ball(.06, 0xd8402f, 0, .62, 0, g); },
  Roommate(g) { ball(.66, 0x5b4636, .12, .22, 0, g, 1.1, .52, .82); box(1, .05, .9, 0x7a6048, .2, .4, 0, g); ball(.27, 0xc68a5e, -.62, .32, .05, g); dome(.29, 0x1b1412, -.64, .33, .02, g, .5).rotation.set(-.5, 0, .5); for (const x of [-.7, -.54]) box(.08, .015, .02, 0x1b1412, x, .36, .31, g); ball(.03, 0xc68a5e, -.62, .3, .32, g); },
};
const ITEMS = [
  ['👕', 'jersey', g => { box(.42, .09, .48, 0x2463b0, 0, .05, 0, g); box(.2, .09, .2, 0x2463b0, .27, .05, -.13, g).rotation.y = .5; box(.2, .09, .2, 0x2463b0, -.27, .05, -.13, g).rotation.y = -.5; sign('5', .24, .28, '#2463b0', 0, .1, .02, g).rotation.x = -Math.PI / 2; }],
  ['🏏', 'bat', g => { const b = group(g); b.rotation.y = .6; box(.52, .09, .19, 0xe8c98c, .12, .06, 0, b); cyl(.035, .035, .3, 0xd8402f, -.28, .06, 0, b, 8).rotation.z = Math.PI / 2; }],
  ['👟', 'shoes', g => { for (const z of [-.13, .13]) { ext([[-.22, .03], [-.22, .2], [-.06, .2], [.06, .11], [.22, .09], [.24, .03]], .17, 0xffffff, 0, 0, z, g, .025); box(.5, .04, .19, 0xd8402f, 0, .02, z, g); } }],
  ['🔑', 'keys', g => { ring(.12, .03, 0xf2c230, -.12, .05, 0, g).rotation.x = Math.PI / 2; for (const r of [-.35, .15]) { const k = group(g); k.rotation.y = r; box(.3, .04, .06, 0xf7d558, .16, .05, 0, k); box(.05, .04, .12, 0xf7d558, .27, .05, .04, k); } ball(.07, 0xd8402f, -.3, .06, .05, g); }],
];
export default function (ctx) {
  const tall = camera.aspect < 1, X = tall ? 2.35 : 4, Z0 = tall ? -2.5 : -1.9, Z1 = tall ? 2.9 : 2.2, back = Z0 - 1.6;
  newWorld({ top: '#ffe9c4', low: '#e9b877', fog: false });
  lalit.root.visible = false;
  still(() => {
    box(16, .1, 14, 0xb9804f, 0, -.05, 0); for (let i = -8; i < 9; i++) box(16, .012, .035, 0x9a673c, 0, .004, i * .8); box(16, 5, .2, 0xf0cf98, 0, 2.5, back - .7); box(16, .25, .1, 0x8a5a34, 0, .12, back - .57);
    box(3, .4, 1.3, 0x8a5a34, -X + 1, .25, back + .05); box(2.9, .25, 1.2, 0xfbf6ea, -X + 1, .52, back + .05); box(1.8, .2, 1.22, 0x3fa7b5, -X + 1.5, .62, back + .05);
    box(1.5, .1, .7, 0x8a5a34, X - 1.2, .95, back); for (const s of [-.6, .6]) box(.1, .95, .6, 0x7a4e2b, X - 1.2 + s, .47, back); cyl(.1, .14, .3, 0xd8402f, X - .9, 1.15, back); box(.5, .06, .4, 0x3d4650, X - 1.5, 1.02, back);
    cyl(tall ? 2 : 3, tall ? 2 : 3, .02, 0xd8604a, 0, .012, .2, undefined, 40); cyl(tall ? 1.8 : 2.75, tall ? 1.8 : 2.75, .024, 0xf3c98b, 0, .014, .2, undefined, 40);
    for (const [x, z, c] of [[-X - .3, 1.4, 0xffffff], [X + .4, .2, 0xe26d8f], [X + .2, 2.4, 0x2463b0]]) ball(.13, c, x, .06, z, undefined, 1.5, .5, .8);
  });
  if (tall) look(0, 11, 5.6, 0, 0, .35); else look(0, 8.3, 5.4, 0, 0, -.05);
  const cols = tall ? 3 : 4, rows = 12 / cols, spots = [...Array(12)].map((_, i) => new THREE.Vector3(((i % cols + .5) / cols * 2 - 1) * X, 0, Z0 + (Math.floor(i / cols) + .5) / rows * (Z1 - Z0)));
  const mix = a => a.map(v => [Math.random(), v]).sort((p, q) => p[0] - q[0]).map(v => v[1]), order = mix([...Array(12).keys()]);
  const L = ctx.layer; L.innerHTML = `<div class="found">${ITEMS.map(i => `<span>${i[0]}</span>`).join('')}</div><div class="tag" hidden></div>`; const found = L.firstChild, tag = L.lastChild;
  const items = ITEMS.map(([, name, make], i) => { const g = live(group()); make(g); bake(g); g.position.copy(spots[order[i]]); g.scale.setScalar(1.15); return { g, name, i }; });
  const junk = mix(Object.keys(JUNK)).map((name, i) => { const g = live(group()); JUNK[name](g); bake(g); g.position.copy(spots[i]); g.rotation.y = name === 'Roommate' ? 0 : (Math.random() - .5) * .7; g.scale.setScalar(1.12); return { g, name, lift: 0 }; });
  const floor = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), at = new THREE.Vector3(), grab = new THREE.Vector3(), base = document.getElementById('gl');
  let drag = null, n = 0, t = 0;
  const hit = e => { const r = aim(e), all = [...junk, ...items.filter(i => !i.got && i.g.visible)], h = r.intersectObjects(all.map(o => o.g), true)[0]; if (!h) return null; let o = h.object; while (o && !all.some(a => a.g === o)) o = o.parent; return all.find(a => a.g === o); };
  const onDown = e => {
    if (ctx.blocked) return; const o = hit(e); if (!o) return;
    if (o.i !== undefined) { o.got = true; found.children[o.i].className = 'on'; ctx.float('Got the ' + o.name, 'good'); sfx('pick'); puff(o.g.position.x, .3, o.g.position.z, { c: 0xffd257, n: 10, size: .07, up: 2, speed: 2 }); if (++n === 4) setTimeout(ctx.done, 350); return; }
    aim(e).ray.intersectPlane(floor, at); grab.copy(o.g.position).sub(at); drag = o; L.setPointerCapture?.(e.pointerId); tag.textContent = o.name; tag.hidden = false; sfx(o.name === 'Roommate' ? 'snore' : 'drag');
  };
  const onMove = e => { const b = base.getBoundingClientRect(); tag.style.left = e.clientX - b.left + 'px'; tag.style.top = e.clientY - b.top - 46 + 'px'; if (!drag) return; if (aim(e).ray.intersectPlane(floor, at)) { drag.g.position.x = Math.max(-X - .9, Math.min(X + .9, at.x + grab.x)); drag.g.position.z = Math.max(Z0 - .5, Math.min(Z1 + .5, at.z + grab.z)); } };
  const onUp = () => { drag = null; tag.hidden = true; };
  L.addEventListener('pointerdown', onDown); L.addEventListener('pointermove', onMove); L.addEventListener('pointerup', onUp); L.addEventListener('pointercancel', onUp);
  return {
    update(dt) {
      t += dt; for (const j of junk) { j.lift += ((j === drag ? .45 : 0) - j.lift) * Math.min(1, dt * 14); j.g.position.y = j.lift; if (j.name === 'Roommate') j.g.scale.y = 1.12 + Math.sin(t * 2.2) * .05; }
      for (const i of items) { if (i.got) { i.g.position.y += dt * 5; i.g.rotation.y += dt * 9; i.g.scale.multiplyScalar(Math.max(0, 1 - dt * 4)); continue; } i.g.visible = !junk.some(j => Math.hypot(j.g.position.x - i.g.position.x, j.g.position.z - i.g.position.z) < .3); if (i.g.visible) i.g.position.y = .03 + Math.abs(Math.sin(t * 4)) * .07; }
    },
    destroy() { L.removeEventListener('pointerdown', onDown); L.removeEventListener('pointermove', onMove); L.removeEventListener('pointerup', onUp); L.removeEventListener('pointercancel', onUp); },
  };
}
