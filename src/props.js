// Vehicles and places, all built from simple shapes.
import { box, ball, cyl, dome, ring, ext, pill, group, live, bake, still, sign, glow, newWorld } from './stage.js';

const GLASS = 0x2f4a60, DARK = 0x20262e, CHROME = 0xdfe6ea;

// ---------- vehicles (drive towards +x) ----------
const wheel = (g, x, z, r) => {
  const w = live(group(g)); w.name = 'wheel'; w.position.set(x, r, z); w.userData.r = r;
  cyl(r, r, .16, 0x17191c, 0, 0, 0, w, 20).rotation.x = Math.PI / 2; cyl(r * .58, r * .58, .175, CHROME, 0, 0, 0, w, 14).rotation.x = Math.PI / 2;
  for (const a of [0, 1.05, 2.1]) box(r * 1.05, r * .16, .19, 0x8d979e, 0, 0, 0, w).rotation.z = a; bake(w);
};
const wheels = (g, xs, z, r) => xs.forEach(x => { wheel(g, x, z, r); wheel(g, x, -z, r); });
const lamps = (g, x, y, z, back) => { for (const s of [z, -z]) { ball(.085, glow(0xfff4c2), x, y, s, g, .5, 1, 1); ball(.07, glow(0xe2362b), back, y, s, g, .4, 1, 1); } };
// A simple driver, merged into the vehicle
const driver = (g, x, y, z, shirt, s = 1) => { const d = group(g); box(.34, .4, .36, shirt, 0, .2, 0, d); ball(.19, 0xa56a44, 0, .58, 0, d); dome(.205, 0x1b1412, -.02, .6, 0, d, .5); pill(.05, .25, shirt, .2, .26, .14, d).rotation.z = 1.2; pill(.05, .25, shirt, .2, .26, -.14, d).rotation.z = 1.2; d.position.set(x, y, z); d.scale.setScalar(s); };

