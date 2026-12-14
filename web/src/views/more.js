import { h, icon, page, section, list, cell, bar, plural, haptic, emptyState, toast, confirmSheet, seg, sheet as modal, hydrate, navBtn } from '../ui.js';
import { state, save, applyTheme, exportData, importData, resetAll, DEFAULT_SETTINGS, dayKey, streak } from '../store.js';
import { C, SUBJECTS, STAGES, search as doSearch, checkUpdates, applyUpdates, installPack, resetPacks, subjectStats, sectionMastery, updateBase } from '../content.js';
import { native } from '../native.js';
import { mountWidgets } from '../widgets/index.js';

export function more() {
  const pg = page({ title: 'Więcej' });
  const b = pg.body;
  b.appendChild(section(null, list(
    cell({ ic: 'search', title: 'Szukaj', onclick: () => go('/search') }),
    cell({ ic: 'tool', title: 'Narzędzia interaktywne', onclick: () => go('/tools') }),
    cell({ ic: 'doc', title: 'Ściągawki i tablice', onclick: () => go('/sheets/all') }),
    cell({ ic: 'bookmark', title: 'Zakładki', onclick: () => go('/marks') }),
    cell({ ic: 'chart', title: 'Statystyki', onclick: () => go('/stats') }),
  )));
  b.appendChild(section('Dane', list(
    cell({ ic: 'share', title: 'Synchronizacja i kopia', sub: 'Eksport i import postępu na inne urządzenie', onclick: () => go('/sync') }),
    cell({ ic: 'refresh', title: 'Aktualizacje', sub: 'Nowe lekcje, fiszki i zadania', onclick: () => go('/updates') }),
  )));
  b.appendChild(section(null, list(
    cell({ ic: 'gear', title: 'Ustawienia', onclick: () => go('/settings') }),
    cell({ ic: 'info', title: 'O aplikacji', onclick: () => go('/about') }),
  )));
  return pg;
}

export function search() {
  const pg = page({ title: 'Szukaj', back: true });
  const b = pg.body;
  const res = h('div');
  const inp = h('input', { type: 'search', placeholder: 'np. soczewka, izomeria, kodon…', autocomplete: 'off', autocorrect: 'off', autocapitalize: 'off', spellcheck: 'false' });
  let t;
  inp.oninput = () => { clearTimeout(t); t = setTimeout(draw, 160); };
  function draw() {
    const q = inp.value.trim();
    res.innerHTML = '';
    if (q.length < 2) { res.appendChild(emptyState('search', 'Wpisz co najmniej 2 znaki. Szukam w lekcjach, fiszkach i ściągawkach.')); return; }
    const r = doSearch(q);
    if (!r.length) { res.appendChild(emptyState('search', 'Brak wyników.')); return; }
    res.appendChild(h('div', { class: 'sec' }, list(r.map((e) => cell({
      ic: e.kind === 'lekcja' ? 'book' : e.kind === 'fiszka' ? 'cards' : 'doc', icSoft: e.kind !== 'lekcja',
      title: e.title, sub: e.kind + ' · ' + e.snip,
      onclick: () => {
        if (e.kind === 'lekcja') go('/l/' + e.id);
        else if (e.kind === 'ściąga') go('/sheet/' + e.id);
        else { const c = C.cards[e.id]; modal('Fiszka', h('div', { class: 'pad' }, h('div', { class: 'card pad', html: c.f, style: { fontWeight: 600 } }), h('div', { class: 'card pad mt', html: c.b }), c.lesson ? h('button', { class: 'btn sec2 mt', onclick: () => { document.querySelector('.sheetbg')?.click(); go('/l/' + c.lesson); } }, 'Przejdź do lekcji') : null)); }
      },
    })))));
  }
  b.appendChild(h('div', { class: 'search', style: { marginTop: '4px' } }, icon('search'), inp));
  b.appendChild(res);
  draw();
  pg.addEventListener('shown', () => setTimeout(() => inp.focus(), 350));
  return pg;
}

