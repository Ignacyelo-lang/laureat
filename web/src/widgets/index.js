// Interaktywne narzędzia (osadzane w lekcjach i dostępne w zakładce Narzędzia)
import { h, s, seg, haptic } from '../ui.js';
import { EL, molarMass, CODE, AA, fmt, fmtSig } from './data.js';

export const WIDGETS = {
  lens: { title: 'Ława optyczna: soczewki i zwierciadła', subj: 'fiz', fn: lensWidget },
  refraction: { title: 'Załamanie światła i kąt graniczny', subj: 'fiz', fn: refractionWidget },
  wave: { title: 'Fala: amplituda, częstotliwość, długość', subj: 'fiz', fn: waveWidget },
  pendulum: { title: 'Wahadło matematyczne', subj: 'fiz', fn: pendulumWidget },
  vt: { title: 'Wykres v(t) i droga jako pole', subj: 'fiz', fn: vtWidget },
  circuit: { title: 'Łączenie oporników', subj: 'fiz', fn: circuitWidget },
  heat: { title: 'Bilans cieplny', subj: 'fiz', fn: heatWidget },
  ptable: { title: 'Układ okresowy i konfiguracje', subj: 'chem', fn: ptableWidget },
  molar: { title: 'Masa molowa i skład procentowy', subj: 'chem', fn: molarWidget },
  conc: { title: 'Kalkulator stężeń', subj: 'chem', fn: concWidget },
  homolog: { title: 'Szeregi homologiczne', subj: 'chem', fn: homologWidget },
  activity: { title: 'Szereg aktywności metali', subj: 'chem', fn: activityWidget },
  punnett: { title: 'Krzyżówki genetyczne (szachownica Punnetta)', subj: 'bio', fn: punnettWidget },
  codon: { title: 'Kod genetyczny: transkrypcja i translacja', subj: 'bio', fn: codonWidget },
  hw: { title: 'Prawo Hardy’ego–Weinberga', subj: 'bio', fn: hwWidget },
  shoelace: { title: 'Pole wielokąta w układzie współrzędnych', subj: 'mat', fn: shoelaceWidget },
  special: { title: 'Trójkąty 30°–60°–90° i 45°–45°–90°', subj: 'mat', fn: specialWidget },
};

export function mountWidgets(root) {
  root.querySelectorAll('.widget').forEach((el) => {
    const w = WIDGETS[el.dataset.w];
    if (!w) return;
    let p = {}; try { p = JSON.parse(el.dataset.p || '{}'); } catch {}
    const box = h('div', { class: 'card pad', style: { margin: '14px 0' } }, h('div', { class: 'qh' }, h('span', null, 'Interaktywnie: ' + w.title)));
    el.replaceWith(box);
    w.fn(box, p);
  });
}

// ---------- pomocniki ----------
function slider(label, min, max, step, val, unit, on) {
  const out = h('output', null, fmt(val) + (unit ? ' ' + unit : ''));
  const inp = h('input', { type: 'range', min, max, step, value: val, oninput: (e) => { const v = +e.target.value; out.textContent = fmt(v) + (unit ? ' ' + unit : ''); on(v); } });
  const row = h('div', { class: 'ctl' }, h('label', null, label), inp, out);
  row.set = (v) => { inp.value = v; out.textContent = fmt(v) + (unit ? ' ' + unit : ''); };
  return row;
}
function kv(pairs) { return h('dl', { class: 'kv' }, pairs.flatMap(([k, v]) => [h('dt', null, k), h('dd', { html: String(v) })])); }
function numIn(label, val, on, unit = '') {
  return h('label', { class: 'ctl' }, h('label', null, label), h('input', { class: 'input', inputmode: 'decimal', value: val, style: { height: '38px' }, oninput: (e) => on(parseFloat(e.target.value.replace(',', '.'))) }), unit ? h('span', { class: 'muted small', style: { width: '48px' } }, unit) : null);
}
// animacja trwa, dopóki element jest w dokumencie (z okresem karencji przed wstawieniem)
function alive(el) {
  if (el.isConnected) { el._seen = true; return true; }
  if (el._seen) return false;
  el._born = el._born || performance.now();
  return performance.now() - el._born < 5000;
}
const C = (v) => getComputedStyle(document.documentElement).getPropertyValue(v).trim() || '#888';