const BUILD = {
  auto(g) {
    ext([[-.78, .28], [-.8, .85], [-.1, .85], [.0, .5], [.3, .48], [.42, .92], [.62, .9], [.8, .5], [.8, .3]], 1.04, 0x1f8a4c, 0, 0, 0, g);
    box(1.6, .07, 1.08, 0xf2c230, 0, .42, 0, g);
    ext([[-.82, .95], [-.8, 1.5], [-.62, 1.68], [.3, 1.68], [.5, 1.55], [.44, 1.5], [-.5, 1.5], [-.56, .95]], 1.08, 0xf7c81e, 0, 0, 0, g);
    for (const z of [-.48, .48]) { box(.05, .72, .05, DARK, .5, 1.2, z, g).rotation.z = .16; box(.05, .75, .05, DARK, -.12, 1.2, z, g); }
    box(.03, .5, .86, 0xa9d4e4, .52, 1.24, 0, g).rotation.z = .16; box(.4, .16, .84, 0x7a2f2f, -.42, .72, 0, g); box(.12, .5, .84, 0x7a2f2f, -.62, .98, 0, g);
    driver(g, .08, .56, 0, 0x9a8a5e, .82); ball(.1, glow(0xfff4c2), .83, .66, 0, g, .5, 1, 1); for (const z of [.4, -.4]) ball(.06, glow(0xe2362b), -.84, .6, z, g, .4, 1, 1);
    wheel(g, .55, 0, .21); wheel(g, -.5, .46, .21); wheel(g, -.5, -.46, .21);
    sign('AUTO', .4, .14, '#1f8a4c', -.1, .66, .53, g, '#ffe27a');
  },
  // Toon hatchback, after the Nissan Versa Note reference
  hatch(g, c = 0xe8543f) {
    ext([[-1.14, .28], [-1.16, .72], [-1.08, .88], [.5, .88], [1.05, .74], [1.16, .56], [1.14, .28]], 1.12, c, 0, 0, 0, g, .08);
    ext([[-1.08, .86], [-.94, 1.36], [-.75, 1.44], [.05, 1.44], [.68, .86]], .98, GLASS, 0, 0, 0, g, .05); box(.95, .09, 1, c, -.4, 1.5, 0, g); for (const z of [.5, -.5]) box(.07, .52, .05, c, -.25, 1.18, z, g);
    lamps(g, 1.2, .66, .4, -1.2); box(.05, .13, .5, DARK, 1.21, .46, 0, g); wheels(g, [-.72, .72], .5, .25);
  },
  // Long dark sedan, after the Audi A8 L reference
  sedan(g) {
    const c = 0x27405e; ext([[-1.2, .28], [-1.22, .66], [-1.1, .8], [-.55, .84], [.5, .84], [1.12, .72], [1.22, .54], [1.2, .28]], 1.14, c, 0, 0, 0, g, .07);
    ext([[-.98, .8], [-.6, 1.24], [.12, 1.26], [.62, .82]], .96, 0x121a22, 0, 0, 0, g, .05); box(.68, .07, .94, c, -.24, 1.31, 0, g); box(.05, .3, .42, CHROME, 1.27, .52, 0, g); box(.055, .22, .34, DARK, 1.275, .52, 0, g);
    lamps(g, 1.24, .66, .42, -1.26); for (const z of [.585, -.585]) box(1.9, .035, .02, CHROME, 0, .5, z, g); wheels(g, [-.76, .78], .52, .25);
  },
  // Open silver roadster, after the Mercedes 300 SL reference
  roadster(g) {
    const c = 0xd5dde2; ext([[-1.18, .28], [-1.2, .55], [-.95, .72], [-.62, .76], [-.55, .62], [0, .62], [.08, .78], [.7, .76], [1.12, .6], [1.2, .42], [1.16, .28]], 1.08, c, 0, 0, 0, g, .08);
    box(.5, .1, .8, 0xb23a2b, -.27, .66, 0, g); box(.12, .34, .8, 0xb23a2b, -.52, .82, 0, g); box(.03, .3, .86, 0xa9d4e4, .12, .98, 0, g).rotation.z = .4; box(.03, .03, .9, CHROME, .06, 1.13, 0, g);
    driver(g, -.28, .62, .2, 0xf4efe2, .78); for (const z of [.5, -.5]) { ball(.3, c, .74, .42, z, g, 1.15, .95, .4); ball(.3, c, -.72, .42, z, g, 1.15, .95, .4); }
    lamps(g, 1.18, .58, .4, -1.24); box(.05, .16, .6, DARK, 1.24, .4, 0, g); ball(.05, CHROME, 1.28, .42, 0, g); wheels(g, [-.74, .74], .5, .25);
  },
  bus(g) {
    const c = 0xcf3a2d; ext([[-2.5, .38], [-2.52, 2.2], [-2.4, 2.42], [2.3, 2.42], [2.5, 2.2], [2.52, .38]], 1.42, c, 0, 0, 0, g, .08);
    for (const z of [.72, -.72]) { for (let i = 0; i < 6; i++) box(.62, .62, .05, 0xbfe3ee, -2.05 + i * .74, 1.68, z, g); box(4.9, .12, .04, 0xffe9b8, 0, 1.12, z, g); box(4.9, .05, .04, 0xffe9b8, 0, .95, z, g); }
    box(.06, .85, 1.2, 0xbfe3ee, 2.56, 1.65, 0, g); box(.5, 1.5, .05, DARK, 2.18, 1.2, .735, g); box(.42, .6, .06, 0xbfe3ee, 2.18, 1.6, .74, g); lamps(g, 2.6, .72, .5, -2.6); box(.08, .14, 1.4, CHROME, 2.6, .45, 0, g);
    wheels(g, [-1.6, 1.55], .64, .33); sign('CITY 42  GROUND', 2.2, .3, '#1d2733', -.6, 2.2, .8, g, '#ffd257');
  },
  scooter(g) {
    ext([[-.62, .42], [-.6, .72], [-.1, .74], [0, .34], [.32, .32], [.42, .95], [.52, .93], [.5, .3], [-.3, .24]], .3, 0x3fa7b5, 0, 0, 0, g, .05); box(.55, .1, .28, DARK, -.3, .8, 0, g); box(.05, .05, .62, DARK, .42, 1.06, 0, g); ball(.08, glow(0xfff4c2), .54, .86, 0, g);
    driver(g, -.2, .8, 0, 0xe26d8f, .9); dome(.22, 0xf2c230, -.2, 1.33, 0, g, .55); wheel(g, -.48, 0, .2); wheel(g, .55, 0, .2);
  },
};
const LEN = { auto: 1.7, hatch: 2.4, sedan: 2.5, roadster: 2.4, bus: 5.2, scooter: 1.3 }, molds = new Map();
export function vehicle(kind, parent, paint) {
  const key = kind + (paint || ''); if (!molds.has(key)) { const m = group(null); BUILD[kind](m, paint); molds.set(key, bake(m)); }
  const g = live(molds.get(key).clone(true)); (parent || group()).add(g); const ws = []; g.traverse(o => o.name === 'wheel' && ws.push(o));
  return { g, kind, len: LEN[kind], roll(d) { ws.forEach(w => (w.rotation.z -= d / w.userData.r)); } };
}

