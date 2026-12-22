// Task 4. Rows along z: 0 start, 1-2 lanes, 3 divider, 4-5 lanes, 6 bus stop.
import { look, camera, puff, shake } from '../stage.js';
import { roadWorld, vehicle, cow } from '../props.js';
import { lalit, extra, LOOKS } from '../people.js';
import { onPress, showPad } from '../input.js';
import { sfx } from '../audio.js';
export default function (ctx) {
  roadWorld(); const pos = { x: 0, row: 0 }, Z = r => 6 - r * 2; let stun = 0, hop = 1, from = [0, 6], to = [0, 6], dir = Math.PI, t = 0;
  const moo = cow(); moo.g.position.set(1.8, .1, 0);
  extra(LOOKS.c, -1.1, -6.3, .3, 'phone'); extra(LOOKS.a, 1.2, -6.4, -.4); extra(LOOKS.d, 6.4, -7.7); extra(LOOKS.b, 5.3, -5.9, 2.4);
  const lanes = [[1, 5.2, ['auto', 'hatch'], 9], [2, 6.4, ['roadster', 'auto'], 10], [4, -5.6, ['auto', 'bus'], 12], [5, -7.2, ['sedan', 'scooter'], 11]];
  const cars = lanes.flatMap(([row, v, kinds, gap]) => [0, 1, 2, 3].map(i => { const m = vehicle(kinds[i % 2], undefined, kinds[i % 2] === 'hatch' && i > 1 ? 0xf2a23a : undefined); m.row = row; m.v = v; m.x = i * gap - 20 + row; m.span = gap * 4; if (v < 0) m.g.rotation.y = Math.PI; m.g.position.z = Z(row); return m; }));
  showPad([['←', 'ArrowLeft'], ['↑', 'ArrowUp'], ['↓', 'ArrowDown'], ['→', 'ArrowRight']]);
  const go = () => { from = [lalit.root.position.x, lalit.root.position.z]; to = [pos.x, Z(pos.row)]; hop = 0; lalit.play('run', 1.3); };
  const off = onPress(c => {
    if (ctx.blocked || stun > 0 || hop < .7) return;
    const m = { ArrowUp: [0, 1], KeyW: [0, 1], ArrowDown: [0, -1], KeyS: [0, -1], ArrowLeft: [-1.2, 0], KeyA: [-1.2, 0], ArrowRight: [1.2, 0], KeyD: [1.2, 0] }[c]; if (!m) return;
    const x = Math.max(-7, Math.min(7, pos.x + m[0])), row = Math.max(0, Math.min(6, pos.row + m[1]));
    dir = m[0] ? Math.sign(m[0]) * Math.PI / 2 : m[1] > 0 ? Math.PI : 0;
    if (row === 3 && Math.abs(x - 1.8) < .9) { ctx.float('The cow will not move', 'warn'); sfx('moo'); return; }
    pos.x = x; pos.row = row; sfx('step'); go();
  });
  lalit.root.position.set(0, .08, 6); lalit.root.rotation.y = dir; let cx = 0;
  return {
    update(dt) {
      t += dt; cx += (lalit.root.position.x * .35 - cx) * Math.min(1, dt * 3); if (camera.aspect < 1) look(cx, 15.5, 15, cx, 0, .6); else look(cx, 10.4, 13.6, cx, 0, .1);
      moo.head.rotation.set(0, Math.sin(t * .9) * .5, Math.sin(t * 5) * .06);
      if (hop < 1) { hop = Math.min(1, hop + dt * 6); lalit.root.position.set(from[0] + (to[0] - from[0]) * hop, .08 + Math.sin(hop * Math.PI) * .25, from[1] + (to[1] - from[1]) * hop); if (hop === 1) { lalit.play(stun > 0 ? 'fall' : 'idle'); if (pos.row === 6) return ctx.done(); } }
      if (stun > 0) { stun -= dt; lalit.root.rotation.y += dt * 9; if (stun <= 0) { lalit.play('idle'); lalit.face('cross'); } } else lalit.root.rotation.y = dir;
      for (const m of cars) {
        const d = m.v * dt; m.x += d; m.roll(Math.abs(d)); const h = m.span / 2; if (m.x > h) m.x -= m.span; if (m.x < -h) m.x += m.span; m.g.position.x = m.x; m.g.position.y = Math.abs(Math.sin(t * 9 + m.x)) * .02;
        if (stun <= 0 && m.row === pos.row && hop > .5 && Math.abs(m.x - pos.x) < m.len / 2 + .22) { stun = 1.1; pos.row = pos.row === 4 ? 3 : pos.row - 1; if (pos.row === 3 && Math.abs(pos.x - 1.8) < .9) pos.x = .4; ctx.float('HONK! Back you go', 'warn'); sfx('horn'); lalit.face('shock'); shake(.3); puff(lalit.root.position.x, .3, lalit.root.position.z); go(); }
      }
    }, destroy: off,
  };
}