// ---------- 1. Ława optyczna ----------
function lensWidget(root, p) {
  let mode = p.mode || 'lens', x = p.x || 15, f = p.f || 6;
  const W = 380, H = 230, AX = 115, k = 5.5, kV = 11, hObj = 3;
  const svgEl = s('svg', { viewBox: `0 0 ${W} ${H}`, class: 'plot', style: 'overflow:hidden' });
  const info = h('div', { class: 'mt' });
  const modes = [['lens', 'Soczewka skup.'], ['dlens', 'Rozprasz.'], ['cmirror', 'Zw. wklęsłe'], ['vmirror', 'Zw. wypukłe']];
  const sx = slider('Przedmiot x', 1, 32, 0.5, x, 'cm', (v) => { x = v; draw(); });
  const sf = slider('Ogniskowa |f|', 2, 12, 0.5, f, 'cm', (v) => { f = v; draw(); });
  root.append(seg(modes, mode, (v) => { mode = v; draw(); }), h('div', { class: 'mt' }), svgEl, sx, sf, info);
  // przeciąganie przedmiotu
  let drag = false;
  svgEl.addEventListener('pointerdown', (e) => { drag = true; svgEl.setPointerCapture(e.pointerId); move(e); });
  svgEl.addEventListener('pointermove', (e) => drag && move(e));
  svgEl.addEventListener('pointerup', () => { drag = false; });
  function move(e) {
    const r = svgEl.getBoundingClientRect(); const px = ((e.clientX - r.left) / r.width) * W;
    const Lx = mode.includes('mirror') ? 300 : 200;
    x = Math.max(1, Math.min(32, Math.round(((Lx - px) / k) * 2) / 2)); sx.set(x); draw();
  }
  function draw() {
    const mirror = mode.includes('mirror');
    const Lx = mirror ? 300 : 200;
    const F = mode === 'lens' || mode === 'cmirror' ? f : -f;
    const fg = C('--label'), mut = C('--label2');
    let y = Math.abs(x - F) < 1e-9 ? Infinity : 1 / (1 / F - 1 / x);
    const hImg = isFinite(y) ? (-hObj * y) / x : 0;
    const real = y > 0;
    const T = { x: Lx - x * k, y: AX - hObj * kV };
    const Ix = mirror ? Lx - y * k : Lx + y * k;
    const I = { x: Ix, y: AX - hImg * kV };
    const els = [];
    const line = (a, b, opt = {}) => els.push(s('line', { x1: a.x, y1: a.y, x2: b.x, y2: b.y, stroke: opt.c || fg, 'stroke-width': opt.w || 1.6, 'stroke-dasharray': opt.d || null, opacity: opt.o ?? 1 }));
    const extend = (a, dir, len = 900) => ({ x: a.x + dir.x * len, y: a.y + dir.y * len });
    const norm = (v) => { const l = Math.hypot(v.x, v.y) || 1; return { x: v.x / l, y: v.y / l }; };
    line({ x: 0, y: AX }, { x: W, y: AX }, { c: mut, w: 1 });
    // element optyczny
    if (mirror) {
      const curv = mode === 'cmirror' ? -10 : 10;
      els.push(s('path', { d: `M${Lx - curv * 0},${AX - 95} Q${Lx + curv},${AX} ${Lx},${AX + 95}`, fill: 'none', stroke: fg, 'stroke-width': 3 }));
    } else {
      els.push(s('line', { x1: Lx, y1: AX - 95, x2: Lx, y2: AX + 95, stroke: fg, 'stroke-width': 2.5 }));
      const tip = mode === 'lens' ? 1 : -1;
      for (const sgn of [-1, 1]) els.push(s('path', { d: `M${Lx - 7},${AX + sgn * (95 - tip * 9)} L${Lx},${AX + sgn * 95} L${Lx + 7},${AX + sgn * (95 - tip * 9)}`, fill: 'none', stroke: fg, 'stroke-width': 2.5 }));
    }
    // ogniska
    const foci = mirror ? [{ x: Lx - F * k, l: 'F' }, { x: Lx - 2 * F * k, l: 'C' }] : [{ x: Lx - F * k, l: 'F' }, { x: Lx + F * k, l: 'F′' }, { x: Lx - 2 * F * k, l: '2F' }, { x: Lx + 2 * F * k, l: '2F′' }];
    for (const fo of foci) { els.push(s('circle', { cx: fo.x, cy: AX, r: 3, fill: fg })); els.push(s('text', { x: fo.x, y: AX + 16, 'text-anchor': 'middle', 'font-size': 11, fill: mut }, fo.l)); }
    // promienie (każdy trafia w obraz rzeczywisty lub „wychodzi” z pozornego)
    if (isFinite(y)) {
      const hits = [{ x: Lx, y: T.y }, { x: Lx, y: AX }];
      // promień przez ognisko przedmiotowe
      const Fpt = { x: Lx - F * k, y: AX };
      if (Math.abs(T.x - Fpt.x) > 2) { const t = (Lx - T.x) / (Fpt.x - T.x); const yy = T.y + (Fpt.y - T.y) * t; if (Math.abs(yy - AX) < 95) hits.push({ x: Lx, y: yy }); }
      hits.forEach((P) => {
        line(T, P);
        let dir = real ? norm({ x: I.x - P.x, y: I.y - P.y }) : norm({ x: P.x - I.x, y: P.y - I.y });
        if (mirror && dir.x > 0) dir = { x: -dir.x, y: -dir.y };
        if (!mirror && dir.x < 0) dir = { x: -dir.x, y: -dir.y };
        line(P, extend(P, dir));
        if (!real) line(P, I, { d: '4 4', o: 0.55 });
      });
    }
    // przedmiot i obraz
    const arrow = (base, tipY, dashed, op = 1) => {
      els.push(s('line', { x1: base, y1: AX, x2: base, y2: tipY, stroke: fg, 'stroke-width': 3, 'stroke-dasharray': dashed ? '5 4' : null, opacity: op }));
      const d = tipY < AX ? 1 : -1;
      els.push(s('path', { d: `M${base - 6},${tipY + d * 9} L${base},${tipY} L${base + 6},${tipY + d * 9}`, fill: 'none', stroke: fg, 'stroke-width': 3, opacity: op }));
    };
    arrow(T.x, T.y, false);
    if (isFinite(y) && Math.abs(hImg) > 0.05) arrow(I.x, I.y, !real, 0.85);
    svgEl.replaceChildren(...els);
    // opis
    let desc;
    if (!isFinite(y)) desc = 'Przedmiot w ognisku — promienie po załamaniu/odbiciu są równoległe, obraz nie powstaje (powstaje „w nieskończoności”).';
    else {
      const pmag = Math.abs(y / x);
      desc = [real ? 'rzeczywisty' : 'pozorny', hImg < 0 ? 'odwrócony' : 'prosty', Math.abs(pmag - 1) < 0.02 ? 'tej samej wielkości' : pmag > 1 ? 'powiększony' : 'pomniejszony'].join(', ');
    }
    info.replaceChildren(kv([
      ['Równanie', mirror ? '1/f = 1/x + 1/y' : '1/f = 1/x + 1/y'],
      ['f', fmt(F) + ' cm' + (F < 0 ? ' (ujemna — układ rozpraszający)' : '')],
      ['x', fmt(x) + ' cm'],
      ['y', isFinite(y) ? fmt(y) + ' cm' + (y < 0 ? ' (obraz pozorny)' : '') : '∞'],
      ['Powiększenie p = |y|/x', isFinite(y) ? fmt(Math.abs(y / x)) : '—'],
      ['Zdolność skupiająca Z = 1/f', mirror ? '—' : fmt(100 / F) + ' D'],
      ['Obraz', desc],
    ]));
  }
  draw();
}

// ---------- 2. Załamanie ----------
function refractionWidget(root, p) {
  const media = [['powietrze', 1.0], ['woda', 1.33], ['szkło', 1.5], ['diament', 2.42]];
  let n1 = p.n1 ?? 1, n2 = p.n2 ?? 1.5, a = 40;
  const W = 340, H = 240, cx = 170, cy = 120, R = 110;
  const svgEl = s('svg', { viewBox: `0 0 ${W} ${H}`, class: 'plot' });
  const info = h('div', { class: 'mt' });
  const sel = (val, on) => h('select', { class: 'input', style: { height: '36px' }, onchange: (e) => on(+e.target.value) }, media.map(([n, v]) => { const o = h('option', { value: v }, `${n} (n = ${fmt(v)})`); if (v === val) o.selected = true; return o; }));
  root.append(h('div', { class: 'row' }, h('div', null, h('div', { class: 'small muted' }, 'Ośrodek 1 (góra)'), sel(n1, (v) => { n1 = v; draw(); })), h('div', null, h('div', { class: 'small muted' }, 'Ośrodek 2 (dół)'), sel(n2, (v) => { n2 = v; draw(); }))),
    h('div', { class: 'mt' }), svgEl, slider('Kąt padania α', 0, 89, 1, a, '°', (v) => { a = v; draw(); }), info);
  function draw() {
    const fg = C('--label'), mut = C('--label2');
    const ar = (a * Math.PI) / 180;
    const sb = (n1 / n2) * Math.sin(ar);
    const tir = sb > 1;
    const els = [s('rect', { x: 0, y: cy, width: W, height: H - cy, fill: fg, opacity: 0.06 + 0.04 * n2 }),
      s('line', { x1: 0, y1: cy, x2: W, y2: cy, stroke: mut }), s('line', { x1: cx, y1: 10, x2: cx, y2: H - 10, stroke: mut, 'stroke-dasharray': '4 4' })];
    const P0 = { x: cx - R * Math.sin(ar), y: cy - R * Math.cos(ar) };
    els.push(s('line', { x1: P0.x, y1: P0.y, x2: cx, y2: cy, stroke: fg, 'stroke-width': 2.5 }));
    els.push(s('line', { x1: cx, y1: cy, x2: cx + R * Math.sin(ar), y2: cy - R * Math.cos(ar), stroke: fg, 'stroke-width': tir ? 2.5 : 1.2, opacity: tir ? 1 : 0.35 }));
    let b = null;
    if (!tir) { b = Math.asin(sb); els.push(s('line', { x1: cx, y1: cy, x2: cx + R * Math.sin(b), y2: cy + R * Math.cos(b), stroke: fg, 'stroke-width': 2.5 })); }
    els.push(s('text', { x: cx - 30, y: cy - 30, 'font-size': 13, fill: fg }, 'α'));
    if (b != null) els.push(s('text', { x: cx + 18, y: cy + 40, 'font-size': 13, fill: fg }, 'β'));
    svgEl.replaceChildren(...els);
    const crit = n1 > n2 ? (Math.asin(n2 / n1) * 180) / Math.PI : null;
    info.replaceChildren(kv([
      ['Prawo załamania', 'sin α / sin β = n₂ / n₁ = v₁ / v₂'],
      ['α', a + '°'], ['β', tir ? '— (całkowite wewnętrzne odbicie)' : fmt((b * 180) / Math.PI) + '°'],
      ['v₁ = c/n₁', fmtSig(3e8 / n1) + ' m/s'], ['v₂ = c/n₂', fmtSig(3e8 / n2) + ' m/s'],
      ['Kąt graniczny', crit ? fmt(crit) + '° (gdy światło przechodzi do ośrodka rzadszego)' : 'brak — światło przechodzi do ośrodka gęstszego optycznie'],
      ['Wniosek', n2 > n1 ? 'Ośrodek gęstszy: promień załamuje się DO normalnej (β < α).' : n2 < n1 ? 'Ośrodek rzadszy: promień załamuje się OD normalnej (β > α).' : 'Te same ośrodki: brak załamania.'],
    ]));
  }
  draw();
}