// ---------- street furniture ----------
export function tree(x, z, s = 1) {
  const g = group(); g.position.set(x, 0, z); g.scale.setScalar(s); cyl(.1, .17, 1.5, 0x7a5230, 0, .75, 0, g, 8);
  ball(.75, 0x4f9a4b, 0, 1.95, 0, g); ball(.55, 0x5fae55, .5, 1.75, .2, g); ball(.55, 0x458c45, -.48, 1.8, -.1, g); ball(.45, 0x6dba5c, .05, 2.5, .1, g); return g;
}
export function lamp(x, z) { cyl(.05, .08, 3.6, 0x4a5764, x, 1.8, z, undefined, 8); box(.7, .07, .12, 0x4a5764, x + .3, 3.6, z); box(.3, .06, .14, glow(0xfff1b8), x + .5, 3.55, z); }
export function building(x, z, w, h, d, wall, { name, board = '#1d2733', roof = 0x8a5a44, awning } = {}) {
  const g = group(); g.position.set(x, 0, z); const f = d / 2;
  box(w, h, d, wall, 0, h / 2, 0, g); box(w + .25, .18, d + .25, roof, 0, h + .05, 0, g); box(w + .1, .25, .12, 0xcdbb94, 0, .12, f + .04, g);
  const cols = Math.max(2, Math.floor(w / 1.5)), rows = Math.floor((h - 2.7) / 1.35);
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { const wx = (c + .5) * w / cols - w / 2, wy = 3.35 + r * 1.35; box(.8, .85, .08, 0xfff4e0, wx, wy, f + .02, g); box(.62, .68, .1, (r * 7 + c * 5) % 4 ? 0x4f7f9b : 0xffdf8c, wx, wy, f + .04, g); if ((r + c) % 3 === 0) box(.9, .28, .28, 0xdedbd2, wx, wy - .62, f + .16, g); }
  box(w * .34, 1.5, .1, 0x54382a, -w * .22, .85, f + .03, g); box(w * .38, 1.2, .1, 0x9fcadb, w * .22, 1.05, f + .03, g);
  if (awning) for (let i = 0, n = Math.round(w / .5); i < n; i++) box(w / n, .06, .9, i % 2 ? 0xffffff : awning, (i + .5) * w / n - w / 2, 1.98, f + .42, g).rotation.x = .32;
  if (name) sign(name, w * .92, Math.min(.85, w * .2), board, 0, 2.5, f + .09, g);
  cyl(.42, .42, .75, 0x22262b, w * .25, h + .5, 0, g, 12); return g;
}
export function cow(parent) {
  const g = live(group(parent)), body = group(g), head = live(group(g));
  box(1.15, .62, .58, 0xfaf5ea, 0, .86, 0, body); ball(.26, 0x8a5a38, -.2, 1.02, .16, body, 1.3, .9, .7); ball(.2, 0x8a5a38, .3, .9, .2, body, 1.1, 1, .6);
  for (const x of [-.4, .4]) for (const z of [-.18, .18]) { box(.15, .6, .15, 0xfaf5ea, x, .32, z, body); box(.16, .1, .16, 0x3a2c22, x, .06, z, body); } cyl(.025, .02, .6, 0xfaf5ea, -.62, .82, 0, body, 6).rotation.z = -.2; ball(.06, 0x3a2c22, -.68, .5, 0, body);
  head.position.set(.66, 1.12, 0); box(.36, .36, .34, 0xfaf5ea, .1, .05, 0, head); box(.2, .22, .3, 0xe7a9a0, .32, -.02, 0, head); for (const s of [-1, 1]) { ball(.035, 0x14100e, .25, .13, s * .12, head); cyl(.01, .04, .2, 0xe9dcc0, .06, .3, s * .13, head, 6).rotation.x = s * .5; box(.08, .1, .2, 0x8a5a38, 0, .14, s * .24, head); }
  box(.05, .16, .4, 0xd8402f, -.1, -.1, 0, head); bake(body); bake(head); return { g, head };
}
export function clouds(z = -60) { return still(() => { for (let i = 0; i < 9; i++) { const x = -70 + i * 17, y = 21 + (i * 7) % 11; for (const [dx, dy, r] of [[0, 0, 2.6], [2.4, -.4, 2], [-2.4, -.5, 1.9], [.9, 1.2, 1.8]]) { const b = ball(r, glow(0xffffff), x + dx, y + dy, z, undefined, 1.2, .72, .5); b.castShadow = false; } } }); }
export function teaStall(x, z) {
  const g = group(); g.position.set(x, 0, z); box(2, .95, .8, 0x2f8277, 0, .5, 0, g); box(2.1, .08, .95, 0xe8cf9f, 0, 1, 0, g); for (const s of [-.95, .95]) box(.07, 2.2, .07, 0x7a5230, s, 1.1, -.35, g);
  for (let i = 0; i < 6; i++) box(.38, .06, 1.4, i % 2 ? 0xffffff : 0xe5892a, -.95 + i * .38, 2.25, .1, g).rotation.x = .2; cyl(.14, .18, .24, 0xb8c2c8, -.6, 1.16, 0, g); cyl(.02, .04, .18, 0xb8c2c8, -.4, 1.2, 0, g, 6).rotation.z = -.9;
  for (let i = 0; i < 4; i++) cyl(.05, .04, .12, 0xc77a3a, .1 + i * .17, 1.1, .1, g, 8); sign('CHAI', 1.2, .42, '#d8402f', 0, .55, .42, g, '#ffe27a');
}
export function busShelter(x, z) {
  const g = group(); g.position.set(x, 0, z); ext([[-2, 0], [-1.95, .14], [1.95, .14], [2, 0]], 1.5, 0x2463b0, 0, 2.5, 0, g, .04); for (const s of [-1.8, 1.8]) { cyl(.06, .06, 2.5, 0x33475b, s, 1.25, -.55, g, 8); cyl(.06, .06, 2.5, 0x33475b, s, 1.25, .5, g, 8); }
  box(3.5, 1.5, .05, 0xa9d4e4, 0, 1.4, -.6, g); box(2.4, .1, .45, 0xe5a52a, 0, .55, -.3, g); for (const s of [-.9, .9]) box(.1, .5, .35, 0x33475b, s, .27, -.3, g); sign('BUS STOP', 2.8, .55, '#d8402f', 0, 2.95, .55, g); box(2.9, .62, .08, 0x33475b, 0, 2.95, .49, g);
}

