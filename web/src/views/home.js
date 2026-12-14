import { h, icon, page, section, list, cell, plural, haptic, navBtn } from '../ui.js';
import { state, streak, dayKey } from '../store.js';
import { C, SUBJECTS, sectionMastery } from '../content.js';
import { dueCount, newLeftToday, newCount } from '../srs.js';

function ring(frac) {
  const r = 19, c = 2 * Math.PI * r;
  const el = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  el.setAttribute('viewBox', '0 0 46 46');
  el.innerHTML = `<circle class="bgc" cx="23" cy="23" r="${r}"/><circle class="fg" cx="23" cy="23" r="${r}" stroke-dasharray="${c}" stroke-dashoffset="${c * (1 - Math.min(1, frac))}"/>`;
  return el;
}
export function daysTo(iso) {
  const t = new Date(iso); const now = new Date();
  const a = new Date(t.getFullYear(), t.getMonth(), t.getDate()); const b = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  return Math.round((a - b) / 864e5);
}
export function home() {
  const d = new Date();
  const pg = page({ title: 'Dziś', sub: d.toLocaleDateString('pl-PL', { weekday: 'long', day: 'numeric', month: 'long' }), actions: [navBtn('search', () => go('/search'), 'Szukaj')] });
  const b = pg.body;
  const log = state.log[dayKey()] || { c: 0, q: 0 };
  const due = dueCount();
  const fresh = Math.min(newLeftToday(), newCount());
  // najbliższy etap
  const upcoming = SUBJECTS.map((s) => ({ ...s, days: daysTo(state.settings.examDates[s.id]), date: new Date(state.settings.examDates[s.id]) }))
    .filter((s) => s.days >= 0).sort((a, b) => a.days - b.days);
  const next = upcoming[0];
  const st = streak();
  b.appendChild(h('div', { class: 'hero' },
    h('h3', null, next ? 'Do etapu wojewódzkiego' : 'Przygotowania'),
    next ? h('div', { class: 'big' }, next.days === 0 ? 'Dziś!' : next.days, next.days ? h('small', null, plural(next.days, 'dzień', 'dni', 'dni')) : null) : h('div', { class: 'big' }, 'Ucz się dalej'),
    next ? h('p', null, next.name + ' · ' + next.date.toLocaleDateString('pl-PL', { day: 'numeric', month: 'long' }) + ', godz. ' + next.date.toLocaleTimeString('pl-PL', { hour: '2-digit', minute: '2-digit' })) : null,
    h('div', { class: 'rings' },
      h('div', { class: 'ring' }, ring(log.c / state.settings.goalCards), h('div', null, h('b', null, log.c + '/' + state.settings.goalCards), h('small', null, 'fiszki'))),
      h('div', { class: 'ring' }, ring(log.q / state.settings.goalQuestions), h('div', null, h('b', null, log.q + '/' + state.settings.goalQuestions), h('small', null, 'zadania'))),
      h('div', { class: 'ring' }, ring(Math.min(1, st / 7)), h('div', null, h('b', null, st), h('small', null, 'seria dni')))),
    h('button', { class: 'btn', onclick: () => { haptic('medium'); go('/review/run?mode=due'); } }, icon('cards'),
      due + fresh > 0 ? `Powtórka: ${due} + ${fresh} nowych` : 'Wszystko powtórzone — przeglądaj')));

  // odliczanie
  b.appendChild(section('Etapy wojewódzkie 2026/27', h('div', { class: 'cd' },
    SUBJECTS.map((s) => {
      const days = daysTo(state.settings.examDates[s.id]);
      const dt = new Date(state.settings.examDates[s.id]);
      return h('button', { class: 'cdc', onclick: () => go('/s/' + s.id) }, h('b', null, days < 0 ? '✓' : days), h('span', null, s.name), h('i', null, dt.toLocaleDateString('pl-PL', { day: 'numeric', month: 'short' })));
    }))));

  // kontynuuj
  const recent = state.recent.filter((r) => C.lessons[r.id]).slice(0, 3);
  if (recent.length) {
    b.appendChild(section('Kontynuuj', list(recent.map((r) => {
      const l = C.lessons[r.id];
      return cell({ ic: icon(l.subject), title: l.title, sub: C.sections[l.section]?.title, onclick: () => go('/l/' + l.id) });
    }))));
  }

  // polecane: najsłabsze działy etapu wojewódzkiego w najbliższym przedmiocie
  const rec = [];
  for (const s of upcoming.slice(0, 2)) {
    const subj = C.subjects[s.id]; if (!subj) continue;
    const secs = subj.sections.filter((x) => x.lessons.length || x.questions.length).map((x) => ({ x, m: sectionMastery(x) })).sort((a, b) => (a.x.stage === 'woj' ? -0.2 : 0) + a.m - ((b.x.stage === 'woj' ? -0.2 : 0) + b.m));
    for (const { x, m } of secs.slice(0, 2)) rec.push(cell({ ic: icon(s.id), icSoft: true, title: x.title, sub: `${s.name} · opanowanie ${Math.round(m * 100)}%`, onclick: () => go('/sec/' + x.id) }));
  }
  const wrong = Object.entries(state.q).filter(([id, r]) => r.wrong && C.qs[id]).length;
  const quick = [
    cell({ ic: 'play', title: 'Szybki test — 10 zadań', sub: 'Mieszanka z najbliższego przedmiotu', onclick: () => { const s = next?.id || 'fiz'; window.startTest({ subject: s, count: 10, mode: 'practice', title: 'Szybki test' }); } }),
    wrong ? cell({ ic: 'target', title: 'Bank błędów', sub: `${wrong} ${plural(wrong, 'zadanie', 'zadania', 'zadań')} do poprawy`, right: String(wrong), onclick: () => go('/mistakes') }) : null,
    cell({ ic: 'timer', title: 'Arkusz próbny 120 min', sub: next ? next.name + ' — jak na etapie wojewódzkim' : 'Symulacja etapu wojewódzkiego', onclick: () => go('/exam/' + (next?.id || 'fiz')) }),
  ];
  b.appendChild(section('Na dziś', list(quick)));
  if (rec.length) b.appendChild(section('Warto popracować', list(rec)));

  // fiszka dnia
  const cards = Object.values(C.cards);
  if (cards.length) {
    const seed = Number(dayKey().replace(/-/g, ''));
    const c = cards[seed % cards.length];
    let shown = false;
    const back = h('div', { class: 'small mt', style: { display: 'none' }, html: c.b });
    b.appendChild(section('Fiszka dnia', h('button', { class: 'card pad', style: { width: '100%', textAlign: 'left' }, onclick: () => { shown = !shown; back.style.display = shown ? '' : 'none'; haptic('light'); } },
      h('div', { html: c.f, style: { fontWeight: 600 } }), back, h('div', { class: 'small muted mt' }, 'Dotknij, aby ' + 'zobaczyć odpowiedź · ' + (C.sections[c.section]?.title || '')))));
  }
  b.appendChild(h('div', { class: 'foot center mt2' }, 'Próg laureata: 90% punktów · finalisty: 50%'));
  return pg;
}
