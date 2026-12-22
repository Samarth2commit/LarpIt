// Task 6. Out of the jam and along the footpath to the ground.
import { box, cyl, ball, look, camera, still, sign, followSun, newWorld, puff, shake, group, live, bake } from '../stage.js';
import { building, tree, clouds, vehicle, lamp } from '../props.js';
import { lalit, extra, LOOKS } from '../people.js';
import { onPress, showPad, held } from '../input.js';
import { G } from '../state.js';
import { sfx } from '../audio.js';
const LEN = 125;
const OBS = [
  g => { cyl(.05, .24, .62, 0xe8652a, 0, .33, 0, g); cyl(.13, .17, .14, 0xffffff, 0, .36, 0, g); box(.6, .06, .6, 0xe8652a, 0, .03, 0, g); },
  g => { box(.62, .55, 1.2, 0xb9804f, 0, .28, 0, g); for (const y of [.14, .4]) box(.66, .07, 1.24, 0x8a5a34, 0, y, 0, g); for (let i = 0; i < 6; i++) ball(.13, 0xe5892a, -.15 + (i % 2) * .3, .58, -.4 + Math.floor(i / 2) * .4, g); },
  g => { for (const z of [-.6, .6]) box(.08, .7, .08, 0x33475b, 0, .35, z, g); for (let i = 0; i < 6; i++) box(.09, .3, .25, i % 2 ? 0xffffff : 0xd8402f, 0, .5, -.62 + i * .25, g); },
  g => { ball(.3, 0xc98f52, 0, .22, 0, g, 1, .7, 1.5); ball(.2, 0xd9a566, .06, .28, .48, g); for (const x of [-.06, .16]) cyl(.01, .06, .14, 0x8a5a34, x, .46, .46, g, 6); ball(.04, 0x14100e, .08, .28, .68, g); },
];
export function street() {
  newWorld(); clouds(-62);
  still(() => {
    box(LEN + 80, .1, 5.4, 0xd9c9a3, LEN / 2, -.05, 0); for (let i = 0; i < 70; i++) box(.03, .012, 5.2, 0xc4b288, i * 2.6 - 24, .004, 0); box(LEN + 80, .2, .2, 0xf2efe6, LEN / 2, 0, -2.7); box(LEN + 80, .1, 9.4, 0x59646f, LEN / 2, -.08, -7.4); box(LEN + 80, .1, 60, 0xa9c77a, LEN / 2, -.16, 0); for (let i = 0; i < 60; i++) box(1.4, .02, .1, 0xffffff, i * 3 - 20, -.02, -7.4);
    const C = [0xe2b36a, 0xd98a6a, 0x8fb0a8, 0xf0d9a8, 0x9cbcd0, 0xb9a7cc], N = ['SWEETS', 'BOOKS', 'SALON', 'DOSA', 'GYM', 'XEROX', 'BAKERY', 'TAILOR', 'JUICE', 'MEDICAL'], A = [0xe5892a, 0x2463b0, 0xe26d8f, 0xd8402f, 0x2c8a55];
    for (let i = -3; i < 23; i++) { const k = i + 3; building(i * 6.6, -15.4, 6, 4.6 + (k * 5) % 4 * 1.1, 4, C[k % 6], { name: N[k % 10], awning: A[k % 5] }); if (k % 2) tree(i * 6.6 + 3.2, -12.4, .8); }
    for (let i = 0; i < 12; i++) lamp(i * 12 - 6, -2.3); for (let i = 0; i < 9; i++) { ball(.4, 0x5fae55, i * 15 + 5, .3, 2.6, undefined, 1.6, .9, .8); ball(.35, 0x4f9a4b, i * 15 + 5.8, .25, 2.7, undefined, 1.3, .9, .8); }
    // finish gate
    for (const z of [-2.2, 2.2]) { box(.5, 4.2, .5, 0xe5a52a, LEN + .4, 2.1, z); ball(.34, 0xffffff, LEN + .4, 4.4, z); } box(.4, 1.1, 5, 0x1f6b3f, LEN + .4, 4, 0); box(.4, .25, 5, 0xffd257, LEN + .4, 3.4, 0); box(50, .11, 40, 0x74b552, LEN + 27, -.03, 0); for (let i = 0; i < 10; i++) box(.4, .02, .5, i % 2 ? 0x1d2733 : 0xffffff, LEN - .3, .02, -2.2 + i * .5); box(6.4, 1.5, .2, 0x1f6b3f, LEN - 2, 4.6, -2.9);
  });
  sign('CRICKET GROUND', 6.2, 1.3, '#1f6b3f', LEN - 2, 4.6, -2.78);
  const jam = []; for (let i = 0; i < 22; i++) { const v = vehicle(['auto', 'hatch', 'bus', 'sedan', 'scooter', 'roadster', 'auto'][i % 7], undefined, i % 7 === 1 && i % 2 ? 0xf2a23a : undefined); v.g.position.set(i * 6.2 - 8, -.03, i % 2 ? -5.3 : -9); jam.push(v); }
  return jam;
}
export default function (ctx) {
  const jam = street(), obs = [...Array(7)].map((_, i) => ({ x: 17 + i * 14.5 + (i % 3) * 2, hit: false })); obs.forEach((o, i) => { o.g = live(group()); o.g.position.x = o.x; OBS[i % 4](o.g); bake(o.g); });
  const looks = Object.values(LOOKS).slice(1); for (let i = 0; i < 10; i++) extra(looks[i % looks.length], 8 + i * 12, -1.7, i % 2 ? .6 : -.5, ['phone', 'wave', 'idle', 'point', 'cheer'][i % 5]);
  let x = 0, y = 0, vy = 0, e = 100, tired = 0, trip = 0, v = 0, lace = !!G.evidence.shoes, t = 0, step = 0, cam = 0;
  const L = ctx.layer; L.innerHTML = '<div class="gauge">Energy <div class="meter"><i style="transition:none"></i></div></div><div class="track"><b></b><span>🏏</span></div>'; const bar = L.querySelector('i'), dot = L.querySelector('b');
  showPad([['Jump', 'Space'], ['Sprint →', 'ArrowRight']]);
  const off = onPress(c => { if (!ctx.blocked && /Space|ArrowUp|KeyW/.test(c) && y === 0 && trip <= 0) { vy = 6.4; lalit.play('jump'); sfx('jump'); puff(x, .1, 0, { n: 5 }); } });
  const stumble = m => { trip = .9; lalit.play('fall'); lalit.face('shock'); ctx.float(m, 'warn'); sfx('trip'); shake(.3); puff(x, .2, 0, { n: 12 }); };
  lalit.root.rotation.y = Math.PI / 2;
  return {
    update(dt) {
      t += dt; if (ctx.blocked) { v = 0; lalit.play('phone'); } else {
        const sprint = (held.has('ArrowRight') || held.has('KeyD')) && tired <= 0 && trip <= 0;
        if (sprint) e -= 24 * dt; else e = Math.min(100, e + 17 * dt); if (e <= 0 && tired <= 0) { tired = 1.6; ctx.float('Out of breath!', 'warn'); sfx('pant'); } tired -= dt; trip -= dt;
        v = trip > 0 ? .8 : tired > 0 ? 2 : sprint ? 7.6 : 3.9; x += v * dt;
        if (lace && x > 50) { lace = false; stumble('Your laces were undone!'); }
        if (vy || y > 0) { vy -= 17 * dt; y = Math.max(0, y + vy * dt); if (y === 0) { vy = 0; puff(x, .1, 0, { n: 4 }); } }
        for (const o of obs) if (!o.hit && Math.abs(o.x - x) < .45 && y < .55) { o.hit = true; stumble('Tripped!'); }
        if (y === 0 && trip <= 0) { lalit.play(tired > 0 ? 'tired' : 'run', sprint ? 1.25 : .85); lalit.face(tired > 0 ? 'sad' : sprint ? 'cross' : 'calm'); if ((step += v * dt) > 1.7) { step = 0; sfx('step'); if (sprint) puff(x - .3, .08, 0, { n: 2, size: .09, speed: .6 }); } }
      }
      for (const o of obs) if (o.hit && o.g.rotation.z > -1.3) o.g.rotation.z -= dt * 6;
      jam.forEach((j, i) => (j.g.position.y = -.03 + Math.abs(Math.sin(t * 17 + i)) * .012));
      bar.style.width = Math.max(0, e) + '%'; bar.style.background = e < 30 ? '#d8402f' : '#2c8a55'; dot.style.left = Math.min(100, x / LEN * 100) + '%';
      lalit.root.position.set(x, y, 0); followSun(x); cam += ((v > 6 ? 1 : 0) - cam) * Math.min(1, dt * 3); const w = e < 30 ? Math.sin(t * 7.7) * .1 : 0, far = camera.aspect < 1 ? 9.6 : 7.4;
      look(x + 3 + cam * .6, 2.7 + w, far + cam * .7, x + 1.5 + cam * .5, 1.45 + w, 0); if (x >= LEN) ctx.done();
    }, destroy: off,
  };
}