// ---------- the road (task 4, and the bus and auto scenes). Lanes: z = 4, 2, -2, -4 ----------
export function roadWorld() {
  newWorld(); clouds();
  still(() => {
    box(90, .1, 60, 0xa9c77a, 0, -.16, 0); for (const z of [3, -3]) { box(90, .1, 4.05, 0x59646f, 0, -.04, z); for (let x = -40; x < 42; x += 2.6) box(1.3, .02, .1, 0xffffff, x, .015, z); for (const e of [1.95, -1.95]) box(90, .02, .07, 0xf4d16a, 0, .015, z + e); for (let i = 0; i < 6; i++) box(.34, .02, 3.5, 0xffffff, -5.6 + i * .62, .016, z); }
    box(90, .24, 1.95, 0x8fbf63, 0, 0, 0); box(90, .26, .12, 0xf2efe6, 0, 0, .95); box(90, .26, .12, 0xf2efe6, 0, 0, -.95); box(90, .22, 2.2, 0xd9c9a3, 0, -.02, 6.1); box(90, .22, 2.8, 0xd9c9a3, 0, -.02, -6.4);
    for (let x = -14; x < 15; x += 3.4) if (Math.abs(x - 1.8) > 1.6) { ball(.3, 0x5fae55, x, .3, 0, undefined, 1.3, .9, 1); ball(.08, 0xe26d8f, x + .1, .55, .2); ball(.08, 0xffd257, x - .2, .5, .22); }
    busShelter(0, -6.8); teaStall(6.4, -6.9); for (const [x, z, s] of [[-5, -7, 1], [10, -7, 1.1], [-12, -7, 1], [-9, 8.6, .9], [9.5, 8.6, 1], [16, 8.4, 1]]) tree(x, z, s); lamp(-7.5, -5.4); lamp(3.6, -5.4); lamp(12, -5.4);
    const row = [[-19, 6, 6.5, 0xe2b36a, 'BOOKS', 0x2463b0], [-12.4, 5.4, 5.4, 0x8fb0a8, 'SALON', 0xe26d8f], [-6.2, 5.6, 7.2, 0xd98a6a, 'MEDICAL', 0x2c8a55], [0, 5.6, 5.6, 0xf0d9a8, 'SWEETS', 0xe5892a], [6.4, 5.8, 7, 0x9cbcd0, 'XEROX', 0x2463b0], [12.8, 5.6, 5.4, 0xe2a36a, 'DOSA', 0xd8402f], [19, 5.6, 6.8, 0xb9a7cc, 'MOBILE', 0x8b4fa8]];
    row.forEach(([x, w, h, c, name, aw]) => building(x, -11.2, w, h, 4, c, { name, awning: aw }));
  });
}