// ---------- 3. Fala ----------
function waveWidget(root, p) {
  let A = 2, f = 2, v = 4;
  const cv = h('canvas', { width: 680, height: 260 });
  const info = h('div', { class: 'mt' });
  root.append(cv, slider('Amplituda A', 0.5, 4, 0.5, A, 'cm', (x) => { A = x; }), slider('Częstotliwość f', 0.5, 5, 0.5, f, 'Hz', (x) => { f = x; upd(); }), slider('Prędkość v', 1, 10, 0.5, v, 'm/s', (x) => { v = x; upd(); }), info);
  function upd() { info.replaceChildren(kv([['λ = v / f', fmt(v / f) + ' m'], ['T = 1 / f', fmt(1 / f) + ' s'], ['v = λ · f', fmt(v) + ' m/s']])); }
  upd();
  const ctx = cv.getContext('2d'); const t0 = performance.now();
  (function frame(now) {
    if (!alive(cv)) return;
    const t = (now - t0) / 1000, Wd = cv.width, Hd = cv.height, mid = Hd / 2;
    const pxPerM = Wd / 10, lam = v / f;
    ctx.clearRect(0, 0, Wd, Hd);
    ctx.strokeStyle = C('--label3'); ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(0, mid); ctx.lineTo(Wd, mid); ctx.stroke();
    ctx.strokeStyle = C('--label'); ctx.lineWidth = 3; ctx.beginPath();
    for (let px = 0; px <= Wd; px += 3) { const xm = px / pxPerM; const yv = A * 22 * Math.sin(2 * Math.PI * (f * t - xm / lam)); px ? ctx.lineTo(px, mid - yv) : ctx.moveTo(px, mid - yv); }
    ctx.stroke();
    // znacznik długości fali
    ctx.fillStyle = C('--label2'); ctx.font = '22px -apple-system,sans-serif';
    const lpx = lam * pxPerM;
    if (lpx < Wd - 20) { ctx.strokeStyle = C('--label2'); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(10, Hd - 22); ctx.lineTo(10 + lpx, Hd - 22); ctx.stroke(); ctx.fillText('λ = ' + fmt(lam) + ' m', 14, Hd - 30); }
    ctx.fillText('skala: 10 m', Wd - 130, 28);
    requestAnimationFrame(frame);
  })(t0);
}

// ---------- 4. Wahadło ----------
function pendulumWidget(root) {
  let l = 1, g = 9.81, amp = 12;
  const cv = h('canvas', { width: 680, height: 380 });
  const info = h('div', { class: 'mt' });
  root.append(cv, slider('Długość l', 0.1, 2.5, 0.05, l, 'm', (x) => { l = x; upd(); }), slider('Wychylenie', 3, 20, 1, amp, '°', (x) => { amp = x; }),
    h('div', { class: 'mt' }, seg([[9.81, 'Ziemia'], [1.62, 'Księżyc'], [3.71, 'Mars'], [24.8, 'Jowisz']], g, (x) => { g = x; upd(); })), info);
  function upd() { const T = 2 * Math.PI * Math.sqrt(l / g); info.replaceChildren(kv([['T = 2π√(l/g)', fmt(T) + ' s'], ['f = 1/T', fmt(1 / T) + ' Hz'], ['Uwaga', 'Okres nie zależy od masy ani (przy małych wychyleniach) od amplitudy — tylko od l i g.']])); }
  upd();
  const ctx = cv.getContext('2d'); const t0 = performance.now();
  (function frame(now) {
    if (!alive(cv)) return;
    const t = (now - t0) / 1000, T = 2 * Math.PI * Math.sqrt(l / g);
    const th = ((amp * Math.PI) / 180) * Math.cos((2 * Math.PI * t) / T);
    const ox = cv.width / 2, oy = 20, L = 40 + l * 125;
    const bx = ox + L * Math.sin(th), by = oy + L * Math.cos(th);
    ctx.clearRect(0, 0, cv.width, cv.height);
    ctx.strokeStyle = C('--label3'); ctx.setLineDash([6, 6]); ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(ox, oy + L + 30); ctx.stroke(); ctx.setLineDash([]);
    ctx.strokeStyle = C('--label'); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(ox - 60, oy); ctx.lineTo(ox + 60, oy); ctx.stroke();
    ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(bx, by); ctx.stroke();
    ctx.fillStyle = C('--label'); ctx.beginPath(); ctx.arc(bx, by, 18, 0, 7); ctx.fill();
    requestAnimationFrame(frame);
  })(t0);
}

// ---------- 5. v(t) ----------
function vtWidget(root, p) {
  let v0 = p.v0 ?? 0, a = p.a ?? 2, tk = 6;
  const W = 360, H = 220, L = 36, B = 190;
  const svgEl = s('svg', { viewBox: `0 0 ${W} ${H}`, class: 'plot' });
  const info = h('div', { class: 'mt' });
  root.append(svgEl, slider('v₀', 0, 20, 1, v0, 'm/s', (x) => { v0 = x; draw(); }), slider('a', -5, 5, 0.5, a, 'm/s²', (x) => { a = x; draw(); }), slider('czas t', 1, 10, 1, tk, 's', (x) => { tk = x; draw(); }), info);
  function draw() {
    const fg = C('--label'), mut = C('--label2');
    const tStop = a < 0 ? -v0 / a : Infinity;
    const vAt = (t) => (t >= tStop ? 0 : v0 + a * t);
    const sAt = (t) => { const te = Math.min(t, tStop); return v0 * te + (a * te * te) / 2; };
    const vmax = Math.max(1, v0, vAt(tk));
    const X = (t) => L + (t / tk) * (W - L - 12), Y = (v) => B - (v / vmax) * (B - 20);
    const pts = []; for (let i = 0; i <= 60; i++) { const t = (tk * i) / 60; pts.push([X(t), Y(vAt(t))]); }
    const els = [s('path', { d: `M${X(0)},${B} ` + pts.map((q) => `L${q[0]},${q[1]}`).join(' ') + ` L${X(tk)},${B} Z`, fill: fg, opacity: 0.12 }),
      s('path', { d: 'M' + pts.map((q) => q.join(',')).join(' L'), fill: 'none', stroke: fg, 'stroke-width': 2.5 }),
      s('line', { x1: L, y1: B, x2: W - 6, y2: B, stroke: mut }), s('line', { x1: L, y1: B, x2: L, y2: 8, stroke: mut }),
      s('text', { x: W - 10, y: B + 16, 'font-size': 11, fill: mut, 'text-anchor': 'end' }, 't [s]'), s('text', { x: 4, y: 16, 'font-size': 11, fill: mut }, 'v [m/s]')];
    for (let t = 1; t <= tk; t++) els.push(s('line', { x1: X(t), y1: B, x2: X(t), y2: B + 4, stroke: mut }), s('text', { x: X(t), y: B + 16, 'font-size': 10, fill: mut, 'text-anchor': 'middle' }, t));
    svgEl.replaceChildren(...els);
    const per = []; for (let t = 1; t <= tk; t++) per.push(fmt(sAt(t) - sAt(t - 1)));
    info.replaceChildren(kv([
      ['Droga = pole pod wykresem', fmt(sAt(tk)) + ' m'],
      ['v(t) = v₀ + a·t', fmt(vAt(tk)) + ' m/s' + (tStop <= tk ? ` (ciało zatrzymało się po ${fmt(tStop)} s)` : '')],
      ['Prędkość średnia', fmt(sAt(tk) / tk) + ' m/s'],
      ['Drogi w kolejnych sekundach', per.join('; ') + ' m'],
    ]), v0 === 0 && a > 0 ? h('div', { class: 'small muted mt' }, 'Bez prędkości początkowej drogi w kolejnych sekundach mają się jak 1 : 3 : 5 : 7 : … (kolejne liczby nieparzyste).') : '');
  }
  draw();
}

