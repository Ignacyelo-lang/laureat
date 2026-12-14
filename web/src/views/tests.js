import { h, icon, page, section, list, cell, bar, plural, haptic, emptyState, shuffle, toast, confirmSheet, navBtn, seg, fmtDate } from '../ui.js';
import { state, save, recordAnswer } from '../store.js';
import { C, SUBJECTS, STAGES } from '../content.js';
import { questionView, newAnswer, score, isAnswered } from '../questions.js';
import { native } from '../native.js';

const SKEY = 'laureat.session';
let session = null;
try { session = JSON.parse(localStorage.getItem(SKEY) || 'null'); } catch {}
function persist() { try { localStorage.setItem(SKEY, JSON.stringify(session)); } catch {} }
function clearSession() { session = null; try { localStorage.removeItem(SKEY); } catch {} }

const estMin = (q) => q.p * (q.t === 'open' || q.t === 'num' ? 2.2 : 1.1);
function pool({ subject, section, stage, ids, types }) {
  if (ids) return ids.map((id) => C.qs[id]).filter(Boolean);
  return Object.values(C.qs).filter((q) => (!subject || q.subject === subject) && (!section || q.section === section) &&
    (!stage || C.sections[q.section]?.stage === stage) && (!types || types.includes(q.t)));
}
export function startTest(opts) {
  let qs = pool(opts);
  if (!qs.length) { toast('Brak zadań w tym zakresie.'); return; }
  if (!opts.ordered) {
    // najpierw te, których jeszcze nie rozwiązano poprawnie
    qs = shuffle(qs).sort((a, b) => (state.q[a.id]?.ok ? 1 : 0) - (state.q[b.id]?.ok ? 1 : 0));
  }
  qs = qs.slice(0, opts.count || 10);
  session = { id: 't' + Date.now(), title: opts.title || 'Test', mode: opts.mode || 'practice', subject: opts.subject || qs[0].subject,
    qs: qs.map((q) => q.id), ans: {}, res: {}, i: 0, start: Date.now(), minutes: opts.minutes || 0 };
  persist();
  go('/test/run');
}
window.startTest = startTest;

function buildExam(subject, minutes) {
  const all = shuffle(pool({ subject }));
  const woj = all.filter((q) => C.sections[q.section]?.stage === 'woj');
  const rest = all.filter((q) => C.sections[q.section]?.stage !== 'woj');
  const out = []; let t = 0;
  const take = (arr, limit) => { for (const q of arr) { if (t >= limit) break; if (out.includes(q)) continue; out.push(q); t += estMin(q); } };
  take(woj, minutes * 0.6); take(rest, minutes); take(woj, minutes);
  // zamknięte na początek, otwarte dalej — jak w arkuszach
  const rank = { single: 0, multi: 0, tf: 1, match: 1, fill: 1, order: 1, text: 2, num: 3, open: 4 };
  return out.sort((a, b) => rank[a.t] - rank[b.t]);
}

export function hub() {
  const pg = page({ title: 'Testy' });
  const b = pg.body;
  if (session && session.mode === 'exam' && !session.done) {
    b.appendChild(h('div', { class: 'sec' }, h('div', { class: 'hero' }, h('h3', null, 'Przerwany arkusz'), h('p', null, session.title),
      h('button', { class: 'btn', onclick: () => go('/test/run') }, 'Wznów'))));
  }
  // kreator testu
  let subj = 'all', stage = 'all', count = 15;
  const info = h('div', { class: 'small muted mt' });
  const upd = () => { info.textContent = `Dostępnych zadań: ${pool({ subject: subj === 'all' ? null : subj, stage: stage === 'all' ? null : stage }).length}`; };
  const chips = h('div', { class: 'chips' }, [['all', 'Wszystkie'], ...SUBJECTS.map((s) => [s.id, s.name])].map(([v, l]) =>
    h('button', { class: 'chip' + (v === subj ? ' on' : ''), onclick: (e) => { subj = v; chips.querySelectorAll('.chip').forEach((c) => c.classList.remove('on')); e.target.classList.add('on'); haptic('select'); upd(); } }, l)));
  b.appendChild(section('Własny test', h('div', { class: 'card pad' }, chips,
    h('div', { class: 'mt' }, seg([['all', 'Wszystkie etapy'], ['woj', 'Wojewódzki'], ['rej', 'Rejonowy'], ['szk', 'Szkolny']], stage, (v) => { stage = v; upd(); })),
    h('div', { class: 'mt' }, seg([[10, '10'], [15, '15'], [25, '25'], [40, '40']], count, (v) => { count = v; })),
    info,
    h('button', { class: 'btn mt', onclick: () => startTest({ subject: subj === 'all' ? null : subj, stage: stage === 'all' ? null : stage, count, mode: 'practice', title: 'Test' }) }, icon('play'), 'Rozpocznij'))));
  upd();
  b.appendChild(section('Arkusz próbny (symulacja etapu wojewódzkiego)', list(SUBJECTS.map((s) =>
    cell({ ic: icon(s.id), title: s.name, sub: '120 minut, zadania zamknięte i otwarte, ocena wg klucza', onclick: () => go('/exam/' + s.id) })))));
  const wrong = Object.entries(state.q).filter(([id, r]) => r.wrong && C.qs[id]).length;
  b.appendChild(section('Trening', list(
    cell({ ic: 'target', title: 'Bank błędów', sub: wrong ? `${wrong} do poprawy` : 'Pusto — świetnie!', right: wrong ? String(wrong) : '', onclick: () => go('/mistakes') }),
    cell({ ic: 'refresh', title: 'Generator ćwiczeń', sub: 'Nieskończenie wiele zadań obliczeniowych z natychmiastową oceną', onclick: () => go('/gen') }),
    cell({ ic: 'archive', title: 'Oficjalne arkusze kuratorium', sub: 'Testy i klucze 2022–2026, wszystkie etapy', onclick: () => go('/archive') }),
    cell({ ic: 'chart', icSoft: true, title: 'Historia wyników', onclick: () => go('/history') }),
  )));
  return pg;
}

