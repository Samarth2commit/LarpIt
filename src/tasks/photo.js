import { layerCanvas } from './canvas.js';
import { G, suspect, spend, getCaught } from '../state.js';
import { say } from '../phone.js';
import { RULES } from '../data.js';
// A long street seen from the auto. Drag to aim. "good" proves he is near the ground, "bad" gives him away.
const PLACES = [
  { x: 300, w: 300, t: "BOYS' HOSTEL", c: '#a8452f', bad: 1 }, { x: 760, w: 230, t: 'TEA STALL', c: '#8a5a2b' }, { x: 1130, w: 250, t: 'MOBILE SHOP', c: '#3d6f9e' },
  { x: 1520, w: 230, t: 'SPORTS SHOP', c: '#2c8a55' }, { x: 1940, w: 380, t: 'CRICKET GROUND', c: '#1f6b3f', good: 1 }, { x: 2420, w: 300, t: 'HOSTEL MESS', c: '#a8452f', bad: 1 } ];
export default function (ctx) {
  const { c, g, W, H, pos } = layerCanvas(ctx.layer), k = H / 620, end = 2700;
  const fw = Math.min(430 * k, W * .8), fh = 270 * k, fx = (W - fw) / 2, fy = H * .5 - fh / 2;
  let cam = 520, drag = null, t = 0, flash = 0, bus = -1200, sent = false, sway = 0;
  const seen = o => { const a = W / 2 + (o.x - cam - sway - o.w / 2) * k, b = a + o.w * k; return Math.max(0, Math.min(b, fx + fw) - Math.max(a, fx)) / Math.min(o.w * k, fw); };
  const btn = document.createElement('button'); btn.textContent = '📸 Send photo'; btn.id = 'shutter';
  btn.style.cssText = 'position:absolute;left:50%;bottom:22px;transform:translateX(-50%);font-size:21px;font-weight:700;padding:12px 26px;border:0;border-radius:30px;background:#ffd257';
  ctx.layer.append(btn);
  btn.onclick = () => {
    if (ctx.blocked || sent) return; flash = 1; say('📷 Photo', 'me');
    if (G.known) { sent = true; say('Good. A real one for once.'); return ctx.done(); }
    const bad = PLACES.some(p => p.bad && seen(p) > .12) || seen({ x: bus, w: 420 }) > .12, good = PLACES.some(p => p.good && seen(p) > .7);
    if (bad) {
      say('Bro. It says HOSTEL in the photo.'); suspect(RULES.critical.sus); G.cut = RULES.critical.cut; spend(RULES.critical.cost, 'bad photo');
      if (G.sus >= 100) { sent = true; say('You just woke up, didn\'t you?'); getCaught(); ctx.done(); } return;
    }
    sent = true;
    if (good) { say('Oh, you really are near. Hurry!'); suspect(RULES.perfect.sus); ctx.float('Perfect photo', 'good'); }
    else { say('That could be anywhere…'); suspect(RULES.risky.sus); G.cut = RULES.risky.cut; ctx.float('Risky: next task is 15% shorter', 'warn'); if (G.sus >= 100) getCaught(); }
    ctx.done();
  };
  c.onpointerdown = e => { drag = [pos(e)[0], cam]; c.setPointerCapture(e.pointerId); };
  c.onpointermove = e => { if (drag && !ctx.blocked) cam = Math.max(200, Math.min(end - 200, drag[1] - (pos(e)[0] - drag[0]) / k * 1.3)); };
  c.onpointerup = c.onpointercancel = () => (drag = null);
  const view = () => {
    g.fillStyle = '#bfe3ee'; g.fillRect(0, 0, W, H); g.save(); g.translate(W / 2, 0); g.scale(k, k); g.translate(-cam - sway, 0);
    g.fillStyle = '#cdbb94'; g.fillRect(-800, 420, 4600, 60); g.fillStyle = '#55606b'; g.fillRect(-800, 470, 4600, 200); g.textAlign = 'center'; g.textBaseline = 'middle';
    PLACES.forEach(p => { const h = p.good ? 230 : 190; g.fillStyle = p.c; g.fillRect(p.x - p.w / 2, 425 - h, p.w, h); g.fillStyle = '#fff8ea'; g.fillRect(p.x - p.w / 2 + 12, 437 - h, p.w - 24, 52); g.fillStyle = '#1d2733'; g.font = 'bold 27px sans-serif'; g.fillText(p.t, p.x, 464 - h, p.w - 36); g.fillStyle = '#0003'; g.fillRect(p.x - 30, 355, 60, 70);
      if (p.good) { g.fillStyle = '#e8eef0'; for (const d of [-215, 215]) { g.fillRect(p.x + d - 5, 110, 10, 315); g.fillRect(p.x + d - 34, 90, 68, 42); } } });
    g.fillStyle = '#c9382b'; g.fillRect(bus - 210, 330, 420, 160); g.fillStyle = '#cfe8f0'; g.fillRect(bus - 190, 345, 380, 48); g.fillStyle = '#fff'; g.font = 'bold 30px sans-serif'; g.fillText("BOYS' HOSTEL SHUTTLE", bus, 432, 390); g.fillStyle = '#111'; for (const d of [-130, 130]) { g.beginPath(); g.arc(bus + d, 492, 25, 0, 7); g.fill(); } g.restore();
  };
  return {
    update(dt) {
      t += dt; sway = Math.sin(t * 1.7) * 26; bus += dt * 430; if (bus > end + 900) bus = -900; view();
      g.fillStyle = '#0009'; g.beginPath(); g.rect(0, 0, W, H); g.rect(fx, fy, fw, fh); g.fill('evenodd'); g.strokeStyle = '#fff'; g.lineWidth = 4; g.strokeRect(fx, fy, fw, fh);
      if (flash > 0) { g.fillStyle = `rgba(255,255,255,${flash})`; g.fillRect(0, 0, W, H); flash -= dt * 3; }
    }, destroy() {},
  };
}