// ---------- 6. Oporniki ----------
function circuitWidget(root) {
  let Rs = '10, 20, 30', mode = 'ser', U = 12;
  const info = h('div', { class: 'mt' });
  root.append(seg([['ser', 'Szeregowo'], ['par', 'Równolegle']], mode, (v) => { mode = v; calc(); }),
    h('div', { class: 'mt' }), h('div', { class: 'small muted' }, 'Opory oporników [Ω], oddzielone przecinkami:'),
    h('input', { class: 'input', value: Rs, oninput: (e) => { Rs = e.target.value; calc(); } }),
    numIn('Napięcie U', U, (v) => { U = v; calc(); }, 'V'), info);
  function calc() {
    const r = Rs.split(/[;,\s]+/).map((x) => parseFloat(x.replace(',', '.'))).filter((x) => x > 0);
    if (!r.length || !(U > 0)) { info.textContent = 'Podaj dodatnie wartości.'; return; }
    const Rz = mode === 'ser' ? r.reduce((a, b) => a + b, 0) : 1 / r.reduce((a, b) => a + 1 / b, 0);
    const I = U / Rz;
    const rows = r.map((R, i) => mode === 'ser' ? [`R${i + 1} = ${fmt(R)} Ω`, `I = ${fmt(I)} A, U = ${fmt(I * R)} V`] : [`R${i + 1} = ${fmt(R)} Ω`, `I = ${fmt(U / R)} A, U = ${fmt(U)} V`]);
    info.replaceChildren(kv([[mode === 'ser' ? 'R_z = R₁ + R₂ + …' : '1/R_z = 1/R₁ + 1/R₂ + …', fmt(Rz) + ' Ω'], ['I = U / R_z', fmt(I) + ' A'], ['P = U · I', fmt(U * I) + ' W'], ...rows]),
      h('div', { class: 'small muted mt' }, mode === 'ser' ? 'Szeregowo: przez każdy opornik płynie ten sam prąd, napięcia się sumują (II prawo Kirchhoffa).' : 'Równolegle: na każdym oporniku to samo napięcie, natężenia się sumują (I prawo Kirchhoffa). Opór zastępczy jest mniejszy od najmniejszego oporu.'));
  }
  calc();
}

// ---------- 7. Bilans cieplny ----------
function heatWidget(root) {
  const cs = [['woda', 4200], ['aluminium', 900], ['żelazo', 450], ['miedź', 385], ['ołów', 130], ['lód (bez topnienia)', 2100]];
  const b1 = { m: 0.2, c: 4200, t: 80 }, b2 = { m: 0.3, c: 4200, t: 20 };
  const info = h('div', { class: 'mt' });
  const body = (b, name) => h('div', { class: 'card pad mt', style: { boxShadow: 'none', background: 'var(--fill3)' } }, h('b', null, name),
    h('select', { class: 'input mt', style: { height: '36px' }, onchange: (e) => { b.c = +e.target.value; calc(); } }, cs.map(([n, v]) => { const o = h('option', { value: v }, `${n} (c = ${v} J/(kg·°C))`); if (v === b.c) o.selected = true; return o; })),
    numIn('masa m', b.m, (v) => { b.m = v; calc(); }, 'kg'), numIn('temperatura', b.t, (v) => { b.t = v; calc(); }, '°C'));
  root.append(body(b1, 'Ciało 1'), body(b2, 'Ciało 2'), info);
  function calc() {
    const Tk = (b1.m * b1.c * b1.t + b2.m * b2.c * b2.t) / (b1.m * b1.c + b2.m * b2.c);
    if (!isFinite(Tk)) { info.textContent = '—'; return; }
    const hot = b1.t >= b2.t ? b1 : b2, cold = hot === b1 ? b2 : b1;
    const Q = hot.m * hot.c * (hot.t - Tk);
    info.replaceChildren(kv([['Q oddane = Q pobrane', 'm₁c₁(t₁ − t_k) = m₂c₂(t_k − t₂)'], ['Temperatura końcowa t_k', fmt(Tk) + ' °C'], ['Przekazane ciepło Q', fmt(Q) + ' J'], ['Założenie', 'brak strat ciepła i brak przemian fazowych']]));
    void cold;
  }
  calc();
}

// ---------- 8. Układ okresowy ----------
function ptableWidget(root, p) {
  let sel = p.z || 6;
  const det = h('div', { class: 'mt' });
  const grid = h('div', { class: 'pt' });
  for (let per = 1; per <= 6; per++) for (let g = 1; g <= 18; g++) {
    const e = EL.find((x) => x.p === per && x.g === g);
    if (per === 6 && g === 3) { grid.appendChild(h('div', { class: 'el m', style: { fontSize: '7px' } }, 'La–Lu')); continue; }
    if (!e) { grid.appendChild(h('div')); continue; }
    grid.appendChild(h('button', { class: 'el' + (e.z === sel ? ' on' : e.t === 'n' ? ' m' : ''), dataset: { z: e.z }, onclick: () => { sel = e.z; haptic('select'); upd(); } }, h('span', null, e.z), h('b', null, e.s)));
  }
  root.append(h('div', { class: 'pt-wrap' }, grid), h('div', { class: 'small muted' }, 'Ciemniejsze tło: niemetale i gazy szlachetne. Dotknij pierwiastka.'), det);
  function upd() {
    grid.querySelectorAll('.el[data-z]').forEach((b) => b.classList.toggle('on', +b.dataset.z === sel));
    const e = EL.find((x) => x.z === sel);
    const pairs = [['Pierwiastek', `${e.n} (${e.s})`], ['Liczba atomowa Z', `${e.z} → ${e.z} protonów, ${e.z} elektronów`], ['Masa atomowa', `${e.m} u`], ['Grupa / okres', `${e.g} / ${e.p}`],
      ['Elektroujemność (Pauling)', e.en ?? '—'], ['Typ', e.t === 'n' ? 'niemetal' : e.t === 'g' ? 'gaz szlachetny' : e.t === 's' ? 'półmetal' : 'metal']];
    if (e.z <= 20) {
      const sh = shells(e.z);
      pairs.push(['Konfiguracja (powłoki)', ['K', 'L', 'M', 'N'].slice(0, sh.length).map((k, i) => `${k}<sup>${sh[i]}</sup>`).join(' ')]);
      pairs.push(['Elektrony walencyjne', e.g <= 2 ? e.g : e.g >= 13 ? (e.z === 2 ? 2 : e.g - 10) : '—']);
    } else if (e.g <= 2 || e.g >= 13) pairs.push(['Elektrony walencyjne', e.g <= 2 ? e.g : e.g - 10]);
    const sh = e.z <= 20 ? shells(e.z) : null;
    det.replaceChildren(kv(pairs), sh ? shellSvg(sh, e.s) : '');
  }
  upd();
}
function shells(z) { const cap = [2, 8, 8, 2]; const out = []; let left = z; for (const c of cap) { if (left <= 0) break; out.push(Math.min(c, left)); left -= Math.min(c, left); } return out; }
function shellSvg(sh, sym) {
  const fg = C('--label');
  const els = [s('circle', { cx: 110, cy: 110, r: 16, fill: fg }), s('text', { x: 110, y: 115, 'text-anchor': 'middle', 'font-size': 13, fill: C('--bg2'), 'font-weight': 700 }, sym)];
  sh.forEach((n, i) => {
    const r = 32 + i * 22;
    els.push(s('circle', { cx: 110, cy: 110, r, fill: 'none', stroke: C('--label3') }));
    for (let k = 0; k < n; k++) { const a = (2 * Math.PI * k) / n - Math.PI / 2; els.push(s('circle', { cx: 110 + r * Math.cos(a), cy: 110 + r * Math.sin(a), r: 4.5, fill: fg })); }
  });
  return h('div', { class: 'shells' }, s('svg', { viewBox: '0 0 220 220', width: 200, height: 200 }, els));
}

