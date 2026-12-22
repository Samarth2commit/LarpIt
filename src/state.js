import { RULES } from './data.js';
import { faces } from './people.js';

export const G = {
  clock: RULES.total, running: false, sus: 0, cut: 0, quiet: 0,
  known: false, honest: false, caught: false, evidence: {}, claims: [], over: false, nextQ: '',
};
const el = id => document.getElementById(id);
let endLate; export const late = new Promise(r => (endLate = r));

export const timeText = () => {
  const m = 30 + Math.floor((RULES.total - Math.max(0, G.clock)) / RULES.secPerMin);
  return m >= 60 ? '11:00' : `10:${m}`;
};
function checkLate() { if (G.clock <= 0 && !G.over) { G.over = true; G.running = false; endLate(); } }
export function tick(dt) { if (G.running) { G.clock -= dt; checkLate(); } }

export function float(text, cls = '') {
  const d = document.createElement('div'); d.className = 'float ' + cls; d.textContent = text;
  el('floats').append(d); setTimeout(() => d.remove(), 1900);
}
export function spend(sec, why) {
  G.clock -= sec; float(`−${Math.round(sec / RULES.secPerMin)} min  ${why}`, 'bad'); checkLate();
}
export function suspect(n) { G.sus = Math.max(0, Math.min(100, G.sus + n)); }
export function getCaught() {
  G.caught = G.known = true; G.sus = 0; G.quiet = RULES.caught.quiet;
  G.cut = Math.max(G.cut, RULES.caught.cut); spend(RULES.caught.cost, 'CAUGHT');
}
export function drawHud() {
  el('clock').textContent = timeText();
  el('clock').classList.toggle('low', G.clock < 40);
  el('susBar').style.width = G.sus + '%';
  const f = faces[G.sus >= 70 ? 'angry' : G.sus >= 40 ? 'cross' : G.sus >= 20 ? 'doubt' : 'happy'];
  if (f && f !== shown) { shown = f; el('face').src = el('phoneFace').src = f; }
}
let shown = '';
