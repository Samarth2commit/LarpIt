// The short scenes between tasks. Each one can be skipped with a click or a key.
import { look, camera, box, ball, group, live, bake, glow, puff, shake, calm, sign } from './stage.js';
import { bedroom, roadWorld, cricketGround, vehicle, bat, bottles } from './props.js';
import { lalit, extra, LOOKS } from './people.js';
import { street } from './tasks/run.js';
import { say } from './phone.js';
import { sfx } from './audio.js';

const cap = document.getElementById('caption'), stage = document.getElementById('stage');
export let sceneUpdate = null;
export const rest = () => (sceneUpdate = null);
const clamp = n => Math.max(0, Math.min(1, n)), mixN = (a, b, k) => a + (b - a) * k;
const part = (t, a, b) => clamp((t - a) / (b - a));                                    // 0 to 1 between two moments
const ease = k => k * k * (3 - 2 * k), out = k => 1 - (1 - k) ** 3, back = k => 1 + 2.7 * (k - 1) ** 3 + 1.7 * (k - 1) ** 2;
const wide = () => (camera.aspect < 1 ? 1.45 : 1);                                       // step back on phones

export function play(sec, caption, fn) {
  cap.textContent = caption; cap.hidden = !caption; let t = 0; const done = new Set();
  const once = (name, when, f) => { if (t >= when && !done.has(name)) { done.add(name); f(); } };
  return new Promise(res => {
    const end = () => { clearTimeout(arm); sceneUpdate = null; cap.hidden = true; stage.removeEventListener('click', end); removeEventListener('keydown', end); res(); };
    const arm = setTimeout(() => { stage.addEventListener('click', end); addEventListener('keydown', end); }, 350);
    sceneUpdate = dt => { t += dt; fn(t, once); if (t >= sec) end(); };
  });
}
const lie = () => { lalit.root.rotation.set(-Math.PI / 2, 0, Math.PI / 2); lalit.root.position.set(-.55, .86, -1.35); lalit.play('sleep'); lalit.face('sleep'); };
const blanket = () => { const g = live(group()); box(1.5, .5, 1.45, 0x3fa7b5, -.75, .9, -1.35, g); box(.22, .52, 1.47, 0xffffff, -1.42, .91, -1.35, g); return bake(g); };
const bedPhone = () => { const g = live(group()); box(.3, .04, .17, 0x14181d, 0, 0, 0, g); const lit = box(.26, .045, .14, glow(0x8fe0ff), 0, .004, 0, g); g.position.set(-2.1, .92, -.72); return { g, lit }; };

