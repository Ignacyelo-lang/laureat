// Powtórki rozłożone w czasie (wariant SM-2 z krokami nauki)
import { state, save, logActivity, dayKey } from './store.js';
import { C } from './content.js';

const MIN = 60e3, DAY = 864e5;
const STEPS = [1 * MIN, 10 * MIN];
const MAX_IVL = 45;

function endOfToday() { const d = new Date(); d.setHours(23, 59, 59, 999); return d.getTime(); }

export function isDue(cs, now = Date.now()) {
  if (!cs) return false;
  if (cs.st === 1 || cs.st === 3) return cs.due <= now + 60e3;
  return cs.due <= endOfToday();
}
function inScope(c, scope) {
  if (!scope) return true;
  if (scope.subject && c.subject !== scope.subject) return false;
  if (scope.section && c.section !== scope.section) return false;
  if (scope.lesson && c.lesson !== scope.lesson) return false;
  return true;
}
export function dueCount(scope) {
  let n = 0; const now = Date.now();
  for (const c of Object.values(C.cards)) if (inScope(c, scope) && isDue(state.cards[c.id], now)) n++;
  return n;
}
export function newCount(scope) {
  let n = 0;
  for (const c of Object.values(C.cards)) if (inScope(c, scope) && !state.cards[c.id]) n++;
  return n;
}
export function newLeftToday() {
  return Math.max(0, state.settings.newPerDay - (state.newToday[dayKey()] || 0));
}
export function buildQueue(scope, mode = 'due', limit = 200) {
  const all = Object.values(C.cards).filter((c) => inScope(c, scope));
  if (mode === 'cram') return shuffle(all).slice(0, limit);
  const now = Date.now();
  const learn = [], review = [], fresh = [];
  for (const c of all) {
    const cs = state.cards[c.id];
    if (!cs) fresh.push(c);
    else if (isDue(cs, now)) (cs.st === 2 ? review : learn).push(c);
  }
  learn.sort((a, b) => state.cards[a.id].due - state.cards[b.id].due);
  review.sort((a, b) => state.cards[a.id].due - state.cards[b.id].due);
  let newN = mode === 'new' ? limit : newLeftToday();
  if (scope?.section || scope?.lesson) newN = Math.max(newN, mode === 'due' ? 20 : 0);
  // nowe karty w kolejności z treści (dział po dziale)
  const queue = [...learn, ...shuffle(review), ...fresh.slice(0, newN)];
  return queue.slice(0, limit);
}
function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

function nextState(cs, g, now = Date.now()) {
  const s = cs ? { ...cs } : { st: 0, step: 0, ivl: 0, ef: 2.5, reps: 0, lapses: 0 };
  s.reps++; s.last = now;
  const fuzz = (d) => (d > 2 ? Math.round(d * (0.95 + Math.random() * 0.1)) : d);
  if (s.st === 0 || s.st === 1) {
    s.st = 1;
    if (g === 1) { s.step = 0; s.due = now + STEPS[0]; }
    else if (g === 2) { s.due = now + (s.step === 0 ? 6 * MIN : STEPS[s.step]); }
    else if (g === 3) {
      s.step++;
      if (s.step >= STEPS.length) { s.st = 2; s.ivl = 1; s.due = now + DAY; }
      else s.due = now + STEPS[s.step];
    } else { s.st = 2; s.ivl = 4; s.due = now + 4 * DAY; }
  } else if (s.st === 3) {
    if (g === 1) s.due = now + STEPS[1];
    else { s.st = 2; s.due = now + Math.max(1, s.ivl) * DAY; }
  } else {
    if (g === 1) { s.lapses++; s.ef = Math.max(1.3, s.ef - 0.2); s.st = 3; s.ivl = Math.max(1, Math.round(s.ivl * 0.4)); s.due = now + STEPS[1]; }
    else {
      if (g === 2) { s.ef = Math.max(1.3, s.ef - 0.15); s.ivl = Math.max(s.ivl + 1, Math.round(s.ivl * 1.2)); }
      if (g === 3) s.ivl = Math.max(s.ivl + 1, Math.round(s.ivl * s.ef));
      if (g === 4) { s.ef += 0.15; s.ivl = Math.max(s.ivl + 2, Math.round(s.ivl * s.ef * 1.3)); }
      s.ivl = Math.min(MAX_IVL, fuzz(s.ivl));
      s.due = now + s.ivl * DAY;
    }
  }
  return s;
}
export function previewLabels(id) {
  const cs = state.cards[id]; const now = Date.now();
  return [1, 2, 3, 4].map((g) => fmtIvl(nextState(cs, g, now).due - now));
}
function fmtIvl(ms) {
  if (ms < 60 * MIN) return Math.max(1, Math.round(ms / MIN)) + ' min';
  if (ms < DAY) return Math.round(ms / 36e5) + ' godz.';
  return Math.round(ms / DAY) + ' d';
}
export function grade(id, g, { cram = false } = {}) {
  logActivity('c');
  if (cram && state.cards[id]) return;
  const wasNew = !state.cards[id];
  state.cards[id] = nextState(state.cards[id], g);
  if (wasNew) { const k = dayKey(); state.newToday = { [k]: (state.newToday[k] || 0) + 1 }; }
  save();
}
// Prognoza: ile kart na najbliższe 7 dni
export function forecast(days = 7) {
  const out = new Array(days).fill(0);
  const start = new Date(); start.setHours(0, 0, 0, 0);
  for (const c of Object.values(C.cards)) {
    const cs = state.cards[c.id]; if (!cs) continue;
    const d = Math.floor((cs.due - start.getTime()) / DAY);
    if (d < 0) out[0]++; else if (d < days) out[d]++;
  }
  return out;
}
