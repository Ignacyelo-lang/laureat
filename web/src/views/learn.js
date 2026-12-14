import { h, icon, page, section, list, cell, progressRing, bar, plural, haptic, navBtn, hydrate, toast, emptyState } from '../ui.js';
import { state, save, pushRecent, logActivity } from '../store.js';
import { C, SUBJECTS, STAGES, subjectStats, sectionMastery } from '../content.js';
import { dueCount, newCount } from '../srs.js';
import { questionView } from '../questions.js';
import { mountWidgets } from '../widgets/index.js';
import { daysTo } from './home.js';

const subjMeta = (id) => SUBJECTS.find((s) => s.id === id);

export function subjects() {
  const pg = page({ title: 'Nauka', actions: [navBtn('search', () => go('/search'), 'Szukaj')] });
  const b = pg.body;
  b.appendChild(h('button', { class: 'search', onclick: () => go('/search') }, icon('search'), h('span', null, 'Szukaj w lekcjach, fiszkach, ściągach')));
  b.appendChild(h('div', { class: 'sec' }, h('div', { class: 'grid2' }, SUBJECTS.map((s) => {
    const st = subjectStats(s.id);
    const frac = st.lessons ? st.read / st.lessons : 0;
    const days = daysTo(state.settings.examDates[s.id]);
    return h('button', { class: 'subj ' + s.g, onclick: () => { haptic('light'); go('/s/' + s.id); } },
      icon(s.id, 'glyph'),
      h('div', null, h('b', null, s.name), h('small', null, days >= 0 ? `etap woj. za ${days} ${plural(days, 'dzień', 'dni', 'dni')}` : 'etap zakończony')),
      h('div', null, h('small', null, `${st.read}/${st.lessons} lekcji · ${st.qs} zadań`), bar(frac)));
  }))));
  b.appendChild(section('Na skróty', list(
    cell({ ic: 'doc', title: 'Ściągawki i tablice', sub: 'Wzory, tabele, schematy z całego zakresu', onclick: () => go('/sheets/all') }),
    cell({ ic: 'tool', title: 'Narzędzia interaktywne', sub: 'Soczewki, kod genetyczny, krzyżówki, układ okresowy…', onclick: () => go('/tools') }),
    cell({ ic: 'bookmark', title: 'Zakładki', onclick: () => go('/marks') }),
  )));
  return pg;
}

export function subject({ id }) {
  const subj = C.subjects[id]; const meta = subjMeta(id);
  const pg = page({ title: meta?.name || id, back: 'Nauka' });
  const b = pg.body;
  if (!subj) { b.appendChild(emptyState('book', 'Brak treści.')); return pg; }
  const st = subjectStats(id);
  const due = dueCount({ subject: id });
  b.appendChild(h('div', { class: 'shead ' + meta.g }, icon(id, 'glyph'),
    h('div', { class: 'small', style: { opacity: .7 } }, 'Etap wojewódzki: ' + new Date(state.settings.examDates[id]).toLocaleDateString('pl-PL', { day: 'numeric', month: 'long', year: 'numeric' })),
    h('div', { class: 'stats' },
      h('div', null, h('b', null, `${st.read}/${st.lessons}`), h('small', null, 'lekcje')),
      h('div', null, h('b', null, st.cards), h('small', null, 'fiszki')),
      h('div', null, h('b', null, st.qs), h('small', null, 'zadania')),
      h('div', null, h('b', null, st.qs ? Math.round(100 * st.qOk / st.qs) + '%' : '—'), h('small', null, 'rozwiązane')))));
  b.appendChild(h('div', { class: 'sec row' },
    h('button', { class: 'btn sm', onclick: () => go('/review/run?s=' + id + '&mode=due') }, icon('cards'), due ? `Fiszki (${due})` : 'Fiszki'),
    h('button', { class: 'btn sm sec2', onclick: () => window.startTest({ subject: id, count: 15, mode: 'practice', title: 'Test — ' + meta.name }) }, icon('play'), 'Test'),
    h('button', { class: 'btn sm sec2', onclick: () => go('/exam/' + id) }, icon('timer'), 'Arkusz')));
  for (const stg of ['woj', 'rej', 'szk']) {
    const secs = subj.sections.filter((s) => s.stage === stg);
    if (!secs.length) continue;
    b.appendChild(h('div', { class: 'stage' }, STAGES[stg]));
    b.appendChild(h('div', { style: { margin: '0 16px' } }, list(secs.map((s) => {
      const m = sectionMastery(s);
      const n = s.lessons.length;
      return cell({ ic: progressRing(m, 30), title: s.title, sub: [n ? `${n} ${plural(n, 'lekcja', 'lekcje', 'lekcji')}` : null, s.cards.length ? `${s.cards.length} fiszek` : null, s.questions.length ? `${s.questions.length} zadań` : null, s.beyond ? 'poza podstawą' : null].filter(Boolean).join(' · '), onclick: () => go('/sec/' + s.id), cls: 'secc' });
    }))));
  }
  b.appendChild(section('Zakres i materiały', list(
    cell({ ic: 'map', title: 'Mapa wymagań', sub: 'Wszystkie punkty z zakresu kuratorium — zaznaczaj, co umiesz', onclick: () => go('/req/' + id) }),
    cell({ ic: 'doc', title: 'Ściągawka — ' + meta.name, sub: 'Najważniejsze wzory i fakty z całego zakresu', onclick: () => go('/sheets/' + id) }),
    cell({ ic: 'archive', title: 'Oficjalne arkusze z kluczami', sub: 'Kuratorium Oświaty w Łodzi, 2022–2026', onclick: () => go('/archive?s=' + id) }),
  )));
  // ikony pierścieni w komórkach — bez tła
  b.querySelectorAll('.secc .ic').forEach((e) => { e.style.background = 'none'; e.style.color = 'inherit'; });
  return pg;
}

