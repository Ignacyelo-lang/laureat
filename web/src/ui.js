// Pomocniki DOM i elementy interfejsu w stylu iOS
import { native } from './native.js';
import { state } from './store.js';

export function h(tag, attrs, ...kids) {
  const el = tag === 'frag' ? document.createDocumentFragment() : document.createElement(tag);
  if (attrs) for (const [k, v] of Object.entries(attrs)) {
    if (v == null || v === false) continue;
    if (k === 'class') el.className = v;
    else if (k === 'html') el.innerHTML = v;
    else if (k === 'style' && typeof v === 'object') Object.assign(el.style, v);
    else if (k.startsWith('on') && typeof v === 'function') el.addEventListener(k.slice(2).toLowerCase(), v);
    else if (k === 'dataset') Object.assign(el.dataset, v);
    else if (v === true) el.setAttribute(k, '');
    else el.setAttribute(k, v);
  }
  add(el, kids);
  return el;
}
function add(el, kids) {
  for (const k of kids) {
    if (k == null || k === false) continue;
    if (Array.isArray(k)) add(el, k);
    else el.appendChild(k instanceof Node ? k : document.createTextNode(String(k)));
  }
}
export const svgNS = 'http://www.w3.org/2000/svg';
export function s(tag, attrs, ...kids) {
  const el = document.createElementNS(svgNS, tag);
  if (attrs) for (const [k, v] of Object.entries(attrs)) if (v != null) el.setAttribute(k, v);
  for (const k of kids.flat()) if (k != null) el.appendChild(k instanceof Node ? k : document.createTextNode(String(k)));
  return el;
}
export function html(str) { const t = document.createElement('template'); t.innerHTML = str; return t.content; }
export const esc = (t) => String(t ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

// Ikony (styl linii jak SF Symbols)
const P = {
  home: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>',
  book: '<path d="M4 19.5V5a2 2 0 0 1 2-2h13v15H6a2 2 0 0 0-2 2zm0 0A2 2 0 0 0 6 22h13v-4"/><path d="M9 7h6"/>',
  cards: '<rect x="3" y="7" width="14" height="14" rx="2.5"/><path d="M7 3h11.5A2.5 2.5 0 0 1 21 5.5V17"/>',
  check: '<path d="M4 12.5 9.5 18 20 6"/>',
  checklist: '<path d="M10 6h10M10 12h10M10 18h10"/><path d="m3 6 1.5 1.5L7 5M3 12l1.5 1.5L7 11M3 18l1.5 1.5L7 17"/>',
  more: '<circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/>',
  grid: '<rect x="3" y="3" width="7.5" height="7.5" rx="2"/><rect x="13.5" y="3" width="7.5" height="7.5" rx="2"/><rect x="3" y="13.5" width="7.5" height="7.5" rx="2"/><rect x="13.5" y="13.5" width="7.5" height="7.5" rx="2"/>',
  back: '<path d="M15 4 7 12l8 8"/>',
  chev: '<path d="M9 5l7 7-7 7"/>',
  x: '<path d="M6 6l12 12M18 6 6 18"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
  timer: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2.5M9 2h6"/>',
  flame: '<path d="M12 22c4.4 0 7-2.8 7-6.6 0-3.6-2.6-6-4-8.4-.6 1.7-1.6 2.8-2.7 3.3C12.6 7 11.2 4.2 8.6 2c.3 3.4-1.4 5.6-2.8 7.6C4.7 11.1 5 13 5 15.4 5 19.2 7.6 22 12 22z"/>',
  star: '<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',
  bookmark: '<path d="M6 3h12v18l-6-4.5L6 21z"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 0 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 0 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 0 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 0 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
  tool: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.2L3 17.8V21h3.2l6.3-6.3a4 4 0 0 0 5.2-5.4l-2.6 2.6-2.5-.6-.6-2.5z"/>',
  doc: '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M8 13h8M8 17h6"/>',
  chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  map: '<path d="M9 4 3 6.5v13.5L9 17.5l6 2.5 6-2.5V4l-6 2.5z"/><path d="M9 4v13.5M15 6.5V20"/>',
  share: '<path d="M12 3v13M7 8l5-5 5 5"/><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/>',
  download: '<path d="M12 3v13M7 11l5 5 5-5"/><path d="M5 21h14"/>',
  refresh: '<path d="M20 11A8 8 0 0 0 6.3 6.3L4 8.5M4 4v4.5h4.5M4 13a8 8 0 0 0 13.7 4.7L20 15.5M20 20v-4.5h-4.5"/>',
  warn: '<path d="M12 3 2 20h20z"/><path d="M12 10v4M12 17v.5"/>',
  bulb: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2V16h5v-.1c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z"/>',
  play: '<path d="M7 4v16l13-8z"/>',
  shuffle: '<path d="M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',
  archive: '<rect x="3" y="4" width="18" height="5" rx="1.5"/><path d="M5 9v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V9M10 13h4"/>',
  link: '<path d="M10 14a4 4 0 0 0 5.7 0l3.6-3.6a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3.6 3.6a4 4 0 0 0 5.7 5.7l1-1"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2"/>',
  pen: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m13.5 6.5 4 4"/>',
  trash: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
  table: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M3 15h18M9 10v10M15 10v10"/>',
  eye: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  // przedmioty
  bio: '<path d="M7 3c0 5 10 5 10 10s-10 5-10 10M17 3c0 5-10 5-10 10s10 5 10 10"/><path d="M8.5 6.5h7M8 17.5h8M10 9.5h4M10 14.5h4"/>',
  chem: '<path d="M9 3h6M10 3v6.2L4.5 18.5A1.7 1.7 0 0 0 6 21h12a1.7 1.7 0 0 0 1.5-2.5L14 9.2V3"/><path d="M7.5 15h9"/>',
  fiz: '<circle cx="12" cy="12" r="1.8"/><ellipse cx="12" cy="12" rx="10" ry="4"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)"/>',
  mat: '<path d="M4 20c4 0 4-16 8-16M7 11h5M15 9l5 7M20 9l-5 7"/>',
  laurel: '<path d="M12 21c-5-2-8-6-8-12M12 21c5-2 8-6 8-12"/><path d="M5 13c-2-1-2.5-3-2-4 1.5 0 3 1.5 2.7 3.6M4.3 9.5C3 8 3.2 6 4 5.2c1.3.5 2 2.3 1 4M19 13c2-1 2.5-3 2-4-1.5 0-3 1.5-2.7 3.6M19.7 9.5C21 8 20.8 6 20 5.2c-1.3.5-2 2.3-1 4M7.5 17c-2 0-3.3-1.3-3.5-2.4 1.4-.6 3.3.3 3.5 2.4M16.5 17c2 0 3.3-1.3 3.5-2.4-1.4-.6-3.3.3-3.5 2.4"/><path d="m12 4 .9 1.9 2 .3-1.5 1.4.4 2L12 8.6l-1.8 1 .4-2-1.5-1.4 2-.3z"/>',
};
export function icon(name, cls = 'i') {
  const el = document.createElementNS(svgNS, 'svg');
  el.setAttribute('viewBox', '0 0 24 24');
  el.setAttribute('class', cls);
  el.innerHTML = P[name] || '';
  return el;
}
export const chev = () => { const e = icon('chev', 'chev'); e.setAttribute('viewBox', '6 3 13 18'); return e; };

export function haptic(kind = 'light') {
  if (!state.settings?.haptics) return;
  native.haptic(kind);
}

// Strona z dużym tytułem i paskiem nawigacji
export function page({ title, sub, back, actions = [], tabs = true, small = false }) {
  const navtitle = h('div', { class: 'navtitle' }, title || '');
  const nav = h('div', { class: 'nav' + (small ? ' small solid' : '') },
    h('div', { class: 'navrow' },
      back ? h('button', { class: 'back', onclick: () => history.back(), 'aria-label': 'Wstecz' }, icon('back'), back === true ? '' : back) : h('span'),
      navtitle,
      h('div', { class: 'navbtns' }, actions)));
  const body = h('div', { class: 'body' });
  const pg = h('div', { class: 'page' + (tabs ? '' : ' noTabs') }, nav);
  let lt = null;
  if (title && !small) {
    lt = h('h1', { class: 'lt' }, title);
    pg.appendChild(lt);
    if (sub) pg.appendChild(h('div', { class: 'lt-sub' }, sub));
  }
  pg.appendChild(body);
  pg.addEventListener('scroll', () => {
    const y = pg.scrollTop;
    nav.classList.toggle('solid', small || y > 4);
    if (lt) nav.classList.toggle('small', y > lt.offsetTop + lt.offsetHeight - 50);
  }, { passive: true });
  pg.body = body; pg.nav = nav;
  return pg;
}
export function navBtn(name, onclick, label) {
  return h('button', { class: 'navbtn', onclick, 'aria-label': label || name }, icon(name));
}

export function section(title, ...kids) {
  return h('div', { class: 'sec' }, title ? h('div', { class: 'sech' }, typeof title === 'string' ? h('h3', null, title) : title) : null, ...kids);
}
export function list(...cells) { return h('div', { class: 'list' }, ...cells); }
export function cell({ ic, icSoft, title, sub, right, onclick, chevron = true, cls = '' }) {
  const tag = onclick ? 'button' : 'div';
  return h(tag, { class: 'cell' + (ic ? ' ind' : '') + (cls ? ' ' + cls : ''), onclick: onclick ? (e) => { haptic('select'); onclick(e); } : null },
    ic ? h('span', { class: 'ic' + (icSoft ? ' soft' : '') }, typeof ic === 'string' ? icon(ic) : ic) : null,
    h('span', { class: 't' }, h('b', null, title), sub ? h('small', null, sub) : null),
    right != null || (onclick && chevron) ? h('span', { class: 'r' }, right ?? '', onclick && chevron ? chev() : null) : null);
}
export function progressRing(frac, size = 30) {
  const r = 12, c = 2 * Math.PI * r;
  const el = document.createElementNS(svgNS, 'svg');
  el.setAttribute('viewBox', '0 0 30 30'); el.setAttribute('class', 'prog');
  el.style.width = el.style.height = size + 'px';
  el.innerHTML = `<circle class="bgc" cx="15" cy="15" r="${r}"/><circle class="fg" cx="15" cy="15" r="${r}" stroke-dasharray="${c}" stroke-dashoffset="${c * (1 - Math.max(0, Math.min(1, frac)))}"/>`;
  return el;
}
export function bar(frac) { return h('div', { class: 'bar' }, h('i', { style: { width: Math.round(Math.max(0, Math.min(1, frac)) * 100) + '%' } })); }

let toastT;
export function toast(msg) {
  document.querySelectorAll('.toast').forEach((t) => t.remove());
  const t = h('div', { class: 'toast' }, msg);
  document.body.appendChild(t);
  clearTimeout(toastT);
  toastT = setTimeout(() => t.remove(), 2600);
}

export function sheet(title, content, { onclose } = {}) {
  const bg = h('div', { class: 'sheetbg' });
  const m = h('div', { class: 'modal' }, h('div', { class: 'grab' }), title ? h('h3', null, title) : null, content);
  const close = () => { bg.remove(); m.remove(); onclose && onclose(); };
  bg.onclick = close;
  let y0 = null;
  m.addEventListener('touchstart', (e) => { if (m.scrollTop <= 0) y0 = e.touches[0].clientY; }, { passive: true });
  m.addEventListener('touchmove', (e) => { if (y0 != null) { const dy = e.touches[0].clientY - y0; if (dy > 0) m.style.transform = `translateY(${dy}px)`; } }, { passive: true });
  m.addEventListener('touchend', (e) => { if (y0 != null) { const dy = (e.changedTouches[0].clientY - y0); m.style.transform = ''; if (dy > 110) close(); } y0 = null; });
  document.body.append(bg, m);
  return { close, el: m };
}
export function confirmSheet(title, msg, okLabel, onOk) {
  const s = sheet(title, h('div', { class: 'pad' },
    h('p', { class: 'muted center', style: { marginTop: 0 } }, msg),
    h('button', { class: 'btn', onclick: () => { s.close(); onOk(); } }, okLabel),
    h('button', { class: 'btn sec2 mt', onclick: () => s.close() }, 'Anuluj')));
}

export function emptyState(ic, text) { return h('div', { class: 'empty' }, icon(ic), h('div', null, text)); }

export function seg(options, value, onchange) {
  const wrap = h('div', { class: 'seg' });
  const render = () => {
    wrap.innerHTML = '';
    for (const [v, label] of options) wrap.appendChild(h('button', { class: v === value ? 'on' : '', onclick: () => { value = v; haptic('select'); render(); onchange(v); } }, label));
  };
  render();
  return wrap;
}

export function fmtDate(ts) {
  const d = new Date(ts);
  return d.toLocaleDateString('pl-PL', { day: 'numeric', month: 'short', year: 'numeric' });
}
export function plural(n, one, few, many) {
  const n10 = n % 10, n100 = n % 100;
  if (n === 1) return one;
  if (n10 >= 2 && n10 <= 4 && (n100 < 12 || n100 > 14)) return few;
  return many;
}
export function today() {
  const d = new Date();
  return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
}
export function shuffle(a) {
  a = a.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
// Zainicjuj zachowania w treści HTML (przykłady z ukrytym rozwiązaniem)
export function hydrate(root) {
  root.querySelectorAll('.box.ex').forEach((b) => {
    const btn = b.querySelector('.show');
    if (btn) btn.onclick = () => { b.classList.add('open'); haptic('light'); };
  });
  root.querySelectorAll('a[href^="http"]').forEach((a) => a.addEventListener('click', (e) => { e.preventDefault(); native.openURL(a.href); }));
}
