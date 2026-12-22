// Task 1. We look at Lalit from inside the bathroom mirror.
import { box, ball, look, camera, puff, glow } from '../stage.js';
import { bathroom } from '../props.js';
import { lalit } from '../people.js';
import { onPress, showPad } from '../input.js';
import { sfx } from '../audio.js';
export default function (ctx) {
  bathroom(); lalit.root.position.set(0, 0, -.12); lalit.play('brush', .15); lalit.hold(true); lalit.face('sleep');
  const water = box(.05, .26, .05, glow(0xbfeaf7), .28, 1.03, .6); water.castShadow = false;
  const L = ctx.layer; L.innerHTML = '<div class="gauge">Clean <div class="meter"><i style="background:#2c8a55"></i></div></div>';
  const bar = L.querySelector('i'); let p = 0, last = '', at = 0, idle = 0, t = 0; const blobs = [];
  showPad([['←', 'ArrowLeft'], ['→', 'ArrowRight']]);
  const splash = () => { if (blobs.length > 16) return; const w = camera.aspect * .3; for (let i = 0; i < 3; i++) { const b = ball(.02 + Math.random() * .025, glow(0xffffff), (Math.random() - .5) * w * 2, (Math.random() - .3) * .5, -.95, camera, 1, 1.2, .3); b.castShadow = false; blobs.push(b); } };
  const off = onPress(c => {
    if (ctx.blocked) return; const k = { ArrowLeft: 'l', KeyA: 'l', ArrowRight: 'r', KeyD: 'r' }[c]; if (!k || k === last) return;
    const now = performance.now(), gap = now - at; at = now; last = k; idle = 0;
    if (gap < 95) { p = Math.max(0, p - 4); ctx.float('Too fast! Splash!', 'warn'); splash(); lalit.face('shock'); sfx('splash'); }
    else { p += 2.6; sfx('brush'); lalit.face('foam'); puff(0, 1.3, .32, { c: 0xffffff, n: 2, size: .035, speed: .5, up: .3, gravity: 2, life: .6 }); }
    bar.style.width = p + '%'; lalit.play('brush', 1); if (p >= 100) ctx.done();
  });
  return {
    update(dt) { t += dt; idle += dt; if (idle > .35) lalit.play('brush', .1); water.scale.x = 1 + Math.sin(t * 30) * .15; blobs.forEach(b => (b.position.y -= dt * .012)); look(Math.sin(t * .6) * .05, camera.aspect < 1 ? 1.62 : 1.5, camera.aspect < 1 ? 2.6 : 2.35, 0, camera.aspect < 1 ? 1.25 : 1.32, 0); },
    destroy() { off(); lalit.hold(false); },
  };
}
