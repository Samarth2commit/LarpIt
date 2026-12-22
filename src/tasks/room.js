const JUNK = [['Blanket', '#6d5bb0'], ['Pillow', '#4f86a8'], ['Laundry', '#a34a5e'], ['Books', '#8a5a2b'], ['Towel', '#2f8277'], ['Bag', '#3f4a57'], ['Bucket', '#b5452f'], ['Hoodie', '#51713a'], ['Pizza box', '#8f6a1c'], ['Bedsheet', '#7d4b8c'], ['Helmet', '#24364f'], ['Roommate 😴', '#5b4636']];
const ITEMS = [['👕', 'jersey'], ['🏏', 'bat'], ['👟', 'shoes'], ['🔑', 'keys']];
export default function (ctx) {
  const L = ctx.layer; L.innerHTML = '<div class="room"></div><div class="found"></div>';
  const room = L.firstChild, found = L.lastChild, W = L.clientWidth, H = L.clientHeight, small = W < 520;
  found.innerHTML = ITEMS.map(i => `<span>${i[0]}</span>`).join('');
  const cols = small ? 3 : 4, rows = 12 / cols, top = Math.max(120, H * .2), bottom = 80, jw = small ? 104 : 142, jh = small ? 84 : 112;
  const spots = [...Array(12)].map((_, i) => [(i % cols + .5) * W / cols, top + (Math.floor(i / cols) + .5) * (H - top - bottom) / rows]);
  const order = [...Array(12).keys()].sort(() => Math.random() - .5); let n = 0;
  ITEMS.forEach(([e, name], i) => {
    const b = document.createElement('button'), [x, y] = spots[order[i]]; b.className = 'item'; b.textContent = e; b.setAttribute('aria-label', name);
    const s = small ? 30 : 39; b.style.left = x - s + 'px'; b.style.top = y - s + 'px';
    b.onclick = () => { if (ctx.blocked) return; b.remove(); found.children[i].className = 'on'; ctx.float('Got the ' + name, 'good'); if (++n === 4) ctx.done(); };
    room.append(b);
  });
  const names = [...JUNK].sort(() => Math.random() - .5); let z = 5;
  spots.forEach(([x, y], i) => {
    const d = document.createElement('div'); d.className = 'junk'; d.textContent = names[i][0]; d.style.background = names[i][1];
    let px = x - jw / 2, py = y - jh / 2, g = null; const r = (Math.random() - .5) * 14;
    const put = () => (d.style.cssText += `;left:${px}px;top:${py}px;rotate:${r}deg`); put();
    d.onpointerdown = e => { if (ctx.blocked) return; g = [e.clientX - px, e.clientY - py]; d.setPointerCapture(e.pointerId); d.style.zIndex = ++z; };
    d.onpointermove = e => { if (!g) return; px = Math.max(-jw / 2, Math.min(W - jw / 2, e.clientX - g[0])); py = Math.max(0, Math.min(H - jh / 2, e.clientY - g[1])); put(); };
    d.onpointerup = d.onpointercancel = () => (g = null); room.append(d);
  });
  return { update() {}, destroy() {} };
}
