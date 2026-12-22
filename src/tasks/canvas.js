export function layerCanvas(layer) {
  const c = document.createElement('canvas'); layer.replaceChildren(c); const r = Math.min(devicePixelRatio, 2);
  c.width = layer.clientWidth * r; c.height = layer.clientHeight * r; const g = c.getContext('2d'); g.scale(r, r);
  const pos = e => { const b = c.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; };
  return { c, g, W: layer.clientWidth, H: layer.clientHeight, pos };
}