// ---------- 9. Masa molowa ----------
function molarWidget(root, p) {
  let f = p.f || 'CuSO4·5H2O', rounded = true;
  const info = h('div', { class: 'mt' });
  root.append(h('input', { class: 'input mono', value: f, autocapitalize: 'off', autocorrect: 'off', spellcheck: 'false', placeholder: 'np. Ca(OH)2, C2H5OH, CuSO4*5H2O', oninput: (e) => { f = e.target.value; calc(); } }),
    h('div', { class: 'mt' }, seg([[true, 'Masy szkolne (całkowite, Cl = 35,5)'], [false, 'Dokładne']], rounded, (v) => { rounded = v; calc(); })), info);
  function calc() {
    try {
      const r = molarMass(f, rounded);
      info.replaceChildren(kv([['Masa molowa M', fmt(r.M) + ' g/mol (masa cząsteczkowa ' + fmt(r.M) + ' u)'],
        ...r.parts.map((x) => [`${x.s}: ${x.n} × ${fmt(x.m)}`, `${fmt(x.n * x.m)} → ${fmt((100 * x.n * x.m) / r.M)}%`]),
        ...(r.water ? [['Woda krystalizacyjna', fmt((100 * r.water) / r.M) + '% masy hydratu']] : [])]));
    } catch (e) { info.replaceChildren(h('div', { class: 'small muted' }, e.message)); }
  }
  calc();
}

// ---------- 10. Stężenia ----------
function concWidget(root, p) {
  let mode = p.mode || 'cp';
  const box = h('div', { class: 'mt' });
  root.append(seg([['cp', 'Cp'], ['cm', 'Cm'], ['conv', 'Cp↔Cm'], ['dil', 'Rozcieńcz.'], ['mix', 'Mieszanie'], ['hyd', 'Hydrat']], mode, (v) => { mode = v; draw(); }), box);
  function form(fields, compute, note) {
    const vals = Object.fromEntries(fields.map((x) => [x[0], x[2]]));
    const out = h('div', { class: 'mt' });
    const run = () => { try { out.replaceChildren(kv(compute(vals))); } catch (e) { out.textContent = e.message; } };
    box.replaceChildren(...fields.map(([k, lab, v, u]) => numIn(lab, v, (x) => { vals[k] = x; run(); }, u)), out, note ? h('div', { class: 'small muted mt' }, note) : '');
    run();
  }
  function draw() {
    if (mode === 'cp') form([['ms', 'masa substancji', 20, 'g'], ['mw', 'masa wody', 180, 'g']], (v) => [['m roztworu', fmt(v.ms + v.mw) + ' g'], ['Cp = ms/mr · 100%', fmt((100 * v.ms) / (v.ms + v.mw)) + '%']]);
    if (mode === 'cm') form([['m', 'masa substancji', 4, 'g'], ['M', 'masa molowa', 40, 'g/mol'], ['V', 'objętość roztworu', 0.25, 'dm³']], (v) => [['n = m/M', fmt(v.m / v.M) + ' mol'], ['Cm = n/V', fmt(v.m / v.M / v.V) + ' mol/dm³']], 'Objętość zawsze w dm³ (1 dm³ = 1000 cm³).');
    if (mode === 'conv') form([['cp', 'Cp', 10, '%'], ['d', 'gęstość d', 1.07, 'g/cm³'], ['M', 'masa molowa', 98, 'g/mol']], (v) => [['Cm = Cp · d · 1000 / (100% · M)', fmt((v.cp * v.d * 1000) / (100 * v.M)) + ' mol/dm³'], ['odwrotnie: Cp = Cm · M · 100% / (1000 · d)', '—']], 'Wzór wyprowadzisz biorąc 1 dm³ roztworu: masa roztworu = 1000·d [g], masa substancji = Cp·masa roztworu, n = m/M.');
    if (mode === 'dil') form([['c1', 'C₁', 2, 'mol/dm³'], ['v1', 'V₁', 0.1, 'dm³'], ['c2', 'C₂ (docelowe)', 0.5, 'mol/dm³']], (v) => [['V₂ = C₁V₁/C₂', fmt((v.c1 * v.v1) / v.c2) + ' dm³'], ['dolać wody', fmt((v.c1 * v.v1) / v.c2 - v.v1) + ' dm³']], 'Przy rozcieńczaniu liczba moli substancji się nie zmienia: C₁V₁ = C₂V₂ (dla Cp: m₁·Cp₁ = m₂·Cp₂).');
    if (mode === 'mix') form([['m1', 'm₁ roztworu', 200, 'g'], ['c1', 'Cp₁', 10, '%'], ['m2', 'm₂ roztworu', 300, 'g'], ['c2', 'Cp₂', 30, '%']], (v) => [['Cp = (m₁Cp₁ + m₂Cp₂)/(m₁ + m₂)', fmt((v.m1 * v.c1 + v.m2 * v.c2) / (v.m1 + v.m2)) + '%'], ['masa substancji', fmt((v.m1 * v.c1 + v.m2 * v.c2) / 100) + ' g']]);
    if (mode === 'hyd') form([['mh', 'masa hydratu', 25, 'g'], ['Mh', 'M hydratu', 250, 'g/mol'], ['Ms', 'M soli bezwodnej', 160, 'g/mol'], ['mw', 'masa wody', 175, 'g']], (v) => {
      const ms = (v.mh * v.Ms) / v.Mh; return [['masa soli bezwodnej = m_h·M_s/M_h', fmt(ms) + ' g'], ['masa roztworu', fmt(v.mh + v.mw) + ' g'], ['Cp', fmt((100 * ms) / (v.mh + v.mw)) + '%']];
    }, 'Woda krystalizacyjna przechodzi do roztworu jako rozpuszczalnik — do Cp liczymy tylko sól bezwodną.');
  }
  draw();
}