export function settings() {
  const pg = page({ title: 'Ustawienia', back: true });
  const b = pg.body;
  const S = state.settings;
  const set = (k, v) => { S[k] = v; save(); };
  b.appendChild(section('Wygląd', h('div', { class: 'card pad' }, seg([['auto', 'Automatyczny'], ['light', 'Jasny'], ['dark', 'Ciemny']], S.theme, (v) => { set('theme', v); applyTheme(); }))));
  const tog = (k, title, sub) => h('label', { class: 'cell' }, h('span', { class: 't' }, h('b', null, title), sub ? h('small', null, sub) : null),
    h('input', { type: 'checkbox', class: 'toggle', checked: S[k] ? true : null, onchange: (e) => { set(k, e.target.checked); haptic('select'); } }));
  b.appendChild(section(null, list(tog('haptics', 'Wibracje', 'Delikatne wibracje przy odpowiedziach'))));
  const stepper = (k, title, step, min, max) => {
    const out = h('b', { style: { minWidth: '36px', textAlign: 'center' } }, S[k]);
    const ch = (d) => { set(k, Math.max(min, Math.min(max, S[k] + d))); out.textContent = S[k]; haptic('select'); };
    return h('div', { class: 'cell' }, h('span', { class: 't' }, h('b', null, title)), h('span', { class: 'r' },
      h('button', { class: 'btn sm sec2', onclick: () => ch(-step) }, '−'), out, h('button', { class: 'btn sm sec2', onclick: () => ch(step) }, '+')));
  };
  b.appendChild(section('Cele dzienne', list(stepper('goalCards', 'Fiszki dziennie', 10, 10, 500), stepper('goalQuestions', 'Zadania dziennie', 5, 5, 200), stepper('newPerDay', 'Nowe fiszki dziennie', 5, 0, 300))));
  b.appendChild(section('Terminy etapów wojewódzkich', list(SUBJECTS.map((s) =>
    h('label', { class: 'cell' }, h('span', { class: 't' }, h('b', null, s.name)),
      h('input', { type: 'datetime-local', class: 'input', style: { width: 'auto', height: '36px', fontSize: '15px' }, value: S.examDates[s.id], onchange: (e) => { S.examDates[s.id] = e.target.value; save(); } }))))));
  b.appendChild(h('div', { class: 'foot' }, 'Terminy WKP 2026/2027 wg kuratorium: fizyka 12.02, chemia 22.02, matematyka 25.02, biologia 26.02.2027, godz. 10:00.'));
  b.appendChild(section('Aktualizacje', h('div', { class: 'card pad' },
    h('div', { class: 'small muted', style: { marginBottom: '8px' } }, 'Adres, z którego aplikacja pobiera nowe treści (strona GitHub Pages repozytorium).'),
    h('input', { class: 'input', value: S.updateBase || '', placeholder: window.__PAGES__ || 'https://…github.io/laureat/', onchange: (e) => set('updateBase', e.target.value.trim()) }))));
  b.appendChild(section(null, list(
    cell({ ic: 'refresh', icSoft: true, title: 'Przywróć domyślne ustawienia', onclick: () => confirmSheet('Przywrócić ustawienia?', 'Postęp nauki zostanie zachowany.', 'Przywróć', () => { state.settings = structuredClone(DEFAULT_SETTINGS); save(); applyTheme(); window.refreshView(); }) }),
    cell({ ic: 'trash', icSoft: true, title: 'Usuń cały postęp', sub: 'Nieodwracalne — najpierw zrób eksport', onclick: () => confirmSheet('Usunąć cały postęp?', 'Wszystkie fiszki, wyniki i notatki zostaną wyzerowane. Tego nie da się cofnąć.', 'Usuń wszystko', () => { resetAll(); toast('Postęp usunięty'); go('/', { replace: true }); }) }),
  )));
  return pg;
}

