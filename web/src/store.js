// Stan postępu: localStorage + kopia w pliku natywnym, eksport/import z łączeniem
import { native } from './native.js';

const KEY = 'laureat.v1';
export const DEFAULT_SETTINGS = {
  theme: 'auto', haptics: true, newPerDay: 25, goalCards: 40, goalQuestions: 15,
  examDates: { fiz: '2027-02-12T10:00', chem: '2027-02-22T10:00', mat: '2027-02-25T10:00', bio: '2027-02-26T10:00' },
  examMinutes: 120, updateBase: '', name: '',
};
function fresh() {
  return { v: 1, created: Date.now(), updated: Date.now(), settings: structuredClone(DEFAULT_SETTINGS),
    cards: {}, q: {}, lessons: {}, notes: {}, marks: {}, reqs: {}, exams: [], log: {}, recent: [], newToday: {} };
}
export let state = fresh();
const listeners = new Set();
export function onChange(fn) { listeners.add(fn); return () => listeners.delete(fn); }

function normalize(s) {
  const f = fresh();
  const out = { ...f, ...s };
  out.settings = { ...f.settings, ...(s.settings || {}) };
  out.settings.examDates = { ...f.settings.examDates, ...(s.settings?.examDates || {}) };
  for (const k of ['cards', 'q', 'lessons', 'notes', 'marks', 'reqs', 'log', 'newToday']) out[k] = s[k] || {};
  out.exams = s.exams || []; out.recent = s.recent || [];
  return out;
}

export async function loadState() {
  let local = null, file = null;
  try { local = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch {}
  try { const t = await native.loadState(); if (t) file = JSON.parse(t); } catch {}
  // weź nowszą kopię (ochrona przed wyczyszczeniem pamięci WebKit)
  let pick = local;
  if (file && (!local || (file.updated || 0) > (local.updated || 0))) pick = file;
  state = normalize(pick || fresh());
  applyTheme();
  return state;
}

let saveT = null, nativeT = null;
export function save() {
  state.updated = Date.now();
  clearTimeout(saveT);
  saveT = setTimeout(() => {
    const json = JSON.stringify(state);
    try { localStorage.setItem(KEY, json); } catch {}
    clearTimeout(nativeT);
    nativeT = setTimeout(() => native.saveState(json), 600);
  }, 120);
  listeners.forEach((fn) => { try { fn(); } catch {} });
}
export function flush() {
  const json = JSON.stringify(state);
  try { localStorage.setItem(KEY, json); } catch {}
  native.saveState(json);
}
window.addEventListener('pagehide', flush);
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') flush(); });

export function applyTheme() {
  const t = state.settings.theme;
  const dark = t === 'dark' || (t === 'auto' && matchMedia('(prefers-color-scheme: dark)').matches);
  document.documentElement.classList.toggle('dark', dark);
  const meta = document.querySelector('meta[name=theme-color]');
  if (meta) meta.content = dark ? '#000000' : '#f2f2f7';
  native.setTheme(t);
}
matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change', applyTheme);

// Dziennik aktywności (cele dzienne, seria dni)
export function dayKey(d = new Date()) {
  return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
}
export function logActivity(kind, n = 1) {
  const k = dayKey();
  const e = state.log[k] || (state.log[k] = { c: 0, q: 0, l: 0 });
  e[kind] = (e[kind] || 0) + n;
  save();
}
export function streak() {
  let n = 0; const d = new Date();
  const active = (k) => { const e = state.log[k]; return e && (e.c + e.q + (e.l || 0)) > 0; };
  if (!active(dayKey(d))) d.setDate(d.getDate() - 1);
  while (active(dayKey(d))) { n++; d.setDate(d.getDate() - 1); }
  return n;
}
export function pushRecent(item) {
  state.recent = [item, ...state.recent.filter((r) => r.id !== item.id)].slice(0, 12);
  save();
}

// Odpowiedzi na pytania
export function recordAnswer(qid, pts, max) {
  const r = state.q[qid] || (state.q[qid] = { n: 0, ok: 0 });
  r.n++; r.last = Date.now(); r.pts = pts; r.max = max;
  const good = pts >= max;
  if (good) r.ok++;
  r.wrong = !good;           // trafia do banku błędów
  if (good && r.fixed == null && r.everWrong) r.fixed = Date.now();
  if (!good) { r.everWrong = true; r.fixed = null; }
  logActivity('q');
}

// ---------- eksport / import ----------
export function exportData() {
  return JSON.stringify({ app: 'laureat', format: 1, exported: new Date().toISOString(), state }, null, 0);
}
function newer(a, b, f = 'last') { return (b?.[f] || 0) > (a?.[f] || 0) ? b : a; }
export function importData(text, mode = 'merge') {
  let data;
  try { data = JSON.parse(text); } catch { throw new Error('To nie jest poprawny plik JSON.'); }
  const inc = data?.state;
  if (data?.app !== 'laureat' || !inc) throw new Error('To nie jest plik postępu aplikacji Laureat.');
  const s = normalize(inc);
  if (mode === 'replace') { state = s; save(); applyTheme(); return { mode }; }
  const m = state;
  for (const [id, c] of Object.entries(s.cards)) m.cards[id] = newer(m.cards[id], c);
  for (const [id, q] of Object.entries(s.q)) m.q[id] = newer(m.q[id], q);
  for (const [id, l] of Object.entries(s.lessons)) m.lessons[id] = newer(m.lessons[id], l, 'read');
  for (const [id, n] of Object.entries(s.notes)) if (!m.notes[id] || (n && n.length > m.notes[id].length)) m.notes[id] = n;
  Object.assign(m.marks, s.marks);
  for (const [id, v] of Object.entries(s.reqs)) m.reqs[id] = Math.max(m.reqs[id] || 0, v);
  const ids = new Set(m.exams.map((e) => e.id));
  for (const e of s.exams) if (!ids.has(e.id)) m.exams.push(e);
  m.exams.sort((a, b) => a.ts - b.ts);
  for (const [d, e] of Object.entries(s.log)) {
    const cur = m.log[d] || { c: 0, q: 0, l: 0 };
    m.log[d] = { c: Math.max(cur.c || 0, e.c || 0), q: Math.max(cur.q || 0, e.q || 0), l: Math.max(cur.l || 0, e.l || 0) };
  }
  if ((s.updated || 0) > (m.updated || 0)) m.settings = s.settings;
  save(); applyTheme();
  return { mode };
}
export function resetAll() { state = fresh(); save(); applyTheme(); }
