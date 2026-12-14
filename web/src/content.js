// Ładowanie treści (wbudowane + pobrane aktualizacje w IndexedDB) i indeksy
import { native } from './native.js';
import { state } from './store.js';

export const SUBJECTS = [
  { id: 'fiz', name: 'Fizyka', g: 'g-fiz' },
  { id: 'chem', name: 'Chemia', g: 'g-chem' },
  { id: 'mat', name: 'Matematyka', g: 'g-mat' },
  { id: 'bio', name: 'Biologia', g: 'g-bio' },
];
export const STAGES = { woj: 'Etap wojewódzki', rej: 'Etap rejonowy', szk: 'Etap szkolny' };
export const C = { subjects: {}, lessons: {}, sections: {}, cards: {}, qs: {}, sheets: {}, archive: [], meta: {} };

// ---- IndexedDB ----
function idb() {
  return new Promise((res, rej) => {
    const r = indexedDB.open('laureat', 1);
    r.onupgradeneeded = () => r.result.createObjectStore('packs');
    r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error);
  });
}
async function idbGet(key) {
  try { const db = await idb(); return await new Promise((res) => { const t = db.transaction('packs').objectStore('packs').get(key); t.onsuccess = () => res(t.result); t.onerror = () => res(null); }); } catch { return null; }
}
async function idbSet(key, val) {
  const db = await idb();
  return new Promise((res, rej) => { const t = db.transaction('packs', 'readwrite'); t.objectStore('packs').put(val, key); t.oncomplete = res; t.onerror = () => rej(t.error); });
}
async function idbDel(key) { try { const db = await idb(); db.transaction('packs', 'readwrite').objectStore('packs').delete(key); } catch {} }

async function fetchJSON(url) { const r = await fetch(url); if (!r.ok) throw new Error(url); return r.json(); }

export async function loadContent() {
  const builtinManifest = await fetchJSON('content/manifest.json');
  C.meta.builtin = builtinManifest;
  const loads = SUBJECTS.map(async (s) => {
    const builtin = builtinManifest.subjects[s.id];
    let data = null;
    const pack = await idbGet('subj:' + s.id);
    if (pack && pack.built > (builtin?.built || 0)) data = pack;
    if (!data && builtin) data = await fetchJSON('content/' + builtin.file);
    if (data) index(data);
  });
  const arch = fetchJSON('content/archive.json').then((a) => { C.archive = a; }).catch(() => {});
  await Promise.all([...loads, arch]);
}

function index(subj) {
  C.subjects[subj.id] = subj;
  for (const sec of subj.sections) {
    sec.subject = subj.id;
    C.sections[sec.id] = sec;
    for (const l of sec.lessons) { l.section = sec.id; l.subject = subj.id; C.lessons[l.id] = l; }
    for (const c of sec.cards) { c.section = sec.id; c.subject = subj.id; C.cards[c.id] = c; }
    for (const q of sec.questions) { q.section = sec.id; q.subject = subj.id; C.qs[q.id] = q; }
  }
  for (const sh of subj.sheets || []) { sh.subject = subj.id; C.sheets[sh.id] = sh; }
}
function unindex(id) {
  const subj = C.subjects[id]; if (!subj) return;
  for (const sec of subj.sections) {
    delete C.sections[sec.id];
    sec.lessons.forEach((l) => delete C.lessons[l.id]);
    sec.cards.forEach((c) => delete C.cards[c.id]);
    sec.questions.forEach((q) => delete C.qs[q.id]);
  }
  (subj.sheets || []).forEach((s) => delete C.sheets[s.id]);
  delete C.subjects[id];
}