// ---------- 11. Szeregi homologiczne ----------
const PRE = ['met', 'et', 'prop', 'but', 'pent', 'heks', 'hept', 'okt', 'non', 'dek'];
const BP = [-161.5, -88.6, -42.1, -0.5, 36.1, 68.7, 98.4, 125.7, 150.8, 174.1];
function homologWidget(root, p) {
  let ser = p.s || 'alkan', n = p.n || 4;
  const out = h('div', { class: 'mt' });
  const sl = slider('Liczba atomów C', 1, 10, 1, n, '', (v) => { n = v; calc(); });
  root.append(seg([['alkan', 'Alkany'], ['alken', 'Alkeny'], ['alkin', 'Alkiny'], ['ol', 'Alkohole'], ['kw', 'Kwasy']], ser, (v) => { ser = v; calc(); }), sl, out);
  const sub = (t) => t.replace(/(\d+)/g, '<sub>$1</sub>');
  function chain(n, first, last, mid = 'CH2') { if (n === 1) return first; const parts = [first]; for (let i = 2; i < n; i++) parts.push(mid); parts.push(last); return parts.join('–'); }
  function calc() {
    let N = n;
    if ((ser === 'alken' || ser === 'alkin') && N < 2) { N = 2; sl.set(2); n = 2; }
    let name, formula, semi, general, M;
    const p0 = PRE[N - 1];
    if (ser === 'alkan') { name = p0 + 'an'; formula = `C${N}H${2 * N + 2}`; semi = N === 1 ? 'CH4' : chain(N, 'CH3', 'CH3'); general = 'C<sub>n</sub>H<sub>2n+2</sub>'; M = 12 * N + 2 * N + 2; }
    if (ser === 'alken') { name = N === 2 ? 'eten (etylen)' : N === 3 ? 'propen' : PRE[N - 1] + '-1-en'; formula = `C${N}H${2 * N}`; general = 'C<sub>n</sub>H<sub>2n</sub>'; M = 14 * N; }
    if (ser === 'alkin') { name = N === 2 ? 'etyn (acetylen)' : N === 3 ? 'propyn' : PRE[N - 1] + '-1-yn'; formula = `C${N}H${2 * N - 2}`; semi = N === 2 ? 'CH≡CH' : 'CH≡C–' + (N - 2 === 1 ? 'CH3' : chain(N - 2, 'CH2', 'CH3')); general = 'C<sub>n</sub>H<sub>2n−2</sub>'; M = 14 * N - 2; }
    if (ser === 'ol') { name = N <= 2 ? p0 + 'anol' : p0 + 'an-1-ol'; formula = `C${N}H${2 * N + 1}OH`; semi = N === 1 ? 'CH3–OH' : chain(N, 'CH3', 'CH2') + '–OH'; general = 'C<sub>n</sub>H<sub>2n+1</sub>OH'; M = 14 * N + 18; }
    if (ser === 'kw') { const trad = { 1: ' (mrówkowy)', 2: ' (octowy)', 4: ' (masłowy)' }; name = 'kwas ' + p0 + 'anowy' + (trad[N] || ''); formula = N === 1 ? 'HCOOH' : `C${N - 1}H${2 * N - 1}COOH`; semi = N === 1 ? 'H–COOH' : (N === 2 ? 'CH3' : chain(N - 1, 'CH3', 'CH2')) + '–COOH'; general = 'C<sub>n</sub>H<sub>2n+1</sub>COOH'; M = 14 * N + 32; }
    if (ser === 'alken' && N >= 2) semi = N === 2 ? 'CH2=CH2' : N === 3 ? 'CH2=CH–CH3' : 'CH2=CH–' + chain(N - 2, 'CH2', 'CH3');
    const rows = [['Nazwa', name], ['Wzór sumaryczny', sub(formula.replace(/C1(?!\d)/g, 'C').replace(/H1(?!\d)/g, 'H'))], ['Wzór półstrukturalny', sub(semi)], ['Wzór ogólny szeregu', general], ['Masa cząsteczkowa', M + ' u (C = 12, H = 1, O = 16)']];
    if (ser === 'alkan') rows.push(['Temp. wrzenia (n-alkan)', fmt(BP[N - 1]) + ' °C'], ['Stan w 20–25 °C', BP[N - 1] < 20 ? 'gaz' : 'ciecz']);
    out.replaceChildren(kv(rows), h('div', { class: 'small muted mt' }, 'Kolejne homologi różnią się o grupę CH₂ (14 u). Wraz z długością łańcucha rośnie temperatura wrzenia i topnienia, a maleje rozpuszczalność w wodzie (alkohole, kwasy).'));
  }
  calc();
}

// ---------- 12. Szereg aktywności ----------
const ACT = ['K', 'Ca', 'Na', 'Mg', 'Al', 'Mn', 'Zn', 'Cr', 'Fe', 'Ni', 'Sn', 'Pb', 'H', 'Cu', 'Hg', 'Ag', 'Pt', 'Au'];
function activityWidget(root) {
  let m = 'Zn', with_ = 'H';
  const out = h('div', { class: 'mt' });
  const row = h('div', { class: 'pills', style: { margin: '6px 0' } });
  const pick = (val, on) => h('select', { class: 'input', style: { height: '36px' }, onchange: (e) => on(e.target.value) }, ACT.filter((x) => x !== 'H' || on === setW).map((x) => { const o = h('option', { value: x }, x === 'H' ? 'kwas (H⁺), np. HCl' : x); if (x === val) o.selected = true; return o; }));
  const setM = (v) => { m = v; calc(); }; const setW = (v) => { with_ = v; calc(); };
  root.append(row, h('div', { class: 'row' }, h('div', null, h('div', { class: 'small muted' }, 'Metal'), pick(m, setM)), h('div', null, h('div', { class: 'small muted' }, 'Z czym? (kwas lub sól metalu)'), pick(with_, setW))), out);
  function calc() {
    row.replaceChildren(...ACT.map((x) => h('span', { class: 'pill' + (x === m || x === with_ ? ' dark' : '') }, x)));
    const im = ACT.indexOf(m), iw = ACT.indexOf(with_);
    let txt;
    if (m === with_) txt = 'Wybierz różne pierwiastki.';
    else if (im < iw) txt = with_ === 'H' ? `${m} stoi przed wodorem → wypiera wodór z kwasu (np. HCl): powstaje sól i H₂.` : `${m} jest aktywniejszy od ${with_} → wypiera ${with_} z roztworu jego soli.`;
    else txt = with_ === 'H' ? `${m} stoi za wodorem → nie wypiera wodoru z kwasu solnego (reakcja nie zachodzi).` : `${m} jest mniej aktywny od ${with_} → reakcja nie zachodzi.`;
    const extra = ['K', 'Ca', 'Na'].includes(m) && with_ !== 'H' ? ' Uwaga: K, Ca i Na w roztworze wodnym reagują najpierw z wodą (powstaje wodorotlenek i H₂), więc nie wydzielają metalu z soli.' : '';
    out.replaceChildren(h('div', { class: 'card pad', style: { boxShadow: 'none', background: 'var(--fill3)' } }, h('b', null, im < iw && m !== with_ ? 'Reakcja zachodzi' : 'Reakcja nie zachodzi'), h('p', { class: 'small', style: { marginBottom: 0 } }, txt + extra)));
  }
  calc();
}