export function sync() {
  const pg = page({ title: 'Synchronizacja', back: true });
  const b = pg.body;
  const cards = Object.keys(state.cards).length, qs = Object.keys(state.q).length;
  b.appendChild(h('div', { class: 'sec card pad' },
    h('p', { style: { marginTop: 0 } }, 'Cały postęp (fiszki, wyniki, notatki, zakładki, ustawienia) mieści się w jednym pliku. Zapisz go i wczytaj na dowolnym urządzeniu — w aplikacji na iPhonie albo w wersji przeglądarkowej na komputerze lub iPadzie.'),
    h('div', { class: 'small muted' }, `Teraz: ${cards} fiszek w nauce, ${qs} rozwiązanych zadań, ${state.exams.length} wyników.`)));
  b.appendChild(section('Eksport', list(cell({ ic: 'share', title: 'Eksportuj postęp', sub: 'Zapisz plik w Plikach, AirDrop, wyślij…', onclick: async () => {
    const name = `Laureat-postep-${dayKey()}.json`;
    try { await native.shareFile(name, exportData()); } catch (e) { toast('Nie udało się: ' + e.message); }
  } }))));
  const file = h('input', { type: 'file', accept: '.json,application/json', style: { display: 'none' }, onchange: async (e) => {
    const f = e.target.files[0]; if (!f) return;
    const text = await f.text();
    e.target.value = '';
    const m = modal('Jak wczytać?', h('div', { class: 'pad' },
      h('p', { class: 'muted center', style: { marginTop: 0 } }, 'Połączenie zachowa najlepsze wyniki z obu urządzeń. Zastąpienie nadpisze wszystko na tym urządzeniu.'),
      h('button', { class: 'btn', onclick: () => doImport('merge') }, 'Połącz (zalecane)'),
      h('button', { class: 'btn sec2 mt', onclick: () => doImport('replace') }, 'Zastąp')));
    function doImport(mode) {
      m.close();
      try { importData(text, mode); haptic('success'); toast(mode === 'merge' ? 'Postęp połączony' : 'Postęp wczytany'); window.refreshView(); }
      catch (err) { haptic('error'); toast(err.message); }
    }
  } });
  b.appendChild(section('Import', list(cell({ ic: 'download', title: 'Wczytaj plik postępu', sub: 'Wybierz plik .json z eksportu', onclick: () => file.click() }))), file);
  b.appendChild(h('div', { class: 'foot' }, native.isNative
    ? 'Automatyczna kopia: aplikacja na bieżąco zapisuje plik „laureat-postep.json” w aplikacji Pliki → Na moim iPhonie → Laureat. Przed ponownym podpisaniem aplikacji (co 7 dni) nic nie musisz robić — dane zostają.'
    : 'W przeglądarce postęp zapisuje się w pamięci tej przeglądarki. Rób eksport co jakiś czas.'));
  return pg;
}

export function updates() {
  const pg = page({ title: 'Aktualizacje', back: true });
  const b = pg.body;
  const out = h('div');
  const rows = SUBJECTS.map((s) => {
    const subj = C.subjects[s.id]; const st = subjectStats(s.id);
    return cell({ ic: icon(s.id), title: s.name, sub: subj ? `wersja ${new Date(subj.built).toLocaleString('pl-PL', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })} · ${st.lessons} lekcji, ${st.cards} fiszek, ${st.qs} zadań` : 'brak' });
  });
  b.appendChild(section('Zainstalowane treści', list(rows)));
  b.appendChild(h('div', { class: 'sec' }, h('button', { class: 'btn', onclick: async (e) => {
    const btn = e.currentTarget; btn.disabled = true; btn.textContent = 'Sprawdzam…'; out.innerHTML = '';
    try {
      const r = await checkUpdates();
      btn.disabled = false; btn.replaceChildren(icon('refresh'), 'Sprawdź ponownie');
      if (!r.changes.length) out.appendChild(h('div', { class: 'sec card pad center' }, h('b', null, 'Treści są aktualne.')));
      else out.appendChild(h('div', { class: 'sec card pad' },
        h('b', null, 'Dostępne nowe treści:'),
        h('ul', null, r.changes.map((c) => h('li', null, `${c.name}: ${c.remote.lessons} lekcji, ${c.remote.cards} fiszek, ${c.remote.questions} zadań`))),
        h('button', { class: 'btn', onclick: async (ev) => { const bb = ev.currentTarget; bb.disabled = true; bb.textContent = 'Pobieram…'; try { await applyUpdates(r.changes); haptic('success'); toast('Zaktualizowano!'); window.refreshView(); } catch (err) { bb.disabled = false; bb.textContent = 'Spróbuj ponownie'; toast('Błąd: ' + err.message); } } }, icon('download'), 'Pobierz i zainstaluj')));
      if (r.app) out.appendChild(h('div', { class: 'sec card pad' }, h('b', null, `Nowa wersja aplikacji: ${r.app}`), h('p', { class: 'small muted' }, 'Nowe funkcje wymagają ponownej instalacji pliku .ipa (tak samo jak co 7 dni w Sideloadly). Treści pobierzesz powyżej bez reinstalacji.'),
        h('button', { class: 'btn sec2', onclick: () => native.openURL('https://github.com/' + (window.__REPO__ || '') + '/releases/latest') }, 'Strona pobierania')));
    } catch (err) { btn.disabled = false; btn.replaceChildren(icon('refresh'), 'Sprawdź aktualizacje'); out.appendChild(h('div', { class: 'sec card pad small' }, 'Nie udało się sprawdzić: ' + err.message)); }
  } }, icon('refresh'), 'Sprawdź aktualizacje')), out);
  const file = h('input', { type: 'file', accept: '.json,application/json', style: { display: 'none' }, onchange: async (e) => {
    const f = e.target.files[0]; if (!f) return;
    try { await installPack(JSON.parse(await f.text())); toast('Paczka zainstalowana'); window.refreshView(); } catch (err) { toast(err.message); }
    e.target.value = '';
  } });
  b.appendChild(section('Ręcznie', list(
    cell({ ic: 'download', icSoft: true, title: 'Wczytaj paczkę treści z pliku', sub: 'np. fiz.json', onclick: () => file.click() }),
    cell({ ic: 'trash', icSoft: true, title: 'Wróć do treści wbudowanych', onclick: () => confirmSheet('Usunąć pobrane treści?', 'Aplikacja wróci do wersji z instalacji. Postęp zostaje.', 'Usuń', async () => { await resetPacks(); location.reload(); }) }),
  )), file);
  b.appendChild(h('div', { class: 'foot' }, 'Źródło: ' + updateBase()));
  return pg;
}