export function subjectStats(id) {
  const subj = C.subjects[id];
  let lessons = 0, read = 0, cards = 0, cardsSeen = 0, qs = 0, qOk = 0;
  for (const sec of subj?.sections || []) {
    for (const l of sec.lessons) { lessons++; if (state.lessons[l.id]?.done) read++; }
    for (const c of sec.cards) { cards++; if (state.cards[c.id]) cardsSeen++; }
    for (const q of sec.questions) { qs++; if (state.q[q.id]?.ok) qOk++; }
  }
  return { lessons, read, cards, cardsSeen, qs, qOk };
}
export function sectionMastery(sec) {
  const l = sec.lessons.length ? sec.lessons.filter((x) => state.lessons[x.id]?.done).length / sec.lessons.length : 0;
  const now = Date.now();
  const c = sec.cards.length ? sec.cards.filter((x) => { const s = state.cards[x.id]; return s && s.ivl >= 3; }).length / sec.cards.length : 0;
  const q = sec.questions.length ? sec.questions.filter((x) => state.q[x.id]?.ok && !state.q[x.id]?.wrong).length / sec.questions.length : 0;
  const parts = [sec.lessons.length && l, sec.cards.length && c, sec.questions.length && q].filter((x) => x !== 0 || true);
  const w = (sec.lessons.length ? 1 : 0) + (sec.cards.length ? 1 : 0) + (sec.questions.length ? 1 : 0);
  void now; void parts;
  return w ? ((sec.lessons.length ? l : 0) + (sec.cards.length ? c : 0) + (sec.questions.length ? q : 0)) / w : 0;
}

// ---- wyszukiwanie ----
let searchIdx = null;
const norm = (t) => t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/ł/g, 'l');
function strip(html) { return html.replace(/<span class="katex[\s\S]*?<\/span><\/span><\/span>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&[a-z]+;/g, ' ').replace(/\s+/g, ' '); }
export function search(qs) {
  if (!searchIdx) {
    searchIdx = [];
    for (const l of Object.values(C.lessons)) { const t = strip(l.html); searchIdx.push({ kind: 'lekcja', id: l.id, title: l.title, text: t, n: norm(l.title + ' ' + t) }); }
    for (const c of Object.values(C.cards)) { const t = strip(c.f + ' — ' + c.b); searchIdx.push({ kind: 'fiszka', id: c.id, title: strip(c.f), text: strip(c.b), n: norm(t) }); }
    for (const sh of Object.values(C.sheets)) { const t = strip(sh.html); searchIdx.push({ kind: 'ściąga', id: sh.id, title: sh.title, text: t, n: norm(sh.title + ' ' + t) }); }
  }
  const terms = norm(qs).split(/\s+/).filter((x) => x.length > 1);
  if (!terms.length) return [];
  const out = [];
  for (const e of searchIdx) {
    if (!terms.every((t) => e.n.includes(t))) continue;
    const inTitle = terms.filter((t) => norm(e.title).includes(t)).length;
    const pos = e.n.indexOf(terms[0]);
    const raw = e.text;
    const start = Math.max(0, pos - 50);
    out.push({ ...e, score: inTitle * 10 + (e.kind === 'lekcja' ? 3 : e.kind === 'ściąga' ? 2 : 1), snip: (start ? '…' : '') + raw.slice(start, start + 150) + '…' });
  }
  return out.sort((a, b) => b.score - a.score).slice(0, 60);
}

// ---- aktualizacje treści ----
export function updateBase() {
  return (state.settings.updateBase || window.__PAGES__ || '').replace(/\/?$/, '/');
}
export async function checkUpdates() {
  const base = updateBase();
  if (!base || base === '/') throw new Error('Brak adresu aktualizacji (Ustawienia → Aktualizacje).');
  const man = JSON.parse(await native.fetchText(base + 'content/manifest.json?t=' + Date.now()));
  const changes = [];
  for (const s of SUBJECTS) {
    const remote = man.subjects[s.id]; const cur = C.subjects[s.id];
    if (remote && (!cur || remote.built > (cur.built || 0))) changes.push({ id: s.id, name: s.name, remote });
  }
  let app = null;
  if (man.app && window.__APP_VERSION__ && man.app !== window.__APP_VERSION__) app = man.app;
  return { changes, app, manifest: man };
}
export async function applyUpdates(changes) {
  const base = updateBase();
  for (const ch of changes) {
    const data = JSON.parse(await native.fetchText(base + 'content/' + ch.remote.file + '?t=' + Date.now()));
    await installPack(data);
  }
  searchIdx = null;
}
export async function installPack(data) {
  if (!data || !data.id || !Array.isArray(data.sections)) throw new Error('Nieprawidłowa paczka treści.');
  await idbSet('subj:' + data.id, data);
  unindex(data.id); index(data); searchIdx = null;
}
export async function resetPacks() { for (const s of SUBJECTS) await idbDel('subj:' + s.id); }