export function examIntro({ id }) {
  const s = SUBJECTS.find((x) => x.id === id);
  const pg = page({ title: 'Arkusz próbny', sub: s?.name, back: true });
  const b = pg.body;
  let minutes = state.settings.examMinutes || 120;
  const n = pool({ subject: id }).length;
  b.appendChild(h('div', { class: 'sec card pad' },
    h('p', { style: { marginTop: 0 } }, 'Symulacja etapu wojewódzkiego: zadania z całego zakresu (z przewagą działów wojewódzkich), bez podpowiedzi i bez sprawdzania w trakcie. Po zakończeniu zobaczysz klucz, a zadania otwarte ocenisz według kryteriów.'),
    h('ul', { class: 'small muted' },
      h('li', null, id === 'mat' ? 'Na prawdziwym etapie z matematyki nie ma kalkulatora — licz na kartce.' : 'Na prawdziwym etapie wolno używać prostego kalkulatora.'),
      id === 'chem' ? h('li', null, 'Dozwolona jest karta tablic chemicznych CKE (link w „Oficjalnych arkuszach”).') : null,
      id === 'bio' ? h('li', null, 'Dozwolona jest tablica kodu genetycznego oraz tablica aminokwasów — w aplikacji: Narzędzia → Kod genetyczny.') : null,
      h('li', null, 'Laureat: ≥ 90% punktów, finalista: ≥ 50%.')),
    h('div', { class: 'mt' }, seg([[120, '120 min'], [90, '90 min'], [60, '60 min'], [30, '30 min']], minutes, (v) => { minutes = v; })),
    h('div', { class: 'small muted mt' }, `Pula zadań z tego przedmiotu: ${n}.`),
    h('button', { class: 'btn mt2', onclick: () => {
      const qs = buildExam(id, minutes);
      if (!qs.length) { toast('Brak zadań.'); return; }
      session = { id: 'e' + Date.now(), title: `Arkusz próbny — ${s.name}`, mode: 'exam', subject: id, qs: qs.map((q) => q.id), ans: {}, res: {}, i: 0, start: Date.now(), minutes };
      persist(); haptic('medium'); go('/test/run', { replace: true });
    } }, icon('timer'), 'Start')));
  return pg;
}

export function run() {
  if (!session) { const p = page({ title: 'Test', back: true }); p.body.appendChild(emptyState('checklist', 'Brak aktywnego testu.')); return p; }
  return session.mode === 'exam' ? runExam() : runPractice();
}

