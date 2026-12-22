import { G, tick, drawHud, late, float, spend } from './state.js';
import { RULES, TASKS, BEATS, CHECKIN, SPAM, ENDINGS } from './data.js';
import { playBeat, clearPhone, say, wait } from './phone.js';
import { render, lalit } from './stage.js';
import { showPad } from './input.js';
import * as S from './scenes.js';
import brush from './tasks/brush.js'; import room from './tasks/room.js'; import shoes from './tasks/shoes.js';
import road from './tasks/road.js'; import photo from './tasks/photo.js'; import run from './tasks/run.js';

const make = { brush, room, shoes, road, photo, run }, $ = id => document.getElementById(id);
const LATE = Symbol('late'), orLate = p => Promise.race([p, late.then(() => { throw LATE; })]);
let active = null;

function frame(now) {
  const dt = Math.min(.05, (now - frame.last) / 1000 || 0); frame.last = now;
  tick(dt); active?.step(dt); S.sceneUpdate?.(dt); lalit.update(dt); drawHud(); render(); requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

function card(html, button) {
  const c = $('card'); c.innerHTML = html; const b = document.createElement('button'); b.textContent = button; c.append(b); c.hidden = false; b.focus();
  return new Promise(r => (b.onclick = () => { c.hidden = true; r(); }));
}
function spam(ctx) {
  ctx.blocked = true; const s = $('spam'); s.hidden = false; const m = SPAM[Math.floor(Math.random() * SPAM.length)]; say(m);
  s.innerHTML = '<div></div>'; s.firstChild.textContent = 'Sam: ' + m; const b = document.createElement('button'); b.textContent = 'Coming bro!'; s.firstChild.append(b);
  b.onclick = () => { s.hidden = true; say('Coming bro!', 'me'); setTimeout(() => (ctx.blocked = false), 60); };
}
function playTask(task) {
  return new Promise(res => {
    const limit = task.limit * (1 - G.cut), extras = RULES.extraAt.filter(n => G.sus >= n).map((_, i) => limit * (.3 + i * .3)); G.cut = 0;
    let t = limit, inst, finished = false;
    const end = won => {
      if (finished) return; finished = true; active = null; inst?.destroy(); $('spam').hidden = true; $('task').hidden = true; showPad([]); $('taskLayer').replaceChildren();
      if (!won && !G.over) { G.evidence[task.id] = true; spend(RULES.timeout, 'too slow, go anyway'); } res();
    };
    const ctx = { layer: $('taskLayer'), blocked: false, float, done: () => end(true) };
    $('verb').textContent = task.verb; $('hint').textContent = task.id === 'photo' && G.known ? 'No faking now. Send any real photo' : task.hint; $('task').hidden = false;
    inst = make[task.id](ctx); ctx.abort = () => end(false);
    active = { step(dt) { t -= dt; $('timeBar').style.width = Math.max(0, t / limit * 100) + '%'; $('timeBar').classList.toggle('low', t / limit < .3); if (extras.length && limit - t > extras[0] && !ctx.blocked) { extras.shift(); spam(ctx); } if (t <= 0) return end(false); inst.update(dt); }, ctx };
  });
}
async function game() {
  const q = new URLSearchParams(location.search), from = Math.max(0, (+q.get('task') || 1) - 1);   // ?task=4 jumps to a task for testing and filming
  if (!from) {
    await card('<h1>Larpit</h1><p>It is 10:30. Cricket was at 10:30. You are in bed.<br>Get ready, get there, and keep your lies straight.</p>', 'Wake up');
    await S.lastNight(); await S.wakeUp();
  }
  $('hud').hidden = false; let ending;
  try {
    for (let i = from; i < TASKS.length; i++) {
      if (i === 4) { G.running = false; await S.busLeaves(); }
      G.running = true;
      if (G.quiet > 0) G.quiet--; else await orLate(playBeat(G.known ? CHECKIN : BEATS[i]));
      await orLate(playTask(TASKS[i]));
    }
    ending = G.caught ? 'caught' : G.honest ? 'honest' : 'master';
  } catch (e) { if (e !== LATE) throw e; active?.ctx.abort(); clearPhone(); ending = 'late'; }
  G.running = false; G.over = true; await S.arrive(ending);
  say(ending === 'late' ? 'We started. Bring water.' : 'You are in my team.'); say('From tomorrow, no more larping.', 'me'); await wait(900); say('Tomorrow, 7 AM?'); await wait(900); say("I'm already awake.", 'me');
  const lies = G.claims.length, pj = G.evidence.room && ending !== 'late' ? ' You are also still wearing one pyjama leg.' : '', e = ENDINGS[ending];
  await card(`<h2>${e.title}</h2><p>${e.text}${pj}</p><p>${ending === 'late' ? 'Never made it by 11:00' : 'Reached at ' + $('clock').textContent} · ${lies} ${lies === 1 ? 'story' : 'stories'} told</p>`, 'Play again');
  location.href = location.pathname;
}
if (import.meta.env.DEV) window.__G = G;
game();
