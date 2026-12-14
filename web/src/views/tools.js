import { h, icon, page, section, list, cell, haptic, emptyState } from '../ui.js';
import { SUBJECTS } from '../content.js';
import { WIDGETS } from '../widgets/index.js';
import { GENERATORS } from '../gen.js';
import { questionView } from '../questions.js';

export function list_() {
  const pg = page({ title: 'Narzędzia', back: true });
  for (const s of SUBJECTS) {
    const ws = Object.entries(WIDGETS).filter(([, w]) => w.subj === s.id);
    if (!ws.length) continue;
    pg.body.appendChild(section(s.name, list(ws.map(([id, w]) => cell({ ic: icon(s.id), icSoft: true, title: w.title, onclick: () => go('/tool/' + id) })))));
  }
  pg.body.appendChild(section(null, list(cell({ ic: 'refresh', title: 'Generator ćwiczeń', sub: 'Nowe zadanie za każdym razem', onclick: () => go('/gen') }))));
  return pg;
}
export { list_ as list };

export function tool({ id }) {
  const w = WIDGETS[id];
  const pg = page({ title: w?.title || 'Narzędzie', back: true, small: true });
  if (!w) { pg.body.appendChild(emptyState('tool', 'Nie ma takiego narzędzia.')); return pg; }
  const box = h('div', { class: 'card pad', style: { margin: '8px 16px 0' } });
  pg.body.append(h('h1', { class: 'lt', style: { fontSize: '26px', marginTop: '6px' } }, w.title), box);
  w.fn(box, {});
  return pg;
}

export function genList() {
  const pg = page({ title: 'Generator ćwiczeń', sub: 'Nieskończenie wiele zadań — liczby losowane za każdym razem', back: true });
  for (const s of SUBJECTS) {
    const gs = Object.entries(GENERATORS).filter(([, g]) => g.subj === s.id);
    if (!gs.length) continue;
    pg.body.appendChild(section(s.name, list(gs.map(([id, g]) => cell({ ic: icon(s.id), icSoft: true, title: g.title, onclick: () => go('/gen/' + id) })))));
  }
  pg.body.appendChild(section(null, list(cell({ ic: 'shuffle', title: 'Mieszanka wszystkich', onclick: () => go('/gen/all') }))));
  return pg;
}

export function genRun({ id }) {
  const ids = id === 'all' ? Object.keys(GENERATORS) : [id];
  const g = GENERATORS[ids[0]];
  const pg = page({ title: id === 'all' ? 'Mieszanka' : g?.title || 'Ćwiczenia', back: true, tabs: false, small: true });
  if (!g) return pg;
  let streak = 0, ok = 0, n = 0;
  const head = h('div', { class: 'fc-top', style: { margin: '8px 16px 0' } });
  const box = h('div', { style: { padding: '0 16px' } });
  pg.body.append(head, box);
  const upd = () => head.replaceChildren(h('span', null, `Poprawnie: ${ok}/${n}`), h('span', { style: { flex: 1 } }), h('span', null, icon('flame'), ' seria ' + streak));
  function next() {
    const gid = ids[Math.floor(Math.random() * ids.length)];
    let q;
    try { q = GENERATORS[gid].fn(); } catch (e) { console.error(e); q = GENERATORS[gid].fn(); }
    box.replaceChildren(questionView(q, { mode: 'practice', noRecord: true, onAnswered: (pts, max) => { n++; if (pts >= max) { ok++; streak++; } else streak = 0; upd(); }, onNext: () => { next(); pg.scrollTo({ top: 0 }); } }).el,
      h('button', { class: 'btn ghost mt', onclick: () => { haptic('light'); next(); } }, 'Inne zadanie'));
  }
  upd(); next();
  return pg;
}
