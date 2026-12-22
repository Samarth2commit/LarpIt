import { newWorld, box, look, lalit, vehicle, sign, group, camera } from '../stage.js';
import { onPress, showPad } from '../input.js';
// Rows along z: 0 start, 1-2 lanes, 3 divider, 4-5 lanes, 6 bus stop.
export function roadWorld() {
  newWorld(); box(60, .1, 30, 0xb9c48a, 0, -.12, 0); box(60, .1, 4, 0x55606b, 0, -.04, 3); box(60, .1, 4, 0x55606b, 0, -.04, -3);
  box(60, .24, 2, 0xd9c9a3, 0, 0, 0); box(60, .2, 2, 0xc7b48c, 0, -.02, 6); box(60, .2, 2.4, 0xc7b48c, 0, -.02, -6.2);
  for (let x = -28; x < 30; x += 3) { box(1.3, .02, .1, 0xffffff, x, .02, 3); box(1.3, .02, .1, 0xffffff, x, .02, -3); }
  box(3.4, .15, 1.3, 0x2463b0, 0, 2.5, -6.8); box(.12, 2.5, .12, 0x33475b, -1.5, 1.2, -7.2); box(.12, 2.5, .12, 0x33475b, 1.5, 1.2, -7.2); sign('BUS STOP', 2.6, .6, '#d8402f', 0, 2.9, -6.1);
}
export default function (ctx) {
  roadWorld(); const pos = { x: 0, row: 0 }, Z = r => 6 - r * 2; let stun = 0, hop = 1, from = [0, 6], to = [0, 6], dir = Math.PI;
  const cow = group(); box(1.1, .6, .55, 0xf3efe6, 0, .85, 0, cow); box(.35, .35, .35, 0x4a3426, .7, 1.1, 0, cow); for (const x of [-.4, .4]) box(.14, .6, .4, 0xf3efe6, x, .3, 0, cow); cow.position.set(1.8, .1, 0);
  const lanes = [[1, 5.2, ['auto', 'car'], 9], [2, 6.4, ['car', 'auto'], 10], [4, -5.6, ['auto', 'bus'], 12], [5, -7.2, ['car', 'auto'], 11]];
  const cars = lanes.flatMap(([row, v, kinds, gap]) => [0, 1, 2, 3].map(i => { const m = vehicle(kinds[i % 2]); m.row = row; m.v = v; m.x = i * gap - 20 + row; m.span = gap * 4; if (v < 0) m.g.rotation.y = Math.PI; m.g.position.z = Z(row); return m; }));
  showPad([['←', 'ArrowLeft'], ['↑', 'ArrowUp'], ['↓', 'ArrowDown'], ['→', 'ArrowRight']]);
  const off = onPress(c => {
    if (ctx.blocked || stun > 0 || hop < .7) return;
    const m = { ArrowUp: [0, 1], KeyW: [0, 1], ArrowDown: [0, -1], KeyS: [0, -1], ArrowLeft: [-1.2, 0], KeyA: [-1.2, 0], ArrowRight: [1.2, 0], KeyD: [1.2, 0] }[c]; if (!m) return;
    const x = Math.max(-7, Math.min(7, pos.x + m[0])), row = Math.max(0, Math.min(6, pos.row + m[1]));
    dir = m[0] ? Math.sign(m[0]) * Math.PI / 2 : m[1] > 0 ? Math.PI : 0;
    if (row === 3 && Math.abs(x - 1.8) < .9) { ctx.float('The cow will not move', 'warn'); return; }
    pos.x = x; pos.row = row; go();
  });
  const go = () => { from = [lalit.root.position.x, lalit.root.position.z]; to = [pos.x, Z(pos.row)]; hop = 0; lalit.play('run', 1.3); };
  lalit.root.position.set(0, .08, 6); lalit.root.rotation.y = dir; look(0, 13, 12.5, 0, 0, -.6);
  return {
    update(dt) {
      if (camera.aspect < 1) look(0, 17, 15, 0, 0, -.6);
      if (hop < 1) { hop = Math.min(1, hop + dt * 6); lalit.root.position.set(from[0] + (to[0] - from[0]) * hop, .08 + Math.sin(hop * Math.PI) * .2, from[1] + (to[1] - from[1]) * hop); if (hop === 1) { lalit.play(stun > 0 ? 'fall' : 'idle'); if (pos.row === 6) return ctx.done(); } }
      if (stun > 0) { stun -= dt; lalit.root.rotation.y += dt * 9; if (stun <= 0) lalit.play('idle'); } else lalit.root.rotation.y = dir;
      for (const m of cars) {
        m.x += m.v * dt; const h = m.span / 2; if (m.x > h) m.x -= m.span; if (m.x < -h) m.x += m.span; m.g.position.x = m.x;
        if (stun <= 0 && m.row === pos.row && hop > .5 && Math.abs(m.x - pos.x) < m.len / 2 + .22) { stun = 1.1; pos.row = pos.row === 4 ? 3 : pos.row - 1; if (pos.row === 3 && Math.abs(pos.x - 1.8) < .9) pos.x = .4; ctx.float('HONK! Back you go', 'warn'); go(); }
      }
    }, destroy: off,
  };
}