export function title() { bedroom(); lie(); blanket(); let t = 0; sceneUpdate = dt => { t += dt; const w = wide(); look(1.6 + Math.sin(t * .2) * .5, 2.5, 4.6 * w, -.9, 1.15, -1.3); }; }
export async function lastNight() {
  bedroom(true); lalit.root.position.set(-1.1, .17, -.75); lalit.play('sit'); lalit.face('happy'); const p = bedPhone(); p.g.position.set(-1.1, 1, -.25);
  say('Last night', 'note'); say('Cricket tomorrow. 10:30 sharp.'); say('Pakka! 10:30.', 'me'); say("Lalit, don't be late. You are always late, and then you lie.");
  await play(5.5, 'Last night: "Don\'t be late. And don\'t lie."', (t, once) => { const w = wide(); look(1.2 - t * .1, 2.1, (3.7 - t * .1) * w, -.8, 1.1, -1); once('msg', 1, () => sfx('msg')); once('calm', 3.4, () => lalit.face('calm')); p.lit.visible = Math.sin(t * 6) > -.7; });
}
export async function wakeUp() {
  bedroom(); lie(); const b = blanket(), p = bedPhone(), spin = calm ? 0 : Math.PI * 3; say('This morning', 'note'); say('14 missed calls from Sam');
  await play(5.8, '10:30. Session: 10:30. Missed calls: 14.', (t, once) => {
    const w = wide(), r = lalit.root, near = ease(part(t, 0, 1.2)) * (1 - ease(part(t, 1.7, 2.6)));
    look(mixN(1.5, -.6, near), mixN(2.5, 1.9, near), mixN(5, 2.6, near) * w, mixN(-.1, -1.7, near), 1, mixN(-.7, -1.2, near));
    if (t < 1.7) { p.g.rotation.y = Math.sin(t * 60) * .12; p.g.position.y = .92 + Math.abs(Math.sin(t * 40)) * .03; p.lit.visible = Math.sin(t * 18) > -.4; once('b1', .2, () => sfx('buzz')); once('b2', 1, () => sfx('buzz')); return; }
    once('up', 1.7, () => { cap.textContent = '10:30?!'; b.visible = false; puff(-.7, 1, -1.2, { c: 0x3fa7b5, n: 10, size: .16 }); r.rotation.set(0, 0, 0); lalit.play('sit'); lalit.face('shock'); sfx('jump'); });
    if (t < 2.5) { r.position.set(-1.3, .17 + (1 - back(part(t, 1.7, 1.95))) * .3, -.75); r.scale.y = 1 + Math.sin(part(t, 1.7, 2) * Math.PI) * .18; return; }
    once('hop', 2.5, () => { cap.textContent = 'CHAKKAR!'; lalit.play('fall'); sfx('jump'); });
    if (t < 3.7) { const k = part(t, 2.5, 3.7); r.scale.y = 1; r.position.set(mixN(-1.3, 1.3, k), mixN(.17, .05, k) + Math.sin(k * Math.PI) * 1.5, mixN(-.75, .7, k)); r.rotation.set(-k * (calm ? 0 : Math.PI * 2), k * spin, Math.sin(k * 9) * .3); return; }
    once('land', 3.7, () => { shake(.5); sfx('thud'); puff(1.3, .1, .7, { n: 18, size: .17, speed: 3 }); lalit.play('fall'); });
    const k = part(t, 3.7, 4.2), wob = Math.exp(-(t - 3.7) * 1.8); r.position.set(1.3, 0, .7); r.scale.set(1 + (1 - k) * .3, 1 - Math.sin(part(t, 3.7, 4) * Math.PI) * .4, 1 + (1 - k) * .3); r.rotation.set(0, .1, Math.sin((t - 3.7) * 9) * .32 * wob);
    once('stand', 4.3, () => { lalit.play('idle'); lalit.face('sad'); });
  });
}
export async function busLeaves() {
  roadWorld(); const b = vehicle('bus'), r = lalit.root; extra(LOOKS.c, -1.2, -6.4, .5, 'wave'); r.rotation.y = Math.PI / 2; lalit.play('hail', 1.2); lalit.face('shout');
  await play(4.4, 'The bus! Wait! WAIT!', (t, once) => {
    const w = wide(), go = part(t, .4, 4.4); b.g.position.set(2.8 + go * go * 30, Math.abs(Math.sin(t * 20)) * .02, -4.3); b.g.rotation.z = Math.sin(part(t, .4, 1) * Math.PI) * -.025; b.roll(go * .3); once('eng', .3, () => sfx('engine'));
    if (Math.floor(t * 9) !== Math.floor((t - .016) * 9) && t < 2.8) puff(b.g.position.x - 2.7, .5, -4.1, { c: 0x8d959b, n: 3, size: .2, speed: .8 });
    const x = mixN(-6, 2.4, out(part(t, 0, 2.7))); r.position.set(x, .1, -5.65); once('stop', 2.5, () => { lalit.play('tired', .6); lalit.face('sad'); sfx('pant'); cap.textContent = 'Missed it by one second.'; });
    look(mixN(-1.6, 2.6, ease(part(t, 0, 3))), mixN(2.6, 1.9, ease(part(t, 2, 4.4))), mixN(3.4, -.9, ease(part(t, 1.8, 4.4))) + (w - 1) * 5, mixN(.6, 2.9, ease(part(t, 0, 3))), 1.15, -5);
  });
  roadWorld(); const a = vehicle('auto'); r.rotation.y = 0; r.position.set(1.1, .1, -5.4); lalit.play('wave'); lalit.face('happy'); extra(LOOKS.c, -1.6, -6.3, .4, 'laugh');
  await play(3.6, 'Fine. Auto. At least now the lie is true.', (t, once) => {
    const w = wide(), come = out(part(t, 0, 1.2)), go = part(t, 2.1, 3.6), x = mixN(-11, 1, come) + go * go * 13; a.g.position.set(x, Math.exp(-Math.max(0, t - 1.1) * 4) * Math.abs(Math.sin((t - 1.1) * 14)) * (t > 1.1 ? .18 : 0), -4); a.g.rotation.z = (t > 1 && t < 1.5 ? -.07 * Math.sin(part(t, 1, 1.5) * Math.PI) : 0) + Math.sin(go * Math.PI) * .09; a.roll(.12 * (come < 1 || go > 0 ? 1 : 0));
    once('horn', .9, () => sfx('horn')); if (t > 1.3 && t < 1.9) { const k = part(t, 1.3, 1.8); r.position.set(1.1 - k * .3, .1 + Math.sin(k * Math.PI) * .5, mixN(-5.4, -4.1, k)); r.scale.setScalar(1 - k * .45); lalit.play('jump'); } once('in', 1.85, () => { r.visible = false; sfx('pop'); }); once('eng', 2.1, () => { sfx('engine'); puff(0, .4, -4, { c: 0x8d959b, n: 7, size: .16 }); }); look(-1.2, 2.1, .9 + (w - 1) * 5, .8, 1, -4.8);
  });
}
export async function trafficJam() {
  const jam = street(), a = vehicle('auto'), r = lalit.root; jam.forEach(j => { if (Math.abs(j.g.position.x) < 3 && j.g.position.z > -6) j.g.visible = false; }); a.g.position.set(0, 0, -5.1); r.visible = false;
  await play(3.8, 'Traffic jam. Nobody is moving.', (t, once) => {
    const w = wide(); a.g.rotation.x = t < 1.7 ? Math.sin(t * 34) * .035 * ease(part(t, .6, 1.5)) : 0; jam.forEach((j, i) => (j.g.position.y = -.03 + Math.abs(Math.sin(t * 17 + i)) * .015)); once('h1', .2, () => sfx('horn')); once('h2', .9, () => sfx('horn'));
    once('out', 1.7, () => { cap.textContent = "Forget it. I'll run."; r.visible = true; lalit.play('jump'); lalit.face('cross'); sfx('jump'); });
    if (t > 1.7) { const k = part(t, 1.7, 2.3), g = part(t, 2.5, 3.8); r.position.set(k * .4 + g * g * 9, Math.sin(k * Math.PI) * .9, mixN(-5, -.6, ease(k))); r.rotation.y = mixN(0, Math.PI / 2, ease(part(t, 2.2, 2.5))); once('land', 2.3, () => { puff(.4, .1, -.6); sfx('step'); }); once('go', 2.5, () => lalit.play('run', 1.3)); }
    const z = ease(part(t, 0, 1.6)); look(mixN(7, 1.6, z), mixN(6, 2.3, z), (mixN(6, 4.4, z)) * w, mixN(2, .8, z), 1.1, -3.6);
  });
}
export async function arrive(kind) {
  cricketGround(); const r = lalit.root, lost = kind === 'late', sam = extra(LOOKS.sam, 1, -1.8, -.35, 'idle'), pals = [['a', -2.5], ['b', -3.6], ['c', 2.7], ['d', 3.8]].map(([k, x]) => extra(LOOKS[k], x, -2.4 + Math.abs(x) * .15, -x * .1));
  sam.face(kind === 'honest' ? 'happy' : lost ? 'cross' : 'calm'); const held = bat(sam.J.hr), mate = kind === 'master' ? extra(LOOKS.mate, 8, -.4, -Math.PI / 2, 'walk') : null; held.visible = kind === 'honest' || lost;
  let clock; if (mate) { mate.face('calm'); clock = live(group(mate.J.hr)); ball(.15, 0xd8402f, 0, -.1, .05, clock, 1, 1, .6); ball(.12, 0xffffff, 0, -.1, .1, clock, 1, 1, .5); for (const x of [-.1, .1]) ball(.05, 0xf2c230, x, .05, .05, clock); }
  if (lost) { bottles(lalit.rig.J.hl); bottles(lalit.rig.J.hr); extra(LOOKS.b, 0, -10, 0, 'point'); pals.forEach((p, i) => { p.root.position.set([-6, 6, -3.5, 5][i], 0, [-6, -8, -9, -3][i]); }); sam.root.position.set(2.2, 0, -3.4); }
  sign({ master: 'SAM XI', honest: 'WELCOME 5', caught: '"5 MINUTES"  0 (0)', late: 'OVER 6   42/1' }[kind], 4.7, 2.7, '#1d2733', -10, 3.4, -19.42, undefined, '#ffd257');
  const line = { master: 'Lalit has reached. Nobody suspects a thing…', honest: 'Late, but honest. Sam kept a spot.', caught: '"5 MINUTES! 5 MINUTES!"', late: 'The match has already started.' }[kind], red = lost ? ball(.07, 0xc0281c, 0, 1, -10) : null;
  await play(kind === 'master' ? 6 : 5, line, (t, once) => {
    const w = wide(), k = out(part(t, 0, 1.6));
    if (lost) { r.position.set(mixN(-4.2, .9, part(t, 0, 5)), 0, .2); r.rotation.y = Math.PI / 2; lalit.play('carry', .9); lalit.face('sad'); const f = (t % 1.6) / 1.6; red.position.set(f * .5, 1.6 - Math.abs(Math.sin(f * 5)) * .8 * (1 - f), mixN(-10, -1, f)); once('aw', .6, () => sfx('lose')); once('six', 2.4, () => sfx('cheer')); }
    else {
      r.position.set(-.55, 0, mixN(5.4, -.9, k)); if (t < 1.5) { lalit.play('run'); r.rotation.y = Math.PI; } else { r.rotation.y = mixN(Math.PI, .25, ease(part(t, 1.5, 1.9))); }
      once('in', 1.6, () => { puff(-.55, .1, -.7); lalit.play(kind === 'caught' ? 'idle' : kind === 'honest' ? 'wave' : 'cheer'); lalit.face(kind === 'caught' ? 'sad' : 'happy'); sfx(kind === 'caught' ? 'bad' : 'win'); });
      once('pals', 1.8, () => { pals.forEach((p, i) => { p.play(kind === 'caught' ? (i % 2 ? 'point' : 'laugh') : 'cheer'); if (kind === 'caught') p.root.rotation.y = Math.atan2(-.55 - p.root.position.x, -.9 - p.root.position.z) * .7; }); sam.play({ master: 'cheer', honest: 'wave', caught: 'laugh' }[kind]); if (kind !== 'honest') sam.face('happy'); sfx('cheer'); });
      if (kind === 'honest') once('bat', 3.1, () => { held.removeFromParent(); lalit.rig.J.hr.add(held); sam.play('cheer'); lalit.play('cheer'); sfx('good'); });
      if (mate) { mate.root.position.x = mixN(8, 1.95, out(part(t, 2.6, 4.4))); once('tell', 4.4, () => { mate.play('wave', .7); lalit.face('shock'); lalit.play('idle'); sam.play('idle'); sam.face('angry'); pals.forEach(p => p.play('idle')); sfx('buzz'); cap.textContent = '"Bro, you left your alarm ringing."'; }); if (t > 4.4) clock.rotation.z = Math.sin(t * 50) * .3; }
    }
    look(mixN(2.4, .5, k), mixN(2.8, 1.9, k), mixN(7.5, 4.4, k) * w, lost ? .2 : .2, 1.25, -2);
  });
}