export { sectionView as section };
function sectionView({ id }) {
  const sec = C.sections[id];
  const pg = page({ title: sec?.title || 'Dział', back: subjMeta(sec?.subject)?.name || true });
  const b = pg.body;
  if (!sec) { b.appendChild(emptyState('book', 'Nie znaleziono działu.')); return pg; }
  b.appendChild(h('div', { class: 'pills', style: { margin: '0 20px' } }, h('span', { class: 'pill dark' }, STAGES[sec.stage]), sec.beyond ? h('span', { class: 'pill' }, 'poza podstawą') : null, h('span', { class: 'pill' }, 'opanowanie ' + Math.round(sectionMastery(sec) * 100) + '%')));
  if (sec.summary) b.appendChild(h('p', { class: 'muted', style: { margin: '10px 20px 0', fontSize: '15px' } }, sec.summary));
  if (sec.lessons.length) {
    b.appendChild(section('Lekcje', list(sec.lessons.map((l, i) => {
      const done = state.lessons[l.id]?.done;
      return cell({ ic: done ? 'check' : h('b', null, i + 1), icSoft: !done, title: l.title, sub: `${l.min} min czytania`, onclick: () => go('/l/' + l.id) });
    }))));
  }
  const due = dueCount({ section: id }), fresh = newCount({ section: id });
  const acts = [];
  if (sec.cards.length) {
    acts.push(cell({ ic: 'cards', title: 'Ucz się fiszek', sub: `${due} do powtórki · ${fresh} nowych`, onclick: () => go('/review/run?sec=' + id + '&mode=due') }));
    acts.push(cell({ ic: 'eye', icSoft: true, title: 'Przeglądaj wszystkie fiszki', sub: `${sec.cards.length} fiszek`, onclick: () => go('/cards/' + id) }));
  }
  if (sec.questions.length) {
    acts.push(cell({ ic: 'play', title: 'Zadania z działu', sub: `${sec.questions.length} zadań z kluczem`, onclick: () => window.startTest({ section: id, count: 999, mode: 'practice', ordered: true, title: sec.title }) }));
    acts.push(cell({ ic: 'shuffle', icSoft: true, title: 'Losowe 10 zadań', onclick: () => window.startTest({ section: id, count: 10, mode: 'practice', title: sec.title }) }));
  }
  if (acts.length) b.appendChild(section('Ćwicz', list(acts)));
  return pg;
}

export function lesson({ id }) {
  const l = C.lessons[id];
  const sec = l && C.sections[l.section];
  const marked = () => !!state.marks[id];
  const markBtn = navBtn('bookmark', () => { if (marked()) delete state.marks[id]; else state.marks[id] = Date.now(); save(); haptic('light'); markBtn.style.opacity = marked() ? 1 : .45; toast(marked() ? 'Dodano do zakładek' : 'Usunięto z zakładek'); }, 'Zakładka');
  markBtn.style.opacity = marked() ? 1 : .45;
  const pg = page({ title: l?.title || 'Lekcja', back: true, actions: [markBtn], small: true });
  const b = pg.body;
  if (!l) { b.appendChild(emptyState('book', 'Nie znaleziono lekcji.')); return pg; }
  const prev = state.lessons[id] || {};
  state.lessons[id] = { ...prev, read: Date.now(), last: Date.now() };
  pushRecent({ id, t: Date.now() });
  const art = h('article', { class: 'lesson' },
    h('div', { class: 'pills', style: { marginTop: '8px' } }, h('span', { class: 'pill' }, sec.title), h('span', { class: 'pill' }, l.min + ' min')),
    h('h1', null, l.title));
  const body = h('div', { html: l.html });
  art.appendChild(body);
  b.appendChild(art);
  hydrate(body);
  // zadania w treści
  body.querySelectorAll('.qinline').forEach((ph) => { const q = C.qs[ph.dataset.q]; if (q) ph.replaceWith(questionView(q, { mode: 'practice' }).el); });
  mountWidgets(body);
  // stopka lekcji
  const cards = sec.cards.filter((c) => c.lesson === id);
  const idx = sec.lessons.findIndex((x) => x.id === id);
  const nextL = sec.lessons[idx + 1];
  const doneBtn = h('button', { class: 'btn' + (state.lessons[id]?.done ? ' sec2' : ''), onclick: () => {
    const done = !state.lessons[id]?.done;
    state.lessons[id] = { ...state.lessons[id], done, last: Date.now() };
    if (done) logActivity('l'); else save();
    haptic(done ? 'success' : 'light');
    doneBtn.className = 'btn' + (done ? ' sec2' : ''); doneBtn.replaceChildren(icon('check'), done ? 'Przerobione' : 'Oznacz jako przerobione');
  } }, icon('check'), state.lessons[id]?.done ? 'Przerobione' : 'Oznacz jako przerobione');
  const note = h('textarea', { class: 'input', placeholder: 'Twoje notatki do tej lekcji…', oninput: (e) => { state.notes[id] = e.target.value; save(); } }, state.notes[id] || '');
  b.appendChild(h('div', { class: 'lfoot' },
    doneBtn,
    cards.length ? h('button', { class: 'btn sec2 mt', onclick: () => go('/review/run?l=' + id + '&mode=due') }, icon('cards'), `Fiszki z tej lekcji (${cards.length})`) : null,
    nextL ? h('button', { class: 'btn ghost mt', onclick: () => go('/l/' + nextL.id, { replace: true }) }, 'Następna: ' + nextL.title, icon('chev')) : null,
    h('div', { class: 'sech mt2' }, h('h3', null, 'Notatki')), note));
  save();
  return pg;
}

