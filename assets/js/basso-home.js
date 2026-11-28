// BASSÓ Systems · Home: esquema de la portada, su colocación sobre la foto, menú móvil y botón flotante.
// Sin dependencias.
// Esquema isométrico de la portada (decorativo, aria-hidden)
(() => {
  const s = document.getElementById('iso'); if (!s) return;
  const NS = 'http://www.w3.org/2000/svg', u = 34, cx = 236, cy = 112;
  const P = (i, j, k = 0) => [cx + (i - j) * u * .866, cy + (i + j) * u * .5 - k * u];
  const pts = a => a.map(p => P(...p).map(n => n.toFixed(1)).join(',')).join(' ');
  const el = (t, at, parent = s) => { const e = document.createElementNS(NS, t); for (const k in at) e.setAttribute(k, at[k]); parent.appendChild(e); return e; };
  const F = 'Bahnschrift, Segoe UI, sans-serif';

  // Suelo con retícula
  el('polygon', { points: pts([[0, 0], [13.5, 0], [13.5, 6], [0, 6]]), fill: '#121a20', stroke: '#2a3744' });
  for (let i = 1; i < 13.5; i++) { const [a, b] = [P(i, 0), P(i, 6)]; el('line', { x1: a[0], y1: a[1], x2: b[0], y2: b[1], stroke: '#1c2731' }); }
  for (let j = 1; j < 6; j++) { const [a, b] = [P(0, j), P(13.5, j)]; el('line', { x1: a[0], y1: a[1], x2: b[0], y2: b[1], stroke: '#1c2731' }); }

  // Línea de proceso
  const path = [[.3, 3], [13.2, 3]];
  const d = 'M' + path.map(p => P(...p, .04).map(n => n.toFixed(1)).join(' ')).join(' L');
  el('path', { d, stroke: '#24313c', 'stroke-width': 16, fill: 'none', 'stroke-linejoin': 'round', 'stroke-linecap': 'round' });
  el('path', { d, stroke: '#35c4e6', 'stroke-width': 2.2, fill: 'none', 'stroke-linejoin': 'round', class: 'iso-trace' });

  // Puntos de control sobre la línea
  [[3.25, 'plazo'], [6.75, 'costo'], [10.25, 'requisito']].forEach(([i, t]) => {
    const [x, y] = P(i, 3, .04), [lx, ly] = P(i, 5.3);
    el('circle', { cx: x, cy: y, r: 11, fill: 'none', stroke: '#ff8a65', 'stroke-opacity': .35, 'stroke-width': 6 });
    el('circle', { cx: x, cy: y, r: 5, fill: '#ff8a65' });
    el('line', { x1: x, y1: y + 8, x2: lx, y2: ly - 12, stroke: '#ff8a65', 'stroke-opacity': .6, 'stroke-dasharray': '2 4' });
    el('text', { x: lx, y: ly + 2, fill: '#ff9e80', 'font-family': F, 'font-size': 13, 'text-anchor': 'middle' }).textContent = t;
  });

  // Estaciones
  const box = (i, j, w, dd, h, label) => {
    const g = el('g', {});
    el('polygon', { points: pts([[i, j + dd, 0], [i + w, j + dd, 0], [i + w, j + dd, h], [i, j + dd, h]]), fill: '#18222b', stroke: '#2f3d4a' }, g);
    el('polygon', { points: pts([[i + w, j, 0], [i + w, j + dd, 0], [i + w, j + dd, h], [i + w, j, h]]), fill: '#1d2934', stroke: '#2f3d4a' }, g);
    el('polygon', { points: pts([[i, j, h], [i + w, j, h], [i + w, j + dd, h], [i, j + dd, h]]), fill: '#25333f', stroke: '#35c4e6', 'stroke-opacity': .55 }, g);
    const [tx, ty] = P(i + w / 2, j + dd / 2, h);
    el('line', { x1: tx, y1: ty, x2: tx, y2: ty - 34, stroke: '#35c4e6', 'stroke-opacity': .6, 'stroke-dasharray': '2 4' }, g);
    el('circle', { cx: tx, cy: ty - 36, r: 3, fill: '#9fe6f7' }, g);
    el('text', { x: tx, y: ty - 46, fill: '#c9d4de', 'font-family': F, 'font-size': 14, 'text-anchor': 'middle', 'letter-spacing': '.06em' }, g).textContent = label;
  };
  box(.5, 2, 2, 2, 1.1, 'Recepción');
  box(4, 2, 2, 2, 1.9, 'Proceso');
  box(7.5, 2, 2, 2, 1.3, 'Control');
  box(11, 2, 2, 2, .9, 'Entrega');

  // Panel flotante de trazabilidad (sin cifras)
  const g = el('g', {});
  el('rect', { x: 440, y: 30, width: 176, height: 104, rx: 10, fill: 'rgba(22,28,34,.92)', stroke: '#35c4e6', 'stroke-opacity': .5 }, g);
  el('text', { x: 456, y: 54, fill: '#35c4e6', 'font-family': F, 'font-size': 11, 'letter-spacing': '.18em' }, g).textContent = 'TRAZABILIDAD';
  ['Registro', 'Lote', 'Estado'].forEach((t, n) => {
    const y = 76 + n * 20;
    el('text', { x: 456, y, fill: '#a3afbb', 'font-family': F, 'font-size': 12 }, g).textContent = t;
    el('rect', { x: 512, y: y - 9, width: 88 - n * 14, height: 8, rx: 4, fill: n === 2 ? '#35c4e6' : '#334250' }, g);
  });
  const [px, py] = P(8.5, 3, 1.3);
  el('path', { d: `M${px.toFixed(1)} ${(py - 36).toFixed(1)} C ${px + 10} ${py - 80}, 430 150, 470 134`, fill: 'none', stroke: '#35c4e6', 'stroke-opacity': .45, 'stroke-dasharray': '3 5' }, g);
})();