function runPractice() {
  const pg = page({ title: session.title, back: true, tabs: false, small: true });
  const b = pg.body;
  const box = h('div', { style: { padding: '0 16px' } });
  b.appendChild(box);
  function show() {
    box.innerHTML = '';
    const total = session.qs.length;
    if (session.i >= total) return finishTest();
    const q = C.qs[session.qs[session.i]];
    box.appendChild(h('div', { class: 'fc-top', style: { marginTop: '8px' } }, h('span', null, `${session.i + 1} / ${total}`), bar(session.i / total),
      h('span', null, Object.values(session.res).reduce((a, r) => a + r.pts, 0).toString().replace('.', ',') + ' pkt')));
    if (!q) { session.i++; persist(); return show(); }
    const ans = session.ans[q.id] || (session.ans[q.id] = newAnswer(q));
    const v = questionView(q, {
      mode: 'practice', answer: ans,
      onAnswered: (pts, max) => { session.res[q.id] = { pts, max }; persist(); },
      onNext: () => { session.i++; persist(); show(); pg.scrollTo({ top: 0 }); },
      onChange: persist,
    });
    box.appendChild(v.el);
    box.appendChild(h('button', { class: 'btn ghost mt', onclick: () => { session.i++; persist(); show(); pg.scrollTo({ top: 0 }); } }, 'Pomiń'));
  }
  show();
  return pg;
}

function finishTest() {
  session.done = true; session.end = Date.now(); persist();
  saveResult();
  go('/test/result', { replace: true });
}
function totals() {
  let pts = 0, max = 0;
  for (const id of session.qs) {
    const q = C.qs[id]; if (!q) continue;
    max += q.p;
    if (session.mode === 'exam') pts += score(q, session.ans[id] || newAnswer(q));
    else pts += session.res[id]?.pts || 0;
  }
  return { pts, max };
}
function saveResult() {
  const { pts, max } = totals();
  if (session.mode === 'practice' && Object.keys(session.res).length < 3) return;
  const rec = { id: session.id, title: session.title, subject: session.subject, mode: session.mode, ts: session.start, dur: Math.round(((session.end || Date.now()) - session.start) / 1000), pts, max: session.mode === 'exam' ? max : Object.values(session.res).reduce((a, r) => a + r.max, 0) };
  const i = state.exams.findIndex((e) => e.id === rec.id);
  if (i >= 0) state.exams[i] = rec; else state.exams.push(rec);
  save();
}

function runExam() {
  const end = session.start + session.minutes * 60e3;
  const timer = h('span', { class: 'timer' }, icon('timer'), '');
  const pg = page({ title: session.title, back: 'Przerwij', tabs: false, small: true, actions: [timer] });
  const b = pg.body;
  const navg = h('div', { class: 'qnav' });
  const box = h('div', { style: { padding: '0 16px' } });
  b.append(navg, box);
  let tick;
  const upd = () => {
    const left = Math.max(0, end - Date.now());
    const m = Math.floor(left / 60e3), s = Math.floor((left % 60e3) / 1000);
    timer.lastChild.textContent = ` ${m}:${String(s).padStart(2, '0')}`;
    if (!document.body.contains(timer)) { clearInterval(tick); return; }
    if (left <= 0) { clearInterval(tick); toast('Czas minął!'); haptic('warning'); finishExam(); }
  };
  tick = setInterval(upd, 1000); upd();
  function drawNav() {
    navg.innerHTML = '';
    session.qs.forEach((id, i) => {
      const q = C.qs[id];
      navg.appendChild(h('button', { class: (i === session.i ? 'cur' : q && session.ans[id] && isAnswered(q, session.ans[id]) ? 'done' : ''), onclick: () => { session.i = i; persist(); show(); } }, i + 1));
    });
  }
  function show() {
    drawNav();
    box.innerHTML = '';
    const q = C.qs[session.qs[session.i]];
    if (!q) return;
    const ans = session.ans[q.id] || (session.ans[q.id] = newAnswer(q));
    box.appendChild(questionView(q, { mode: 'exam', answer: ans, number: session.i + 1, onChange: () => { persist(); drawNav(); } }).el);
    const last = session.i === session.qs.length - 1;
    box.appendChild(h('div', { class: 'row mt' },
      h('button', { class: 'btn sec2', disabled: session.i === 0 ? true : null, onclick: () => { session.i--; persist(); show(); pg.scrollTo({ top: 0 }); } }, '‹ Poprzednie'),
      last ? h('button', { class: 'btn', onclick: askFinish }, 'Zakończ') : h('button', { class: 'btn', onclick: () => { session.i++; persist(); show(); pg.scrollTo({ top: 0 }); } }, 'Następne ›')));
    box.appendChild(h('button', { class: 'btn ghost mt', onclick: askFinish }, 'Oddaj arkusz'));
  }
  function askFinish() {
    const unanswered = session.qs.filter((id) => C.qs[id] && !isAnswered(C.qs[id], session.ans[id] || newAnswer(C.qs[id]))).length;
    confirmSheet('Oddać arkusz?', unanswered ? `Bez odpowiedzi: ${unanswered} ${plural(unanswered, 'zadanie', 'zadania', 'zadań')}.` : 'Wszystkie zadania mają odpowiedź.', 'Oddaj i sprawdź', finishExam);
  }
  function finishExam() {
    clearInterval(tick);
    session.done = true; session.end = Math.min(Date.now(), end); persist();
    // zapisz wyniki zadań zamkniętych (otwarte po samoocenie)
    for (const id of session.qs) { const q = C.qs[id]; if (q && q.t !== 'open') recordAnswer(id, score(q, session.ans[id] || newAnswer(q)), q.p); }
    saveResult();
    go('/test/result', { replace: true });
  }
  show();
  return pg;
}

