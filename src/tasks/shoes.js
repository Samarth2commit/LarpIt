import { layerCanvas } from './canvas.js';
export default function (ctx) {
  const { c, g, W, H, pos } = layerCanvas(ctx.layer), k = Math.min(W / 760, H / 560), X = x => W / 2 + (x - 380) * k, Y = y => H / 2 + (y - 250) * k;
  const mud = [...Array(13)].map((_, i) => ({ x: 190 + (i * 97) % 400, y: 255 + (i * 53) % 130, r: 26 + (i * 7) % 16, hp: 1 }));
  const holes = [...Array(6)].map((_, i) => ({ x: (i % 2 ? 395 : 330) + Math.floor(i / 2) * 42, y: (i % 2 ? 175 : 235) + Math.floor(i / 2) * 26 }));
  let next = 0, down = false, last = null;
  const clean = () => mud.every(m => m.hp <= 0);
  c.onpointerdown = e => {
    if (ctx.blocked) return; down = true; last = pos(e); if (!clean()) return;
    const i = holes.findIndex(h => Math.hypot(X(h.x) - last[0], Y(h.y) - last[1]) < 26 * k + 6); if (i < 0) return;
    if (i === next) { if (++next === 6) ctx.done(); } else if (i > next) { next = Math.max(0, next - 1); ctx.float('Wrong hole! One came undone', 'warn'); }
  };
  c.onpointermove = e => {
    if (!down || ctx.blocked) return; const p = pos(e), d = Math.hypot(p[0] - last[0], p[1] - last[1]) / k; last = p;
    mud.forEach(m => { if (m.hp > 0 && Math.hypot(X(m.x) - p[0], Y(m.y) - p[1]) < (m.r + 22) * k) m.hp -= d / 260; });
  };
  c.onpointerup = c.onpointercancel = () => (down = false);
  return {
    update() {
      g.fillStyle = '#cfa972'; g.fillRect(0, 0, W, H); g.save(); g.translate(X(0), Y(0)); g.scale(k, k);
      g.fillStyle = '#fff'; g.strokeStyle = '#1d2733'; g.lineWidth = 7; g.lineJoin = 'round';
      g.beginPath(); g.moveTo(170, 170); g.quadraticCurveTo(230, 200, 290, 130); g.lineTo(480, 245); g.quadraticCurveTo(630, 270, 640, 375); g.lineTo(165, 375); g.closePath(); g.fill(); g.stroke();
      g.fillStyle = '#2463b0'; g.beginPath(); g.roundRect(155, 372, 495, 36, 12); g.fill(); g.stroke();
      mud.forEach(m => { if (m.hp <= 0) return; g.globalAlpha = .25 + .75 * m.hp; g.fillStyle = '#5b3a1e'; g.beginPath(); g.arc(m.x, m.y, m.r, 0, 7); g.arc(m.x + m.r * .7, m.y + 8, m.r * .6, 0, 7); g.fill(); }); g.globalAlpha = 1;
      const ok = clean(); g.strokeStyle = '#d8402f'; g.lineWidth = 8; g.beginPath(); holes.slice(0, next).forEach((h, i) => g[i ? 'lineTo' : 'moveTo'](h.x, h.y)); g.stroke();
      holes.forEach((h, i) => { g.globalAlpha = ok ? 1 : .3; g.fillStyle = i < next ? '#d8402f' : ok && i === next ? '#ffd257' : '#1d2733'; g.beginPath(); g.arc(h.x, h.y, 19, 0, 7); g.fill(); g.fillStyle = ok && i === next ? '#1d2733' : '#fff'; g.font = 'bold 20px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(i + 1, h.x, h.y + 1); });
      g.globalAlpha = 1; g.fillStyle = '#1d2733'; g.font = 'bold 25px sans-serif'; g.textAlign = 'center'; g.fillText(ok ? 'Now lace it: 1 to 6' : 'Rub the mud off', 400, 455); g.restore();
    }, destroy() {},
  };
}