// El flujo (cuatro estaciones con TODA su base isométrica; sin el panel de trazabilidad) se centra en el
// rectángulo oscuro de la fotografía: la fachada del edificio detrás del esquema. Sus límites se toman del recorte
// (px del archivo 1220×620): borde izquierdo x=738 (fin del cielo), arriba y=15 (fundido superior), abajo y=301
// (caja del camión) y a la derecha el borde de la imagen o de la portada. Se calcula con la geometría real de la
// foto (object-fit/object-position), así vale en cualquier ancho de escritorio. Si no cabe con margen, se reduce
// el esquema en proporción, lo mínimo necesario. No se recorta ni se oculta nada del dibujo.
window.BASSO_RECT_OSCURO = { x0: 738, y0: 15, x1: 1220, y1: 301 };
(() => {
  const hero = document.querySelector('.hero'), svg = document.getElementById('iso'), img = document.querySelector('.hero-photo img'), art = document.querySelector('.hero-art');
  if (!hero || !svg || !img || !art) return;
  const MARGEN_MIN = 24;
  const mq = matchMedia('(max-width: 960px)');
  const rectOscuro = () => {
    const b = img.getBoundingClientRect(), H = hero.getBoundingClientRect(), nw = img.naturalWidth, nh = img.naturalHeight;
    if (!nw) return null;
    const c = Math.max(b.width / nw, b.height / nh), [px, py] = getComputedStyle(img).objectPosition.split(' ').map(v => parseFloat(v) / 100);
    const ox = b.left + (b.width - nw * c) * px, oy = b.top + (b.height - nh * c) * py, R = window.BASSO_RECT_OSCURO;
    return { l: Math.max(ox + R.x0 * c, H.left), t: Math.max(oy + R.y0 * c, H.top), r: Math.min(ox + R.x1 * c, H.right, b.right), b: Math.min(oy + R.y1 * c, H.bottom) };
  };
  const cajaFlujo = () => {
    const m = svg.getScreenCTM(), gs = [...svg.children].filter(e => e.tagName === 'g'), panel = gs[4];
    let f = null;
    [...svg.children].filter(e => e !== panel && typeof e.getBBox === 'function').forEach(e => { const bb = e.getBBox();
      [[bb.x, bb.y], [bb.x + bb.width, bb.y + bb.height], [bb.x, bb.y + bb.height], [bb.x + bb.width, bb.y]].forEach(([x, y]) => { const p = new DOMPoint(x, y).matrixTransform(m);
        f = f ? { l: Math.min(f.l, p.x), t: Math.min(f.t, p.y), r: Math.max(f.r, p.x), b: Math.max(f.b, p.y) } : { l: p.x, t: p.y, r: p.x, b: p.y }; }); });
    const pb = panel.getBBox(), a = new DOMPoint(pb.x, pb.y).matrixTransform(m), z = new DOMPoint(pb.x + pb.width, pb.y + pb.height).matrixTransform(m);
    return { f, panel: { l: a.x, t: a.y, r: z.x, b: z.y } };
  };
  const place = () => {
    // se mueve el contenedor (con su degradado localizado), no solo el SVG
    art.style.transform = ''; art.style.transformOrigin = '';
    if (mq.matches) { window.__flujo = { movil: true, rect: rectOscuro(), ...cajaFlujo() }; return; }
    art.style.transform = 'none'; art.style.transformOrigin = '0 0';
    const R = rectOscuro(); if (!R) return;
    const S = art.getBoundingClientRect(), { f } = cajaFlujo();
    const fw = f.r - f.l, fh = f.b - f.t, rw = R.r - R.l, rh = R.b - R.t;
    const s = Math.min(1, (rw - 2 * MARGEN_MIN) / fw, (rh - 2 * MARGEN_MIN) / fh);
    const fcx = (f.l + f.r) / 2, fcy = (f.t + f.b) / 2, rcx = (R.l + R.r) / 2, rcy = (R.t + R.b) / 2;
    const tx = rcx - S.left - s * (fcx - S.left), ty = rcy - S.top - s * (fcy - S.top);
    art.style.transform = `translate(${tx.toFixed(1)}px, ${ty.toFixed(1)}px) scale(${s.toFixed(4)})`;
    const after = cajaFlujo(), H = hero.getBoundingClientRect();
    window.__flujo = { rect: R, escala: +s.toFixed(4), ...after,
      margenes: { izq: after.f.l - R.l, der: R.r - after.f.r, arr: after.f.t - R.t, aba: R.b - after.f.b },
      panel_dentro_portada: after.panel.l >= H.left && after.panel.r <= H.right && after.panel.t >= H.top && after.panel.b <= H.bottom };
    document.dispatchEvent(new Event('basso:flujo'));
  };
  const run = () => requestAnimationFrame(place);
  Promise.all([document.fonts ? document.fonts.ready : 1, img.decode ? img.decode().catch(() => 1) : 1]).then(run);
  img.addEventListener('load', run); addEventListener('resize', run); mq.addEventListener('change', run);
})();

