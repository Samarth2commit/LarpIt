import { newWorld, box, look, lalit, vehicle, sign, group } from './stage.js';
import { roadWorld } from './tasks/road.js';
import { say, wait } from './phone.js';
const cap = document.getElementById('caption'), stage = document.getElementById('stage');
export let sceneUpdate = null;
// Runs a short scene. A click or key skips it.
export function play(sec, caption, fn) {
  cap.textContent = caption; cap.hidden = !caption; let t = 0;
  return new Promise(res => {
    const end = () => { sceneUpdate = null; cap.hidden = true; stage.removeEventListener('click', end); removeEventListener('keydown', end); res(); };
    setTimeout(() => { if (sceneUpdate) { stage.addEventListener('click', end); addEventListener('keydown', end); } }, 350);
    sceneUpdate = dt => { t += dt; fn(Math.min(1, t / sec), t); if (t >= sec) end(); };
  });
}
function bedroom(sky) {
  newWorld(sky); box(14, .1, 9, 0xa9794f, 0, -.05, 0); box(14, 6, .2, 0xe8cf9f, 0, 3, -2.6); box(3, .5, 1.5, 0x7a4e2b, -1, .3, -1); box(2.9, .2, 1.4, 0xf4efe4, -1, .62, -1); box(.7, .2, 1.1, 0xffffff, -2, .8, -1);
  box(1.7, 1.5, .08, sky === 0x26314f ? 0x1a2340 : 0xbfe3ee, 2.6, 2.6, -2.45); look(.6, 2.6, 6.4, .2, 1, -.6);
}
export async function lastNight() {
  bedroom(0x26314f); lalit.root.rotation.set(-Math.PI / 2, 0, Math.PI / 2); lalit.root.position.set(-1.1, .85, -1);
  say('Last night', 'note'); say('Cricket tomorrow. 10:30 sharp.'); say('Pakka! 10:30.', 'me'); say("Lalit, don't be late. You are always late, and then you lie.");
  await play(5.5, 'Last night: "Don\'t be late. And don\'t lie."', () => {});
}
export async function wakeUp() {
  bedroom(0xbfe3ee); say('This morning', 'note'); say('14 missed calls from Sam');
  await play(2.4, '10:30. Session: 10:30. Missed calls: 14.', () => { lalit.root.rotation.set(-Math.PI / 2, 0, Math.PI / 2); lalit.root.position.set(-1.1, .85, -1); });
  await play(2.8, 'CHAKKAR!', (p, t) => {
    if (p < .72) { const q = p / .72; lalit.play('fall'); lalit.root.position.set(-1.1 + q * 3, .85 + Math.sin(q * Math.PI) * 1.3 - q * .6, -1 + q * 1.7); lalit.root.rotation.set(-Math.PI / 2 + q * 11, q * 5, Math.PI / 2 + q * 9); }
    else { lalit.play('idle'); lalit.root.rotation.set(0, 0, Math.sin(t * 9) * .15); lalit.root.position.set(1.9, 0, .7); }
    look(.6 + Math.sin(t * 40) * (p < .75 ? .06 : 0), 2.6, 6.4, .2, 1, -.6);
  });
}
export async function busLeaves() {
  roadWorld(); const b = vehicle('bus'); b.g.position.set(3, 0, -4.4); look(-1, 3.2, 3, 2, 1.2, -5); lalit.play('run', 1.3); lalit.root.rotation.y = Math.PI / 2;
  await play(4.2, 'The bus! Wait! WAIT!', p => { b.g.position.x = 3 + p * p * 24; lalit.root.position.set(-5 + Math.min(p * 1.6, 1) * 6, .08, -5.6); if (p > .63) lalit.play('idle'); });
  roadWorld(); const a = vehicle('auto'); look(-4, 2.2, .5, 0, 1, -4.4); lalit.root.visible = false;
  await play(3, 'Fine. Auto. At least now the lie is true.', p => a.g.position.set(-3 + p * 5, 0, -4.4));
}
export async function arrive(kind) {
  newWorld(); box(60, .1, 60, 0x6fae5a, 0, -.05, 0); box(2.4, .02, 12, 0xd8bd86, 0, .02, -3); for (const x of [-.18, 0, .18]) box(.06, .9, .06, 0xf4e3b5, x, .45, -7);
  sign('CRICKET GROUND', 8, 1.6, '#1f6b3f', 0, 4, -14);
  const pals = [[-2.4, 0xd8402f], [-3.5, 0xe5a52a], [2.6, 0x8b4fa8], [3.7, 0x2c8a55]].map(([x, c]) => { const g = group(); box(.5, .9, .3, c, 0, 1, 0, g); box(.34, .36, .32, 0xa86f48, 0, 1.68, 0, g); box(.36, .12, .34, 0x1c1512, 0, 1.9, 0, g); box(.4, .6, .22, 0x34414f, 0, .3, 0, g); g.position.set(x, 0, -2); return g; });
  look(0, 2.4, 7, 0, 1.4, -2); const lost = kind === 'late';
  await play(4.5, lost ? 'The match has already started.' : 'Lalit has reached. Finally.', (p, t) => {
    lalit.root.position.set(0, 0, 3.5 - Math.min(p * 2, 1) * 4); lalit.root.rotation.y = p < .5 ? Math.PI : 0; lalit.play(p < .5 ? 'run' : lost ? 'idle' : 'cheer');
    if (!lost && p > .5) pals.forEach((g, i) => (g.position.y = Math.abs(Math.sin(t * 6 + i)) * .3));
  });
  await wait(200);
}