export function reqMap({ id }) {
  const subj = C.subjects[id];
  const pg = page({ title: 'Mapa wymagań', sub: subjMeta(id)?.name + ' — zakres WKP 2026/2027', back: true });
  const b = pg.body;
  if (!subj?.req?.length) { b.appendChild(emptyState('map', 'Brak mapy wymagań.')); return pg; }
  const LBL = ['nie umiem', 'częściowo', 'umiem'];
  let total = 0, known = 0, covered = 0;
  for (const g of subj.req) for (const it of g.items) { total++; if ((state.reqs[it.id] || 0) === 2) known++; if (it.l.some((x) => C.lessons[x])) covered++; }
  b.appendChild(h('div', { class: 'sec card pad' },
    h('div', { class: 'row' }, h('div', null, h('b', { style: { fontSize: '22px' } }, `${known}/${total}`), h('div', { class: 'small muted' }, 'oznaczone jako „umiem”')),
      h('div', null, h('b', { style: { fontSize: '22px' } }, `${covered}/${total}`), h('div', { class: 'small muted' }, 'z lekcją w aplikacji'))),
    h('div', { class: 'mt' }, bar(known / total)),
    h('div', { class: 'small muted mt' }, 'Dotknij kółka, aby zmienić ocenę: nie umiem → częściowo → umiem. Linki pod punktem prowadzą do lekcji, które go omawiają.' + (covered < total ? ' Punkty bez lekcji obejmuje ściąga; lekcje dojdą w aktualizacjach treści.' : ''))));
  let stage = null;
  for (const g of subj.req) {
    if (g.stage !== stage) { stage = g.stage; b.appendChild(h('div', { class: 'stage' }, STAGES[stage])); }
    b.appendChild(h('div', { class: 'sec', style: { marginTop: '6px' } }, h('div', { class: 'sech' }, h('h3', null, g.title)), list(g.items.map((it) => {
      const v = state.reqs[it.id] || 0;
      const ringEl = progressRing(v / 2, 26);
      const btn = h('button', { 'aria-label': LBL[v], onclick: (e) => { e.stopPropagation(); const nv = ((state.reqs[it.id] || 0) + 1) % 3; state.reqs[it.id] = nv; save(); haptic('select'); btn.replaceChildren(progressRing(nv / 2, 26)); } }, ringEl);
      const links = it.l.filter((x) => C.lessons[x]);
      return h('div', { class: 'cell' }, btn, h('span', { class: 't' }, h('b', { style: { fontSize: '15px', fontWeight: 400 }, html: it.t }),
        links.length ? h('small', null, links.map((x, i) => [i ? ', ' : '', h('a', { href: '#/l/' + x, style: { textDecoration: 'underline' }, onclick: (e) => { e.preventDefault(); go('/l/' + x); } }, C.lessons[x].title)])) : null));
    }))));
  }
  return pg;
}

export function cardList({ id }) {
  const sec = C.sections[id];
  const pg = page({ title: 'Fiszki', sub: sec?.title, back: true });
  const b = pg.body;
  if (!sec) return pg;
  b.appendChild(h('div', { class: 'sec' }, list(sec.cards.map((c) => {
    const back = h('div', { class: 'small', style: { display: 'none', marginTop: '6px', color: 'var(--label2)' }, html: c.b });
    const cs = state.cards[c.id];
    return h('button', { class: 'cell', style: { display: 'block' }, onclick: () => { back.style.display = back.style.display ? '' : 'none'; } },
      h('div', { style: { display: 'flex', gap: '8px', alignItems: 'flex-start' } }, h('div', { style: { flex: 1, fontWeight: 500 }, html: c.f }), h('span', { class: 'pill' }, cs ? (cs.st === 2 ? cs.ivl + ' d' : 'nauka') : 'nowa')), back);
  }))));
  return pg;
}