(() => {
  // Menú móvil
  const t = document.querySelector('.nav-toggle'), nav = document.getElementById('site-nav');
  if (t && nav) {
    const label = t.querySelector('.nav-toggle-label');
    const set = open => {
      t.setAttribute('aria-expanded', String(open));
      if (open) nav.style.top = Math.max(0, document.querySelector('.hdr').getBoundingClientRect().bottom) + 'px';
      nav.classList.toggle('is-open', open);
      document.body.classList.toggle('menu-open', open);
      if (label) label.textContent = open ? 'Cerrar' : 'Menú';
    };
    t.addEventListener('click', () => set(t.getAttribute('aria-expanded') !== 'true'));
    nav.addEventListener('click', e => { if (e.target.closest('a')) set(false); });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && t.getAttribute('aria-expanded') === 'true') { set(false); t.focus(); }
    });
    matchMedia('(min-width: 961px)').addEventListener('change', e => { if (e.matches) set(false); });
  }

  // El botón flotante aparece al dejar la portada y se oculta sobre Contacto (no tapa la portada ni duplica el CTA final)
  const fab = document.querySelector('.fab'), hero = document.getElementById('inicio'), c = document.getElementById('contacto');
  if (fab && 'IntersectionObserver' in window) {
    const vis = new Map();
    const upd = () => fab.classList.toggle('is-hidden', [...vis.values()].some(Boolean));
    const io = new IntersectionObserver(es => { es.forEach(e => vis.set(e.target, e.isIntersecting)); upd(); }, { threshold: 0.05 });
    [hero, c].filter(Boolean).forEach(el => io.observe(el));
    fab.classList.add('is-hidden');
  }

})();
