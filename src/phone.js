import { G, suspect, spend, getCaught, timeText, float } from './state.js';
import { RULES, TRUTH, CAUGHT } from './data.js';

const chat = document.getElementById('chat'), replies = document.getElementById('replies'),
  phone = document.getElementById('phone'), status = document.getElementById('phoneStatus');
export const wait = ms => new Promise(r => setTimeout(r, ms));

export function say(text, who = 'sam') {
  const d = document.createElement('div'); d.className = 'msg ' + who; d.textContent = text;
  if (who !== 'note' && !document.getElementById('hud').hidden) { const s = document.createElement('small'); s.textContent = timeText(); d.append(s); }
  chat.append(d); chat.scrollTop = chat.scrollHeight;
}
// The clock never runs while Sam is typing, so slow replies can't cost the player time.
async function samTypes(lines) {
  const was = G.running; G.running = false; status.textContent = 'typing…';
  for (const l of [].concat(lines)) { await wait(650); say(l); }
  status.textContent = 'online'; await wait(500); if (!G.over) G.running = was;
}
function choose(options) {
  return new Promise(res => {
    replies.replaceChildren(...options.map((o, i) => {
      const b = document.createElement('button'); b.textContent = o.t; if (o.k === 't') b.className = 'truth';
      b.dataset.k = o.k; b.onclick = () => { replies.replaceChildren(); res(o); }; return b;
    }));
    chat.scrollTop = chat.scrollHeight;
  });
}
const shuffle = a => a.map(v => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map(v => v[1]);

export async function playBeat(beat) {
  phone.classList.add('buzz'); setTimeout(() => phone.classList.remove('buzz'), 700);
  phone.classList.add('active');
  say(beat.kind, 'note'); beat.ask.forEach(a => say(a));
  let opts = shuffle(beat.replies);
  for (;;) {
    const list = G.known ? opts : [...opts, { k: 't', t: TRUTH.t }];
    const o = await choose(list); if (G.over) return;
    say(o.t, 'me');
    if (o.k === 't') {
      G.honest = G.known = true; G.sus = 0; G.cut = 0; G.quiet = RULES.truth.quiet;
      await samTypes(TRUTH.sam); spend(RULES.truth.cost, 'Sam shouts'); float('The phone goes quiet', 'good'); break;
    }
    const spotted = o.evidence && G.evidence[o.evidence];
    const kind = spotted ? 'r' : o.k;
    await samTypes(spotted ? o.evidenceSam : o.sam);
    const r = { p: RULES.perfect, r: RULES.risky, c: RULES.critical }[kind];
    suspect(r.sus); G.cut = Math.max(G.cut, r.cut);
    if (kind === 'p') float('Sam believes you', 'good');
    if (kind === 'r') float('Risky: next task is 15% shorter', 'warn');
    if (kind === 'c') { say('Caught lying. Try again.', 'note'); spend(r.cost, 'bad lie'); }
    if (G.sus >= 100) { await samTypes(CAUGHT); getCaught(); break; }
    if (kind !== 'c') { if (o.claim) G.claims.push({ at: timeText(), claim: o.claim }); break; }
    opts = opts.filter(x => x !== o);
  }
  phone.classList.remove('active');
}
export function clearPhone() { replies.replaceChildren(); phone.classList.remove('active'); }