// ---------- 13. Punnett ----------
function punnettWidget(root, p) {
  let mode = p.mode || 'auto', A = p.a || 'AaBb', B = p.b || 'AaBb';
  const out = h('div', { class: 'mt' });
  const inA = h('input', { class: 'input mono', value: A, autocapitalize: 'off', autocorrect: 'off', oninput: (e) => { A = e.target.value.trim(); calc(); } });
  const inB = h('input', { class: 'input mono', value: B, autocapitalize: 'off', autocorrect: 'off', oninput: (e) => { B = e.target.value.trim(); calc(); } });
  const hint = h('div', { class: 'small muted mt' });
  root.append(seg([['auto', 'Autosomalne'], ['x', 'Sprzężone z X'], ['abo', 'Grupy krwi']], mode, (v) => {
    mode = v; const d = { auto: ['AaBb', 'AaBb'], x: ['XDXd', 'XDY'], abo: ['IAi', 'IBi'] }[v]; A = d[0]; B = d[1]; inA.value = A; inB.value = B; calc();
  }), h('div', { class: 'row mt' }, h('div', null, h('div', { class: 'small muted' }, 'Rodzic 1'), inA), h('div', null, h('div', { class: 'small muted' }, 'Rodzic 2'), inB)), hint, out);
  function genes(g) {
    if (mode === 'auto') { if (!/^([a-zA-Z])\1?$|^(([A-Za-z]{2})+)$/.test(g) || g.length % 2) throw new Error('Wpisz pary alleli, np. Aa lub AaBb.'); const out2 = []; for (let i = 0; i < g.length; i += 2) { if (g[i].toLowerCase() !== g[i + 1].toLowerCase()) throw new Error('Para alleli musi dotyczyć jednego genu (np. Aa, nie Ab).'); out2.push([g[i], g[i + 1]]); } return out2; }
    if (mode === 'x') { const m = g.match(/^X([A-Za-z])(?:X([A-Za-z])|Y)$/); if (!m) throw new Error('Wpisz np. XDXd (kobieta) lub XDY (mężczyzna).'); return [[`X${m[1]}`, m[2] ? `X${m[2]}` : 'Y']]; }
    const m = g.match(/^(IA|IB|i)(IA|IB|i)$/); if (!m) throw new Error('Wpisz np. IAi, IBIB, IAIB, ii.'); return [[m[1], m[2]]];
  }
  function gametes(gs) { let res = ['']; for (const [x, y] of gs) { const next = []; for (const r of res) for (const a of new Set([x, y])) next.push(r + (r ? '|' : '') + a); res = next; } return res.map((r) => r.split('|')); }
  function combine(g1, g2) { return g1.map((a, i) => { const b = g2[i]; return [a, b].sort((p1, p2) => sortKey(p1) - sortKey(p2)); }); }
  function sortKey(a) { if (a === 'Y') return 9; if (a.startsWith('X')) return a[1] === a[1].toUpperCase() ? 0 : 1; if (a === 'IA') return 0; if (a === 'IB') return 1; if (a === 'i') return 2; return a === a.toUpperCase() ? 0 : 1; }
  function pheno(geno) {
    if (mode === 'auto') return geno.map(([a, b]) => (a === a.toUpperCase() || b === b.toUpperCase() ? 'cecha ' + a.toUpperCase() : 'cecha ' + a.toLowerCase())).join(', ');
    if (mode === 'x') { const [a, b] = geno[0]; const sex = b === 'Y' ? 'syn' : 'córka'; const dom = a[1] === a[1].toUpperCase() || (b !== 'Y' && b[1] === b[1].toUpperCase()); const carrier = b !== 'Y' && dom && (a[1] !== a[1].toUpperCase() || b[1] !== b[1].toUpperCase()); return `${sex}: ${dom ? (carrier ? 'zdrowa nosicielka' : 'zdrow' + (sex === 'syn' ? 'y' : 'a')) : 'chor' + (sex === 'syn' ? 'y' : 'a')}`; }
    const [a, b] = geno[0]; const s2 = new Set([a, b]); return 'grupa ' + (s2.has('IA') && s2.has('IB') ? 'AB' : s2.has('IA') ? 'A' : s2.has('IB') ? 'B' : '0');
  }
  const show = (g) => g.map((x) => x.join('')).join('').replace(/X([A-Za-z])/g, 'X<sup>$1</sup>').replace(/I(A|B)/g, 'I<sup>$1</sup>');
  function calc() {
    try {
      const g1 = genes(A), g2 = genes(B);
      if (g1.length !== g2.length) throw new Error('Obaj rodzice muszą mieć tyle samo genów.');
      const G1 = gametes(g1), G2 = gametes(g2);
      const cnt = {}, ph = {};
      const tbl = h('table', { class: 'punnett' }, h('tr', null, h('th', null, '♀ \\ ♂'), G2.map((g) => h('th', { html: show([g]) }))),
        G1.map((a) => h('tr', null, h('th', { html: show([a]) }), G2.map((b) => {
          const geno = combine(a, b); const key = show(geno); cnt[key] = (cnt[key] || 0) + 1; const pp = pheno(geno); ph[pp] = (ph[pp] || 0) + 1;
          return h('td', { html: key });
        }))));
      const tot = G1.length * G2.length;
      const fr = (n) => `${n}/${tot} = ${fmt((100 * n) / tot)}%`;
      hint.textContent = mode === 'auto' ? 'Wielka litera — allel dominujący. Zakładamy dziedziczenie niezależne (II prawo Mendla).' : mode === 'x' ? 'Allel recesywny (np. d — daltonizm, h — hemofilia) leży na chromosomie X; Y go nie ma.' : 'Allele Iᴬ i Iᴮ są kodominujące, oba dominują nad i.';
      out.replaceChildren(h('div', { style: { overflowX: 'auto' } }, tbl), kv([['Genotypy', Object.entries(cnt).map(([k, v]) => `${k}: ${fr(v)}`).join('<br>')], ['Fenotypy', Object.entries(ph).map(([k, v]) => `${k}: ${fr(v)}`).join('<br>')]]));
    } catch (e) { out.replaceChildren(h('div', { class: 'small muted' }, e.message)); }
  }
  calc();
}

// ---------- 14. Kod genetyczny ----------
function codonWidget(root, p) {
  let kind = p.kind || 'template', seq = p.seq || 'TACGGATTCACT';
  const out = h('div', { class: 'mt' });
  const inp = h('input', { class: 'input mono', value: seq, autocapitalize: 'characters', autocorrect: 'off', spellcheck: 'false', oninput: (e) => { seq = e.target.value; calc(); } });
  root.append(seg([['template', 'DNA matrycowa'], ['coding', 'DNA kodująca'], ['mrna', 'mRNA']], kind, (v) => { kind = v; calc(); }), h('div', { class: 'mt' }), inp, out, h('details', { class: 'mt' }, h('summary', { class: 'small', style: { fontWeight: 600 } }, 'Tabela kodu genetycznego (kodony mRNA)'), codeTable()));
  const comp = { A: 'U', T: 'A', G: 'C', C: 'G' };
  function calc() {
    const clean = seq.toUpperCase().replace(/[^ACGTU]/g, '');
    if (!clean) { out.textContent = 'Wpisz sekwencję.'; return; }
    let mrna;
    if (kind === 'template') { if (/U/.test(clean)) { out.textContent = 'DNA nie zawiera uracylu (U).'; return; } mrna = [...clean].map((c) => comp[c]).join(''); }
    else if (kind === 'coding') { if (/U/.test(clean)) { out.textContent = 'DNA nie zawiera uracylu (U).'; return; } mrna = clean.replace(/T/g, 'U'); }
    else { if (/T/.test(clean)) { out.textContent = 'mRNA nie zawiera tyminy (T).'; return; } mrna = clean; }
    const codons = mrna.match(/.{1,3}/g) || [];
    const aas = []; let stop = false;
    for (const c of codons) { if (c.length < 3 || stop) break; const a = CODE[c]; if (a === 'STOP') { aas.push('STOP'); stop = true; } else aas.push(a); }
    const tRNA = codons.filter((c) => c.length === 3).map((c) => [...c].map((x) => ({ A: 'U', U: 'A', G: 'C', C: 'G' })[x]).join(''));
    out.replaceChildren(kv([
      ['mRNA (5′→3′)', codons.join(' ')],
      ['Antykodony tRNA', tRNA.join(' ')],
      ['Białko', aas.map((a) => a === 'STOP' ? '<b>STOP</b>' : `${a}`).join('–')],
      ['Nazwy', aas.filter((a) => a !== 'STOP').map((a) => AA[a]).join(', ') || '—'],
    ]), h('div', { class: 'small muted mt' }, kind === 'template' ? 'mRNA jest komplementarne do nici matrycowej (A→U, T→A, G→C, C→G).' : kind === 'coding' ? 'mRNA ma sekwencję nici kodującej, tylko T zastępuje U.' : 'Czytamy kodon po kodonie (trójkami), bez przerw i nakładania.'));
  }
  calc();
}
function codeTable() {
  const B = ['U', 'C', 'A', 'G'];
  return h('table', { class: 'gtab mt' }, h('tr', null, h('th', null, '1↓ 2→'), B.map((b) => h('th', null, b)), h('th', null, '3')),
    B.map((a) => B.map((c, ci) => h('tr', null, ci === 0 ? h('th', { rowspan: 4 }, a) : null, B.map((b) => h('td', null, `${a}${b}${c} ${CODE[a + b + c] === 'STOP' ? 'Stop' : CODE[a + b + c]}`)), h('th', null, c)))).flat());
}