export function stats() {
  const pg = page({ title: 'Statystyki', back: true });
  const b = pg.body;
  const days = Object.values(state.log);
  const tot = days.reduce((a, d) => ({ c: a.c + (d.c || 0), q: a.q + (d.q || 0) }), { c: 0, q: 0 });
  b.appendChild(h('div', { class: 'sec grid2' },
    h('div', { class: 'card pad' }, h('div', { class: 'score', style: { fontSize: '36px' } }, tot.c), h('div', { class: 'small muted' }, 'powtórzonych fiszek')),
    h('div', { class: 'card pad' }, h('div', { class: 'score', style: { fontSize: '36px' } }, tot.q), h('div', { class: 'small muted' }, 'rozwiązanych zadań')),
    h('div', { class: 'card pad' }, h('div', { class: 'score', style: { fontSize: '36px' } }, streak()), h('div', { class: 'small muted' }, 'dni z rzędu')),
    h('div', { class: 'card pad' }, h('div', { class: 'score', style: { fontSize: '36px' } }, Object.keys(state.log).length), h('div', { class: 'small muted' }, 'dni nauki'))));
  // aktywność — 10 tygodni
  const grid = h('div', { style: { display: 'grid', gridTemplateColumns: 'repeat(10,1fr)', gap: '4px' } });
  const start = new Date(); start.setDate(start.getDate() - 69);
  const cols = [];
  for (let w = 0; w < 10; w++) { const col = h('div', { style: { display: 'grid', gap: '4px' } }); cols.push(col); grid.appendChild(col); }
  for (let i = 0; i < 70; i++) {
    const d = new Date(start); d.setDate(start.getDate() + i);
    const e = state.log[dayKey(d)]; const v = e ? (e.c || 0) + 3 * (e.q || 0) : 0;
    const op = v === 0 ? 0.08 : Math.min(1, 0.25 + v / 120);
    cols[Math.floor(i / 7)].appendChild(h('div', { title: dayKey(d), style: { aspectRatio: '1', borderRadius: '4px', background: 'var(--label)', opacity: op } }));
  }
  b.appendChild(section('Aktywność (10 tygodni)', h('div', { class: 'card pad' }, grid)));
  for (const s of SUBJECTS) {
    const subj = C.subjects[s.id]; if (!subj) continue;
    b.appendChild(section(s.name, list(subj.sections.filter((x) => x.lessons.length || x.questions.length).map((x) => {
      const m = sectionMastery(x);
      const ans = x.questions.filter((q) => state.q[q.id]); const acc = ans.length ? ans.filter((q) => !state.q[q.id].wrong).length / ans.length : null;
      return h('div', { class: 'cell', style: { display: 'block' } }, h('div', { style: { display: 'flex', justifyContent: 'space-between', fontSize: '15px' } }, h('span', null, x.title), h('b', null, Math.round(m * 100) + '%')),
        h('div', { style: { margin: '6px 0 2px' } }, bar(m)), h('div', { class: 'small muted' }, `${STAGES[x.stage]} · skuteczność ${acc == null ? '—' : Math.round(acc * 100) + '%'}`));
    }))));
  }
  return pg;
}

