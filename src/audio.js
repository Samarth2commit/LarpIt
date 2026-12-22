// All sound effects are made in code. Optional voice clips in public/audio/ play when they exist.
let ac = null, master = null, muted = false, talking = false; const clips = {};
try { muted = localStorage.getItem('larpit-muted') === '1'; } catch { /* storage blocked: start with sound on */ }
const VOICES = ['sam-kidhar', 'sam-video', 'sam-jhoot', 'sam-laugh', 'sam-sigh'];

export function startAudio() {
  if (ac) return; const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
  ac = new AC(); master = ac.createGain(); master.gain.value = muted ? 0 : .5; master.connect(ac.destination);
  VOICES.forEach(async v => { try { const r = await fetch(`audio/${v}.mp3`); if (r.ok && !r.headers.get('content-type')?.includes('html')) clips[v] = await ac.decodeAudioData(await r.arrayBuffer()); } catch { /* no clip: the buzz plays instead */ } });
}
function tone(f, to, len, { type = 'sine', vol = .3, wait = 0 } = {}) {
  const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + wait; o.type = type; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(Math.max(20, to), t + len);
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .008); g.gain.exponentialRampToValueAtTime(.001, t + len); o.connect(g).connect(master); o.start(t); o.stop(t + len + .02);
}
function hiss(len, freq, { vol = .25, wait = 0, q = 1 } = {}) {
  const n = Math.floor(ac.sampleRate * len), b = ac.createBuffer(1, n, ac.sampleRate), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n);
  const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = b; f.type = 'bandpass'; f.frequency.value = freq; f.Q.value = q; g.gain.value = vol; s.connect(f).connect(g).connect(master); s.start(ac.currentTime + wait);
}
const FX = {
  buzz() { for (const w of [0, .22, .44]) tone(150, 140, .16, { type: 'square', vol: .1, wait: w }); }, msg() { tone(620, 940, .11, { vol: .2 }); }, send() { tone(420, 760, .09, { vol: .16 }); },
  brush() { hiss(.09, 3200, { vol: .3 }); }, splash() { hiss(.35, 1300, { vol: .5 }); }, pick() { tone(520, 1050, .14, { type: 'triangle' }); tone(1050, 1400, .12, { type: 'triangle', wait: .09 }); }, pop() { tone(300, 900, .07, { vol: .25 }); },
  drag() { hiss(.16, 600, { vol: .3 }); }, snore() { tone(95, 60, .5, { type: 'sawtooth', vol: .14 }); tone(130, 220, .35, { type: 'sawtooth', vol: .06, wait: .5 }); }, step() { hiss(.05, 420, { vol: .3 }); },
  horn() { for (const f of [392, 494]) tone(f, f, .34, { type: 'square', vol: .12 }); }, moo() { tone(170, 105, .9, { type: 'sawtooth', vol: .16 }); }, camera() { hiss(.05, 4200, { vol: .5 }); hiss(.07, 2400, { vol: .4, wait: .09 }); },
  jump() { tone(260, 620, .2, { type: 'triangle' }); }, trip() { tone(420, 90, .32, { type: 'square', vol: .12 }); }, thud() { tone(130, 38, .3, { vol: .7 }); hiss(.2, 300, { vol: .4 }); }, pant() { for (const w of [0, .3, .6]) hiss(.18, 1100, { vol: .22, wait: w }); },
  tick() { tone(1250, 1200, .03, { type: 'square', vol: .1 }); }, bad() { tone(300, 200, .22, { type: 'sawtooth', vol: .13 }); tone(210, 110, .35, { type: 'sawtooth', vol: .13, wait: .2 }); }, good() { [523, 659, 784].forEach((f, i) => tone(f, f, .13, { type: 'triangle', vol: .22, wait: i * .08 })); },
  win() { [523, 659, 784, 1047, 784, 1047].forEach((f, i) => tone(f, f, .2, { type: 'triangle', vol: .26, wait: i * .13 })); }, lose() { [392, 370, 349, 330].forEach((f, i) => tone(f, f * .97, .34, { type: 'sawtooth', vol: .11, wait: i * .32 })); }, engine() { tone(62, 105, 1.3, { type: 'sawtooth', vol: .15 }); }, cheer() { hiss(1.4, 1500, { vol: .35, q: .5 }); },
};
export function sfx(name) { if (ac && !muted) FX[name]?.(); }
export function voice(name) {
  if (!ac || muted || talking) return; if (!clips[name]) return sfx('buzz');
  const s = ac.createBufferSource(), g = ac.createGain(); g.gain.value = 1.8; s.buffer = clips[name]; talking = true; s.onended = () => (talking = false); s.connect(g).connect(master); s.start();
}
const btn = document.getElementById('mute');
const draw = () => { btn.textContent = muted ? '🔇 Sound off' : '🔊 Sound on'; btn.setAttribute('aria-pressed', String(muted)); };
btn.onclick = e => { e.stopPropagation(); muted = !muted; if (master) master.gain.value = muted ? 0 : .5; try { localStorage.setItem('larpit-muted', muted ? '1' : '0'); } catch { /* fine, just not remembered */ } draw(); btn.blur(); };
draw();
