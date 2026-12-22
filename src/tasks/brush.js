import { newWorld, box, look, lalit } from '../stage.js';
import { onPress, showPad } from '../input.js';
export default function (ctx) {
  newWorld(0xcfe9e4); box(12, .1, 6, 0x9cc3ba, 0, -.05, 0); box(12, 5, .2, 0xe9f4f0, 0, 2.5, -1.6);
  box(1.5, 1.7, .06, 0xa9d3e2, -1.5, 1.8, -1.46); box(1.3, .18, .6, 0xffffff, -1.5, .85, -1.2); box(.2, .8, .2, 0xffffff, -1.5, .4, -1.2);
  look(0, 1.6, 3.3, -.2, 1.25, 0); lalit.play('brush', .15);
  const L = ctx.layer; L.innerHTML = '<div class="found" style="font-size:18px;bottom:96px">Clean <div class="meter" style="width:220px;align-self:center"><i style="background:#2c8a55"></i></div></div>';
  const bar = L.querySelector('i'); let p = 0, last = '', at = 0, idle = 0, foam = [];
  showPad([['←', 'ArrowLeft'], ['→', 'ArrowRight']]);
  const off = onPress(c => {
    if (ctx.blocked) return; const k = { ArrowLeft: 'l', KeyA: 'l', ArrowRight: 'r', KeyD: 'r' }[c]; if (!k || k === last) return;
    const now = performance.now(), gap = now - at; at = now; last = k; idle = 0;
    if (gap < 95) { p = Math.max(0, p - 4); ctx.float('Too fast! Splash!', 'warn'); splash(); } else p += 2.6;
    bar.style.width = p + '%'; lalit.play('brush', 1); if (p >= 100) ctx.done();
  });
  const splash = () => { if (foam.length < 14) foam.push(box(.12, .12, .02, 0xffffff, -2.1 + Math.random() * 1.2, 1.2 + Math.random() * 1.2, -1.41)); };
  return { update(dt) { idle += dt; if (idle > .35) lalit.play('brush', .1); }, destroy: off };
}