export function about() {
  const pg = page({ title: 'O aplikacji', back: true });
  const b = pg.body;
  b.appendChild(h('div', { class: 'sec card pad center' },
    h('img', { src: 'icon-180.png', style: { width: '84px', height: '84px', borderRadius: '20px' }, alt: '' }),
    h('h2', { style: { margin: '10px 0 2px' } }, 'Laureat'),
    h('div', { class: 'muted small' }, 'Wersja ' + (window.__APP_VERSION__ || '') + ' · treści z ' + new Date(window.__BUILT__ || Date.now()).toLocaleDateString('pl-PL')),
    h('p', { class: 'small' }, 'Przygotowanie do Wojewódzkich Konkursów Przedmiotowych (Kuratorium Oświaty w Łodzi, 2026/2027): biologia, chemia, fizyka, matematyka.')));
  b.appendChild(section('Instalacja na iPhonie', h('div', { class: 'card pad small' },
    h('ol', { style: { margin: 0, paddingLeft: '18px' } },
      h('li', null, 'Aplikacja jest podpisana Twoim darmowym Apple ID przez Sideloadly — ważność 7 dni.'),
      h('li', null, 'Co tydzień: podłącz iPhone’a do komputera i w Sideloadly wgraj ten sam plik .ipa z tym samym Apple ID (albo włącz automatyczne odświeżanie). Postęp zostaje.'),
      h('li', null, 'Nowe treści pobierzesz bez reinstalacji: Więcej → Aktualizacje.')))));
  b.appendChild(section('Źródła', h('div', { class: 'card pad small' },
    h('p', { style: { marginTop: 0 } }, 'Zakres: „Zakres wymagań” WKP 2026/2027 Kuratorium Oświaty w Łodzi. Zadania w aplikacji są autorskie, wzorowane na typach zadań z oficjalnych arkuszy; oryginały z kluczami są podlinkowane w Testy → Oficjalne arkusze.'),
    h('p', { style: { marginBottom: 0 } }, 'Jeśli zauważysz błąd merytoryczny, zanotuj go w notatkach lekcji — poprawki trafią w aktualizacji treści.'))));
  return pg;
}

export function marks() {
  const pg = page({ title: 'Zakładki', back: true });
  const b = pg.body;
  const ids = Object.keys(state.marks).filter((id) => C.lessons[id]).sort((a, b) => state.marks[b] - state.marks[a]);
  if (!ids.length) { b.appendChild(emptyState('bookmark', 'Dodaj lekcję do zakładek ikoną w prawym górnym rogu lekcji.')); return pg; }
  b.appendChild(h('div', { class: 'sec' }, list(ids.map((id) => cell({ ic: icon(C.lessons[id].subject), title: C.lessons[id].title, sub: C.sections[C.lessons[id].section]?.title, onclick: () => go('/l/' + id) })))));
  return pg;
}

export function sheets({ id }) {
  const pg = page({ title: 'Ściągawki', back: true });
  const b = pg.body;
  const subs = id === 'all' ? SUBJECTS : SUBJECTS.filter((s) => s.id === id);
  let any = false;
  for (const s of subs) {
    const sh = C.subjects[s.id]?.sheets || [];
    if (!sh.length) continue; any = true;
    b.appendChild(section(s.name, list(sh.map((x) => cell({ ic: 'doc', icSoft: true, title: x.title, onclick: () => go('/sheet/' + x.id) })))));
  }
  if (!any) b.appendChild(emptyState('doc', 'Brak ściągawek.'));
  return pg;
}
export function sheet({ id }) {
  const sh = C.sheets[id];
  const pg = page({ title: sh?.title || 'Ściąga', back: true, small: true });
  if (!sh) return pg;
  const el = h('div', { class: 'sheet lesson', html: '<h1>' + sh.title + '</h1>' + sh.html });
  pg.body.appendChild(el);
  hydrate(el); mountWidgets(el);
  return pg;
}
