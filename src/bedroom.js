// Lalit's hostel room. The same room is used in the scenes and in task 2, so the player already knows it.
import * as THREE from 'three';
import { box, ball, cyl, dome, ring, ext, group, live, bake, still, sign, glow, newWorld } from './stage.js';

// Shirts on the rail. Only one of them is the right one.
export const SHIRTS = [[0xd8402f, '5'], [0x2463b0, '6'], [0xffffff, ''], [0x2463b0, '2'], [0x2463b0, '5'], [0x2c8a55, '5'], [0x1b3358, '5'], [0xe5a52a, ''], [0x2463b0, 'S']];
const css = c => '#' + c.toString(16).padStart(6, '0');
export function shirt(c, num, parent) {
  const g = live(group(parent)); box(.46, .56, .09, c, 0, -.38, 0, g); for (const s of [-1, 1]) { const a = box(.17, .3, .085, c, s * .28, -.23, 0, g); a.rotation.z = s * .5; }
  box(.47, .05, .095, c === 0xffffff ? 0x9fb3c4 : 0xffd257, 0, -.63, 0, g); ring(.07, .02, 0xffffff, 0, -.1, .035, g, Math.PI).rotation.z = Math.PI; ring(.045, .01, 0x8d979e, 0, .02, 0, g); box(.42, .02, .02, 0x8a5a34, 0, -.07, 0, g);
  if (num) sign(num, .26, .3, css(c), 0, -.36, .048, g, c === 0xffffff ? '#1d2733' : '#fff'); return bake(g);
}

// Furniture Lalit walks around: [x from, x to, z from, z to]
export const WALLS = [[-5.8, -2.35, -4.4, -2.5], [-2.3, -1.6, -4.4, -3.6], [-1, 1.4, -4.4, -3.35], [2.25, 4.95, -4.4, -3.45], [4.1, 6, -.9, 2.7], [-5.8, -4.75, -1.25, -.25], [-5.8, -4.9, 2.9, 4.2], [1.75, 3, 2.75, 3.5], [-2.35, -1.2, 2.75, 3.6], [2.2, 3.2, -1.25, -.3]];
export const DOOR = { x: -5.85, z: 1.1 };