// ---------- indoors ----------
export function bedroom(night) {
  newWorld({ top: night ? '#101a38' : '#8fd0ee', low: night ? '#26345e' : '#ffe9c4', fog: false, night });
  still(() => {
    box(12, .1, 9, 0xb9804f, 0, -.05, 0); for (let i = 0; i < 9; i++) box(12, .012, .03, 0x95633a, 0, .004, -4 + i); box(12, 6, .2, 0xf0cf98, 0, 3, -2.7); box(12, .22, .1, 0x8a5a34, 0, .11, -2.56); box(.2, 6, 9, 0xe6bf85, -5.6, 3, 0);
    // window
    box(2.1, 1.9, .1, 0x8a5a34, 2.5, 2.65, -2.58); box(1.85, 1.65, .12, glow(night ? 0x16224a : 0x9fdcf5), 2.5, 2.65, -2.56); if (night) { ball(.24, glow(0xfff3c4), 2.9, 3.05, -2.52, undefined, 1, 1, .2); for (const [a, b] of [[2, 3.2], [2.2, 2.7], [2.7, 2.4], [3.1, 2.5]]) ball(.025, glow(0xffffff), a, b, -2.49); } else ball(.22, glow(0xffe27a), 2.95, 3, -2.52, undefined, 1, 1, .2);
    box(.07, 1.7, .14, 0x8a5a34, 2.5, 2.65, -2.54); box(1.9, .07, .14, 0x8a5a34, 2.5, 2.65, -2.54); for (const x of [1.35, 3.65]) box(.45, 2.3, .12, 0xd8604a, x, 2.6, -2.44); box(3.1, .07, .07, 0x54382a, 2.5, 3.75, -2.44);
    // bed
    box(3.3, .32, 1.7, 0x8a5a34, -1.2, .3, -1.4); box(.18, 1.25, 1.75, 0x7a4e2b, -2.85, .65, -1.4); box(3.1, .28, 1.6, 0xfbf6ea, -1.2, .56, -1.4); box(.7, .2, 1.1, 0xffffff, -2.35, .78, -1.4);
    // desk, laptop, clock, posters, bat, shelf
    box(1.7, .1, .8, 0x8a5a34, 4.1, 1, -2); for (const x of [3.4, 4.8]) box(.1, 1, .7, 0x7a4e2b, x, .5, -2); box(.6, .04, .42, 0x3d4650, 4, 1.07, -1.95); box(.6, .4, .04, 0x3d4650, 4, 1.27, -2.18); box(.52, .32, .05, glow(0x6fc3e8), 4, 1.27, -2.165);
    box(.3, .06, .4, 0xd8402f, 4.65, 1.08, -1.95); box(.28, .06, .38, 0x2463b0, 4.65, 1.14, -1.95); box(1.5, .08, .35, 0x7a4e2b, -.3, 3.55, -2.4); [0xd8402f, 0x2c8a55, 0xe5a52a, 0x2463b0, 0x8b4fa8].forEach((c, i) => box(.12, .42 + (i % 2) * .08, .28, c, -.8 + i * .15, 3.82, -2.4)); cyl(.12, .08, .22, 0xf2c230, .2, 3.72, -2.4); dome(.13, 0xf2c230, .2, 3.8, -2.4);
    box(1.05, 1.3, .04, 0xfff8ea, -3.7, 2.8, -2.57); sign('SIX!', .9, .5, '#d8402f', -3.7, 3.1, -2.54); sign('5', .5, .55, '#2463b0', -3.7, 2.52, -2.54); ring(.36, .05, 0x1d2733, .9, 3, -2.55); cyl(.35, .35, .03, 0xffffff, .9, 3, -2.56, undefined, 24).rotation.x = Math.PI / 2; box(.03, .24, .02, 0x1d2733, .9, 2.9, -2.52); box(.03, .17, .02, 0xd8402f, .84, 3.04, -2.52).rotation.z = .9;
    ball(.32, 0xd8402f, 1.1, .3, -2.1, undefined, 1.3, 1, 1); ball(.2, 0x3fa7b5, 1.5, .2, -1.8); box(.5, .05, .3, 0xf5f5f2, 3, .04, .8); cyl(1.35, 1.35, .03, 0x3fa7b5, 1.6, .02, .7, undefined, 32); cyl(1.1, 1.1, .035, 0xffe9b8, 1.6, .022, .7, undefined, 32);
  });
}
export function bathroom() {
  newWorld({ top: '#d8f0ea', low: '#d8f0ea', fog: false });
  return still(() => {
    box(9, .1, 7, 0x7fb3aa, 0, -.05, -.6); box(9, 5, .2, 0xeef7f3, 0, 2.5, -2.6); box(9, .16, .22, 0x3fa7b5, 0, 1.55, -2.59); for (let i = -8; i < 9; i++) box(.025, 5, .22, 0xd0e4de, i * .55, 2.5, -2.585); for (let i = 1; i < 9; i++) box(9, .025, .22, 0xd0e4de, 0, i * .55, -2.585);
    // shower, toilet, window, shelf, towel
    cyl(.03, .03, 2.3, 0xb8c2c8, 1.9, 1.9, -2.4, undefined, 8); cyl(.2, .1, .12, 0xb8c2c8, 1.9, 3.05, -2.15); box(.06, .06, .4, 0xb8c2c8, 1.9, 3.12, -2.3); box(.06, 3.4, 1.6, 0xbfe3ee, 1.15, 1.7, -1.8); cyl(.24, .19, .4, 0xe5892a, 2.1, .2, -1.7); ring(.23, .015, 0xffffff, 2.1, .42, -1.7);
    box(.6, .7, .28, 0xffffff, -1.75, .95, -2.35); cyl(.3, .2, .45, 0xffffff, -1.75, .25, -1.95); cyl(.33, .33, .07, 0xf2efe6, -1.75, .5, -1.92); box(1.1, .9, .06, 0xffffff, -.35, 3.05, -2.47); box(.95, .75, .08, glow(0xaee3f7), -.35, 3.05, -2.46);
    box(.9, .07, .3, 0x8a5a34, -1.7, 2.1, -2.35); [[0xe26d8f, .3], [0x2c8a55, .24], [0xf2c230, .34]].forEach(([c, h], i) => cyl(.07, .07, h, c, -2 + i * .28, 2.13 + h / 2, -2.35, undefined, 10)); box(.75, .95, .07, 0xd8604a, .55, 1.95, -2.42); box(.9, .05, .1, 0xb8c2c8, .55, 2.45, -2.42);
    // the sink sits between him and us: we are the mirror
    box(2.6, .14, .55, 0xffffff, 0, .86, .62); cyl(.42, .34, .16, 0xdfeceb, 0, .91, .6); cyl(.36, .3, .05, 0xc4dcdb, 0, .99, .6); cyl(.035, .035, .3, 0xb8c2c8, .55, 1.05, .6, undefined, 8); cyl(.03, .03, .3, 0xb8c2c8, .42, 1.19, .6, undefined, 8).rotation.z = 1.4;
    cyl(.09, .08, .22, 0x3fa7b5, -.75, 1.04, .62); box(.3, .07, .1, 0xffffff, -1.05, .97, .66); box(.08, .08, .11, 0xd8402f, -.88, .97, .66); cyl(.06, .08, .24, 0xe5a52a, .95, 1.05, .6);
  });
}