export function result() {
  const pg = page({ title: 'Wynik', back: true, tabs: false });
  const b = pg.body;
  if (!session) { b.appendChild(emptyState('checklist', 'Brak wyniku.')); return pg; }
  const head = h('div', { class: 'sec card pad center' });
  b.appendChild(head);
  function drawHead() {
    const { pts, max } = session.mode === 'exam' ? totals() : { pts: Object.values(session.res).reduce((a, r) => a + r.pts, 0), max: Object.values(session.res).reduce((a, r) => a + r.max, 0) };
    const pct = max ? (100 * pts) / max : 0;
    const label = pct >= 90 ? 'Poziom laureata!' : pct >= 50 ? 'Poziom finalisty' : 'Poniżej progu finalisty';
    const openLeft = session.mode === 'exam' ? session.qs.filter((id) => C.qs[id]?.t === 'open' && !session.ans[id]?.graded).length : 0;
    head.replaceChildren(
      h('div', { class: 'score' }, String(Math.round(pts * 10) / 10).replace('.', ','), h('small', null, ' / ' + max)),
      h('div', { style: { fontSize: '20px', fontWeight: 700, marginTop: '6px' } }, Math.round(pct) + '% — ' + label),
      h('div', { class: 'mt' }, bar(pct / 100)),
      h('div', { class: 'small muted mt' }, session.end ? `Czas: ${Math.round((session.end - session.start) / 60e3)} min` : ''),
      openLeft ? h('div', { class: 'pill dark mt' }, `Oceń jeszcze ${openLeft} ${plural(openLeft, 'zadanie otwarte', 'zadania otwarte', 'zadań otwartych')} według klucza ↓`) : null);
    saveResult();
  }
  drawHead();
  b.appendChild(h('div', { class: 'sec row' },
    h('button', { class: 'btn sm sec2', onclick: () => { clearSession(); go('/tests', { replace: true }); } }, 'Zamknij'),
    h('button', { class: 'btn sm', onclick: () => { const ids = session.qs.filter((id) => { const q = C.qs[id]; if (!q) return false; const p = session.mode === 'exam' ? score(q, session.ans[id] || newAnswer(q)) : session.res[id]?.pts; return p == null || p < q.p; }); if (!ids.length) { toast('Wszystko dobrze!'); return; } startTest({ ids, count: ids.length, mode: 'practice', ordered: true, title: 'Poprawa błędów' }); } }, 'Popraw błędne')));
  const box = h('div', { style: { padding: '0 16px' } });
  b.appendChild(h('div', { class: 'sech', style: { margin: '22px 20px 0' } }, h('h3', null, 'Przegląd zadań z kluczem')));
  b.appendChild(box);
  session.qs.forEach((id, i) => {
    const q = C.qs[id]; if (!q) return;
    const ans = session.ans[id] || newAnswer(q);
    box.appendChild(questionView(q, { mode: 'review', answer: ans, number: i + 1, onChange: () => {
      persist();
      if (q.t === 'open') { const p = score(q, ans); const r = state.q[id] || (state.q[id] = { n: 1, ok: 0 }); r.pts = p; r.max = q.p; r.last = Date.now(); r.wrong = p < q.p; if (p >= q.p) r.ok = Math.max(1, r.ok); save(); }
      drawHead();
    } }).el);
  });
  return pg;
}

