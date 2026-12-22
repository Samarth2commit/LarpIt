import { newWorld, box, look, lalit, sign, followSun, vehicle, camera } from '../stage.js';
import { onPress, showPad, held } from '../input.js';
import { G } from '../state.js';
export default function (ctx) {
  const LEN = 125; newWorld(); box(LEN + 60, .1, 5, 0xc7b48c, LEN / 2, -.05, 0); box(LEN + 60, .1, 14, 0x55606b, LEN / 2, -.08, -9);
  box(LEN + 60, .1, 40, 0xb9c48a, LEN / 2, -.14, 0);
  for (let i = 0; i < 17; i++) { const v = vehicle(['auto', 'car', 'bus', 'car'][i % 4]); v.g.position.set(i * 8 - 4, 0, i % 2 ? -4 : -6); }
  for (let i = 0; i < 15; i++) { const h = 3 + (i * 5) % 5; box(6, h, 3, [0xe2b36a, 0xd98a6a, 0x8fb0a8][i % 3], i * 9, h / 2, -14); }
  sign('CRICKET GROUND', 6, 1.4, '#1f6b3f', LEN + 1, 3.6, -1.8); box(.2, 4, .2, 0x33475b, LEN - 1.8, 2, -2); box(.2, 4, .2, 0x33475b, LEN + 3.8, 2, -2);
  const obs = [...Array(7)].map((_, i) => ({ x: 17 + i * 14.5 + (i % 3) * 2, hit: false })); obs.forEach((o, i) => box(.6, .65, 1.6, i % 2 ? 0xd8402f : 0xe5892a, o.x, .32, 0));
  let x = 0, y = 0, vy = 0, e = 100, tired = 0, trip = 0, v = 0, lace = !!G.evidence.shoes;
  const L = ctx.layer; L.innerHTML = '<div class="found" style="font-size:18px;bottom:96px">Energy <div class="meter" style="width:220px;align-self:center"><i style="transition:none"></i></div></div>'; const bar = L.querySelector('i');
  showPad([['Jump', 'Space'], ['Sprint →', 'ArrowRight']]);
  const off = onPress(c => { if (!ctx.blocked && /Space|ArrowUp|KeyW/.test(c) && y === 0 && trip <= 0) { vy = 6.4; lalit.play('jump'); } });
  const stumble = m => { trip = .9; lalit.play('fall'); ctx.float(m, 'warn'); };
  lalit.root.rotation.y = Math.PI / 2;
  return {
    update(dt) {
      if (ctx.blocked) { v = 0; } else {
        const sprint = (held.has('ArrowRight') || held.has('KeyD')) && tired <= 0 && trip <= 0;
        if (sprint) e -= 24 * dt; else e = Math.min(100, e + 17 * dt); if (e <= 0 && tired <= 0) { tired = 1.6; ctx.float('Out of breath!', 'warn'); } tired -= dt; trip -= dt;
        v = trip > 0 ? .8 : tired > 0 ? 2 : sprint ? 7.6 : 3.9; x += v * dt;
        if (lace && x > 50) { lace = false; stumble('Your laces were undone!'); }
        if (vy || y > 0) { vy -= 17 * dt; y = Math.max(0, y + vy * dt); if (y === 0) vy = 0; }
        for (const o of obs) if (!o.hit && Math.abs(o.x - x) < .45 && y < .55) { o.hit = true; stumble('Tripped!'); }
        if (y === 0 && trip <= 0) lalit.play(tired > 0 ? 'walk' : 'run', sprint ? 1.25 : .85);
      }
      bar.style.width = Math.max(0, e) + '%'; bar.style.background = e < 30 ? '#d8402f' : '#2c8a55';
      lalit.root.position.set(x, y, 0); followSun(x); const w = e < 30 ? Math.sin(performance.now() / 130) * .12 : 0;
      look(x + 1.5, 3 + w, camera.aspect < 1 ? 11 : 8.5, x + 2.2, 1.3 + w, 0); if (x >= LEN) ctx.done();
    }, destroy: off,
  };
}