// ---------- the ground ----------
export function cricketGround() {
  newWorld(); clouds(-55);
  still(() => {
    box(120, .1, 90, 0x74b552, 0, -.05, 0); for (let i = -6; i < 7; i++) box(4, .012, 80, 0x82c35d, i * 8, .005, 0); box(2.6, .03, 13, 0xe0c58e, 0, .015, -5); for (const z of [-10.6]) { for (const x of [-.18, 0, .18]) cyl(.035, .035, .9, 0xf8e8bb, x, .45, z, undefined, 8); box(.44, .04, .05, 0xf8e8bb, 0, .92, z); box(2, .02, .06, 0xffffff, 0, .035, z + 1); }
    for (let i = 0; i < 40; i++) { const a = i / 40 * Math.PI * 2; ball(.2, i % 2 ? 0xffffff : 0xd8402f, Math.cos(a) * 21, .12, Math.sin(a) * 17 - 5, undefined, 1.8, .7, .8); }
    // stands with a crowd, scoreboard, floodlights
    for (let r = 0; r < 4; r++) { box(30, .8, 1.4, r % 2 ? 0xdadfe2 : 0xc4ccd1, 0, .4 + r * .8, -25 - r * 1.4); for (let i = 0; i < 26; i++) if ((i * 7 + r * 3) % 5) { const c = [0xd8402f, 0xe5a52a, 0x2463b0, 0x2c8a55, 0xffffff, 0xe26d8f][(i * 5 + r) % 6]; box(.5, .6, .4, c, -14.4 + i * 1.15, 1.1 + r * .8, -25 - r * 1.4); ball(.2, 0xa56a44, -14.4 + i * 1.15, 1.6 + r * .8, -25 - r * 1.4); } }
    box(32, .3, 7, 0x2463b0, 0, 6.2, -28); for (const x of [-15, -5, 5, 15]) cyl(.12, .12, 6, 0xdadfe2, x, 3.1, -30, undefined, 8); sign('CRICKET GROUND', 14, 1.6, '#1f6b3f', 0, 7.3, -24.4);
    for (const x of [-20, 20]) { cyl(.18, .28, 13, 0x8d979e, x, 6.5, -22, undefined, 8); box(3.2, 2, .3, 0x4a5764, x, 13.4, -22); for (let i = 0; i < 6; i++) ball(.36, glow(0xfffbe0), x - 1 + (i % 3), 13 + Math.floor(i / 3) * .9, -21.8, undefined, 1, 1, .4); }
    box(5, 3, .3, 0x1d2733, -10, 3.4, -19.6); for (const x of [-12, -8]) cyl(.1, .1, 2, 0x33475b, x, 1, -19.6, undefined, 8); for (const [x, z] of [[-26, -18], [27, -16], [-28, -8], [29, -6], [-17, -24], [18, -25]]) tree(x, z, 1.8);
  });
}
export const bat = parent => { const g = live(group(parent)); box(.17, .62, .07, 0xe8c98c, 0, -.42, 0, g); cyl(.028, .028, .34, 0xd8402f, 0, .04, 0, g, 8); return bake(g); };
export const bottles = parent => { const g = live(group(parent)); box(.42, .08, .26, 0xe5892a, 0, -.36, 0, g); box(.03, .4, .03, 0xe5892a, .19, -.18, 0, g); box(.03, .4, .03, 0xe5892a, -.19, -.18, 0, g); for (const x of [-.12, 0, .12]) for (const z of [-.06, .06]) { cyl(.045, .045, .24, 0x8fd0ee, x, -.22, z, g, 8); cyl(.025, .025, .05, 0x2463b0, x, -.08, z, g, 8); } return bake(g); };