export function mistakes() {
  const pg = page({ title: 'Bank błędów', back: true });
  const b = pg.body;
  const wrong = Object.entries(state.q).filter(([id, r]) => r.wrong && C.qs[id]).sort((a, b) => b[1].last - a[1].last);
  if (!wrong.length) { b.appendChild(emptyState('target', 'Nie masz zadań do poprawy. Każde źle rozwiązane zadanie trafi tutaj, dopóki nie rozwiążesz go poprawnie.')); return pg; }
  b.appendChild(h('div', { class: 'sec' }, h('button', { class: 'btn', onclick: () => startTest({ ids: wrong.map(([id]) => id), count: wrong.length, mode: 'practice', title: 'Bank błędów' }) }, icon('play'), `Popraw wszystkie (${wrong.length})`)));
  for (const s of SUBJECTS) {
    const items = wrong.filter(([id]) => C.qs[id].subject === s.id);
    if (!items.length) continue;
    b.appendChild(section(s.name + ` (${items.length})`, list(items.slice(0, 50).map(([id, r]) => {
      const q = C.qs[id];
      const txt = q.stem.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 90);
      return cell({ title: txt + (txt.length >= 90 ? '…' : ''), sub: `${C.sections[q.section]?.title} · ${r.n}× próba · ostatnio ${(r.pts ?? 0).toString().replace('.', ',')}/${q.p} pkt`, onclick: () => startTest({ ids: [id], count: 1, mode: 'practice', title: 'Poprawa' }) });
    }))));
  }
  return pg;
}

export function archive(_, query) {
  const pg = page({ title: 'Arkusze kuratorium', sub: 'Oryginały z kluczami — otwierają się w Safari', back: true });
  const b = pg.body;
  const A = C.archive || { items: [] };
  let subj = query.s || 'fiz';
  const chips = h('div', { class: 'chips', style: { padding: '2px 16px 4px', margin: '0' } });
  const body = h('div');
  const draw = () => {
    chips.replaceChildren(...SUBJECTS.map((s) => h('button', { class: 'chip' + (s.id === subj ? ' on' : ''), onclick: () => { subj = s.id; haptic('select'); draw(); } }, s.name)));
    body.innerHTML = '';
    const years = [...new Set(A.items.filter((x) => x.subj === subj).map((x) => x.year))];
    for (const y of years) {
      const rows = A.items.filter((x) => x.subj === subj && x.year === y).sort((a, b) => ['woj', 'rej', 'szk'].indexOf(a.stage) - ['woj', 'rej', 'szk'].indexOf(b.stage));
      body.appendChild(section(y, list(rows.map((r) => h('div', { class: 'cell' },
        h('span', { class: 't' }, h('b', null, STAGES[r.stage]), h('small', null, r.key ? 'test + model odpowiedzi' : 'test (bez klucza)')),
        h('span', { class: 'r' },
          h('button', { class: 'btn sm sec2', onclick: () => window.openExternal(r.test) }, 'Test'),
          r.key ? h('button', { class: 'btn sm', onclick: () => window.openExternal(r.key) }, 'Klucz') : null))))));
    }
  };
  b.append(h('div', { class: 'sec', style: { margin: '6px 0 0' } }, chips), body);
  draw();
  if (A.facts) b.appendChild(section('Co warto wiedzieć', h('div', { class: 'card pad small' }, h('ul', { style: { margin: 0, paddingLeft: '18px' } }, A.facts.map((f) => h('li', { style: { margin: '4px 0' } }, f))))));
  b.appendChild(section(null, list(
    cell({ ic: 'link', title: 'Strona konkursów kuratorium', sub: 'Komunikaty, terminy, wyniki', onclick: () => window.openExternal(A.source) }),
    A.tables ? cell({ ic: 'table', title: 'Karta tablic chemicznych CKE', sub: 'Dozwolona na konkursie z chemii', onclick: () => window.openExternal(A.tables) }) : null)));
  b.appendChild(h('div', { class: 'foot' }, 'Wskazówka: rozwiąż arkusz na kartce z zegarem (120 min), potem sprawdź się z modelem odpowiedzi. Pliki .docx otwierają się w podglądzie Safari.'));
  return pg;
}

export function history() {
  const pg = page({ title: 'Historia wyników', back: true });
  const b = pg.body;
  const ex = state.exams.slice().reverse();
  if (!ex.length) { b.appendChild(emptyState('chart', 'Tu pojawią się wyniki testów i arkuszy próbnych.')); return pg; }
  b.appendChild(h('div', { class: 'sec' }, list(ex.map((e) => {
    const pct = e.max ? Math.round((100 * e.pts) / e.max) : 0;
    return cell({ ic: icon(e.subject || 'checklist'), icSoft: e.mode !== 'exam', title: e.title, sub: `${fmtDate(e.ts)} · ${Math.round(e.dur / 60)} min · ${String(Math.round(e.pts * 10) / 10).replace('.', ',')}/${e.max} pkt`, right: pct + '%' });
  }))));
  return pg;
}
window.openExternal = (url) => native.openURL(url);