// ---------- 15. Hardy–Weinberg ----------
function hwWidget(root) {
  let mode = 'q2', val = '1/2500', N = 10000;
  const out = h('div', { class: 'mt' });
  root.append(seg([['q2', 'q² (fenotyp recesywny)'], ['q', 'q'], ['p', 'p']], mode, (v) => { mode = v; calc(); }), h('div', { class: 'mt' }),
    h('input', { class: 'input', value: val, placeholder: 'np. 0,04 lub 4% lub 1/2500', oninput: (e) => { val = e.target.value; calc(); } }), numIn('Liczebność', N, (v) => { N = v; calc(); }, 'osobn.'), out);
  function parse(t) { t = t.trim().replace(',', '.'); if (t.endsWith('%')) return parseFloat(t) / 100; if (t.includes('/')) { const [a, b] = t.split('/'); return +a / +b; } return parseFloat(t); }
  function calc() {
    let x = parse(val);
    if (!(x >= 0 && x <= 1)) { out.textContent = 'Podaj częstość z przedziału 0–1 (albo %, albo ułamek).'; return; }
    const q = mode === 'q2' ? Math.sqrt(x) : mode === 'q' ? x : 1 - x; const pp = 1 - q;
    const row = (lab, f) => [lab, `${fmtSig(f, 4)} (${fmt(100 * f)}%) → ${fmt(f * N)} osobn.`];
    out.replaceChildren(kv([['q (allel recesywny)', fmtSig(q, 4)], ['p (allel dominujący)', fmtSig(pp, 4)], row('p² — homozygoty dominujące', pp * pp), row('2pq — heterozygoty (nosiciele)', 2 * pp * q), row('q² — homozygoty recesywne', q * q)]),
      h('div', { class: 'small muted mt' }, 'p + q = 1, p² + 2pq + q² = 1. Prawo działa dla dużej populacji z losowym kojarzeniem, bez mutacji, migracji i doboru.'));
  }
  calc();
}

// ---------- 16. Pole wielokąta ----------
function shoelaceWidget(root, p) {
  let txt = p.pts || '(-3,1) (4,-2) (5,4) (0,6)';
  const svgEl = s('svg', { viewBox: '-11 -11 22 22', class: 'plot', style: 'max-width:340px;margin:0 auto' });
  const out = h('div', { class: 'mt' });
  root.append(h('input', { class: 'input mono', value: txt, oninput: (e) => { txt = e.target.value; calc(); } }), h('div', { class: 'small muted mt' }, 'Wierzchołki po kolei (zgodnie lub przeciwnie do ruchu wskazówek zegara).'), h('div', { class: 'mt' }), svgEl, out);
  function calc() {
    const pts = [...txt.matchAll(/\(\s*(-?\d+(?:[.,]\d+)?)\s*[;,]\s*(-?\d+(?:[.,]\d+)?)\s*\)/g)].map((m) => [parseFloat(m[1].replace(',', '.')), parseFloat(m[2].replace(',', '.'))]);
    const fg = C('--label'), mut = C('--label3');
    const els = [];
    for (let i = -10; i <= 10; i++) { els.push(s('line', { x1: i, y1: -10, x2: i, y2: 10, stroke: mut, 'stroke-width': i === 0 ? 0.12 : 0.04 })); els.push(s('line', { x1: -10, y1: i, x2: 10, y2: i, stroke: mut, 'stroke-width': i === 0 ? 0.12 : 0.04 })); }
    if (pts.length >= 3) {
      els.push(s('polygon', { points: pts.map(([x, y]) => `${x},${-y}`).join(' '), fill: fg, 'fill-opacity': 0.14, stroke: fg, 'stroke-width': 0.18 }));
      pts.forEach(([x, y], i) => { els.push(s('circle', { cx: x, cy: -y, r: 0.3, fill: fg })); els.push(s('text', { x: x + 0.4, y: -y - 0.4, 'font-size': 1.1, fill: fg }, String.fromCharCode(65 + i))); });
      let sum = 0; for (let i = 0; i < pts.length; i++) { const [x1, y1] = pts[i], [x2, y2] = pts[(i + 1) % pts.length]; sum += x1 * y2 - x2 * y1; }
      const xs = pts.map((q) => q[0]), ys = pts.map((q) => q[1]);
      const box = (Math.max(...xs) - Math.min(...xs)) * (Math.max(...ys) - Math.min(...ys));
      out.replaceChildren(kv([['Pole', fmt(Math.abs(sum) / 2) + ' j²'], ['Prostokąt opisany', fmt(box) + ' j² (pole wielokąta = prostokąt − trójkąty „wokół”)'], ['Wzór (sznurowadłowy)', '½·|x₁y₂ − x₂y₁ + x₂y₃ − x₃y₂ + …|']]));
    } else out.textContent = 'Podaj co najmniej 3 punkty w nawiasach, np. (1,2) (4,6) (5,1).';
    svgEl.replaceChildren(...els);
  }
  calc();
}

// ---------- 17. Trójkąty specjalne ----------
function specialWidget(root) {
  let type = '30', which = 'a', val = 4;
  const out = h('div', { class: 'mt' });
  const svgEl = s('svg', { viewBox: '0 0 300 170', class: 'plot' });
  const whichSeg = h('div');
  root.append(seg([['30', '30°–60°–90°'], ['45', '45°–45°–90°']], type, (v) => { type = v; which = 'a'; drawSeg(); calc(); }), h('div', { class: 'mt' }), svgEl, whichSeg, numIn('Długość', val, (v) => { val = v; calc(); }), out);
  function drawSeg() { whichSeg.replaceChildren(h('div', { class: 'mt' }), seg(type === '30' ? [['a', 'krótsza przyprostokątna a'], ['b', 'dłuższa b'], ['c', 'przeciwprostokątna c']] : [['a', 'przyprostokątna a'], ['c', 'przeciwprostokątna c']], which, (v) => { which = v; calc(); })); }
  drawSeg();
  const r3 = Math.sqrt(3), r2 = Math.SQRT2;
  function calc() {
    const fg = C('--label');
    let a;
    if (type === '30') a = which === 'a' ? val : which === 'b' ? val / r3 : val / 2; else a = which === 'a' ? val : val / r2;
    const pts = type === '30' ? [[30, 150], [30 + 220, 150], [30, 150 - 127]] : [[60, 150], [60 + 135, 150], [60, 15]];
    svgEl.replaceChildren(s('polygon', { points: pts.map((q) => q.join(',')).join(' '), fill: fg, 'fill-opacity': 0.08, stroke: fg, 'stroke-width': 2 }), s('rect', { x: pts[0][0], y: 140, width: 10, height: 10, fill: 'none', stroke: fg }),
      s('text', { x: pts[0][0] - 22, y: 95, 'font-size': 13, fill: fg }, type === '30' ? 'a' : 'a'), s('text', { x: (pts[0][0] + pts[1][0]) / 2, y: 166, 'font-size': 13, fill: fg }, type === '30' ? 'a√3' : 'a'), s('text', { x: (pts[1][0] + pts[2][0]) / 2 + 8, y: 80, 'font-size': 13, fill: fg }, type === '30' ? '2a' : 'a√2'),
      s('text', { x: pts[1][0] - 36, y: 144, 'font-size': 12, fill: fg }, type === '30' ? '30°' : '45°'), s('text', { x: pts[2][0] + 6, y: pts[2][1] + 26, 'font-size': 12, fill: fg }, type === '30' ? '60°' : '45°'));
    const rows = type === '30' ? [['krótsza przyprostokątna a (naprzeciw 30°)', fmt(a)], ['dłuższa przyprostokątna a√3 (naprzeciw 60°)', fmt(a * r3)], ['przeciwprostokątna 2a', fmt(2 * a)], ['pole = a²√3/2', fmt((a * a * r3) / 2)]]
      : [['przyprostokątne a', fmt(a)], ['przeciwprostokątna (przekątna kwadratu) a√2', fmt(a * r2)], ['pole = a²/2', fmt((a * a) / 2)]];
    out.replaceChildren(kv(rows), h('div', { class: 'small muted mt' }, type === '30' ? 'Trójkąt 30°–60°–90° to połowa trójkąta równobocznego o boku 2a; wysokość trójkąta równobocznego o boku x to x√3/2.' : 'Trójkąt 45°–45°–90° to połowa kwadratu; przekątna kwadratu o boku a ma długość a√2.'));
  }
  calc();
}
