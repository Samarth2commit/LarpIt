// Physical keys (event.code) so it works on every keyboard layout. On-screen buttons feed the same set.
export const held = new Set(); const subs = new Set();
const press = c => { if (!held.has(c)) { held.add(c); subs.forEach(f => f(c)); } };
addEventListener('keydown', e => {
  if (/INPUT|TEXTAREA/.test(e.target.tagName)) return;                       // typing to Sam must not move Lalit
  if (/^(Arrow|Space)/.test(e.code) && !/INPUT|TEXTAREA|BUTTON/.test(e.target.tagName)) e.preventDefault();
  if (!e.repeat) press(e.code);
});
addEventListener('keyup', e => held.delete(e.code));
addEventListener('blur', () => held.clear());
export const onPress = f => { subs.add(f); return () => subs.delete(f); };

const pad = document.getElementById('pad');
export function showPad(buttons) {
  pad.replaceChildren(...buttons.map(([label, code]) => {
    const b = document.createElement('button'); b.textContent = label; b.setAttribute('aria-label', code);
    b.onpointerdown = e => { e.preventDefault(); press(code); };
    b.onpointerup = b.onpointerleave = b.onpointercancel = () => held.delete(code);
    return b;
  }));
}
