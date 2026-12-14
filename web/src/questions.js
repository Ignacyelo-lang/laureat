// Renderowanie i ocenianie zadań wszystkich typów
import { h, icon, haptic, shuffle, html } from './ui.js';
import { recordAnswer, state, save, logActivity } from './store.js';

export const TYPE_LABEL = { single: 'jednokrotny wybór', multi: 'wielokrotny wybór', tf: 'prawda / fałsz', match: 'dopasowanie', order: 'kolejność', fill: 'uzupełnij', num: 'obliczenia', text: 'krótka odpowiedź', open: 'otwarte' };
const LETTERS = 'ABCDEFGHIJ';
const normTxt = (t) => String(t).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/ł/g, 'l').replace(/[\s.,;:!?()"'„”\-–—]+/g, ' ').trim();

export function parseNum(s) {
  if (s == null) return NaN;
  let t = String(s).trim().replace(/\s/g, '').replace(',', '.').replace(/[−–]/g, '-');
  t = t.replace(/[·x×]10\^?(-?\d+)$/i, 'e$1');
  if (/^-?\d+\/\d+$/.test(t)) { const [a, b] = t.split('/'); return +a / +b; }
  return parseFloat(t);
}
export function newAnswer(q) {
  switch (q.t) {
    case 'single': return { v: null };
    case 'multi': return { v: [] };
    case 'tf': return { v: q.o.map(() => null) };
    case 'match': return { v: q.l.map(() => null) };
    case 'order': return { v: shuffleNotIdentity(q.o.map((_, i) => i)) };
    case 'fill': return { v: q.blanks.map(() => null) };
    case 'num': case 'text': return { v: '' };
    case 'open': return { v: '', crit: q.crit.map(() => false), graded: false };
  }
  return { v: null };
}
function shuffleNotIdentity(a) { if (a.length < 2) return a; let s; do { s = shuffle(a); } while (s.every((x, i) => x === i)); return s; }

export function isAnswered(q, a) {
  switch (q.t) {
    case 'single': return a.v != null;
    case 'multi': return a.v.length > 0;
    case 'tf': case 'match': case 'fill': return a.v.some((x) => x != null);
    case 'order': return !!a.touched;
    case 'num': case 'text': return String(a.v).trim() !== '';
    case 'open': return String(a.v).trim() !== '' || !!a.graded;
  }
  return false;
}
const partial = (good, n, pts) => (good === n ? pts : Math.floor((pts * good) / n));
export function score(q, a) {
  const P = q.p;
  switch (q.t) {
    case 'single': return a.v === q.a ? P : 0;
    case 'multi': { const s = new Set(a.v); return s.size === q.a.length && q.a.every((i) => s.has(i)) ? P : 0; }
    case 'tf': return partial(q.a.filter((x, i) => a.v[i] === x).length, q.a.length, P);
    case 'match': return partial(q.a.filter((x, i) => a.v[i] === x).length, q.a.length, P);
    case 'fill': return partial(q.blanks.filter((b, i) => a.v[i] === b.a).length, q.blanks.length, P);
    case 'order': return a.v.every((x, i) => x === i) ? P : 0;
    case 'num': {
      const x = parseNum(a.v); if (!isFinite(x)) return 0;
      const tol = q.tol?.abs ?? (q.tol?.rel != null ? Math.abs(q.a) * q.tol.rel : Math.max(Math.abs(q.a) * 0.01, 1e-9));
      return Math.abs(x - q.a) <= tol + 1e-12 ? P : 0;
    }
    case 'text': return q.a.some((t) => normTxt(t) === normTxt(a.v)) ? P : 0;
    case 'open': return q.crit.reduce((s, c, i) => s + (a.crit[i] ? c.p : 0), 0);
  }
  return 0;
}
const fmt = (x) => (Math.round(x * 1000) / 1000).toString().replace('.', ',');

/**
 * Widok zadania.
 * opts.mode: 'practice' (sprawdzanie od razu) | 'exam' (bez sprawdzania) | 'review' (pokaż ocenę)
 */
export function questionView(q, opts = {}) {
  const mode = opts.mode || 'practice';
  const a = opts.answer || newAnswer(q);
  let revealed = mode === 'review';
  const root = h('div', { class: 'q' });
  const order = (q.t === 'single' || q.t === 'multi') && !q.k ? (a.order ||= shuffle(q.o.map((_, i) => i))) : null;

  function header() {
    return h('div', { class: 'qh' },
      opts.number != null ? h('span', null, 'Zadanie ' + opts.number) : h('span', null, TYPE_LABEL[q.t]),
      h('span', { class: 'sp' }),
      h('span', null, '●'.repeat(q.d || 2) + '○'.repeat(3 - (q.d || 2))),
      h('span', null, (q.p + ' pkt').replace('.', ',')));
  }
  function draw() {
    root.innerHTML = '';
    root.appendChild(header());
    const stem = h('div', { class: 'qs', html: q.stem });
    root.appendChild(stem);
    const lock = revealed || opts.locked;
    const t = q.t;
    if (t === 'single' || t === 'multi') {
      const box = h('div', { class: 'opts' });
      (order || q.o.map((_, i) => i)).forEach((oi, pos) => {
        const sel = t === 'single' ? a.v === oi : a.v.includes(oi);
        const correct = t === 'single' ? q.a === oi : q.a.includes(oi);
        let cls = 'opt' + (t === 'multi' ? ' multi' : '');
        if (revealed) cls += correct ? ' ok' : sel ? ' bad' : '';
        else if (sel) cls += ' sel';
        box.appendChild(h('button', {
          class: cls, disabled: lock ? true : null,
          onclick: () => {
            if (t === 'single') a.v = oi; else a.v = a.v.includes(oi) ? a.v.filter((x) => x !== oi) : [...a.v, oi];
            haptic('select'); changed(); draw();
          },
        }, h('span', { class: 'k' }, revealed && correct ? icon('check') : LETTERS[pos]), h('span', { class: 'ot', html: q.o[oi] })));
      });
      root.appendChild(box);
    }
    if (t === 'tf') {
      const box = h('div', { class: 'opts' });
      q.o.forEach((st, i) => {
        const mk = (val, lab) => {
          let cls = '';
          if (revealed) { if (q.a[i] === val) cls = 'ok'; else if (a.v[i] === val) cls = 'bad'; }
          else if (a.v[i] === val) cls = 'sel';
          return h('button', { class: cls, disabled: lock ? true : null, onclick: () => { a.v[i] = val; haptic('select'); changed(); draw(); } }, lab);
        };
        box.appendChild(h('div', { class: 'tfrow' }, h('div', { class: 'st', html: st }), h('div', { class: 'tfb' }, mk(true, 'P'), mk(false, 'F'))));
      });
      root.appendChild(box);
    }
    if (t === 'match') {
      const box = h('div', { class: 'opts' });
      q.l.forEach((lt, i) => {
        const sel = h('select', { class: 'input', disabled: lock ? true : null, onchange: (e) => { a.v[i] = e.target.value === '' ? null : +e.target.value; changed(); } },
          h('option', { value: '' }, '— wybierz —'),
          q.r.map((rt, j) => { const o = h('option', { value: j }, stripHtml(rt)); if (a.v[i] === j) o.selected = true; return o; }));
        const row = h('div', { class: 'mrow' }, h('div', { class: 'ml', html: lt }), sel);
        if (revealed) {
          const ok = a.v[i] === q.a[i];
          row.appendChild(h('div', { class: 'small' }, ok ? h('b', null, '✓ dobrze') : h('span', null, '✕ poprawnie: ', h('b', { html: q.r[q.a[i]] }))));
        }
        box.appendChild(row);
      });
      root.appendChild(box);
    }
    if (t === 'order') {
      const box = h('div', { class: 'ordl' });
      a.v.forEach((oi, pos) => {
        const ok = revealed && oi === pos;
        const move = (d) => { const j = pos + d; if (j < 0 || j >= a.v.length) return; [a.v[pos], a.v[j]] = [a.v[j], a.v[pos]]; a.touched = true; haptic('select'); changed(); draw(); };
        box.appendChild(h('div', { class: 'orditem' + (revealed ? (ok ? ' ok' : ' bad') : '') },
          h('span', { class: 'n' }, pos + 1), h('span', { html: q.o[oi] }),
          lock ? null : h('span', { class: 'mv' }, h('button', { onclick: () => move(-1), 'aria-label': 'W górę' }, '↑'), h('button', { onclick: () => move(1), 'aria-label': 'W dół' }, '↓'))));
      });
      root.appendChild(box);
      if (revealed && !a.v.every((x, i) => x === i)) root.appendChild(h('div', { class: 'exp' }, h('div', { class: 'bt' }, 'Poprawna kolejność'), h('ol', null, q.o.map((o) => h('li', { html: o })))));
    }
    if (t === 'fill') {
      stem.querySelectorAll('.blank').forEach((span) => {
        const i = +span.dataset.i; const b = q.blanks[i];
        const sel = h('select', { disabled: lock ? true : null, onchange: (e) => { a.v[i] = e.target.value === '' ? null : +e.target.value; changed(); } },
          h('option', { value: '' }, '…'), b.o.map((o, j) => { const op = h('option', { value: j }, stripHtml(o)); if (a.v[i] === j) op.selected = true; return op; }));
        span.innerHTML = ''; span.appendChild(sel);
        if (revealed) { span.classList.add(a.v[i] === b.a ? 'ok' : 'bad'); if (a.v[i] !== b.a) span.after(h('b', { class: 'small' }, ' → ', h('span', { html: b.o[b.a] }))); }
      });
    }
    if (t === 'num' || t === 'text') {
      const inp = h('input', { class: 'input', value: a.v, disabled: lock ? true : null, inputmode: t === 'num' ? 'decimal' : 'text', placeholder: t === 'num' ? 'Wynik liczbowy' : 'Odpowiedź', autocomplete: 'off', autocorrect: 'off', autocapitalize: 'off', spellcheck: 'false',
        oninput: (e) => { a.v = e.target.value; changed(); }, onkeydown: (e) => { if (e.key === 'Enter' && mode === 'practice') check(); } });
      root.appendChild(h('div', { class: 'numin' }, inp, q.u ? h('span', { class: 'unit', html: q.u }) : null));
      if (revealed) root.appendChild(h('div', { class: 'exp' }, h('div', { class: 'bt' }, 'Poprawna odpowiedź'), t === 'num' ? fmt(q.a) + (q.u ? ' ' + q.u : '') + (q.tol ? ' (tolerancja ' + (q.tol.abs != null ? '±' + fmt(q.tol.abs) : '±' + q.tol.rel * 100 + '%') + ')' : '') : q.a.join(' / ')));
    }
    if (t === 'open') {
      if (!revealed) {
        root.appendChild(h('textarea', { class: 'input mt', placeholder: 'Zapisz rozwiązanie (obliczenia, odpowiedź)… Możesz też rozwiązywać na kartce.', disabled: lock ? true : null, oninput: (e) => { a.v = e.target.value; changed(); } }, a.v));
      } else {
        if (String(a.v).trim()) root.appendChild(h('div', { class: 'exp' }, h('div', { class: 'bt' }, 'Twoje rozwiązanie'), h('div', { style: { whiteSpace: 'pre-wrap' } }, a.v)));
        if (q.model) root.appendChild(h('div', { class: 'exp' }, h('div', { class: 'bt' }, 'Model odpowiedzi'), h('div', { html: q.model })));
        const cbox = h('div', { class: 'exp' }, h('div', { class: 'bt' }, 'Klucz — zaznacz spełnione kryteria'));
        q.crit.forEach((c, i) => cbox.appendChild(h('button', {
          class: 'crit' + (a.crit[i] ? ' on' : ''), style: { width: '100%', textAlign: 'left' },
          onclick: () => { if (opts.locked) return; a.crit[i] = !a.crit[i]; a.graded = true; haptic('select'); changed(); draw(); if (mode === 'practice') recordOpen(); },
        }, h('span', { class: 'cb' }, a.crit[i] ? icon('check') : ''), h('span', { style: { flex: 1 }, html: c.t }), h('span', { class: 'cp' }, (c.p + ' pkt').replace('.', ',')))));
        cbox.appendChild(h('div', { class: 'small muted mt' }, 'Wynik: ', h('b', null, fmt(score(q, a)) + ' / ' + fmt(q.p) + ' pkt')));
        root.appendChild(cbox);
      }
    }
    // werdykt + wyjaśnienie
    if (revealed && q.t !== 'open') {
      const pts = score(q, a);
      const good = pts >= q.p;
      root.appendChild(h('div', { class: 'verdict ' + (good ? 'good' : 'badv') }, h('span', { class: 'vi' }, icon(good ? 'check' : 'x')),
        good ? 'Dobrze!' : pts > 0 ? `Częściowo: ${fmt(pts)} / ${fmt(q.p)} pkt` : 'Niestety źle'));
    }
    if (revealed && q.exp) root.appendChild(h('div', { class: 'exp' }, h('div', { class: 'bt' }, 'Wyjaśnienie'), h('div', { html: q.exp })));
    // przyciski
    if (mode === 'practice') {
      const act = h('div', { class: 'qact' });
      if (!revealed) {
        if (q.t === 'open') act.appendChild(h('button', { class: 'btn', onclick: () => { revealed = true; haptic('light'); draw(); } }, 'Pokaż klucz i oceń się'));
        else act.appendChild(h('button', { class: 'btn', disabled: isAnswered(q, a) ? null : true, onclick: check }, 'Sprawdź'));
      } else {
        act.appendChild(h('button', { class: 'btn sec2', onclick: () => { Object.assign(a, newAnswer(q)); delete a.order; revealed = false; draw(); } }, icon('refresh'), 'Jeszcze raz'));
        if (opts.onNext) act.appendChild(h('button', { class: 'btn', onclick: opts.onNext }, 'Dalej'));
      }
      root.appendChild(act);
    }
    root.querySelectorAll('a[href^="http"]').forEach((el) => el.setAttribute('target', '_blank'));
  }
  function changed() {
    opts.onChange && opts.onChange(a);
    if (mode === 'practice' && !revealed) {
      const btn = root.querySelector('.qact .btn'); if (btn && q.t !== 'open') btn.disabled = !isAnswered(q, a);
    }
  }
  function check() {
    if (!isAnswered(q, a)) return;
    revealed = true;
    const pts = score(q, a);
    if (opts.noRecord) logActivity('q'); else recordAnswer(q.id, pts, q.p);
    haptic(pts >= q.p ? 'success' : 'error');
    draw();
    opts.onAnswered && opts.onAnswered(pts, q.p);
  }
  let openRecorded = false;
  function recordOpen() {
    const pts = score(q, a);
    if (!openRecorded) { recordAnswer(q.id, pts, q.p); openRecorded = true; }
    else { const r = state.q[q.id]; if (r) { r.pts = pts; r.wrong = pts < q.p; if (pts >= q.p && !r.ok) r.ok = 1; save(); } }
    opts.onAnswered && opts.onAnswered(pts, q.p);
  }
  draw();
  return { el: root, answer: a, reveal() { revealed = true; draw(); }, redraw: draw };
}
function stripHtml(s) { const d = document.createElement('div'); d.appendChild(html(s)); return d.textContent; }