export function bedroom(night = false) {
  newWorld({ top: night ? '#101a38' : '#8fd0ee', low: night ? '#26345e' : '#e9b877', fog: false, night }); const P = {}, W = 0x8a5a34, D = 0x6d4526;
  still(() => {
    // wooden floor, painted walls with a darker lower half
    for (let i = 0; i < 15; i++) for (let k = 0; k < 4; k++) box(3.08, .06, .6, [0xb9804f, 0xc18a58, 0xb0774a, 0xbb8452][(i * 3 + k * 5) % 4], -4.65 + k * 3.1 + (i % 2) * .03, -.03, -4.2 + i * .62);
    box(13, .1, 10, 0x7a4e2b, 0, -.1, 0);
    box(12.4, 4.8, .2, 0xf5d9a8, 0, 2.4, -4.6); box(12.4, 1.25, .24, 0x4f9a94, 0, .62, -4.59); box(12.4, .07, .3, 0xfff4e0, 0, 1.27, -4.58); box(12.4, .16, .3, W, 0, .08, -4.56);
    // the side wall has a real doorway, and a real bathroom behind it
    for (const [z, d] of [[-2.125, 5.15], [3.225, 2.95]]) { box(.2, 4.8, d, 0xeccb95, -6, 2.4, z); box(.24, 1.25, d, 0x458a85, -5.99, .62, z); box(.3, .07, d, 0xfff4e0, -5.98, 1.27, z); box(.3, .16, d, W, -5.97, .08, z); } box(.2, 2.05, 1.3, 0xeccb95, -6, 3.78, 1.1);
    box(3, .06, 2.6, 0x7fb3aa, -7.6, -.03, 1.1); for (let i = 0; i < 6; i++) for (let k = 0; k < 5; k++) if ((i + k) % 2) box(.48, .062, .48, 0xa9d0c8, -6.36 - i * .5, -.028, .1 + k * .5); box(.1, 3, 2.8, glow(0xd9f1ea), -9.05, 1.5, 1.1); for (const z of [-.15, 2.35]) box(3, 3, .1, glow(0xc3e4db), -7.6, 1.5, z); box(3, .1, 2.6, 0xeef7f3, -7.6, 2.95, 1.1);
    for (let i = 1; i < 6; i++) box(.11, .02, 2.6, glow(0xb4d8ce), -9.04, i * .5, 1.1); box(.12, 1, .9, glow(0xf4feff), -8.98, 1.75, 1.1); box(.1, 1.12, 1.02, 0x3fa7b5, -9.0, 1.75, 1.1); box(.5, .14, .9, 0xffffff, -8.7, .9, 1.1); box(.2, .85, .25, 0xffffff, -8.8, .43, 1.1); ball(.13, glow(0xfffbe0), -8.9, 2.5, 1.1);
    // window with curtains, view of the city
    box(2.3, 2, .12, W, .2, 2.75, -4.5); box(2.05, 1.75, .13, glow(night ? 0x16224a : 0x9fdcf5), .2, 2.75, -4.48);
    for (const [x, h] of [[-.5, .5], [-.1, .8], [.35, .6], [.8, .95]]) box(.36, h, .02, glow(night ? 0x0d1634 : 0x7bb9d4), x, 1.9 + h / 2, -4.4);
    if (night) { ball(.22, glow(0xfff3c4), .8, 3.25, -4.4, undefined, 1, 1, .2); for (const [a, b] of [[-.5, 3.3], [-.1, 3], [.3, 3.4]]) ball(.025, glow(0xffffff), a, b, -4.39); } else ball(.24, glow(0xffe27a), .75, 3.2, -4.4, undefined, 1, 1, .2);
    box(.07, 1.8, .15, W, .2, 2.75, -4.44); box(2.1, .07, .15, W, .2, 2.75, -4.44); box(3.3, .07, .07, D, .2, 3.95, -4.36);
    for (const s of [-1, 1]) for (let i = 0; i < 4; i++) box(.15, 2.45, .1 + (i % 2) * .06, i % 2 ? 0xe26d5a : 0xd8604a, .2 + s * (1.12 + i * .14), 2.68, -4.34);
    // bed
    box(3.4, .3, 1.75, W, -4.1, .3, -3.4); box(.18, 1.35, 1.85, D, -5.78, .7, -3.4); for (const z of [-3.95, -3.4, -2.85]) box(.06, .7, .4, 0x9a673c, -5.67, .95, z); box(3.2, .28, 1.65, 0xfbf6ea, -4.1, .57, -3.4); for (const x of [-5.6, -2.55]) for (const z of [-4.1, -2.7]) box(.14, .3, .14, D, x, .14, z);
    // bedside table and lamp
    box(.62, .62, .6, W, -1.95, .31, -4.05); box(.5, .2, .03, 0x9a673c, -1.95, .4, -3.74); ball(.03, 0xf2c230, -1.95, .4, -3.72); cyl(.1, .13, .05, 0x3d4650, -1.95, .65, -4.05); cyl(.02, .02, .3, 0x3d4650, -1.95, .8, -4.05); cyl(.13, .22, .26, glow(0xffe2a0), -1.95, 1.05, -4.05);
    // desk, laptop, chair, books
    box(2.3, .1, .95, W, .2, 1, -3.9); for (const x of [-.85, 1.25]) box(.1, 1, .85, D, x, .5, -3.9); box(.7, .5, .8, D, .85, .7, -3.95); box(.7, .04, .48, 0x3d4650, -.1, 1.07, -3.8); box(.7, .46, .04, 0x3d4650, -.1, 1.3, -4.06); box(.62, .38, .05, glow(0x6fc3e8), -.1, 1.3, -4.045); box(.3, .06, .1, glow(0xffffff), -.2, 1.38, -4.03); box(.34, .05, .02, glow(0xffd257), -.1, 1.24, -4.012);
    [0xd8402f, 0x2463b0, 0xe5a52a].forEach((c, i) => box(.42, .07, .32, c, .95, 1.09 + i * .07, -3.9).rotation.y = i * .2); cyl(.07, .06, .17, 0xfffaf0, .5, 1.13, -3.7); cyl(.055, .055, .01, 0x5d3a20, .5, 1.21, -3.7);
    // shelf, trophies, bat poster, team photos, fairy lights, AC
    box(1.9, .08, .34, D, -3.7, 3.1, -4.35); [0xd8402f, 0x2c8a55, 0xe5a52a, 0x2463b0, 0x8b4fa8, 0x3fa7b5].forEach((c, i) => box(.12, .42 + (i % 3) * .06, .26, c, -4.45 + i * .14, 3.38, -4.35)); for (const [x, s] of [[-3.3, 1], [-2.95, .75]]) { cyl(.1 * s, .05 * s, .2 * s, 0xf2c230, x, 3.33, -4.35); cyl(.08 * s, .1 * s, .07, D, x, 3.18, -4.35); ring(.09 * s, .015, 0xf2c230, x, 3.35, -4.35); }
    box(1.15, 1.5, .05, 0xfff8ea, -5.1, 2.15, -4.47); sign('SIX!', 1, .55, '#d8402f', -5.1, 2.5, -4.43); ball(.17, 0xd8402f, -5.25, 1.85, -4.45, undefined, 1, 1, .2); box(.1, .55, .03, 0xe8c98c, -4.95, 1.85, -4.43).rotation.z = -.6;
    for (const [x, y, c] of [[-3.9, 2.2, 0xe26d8f], [-3.35, 2.4, 0x3fa7b5], [-2.85, 2.1, 0xe5a52a]]) { box(.42, .5, .04, 0xffffff, x, y, -4.46); box(.34, .32, .045, c, x, y + .05, -4.455); ball(.07, 0xa56a44, x, y + .08, -4.43, undefined, 1, 1, .3); }
    for (let i = 0; i < 27; i++) { const x = -5.8 + i * .44, y = 4.25 - Math.abs(Math.sin(i * .52)) * .22; ball(.05, glow([0xffd257, 0xff8f6b, 0x8fe0ff, 0xffd257][i % 4]), x, y, -4.42); box(.45, .012, .012, 0x33475b, x + .2, y + .06, -4.44); }
    // posters and hooks on the side wall
    box(.05, 1.2, .9, 0x24508a, -5.88, 2.7, -1.9); box(.06, .5, .5, 0xffd257, -5.87, 2.8, -1.9); box(.05, .8, 1.1, 0x2c8a55, -5.88, 2.6, 3.1); box(.06, .1, .8, 0xffffff, -5.87, 2.7, 3.1); box(.06, .1, .5, 0xffffff, -5.87, 2.5, 3.1);
    // roommate's bed
    box(1.7, .3, 3.4, W, 5.1, .3, .9); box(1.6, .26, 3.2, 0xfbf6ea, 5.1, .56, .9); box(1.8, 1.2, .16, D, 5.1, .65, -.85); box(1.1, .2, .6, 0xffffff, 5.1, .77, -.35);
    // round rug, plant, socks, books on the floor, cricket ball
    cyl(2.1, 2.1, .02, 0xd8604a, 0, .012, .4, undefined, 48); cyl(1.85, 1.85, .024, 0xf3c98b, 0, .014, .4, undefined, 48); cyl(1.3, 1.3, .028, 0x3a9a8d, 0, .016, .4, undefined, 48); cyl(.75, .75, .032, 0xf3c98b, 0, .018, .4, undefined, 40);
    cyl(.24, .18, .42, 0xd9774f, 5.5, .21, -3.9); for (let i = 0; i < 7; i++) { const a = i * .9; ball(.26, i % 2 ? 0x4f9a4b : 0x5fae55, 5.5 + Math.cos(a) * .22, .75 + (i % 3) * .24, -3.9 + Math.sin(a) * .2, undefined, .7, 1.2, .5); }
    for (const [x, z, c] of [[-3.4, 1.2, 0xffffff], [-3, 1.5, 0xffffff], [3.4, 1.4, 0xe26d8f], [.9, 3.3, 0x2463b0]]) ball(.13, c, x, .06, z, undefined, 1.6, .5, .8); ball(.09, 0xc0281c, 1.4, .09, 2.2); box(.6, .06, .44, 0x2463b0, -3.4, .04, 3.2).rotation.y = .4; box(.55, .06, .4, 0xe5a52a, -3.38, .1, 3.2).rotation.y = .1;
    // frame of the bathroom door
    for (const z of [.45, 1.75]) box(.34, 2.75, .12, D, -5.9, 1.37, z); box(.34, .14, 1.42, D, -5.9, 2.78, 1.1);
  });
  const right = live(group()); box(.2, 4.8, 9.4, 0xeccb95, 6.1, 2.4, 0, right); box(.24, 1.25, 9.4, 0x458a85, 6.08, .62, 0, right); bake(right); right.traverse(o => (o.castShadow = false));
  if (!night) { const m = new THREE.Mesh(new THREE.PlaneGeometry(2, 4.6), new THREE.MeshBasicMaterial({ color: 0xffe9a8, transparent: true, opacity: .2, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.position.set(.4, .045, -1.4); live(right).add(m); }
  const sg = sign('BATHROOM', 1.1, .26, '#2463b0', -5.72, 3.02, DOOR.z, undefined); sg.rotation.y = Math.PI / 2;
  // door on a hinge
  P.door = live(group()); P.door.position.set(-5.86, 0, .52); box(.09, 2.66, 1.16, 0x3fa7b5, 0, 1.34, .58, P.door); for (const y of [.75, 1.9]) box(.11, .8, .8, 0x5bbccb, .01, y, .58, P.door); ball(.06, 0xf2c230, .08, 1.25, 1.02, P.door); bake(P.door);
  // moving parts, one group for every place that can be searched
  const part = (n, x, y, z, f) => { const g = live(group()); g.position.set(x, y, z); f(g); P[n] = bake(g); };
  part('blanket', -3.65, .72, -3.4, g => { box(1.9, .24, 1.7, 0x3fa7b5, 0, .06, 0, g); box(.24, .27, 1.72, 0xffffff, -.88, .07, 0, g); for (let i = 0; i < 4; i++) box(.1, .25, 1.72, 0x2f8f9c, -.45 + i * .4, .065, 0, g); ball(.4, 0x3fa7b5, .5, .16, .3, g, 1.2, .5, 1); });
  part('pillow', -5.2, .78, -3.4, g => box(.75, .2, 1.15, 0xffffff, 0, .02, 0, g));
  part('drawer', .85, .62, -3.62, g => { box(.62, .28, .5, 0x9a673c, 0, 0, 0, g); box(.64, .3, .04, 0xb9804f, 0, 0, .26, g); ball(.04, 0xf2c230, 0, 0, .3, g); });
  part('laundry', -5.27, 0, -.75, g => { cyl(.48, .36, .75, 0xe9d2a4, 0, .38, 0, g, 18); for (const y of [.2, .4, .6]) ring(.45 - (.6 - y) * .1, .025, 0xb9935c, 0, y, 0, g).rotation.x = Math.PI / 2; });
  part('clothes', -5.27, .8, -.75, g => [[0, .1, 0, 0xd8604a], [.22, .04, .12, 0xf2c230], [-.22, .05, -.08, 0x8b4fa8], [.05, .02, -.25, 0xffffff], [-.1, .03, .25, 0x2c8a55]].forEach(([x, y, z, c]) => ball(.25, c, x, y, z, g, 1.15, .65, 1)));
  part('rack', -5.35, 0, 3.5, g => { for (const y of [.08, .5, .92]) box(.7, .06, 1.25, W, 0, y, 0, g); for (const z of [-.62, .62]) box(.7, .98, .06, D, 0, .48, z, g); [[.17, -.35, 0x3d4650], [.17, .2, 0xe26d8f], [.6, -.2, 0x8b4fa8], [.6, .3, 0xe5a52a]].forEach(([y, z, c]) => { box(.4, .12, .17, c, 0, y, z, g); box(.2, .1, .16, c, -.1, y + .1, z, g); }); box(.5, .26, .4, 0xd8402f, 0, 1.08, -.2, g); });
  part('bag', 2.38, 0, 3.12, g => { box(1.15, .5, .62, 0x24508a, 0, .28, 0, g); box(.5, .28, .1, 0x1b3d6b, 0, .24, .32, g); box(1.17, .08, .2, 0xffd257, 0, .3, 0, g); });
  part('lid', 2.38, .54, 2.82, g => { box(1.13, .1, .6, 0x2d63a8, 0, .02, .3, g); ring(.16, .03, 0x14202e, 0, .07, .3, g, Math.PI); });
  part('box1', -1.78, 0, 3.17, g => { for (const [y, r] of [[.07, 0], [.21, .12]]) { const b = group(g); b.rotation.y = r; box(.95, .13, .72, 0xc99a5b, 0, y, 0, b); } });
  part('pizza', -1.78, .29, 2.85, g => { box(.95, .1, .72, 0xd9ab6b, 0, .03, .33, g); cyl(.24, .24, .02, 0xd8402f, 0, .09, .33, g, 24); sign('PIZZA', .4, .13, '#d8402f', 0, .102, .33, g).rotation.x = -Math.PI / 2; });
  part('beanbag', 2.7, 0, -.78, g => { ball(.62, 0xe5892a, 0, .3, 0, g, 1, .62, 1); ball(.42, 0xf0a04a, 0, .62, -.18, g, 1, .75, .8); });
  part('mate', 5.1, .72, 1, g => { ball(.62, 0x8b4fa8, 0, .08, .55, g, 1.05, .55, 1.9); box(1.62, .1, 2.3, 0x9d62ba, 0, .02, .55, g); });
  const h = live(group()); ball(.26, 0xc68a5e, 5.05, .98, -.22, h); dome(.28, 0x1b1412, 5.05, 1, -.26, h, .55).rotation.x = -.5; for (const x of [4.96, 5.14]) box(.08, .015, .02, 0x1b1412, x, 1.02, .03, h); P.head = bake(h);
  // wardrobe with two doors and a rail of shirts
  still(() => { box(2.5, .12, .85, D, 3.6, .1, -4.05); box(2.5, .12, .85, D, 3.6, 3, -4.05); for (const x of [2.36, 4.84]) box(.1, 3, .85, D, x, 1.55, -4.05); box(2.45, 2.9, .06, 0xa9764a, 3.6, 1.55, -4.44); cyl(.03, .03, 2.4, 0xb8c2c8, 3.6, 2.52, -4.02).rotation.z = Math.PI / 2; box(2.4, .06, .8, D, 3.6, .75, -4.05); [0xe5a52a, 0xffffff, 0xd8604a, 0x3fa7b5].forEach((c, i) => { box(.44, .1, .5, c, 2.75 + i * .56, .83, -4.02); box(.42, .1, .48, [0xffffff, 0x2c8a55, 0xe26d8f, 0xe5a52a][i], 2.75 + i * .56, .93, -4.02); }); box(1, .35, .5, 0xc99a5b, 3.1, .35, -4.02); box(.35, .3, .5, 0x3d4650, 4.3, .33, -4.02); });
  P.shirts = SHIRTS.map(([c, n]) => shirt(c, n)); P.shirts.forEach((s, i) => { s.position.set(2.62 + i * .245, 2.49, -4); s.rotation.y = 1.25; });
  for (const [n, s] of [['wl', -1], ['wr', 1]]) { const g = P[n] = live(group()); g.position.set(3.6 + s * 1.24, 0, -3.6); box(1.23, 2.78, .07, W, -s * .62, 1.56, 0, g); for (const y of [.95, 2.2]) box(.9, 1, .09, 0x9a673c, -s * .62, y, 0, g); ball(.05, 0xf2c230, -s * 1.12, 1.55, .07, g); bake(g); }
  return P;
}
