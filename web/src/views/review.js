import { h, icon, page, section, list, cell, bar, plural, haptic, emptyState, s as svg } from '../ui.js';
import { state, dayKey } from '../store.js';
import { C, SUBJECTS } from '../content.js';
import { dueCount, newCount, newLeftToday, buildQueue, grade, previewLabels, forecast } from '../srs.js';

export function hub() {
  const pg = page({ title: 'Powtórki' });
  const b = pg.body;
  const due = dueCount(), fresh = Math.min(newLeftToday(), newCount());
  const done = state.log[dayKey()]?.c || 0;
  b.appendChild(h('div', { class: 'hero' },
    h('h3', null, 'Do powtórki dziś'),
    h('div', { class: 'big' }, due, h('small', null, plural(due, 'fiszka', 'fiszki', 'fiszek'))),
    h('p', null, `+ ${fresh} nowych (limit ${state.settings.newPerDay}/dzień) · dziś powtórzono ${done}`),
    h('button', { class: 'btn', onclick: () => go('/review/run?mode=due') }, icon('play'), due + fresh ? 'Zacznij' : 'Nic do powtórki')));
  b.appendChild(section('Przedmioty', list(SUBJECTS.map((s) => {
    const d = dueCount({ subject: s.id }), n = newCount({ subject: s.id });
    return cell({ ic: icon(s.id), title: s.name, sub: `${d} do powtórki · ${n} jeszcze nieznanych`, right: d ? String(d) : '', onclick: () => go('/review/run?s=' + s.id + '&mode=due') });
  }))));
  // prognoza
  const fc = forecast(7); const mx = Math.max(1, ...fc);
  const W = 320, H = 90, bw = 30;
  const chart = svg('svg', { viewBox: `0 0 ${W} ${H + 20}`, style: 'width:100%;display:block' },
    fc.map((v, i) => {
      const x = 12 + i * ((W - 24) / 7), bh = Math.max(2, (v / mx) * H);
      const d = new Date(); d.setDate(d.getDate() + i);
      return [svg('rect', { x, y: H - bh, width: bw, height: bh, rx: 6, fill: 'var(--label)', opacity: i === 0 ? 1 : .35 }),
        svg('text', { x: x + bw / 2, y: H - bh - 4, 'text-anchor': 'middle', 'font-size': 11, fill: 'var(--label2)' }, v || ''),
        svg('text', { x: x + bw / 2, y: H + 15, 'text-anchor': 'middle', 'font-size': 11, fill: 'var(--label2)' }, i === 0 ? 'dziś' : d.toLocaleDateString('pl-PL', { weekday: 'short' }))];
    }));
  b.appendChild(section('Prognoza na 7 dni', h('div', { class: 'card pad' }, chart)));
  b.appendChild(section('Inne tryby', list(
    cell({ ic: 'shuffle', title: 'Przeglądanie losowe', sub: 'Wszystkie fiszki bez zmiany harmonogramu', onclick: () => go('/review/run?mode=cram') }),
    cell({ ic: 'star', icSoft: true, title: 'Tylko nowe fiszki', sub: 'Poznaj nowe ponad dzienny limit', onclick: () => go('/review/run?mode=new') }),
  )));
  b.appendChild(h('div', { class: 'foot' }, 'Fiszki wracają w coraz dłuższych odstępach (1 min → 10 min → 1 dzień → kilka dni…). Odpowiadaj szczerze — „Nie wiem” sprawia, że karta wróci jeszcze dziś.'));
  return pg;
}

export function run(_, query) {
  const scope = query.s ? { subject: query.s } : query.sec ? { section: query.sec } : query.l ? { lesson: query.l } : null;
  const mode = query.mode || 'due';
  const cram = mode === 'cram';
  let queue = buildQueue(scope, mode, cram ? 60 : 250);
  const total = queue.length;
  const stats = { 1: 0, 2: 0, 3: 0, 4: 0 };
  let n = 0;
  const pg = page({ title: 'Fiszki', back: true, tabs: false, small: true });
  const b = pg.body;
  const wrap = h('div', { class: 'fc-wrap' });
  b.appendChild(wrap);
  if (!queue.length) {
    wrap.appendChild(emptyState('check', 'Brak fiszek do powtórki w tym zakresie. Wróć później albo wybierz przeglądanie losowe.'));
    wrap.appendChild(h('button', { class: 'btn sec2', style: { marginTop: '12px' }, onclick: () => go('/review/run?mode=cram' + (query.s ? '&s=' + query.s : ''), { replace: true }) }, 'Przeglądaj losowo'));
    return pg;
  }
  function show() {
    wrap.innerHTML = '';
    if (!queue.length) return finish();
    const c = queue[0];
    const fc = h('div', { class: 'fc' });
    const inner = h('div', { class: 'fc-in' },
      h('div', { class: 'fc-face front' }, h('div', { class: 'lab' }, 'Pytanie'), h('div', { html: c.f }), h('div', { class: 'src' }, C.sections[c.section]?.title || '')),
      h('div', { class: 'fc-face back' }, h('div', { class: 'lab' }, 'Odpowiedź'), h('div', { html: c.b })));
    fc.appendChild(inner);
    const labels = cram ? ['', '', '', ''] : previewLabels(c.id);
    const grades = h('div', { class: 'grades', style: { visibility: 'hidden' } },
      [['Nie wiem', 1], ['Trudne', 2], ['Dobrze', 3], ['Łatwe', 4]].map(([t, g]) => h('button', { class: 'g' + g, onclick: (e) => { e.stopPropagation(); rate(g); } }, t, h('small', null, labels[g - 1]))));
    const showBtn = h('button', { class: 'btn', style: { marginTop: '14px' }, onclick: () => flip() }, 'Pokaż odpowiedź');
    function flip() { if (fc.classList.contains('flip')) return; fc.classList.add('flip'); haptic('light'); showBtn.style.display = 'none'; grades.style.visibility = 'visible'; }
    fc.onclick = flip;
    function rate(g) {
      stats[g]++; n++;
      grade(c.id, g, { cram });
      haptic(g === 1 ? 'warning' : 'select');
      queue.shift();
      if (!cram) {
        const cs = state.cards[c.id];
        if (cs && (cs.st === 1 || cs.st === 3) && cs.due < Date.now() + 15 * 60e3) {
          // wróć do karty w tej sesji (po kilku innych)
          queue.splice(Math.min(queue.length, g === 1 ? 3 : 6), 0, c);
        }
      }
      show();
    }
    wrap.append(
      h('div', { class: 'fc-top' }, h('span', null, `${n} / ${Math.max(total, n + queue.length)}`), bar(n / Math.max(1, n + queue.length)), h('span', null, cram ? 'przegląd' : 'powtórka')),
      fc, showBtn, grades);
  }
  function finish() {
    window.updateTabbar?.();
    haptic('success');
    const good = stats[3] + stats[4];
    wrap.append(
      h('div', { class: 'center', style: { paddingTop: '30px' } },
        h('div', { class: 'score' }, n, h('small', null, ' ' + plural(n, 'odpowiedź', 'odpowiedzi', 'odpowiedzi'))),
        h('p', { class: 'muted' }, `Dobrze lub łatwo: ${good} · Trudne: ${stats[2]} · Nie wiem: ${stats[1]}`)),
      h('button', { class: 'btn', onclick: () => history.back() }, 'Gotowe'),
      h('button', { class: 'btn sec2 mt', onclick: () => window.startTest({ subject: query.s, section: query.sec, count: 10, mode: 'practice', title: 'Sprawdź się' }) }, 'Teraz 10 zadań z tego zakresu'));
  }
  show();
  return pg;
}
