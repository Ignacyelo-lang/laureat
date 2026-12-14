// Laureat — punkt wejścia: router, pasek kart, start
import './math.js';
import { h, icon, haptic } from './ui.js';
import { loadState, state, applyTheme } from './store.js';
import { loadContent } from './content.js';
import { native } from './native.js';
import { dueCount } from './srs.js';
import * as Home from './views/home.js';
import * as Learn from './views/learn.js';
import * as Review from './views/review.js';
import * as Tests from './views/tests.js';
import * as More from './views/more.js';
import * as Tools from './views/tools.js';

const ROUTES = [
  ['/', 'home', Home.home],
  ['/learn', 'learn', Learn.subjects],
  ['/s/:id', 'learn', Learn.subject],
  ['/sec/:id', 'learn', Learn.section],
  ['/l/:id', 'learn', Learn.lesson],
  ['/req/:id', 'learn', Learn.reqMap],
  ['/cards/:id', 'learn', Learn.cardList],
  ['/review', 'review', Review.hub],
  ['/review/run', 'review', Review.run, true],
  ['/tests', 'tests', Tests.hub],
  ['/test/run', 'tests', Tests.run, true],
  ['/test/result', 'tests', Tests.result, true],
  ['/exam/:id', 'tests', Tests.examIntro],
  ['/mistakes', 'tests', Tests.mistakes],
  ['/archive', 'tests', Tests.archive],
  ['/history', 'tests', Tests.history],
  ['/more', 'more', More.more],
  ['/search', 'more', More.search],
  ['/settings', 'more', More.settings],
  ['/sync', 'more', More.sync],
  ['/updates', 'more', More.updates],
  ['/stats', 'more', More.stats],
  ['/about', 'more', More.about],
  ['/marks', 'more', More.marks],
  ['/sheets/:id', 'more', More.sheets],
  ['/sheet/:id', 'more', More.sheet],
  ['/tools', 'more', Tools.list],
  ['/tool/:id', 'more', Tools.tool],
  ['/gen', 'tests', Tools.genList],
  ['/gen/:id', 'tests', Tools.genRun, true],
];
const TABS = [
  ['home', 'Dziś', 'home', '/'],
  ['learn', 'Nauka', 'book', '/learn'],
  ['review', 'Powtórki', 'cards', '/review'],
  ['tests', 'Testy', 'checklist', '/tests'],
  ['more', 'Więcej', 'grid', '/more'],
];
const lastByTab = {};
const scrollMem = {};
let depth = 0, current = null, tabbar = null;

function match(path) {
  const [p, qs] = path.split('?');
  for (const [pat, tab, fn, noTabs] of ROUTES) {
    const keys = [];
    const re = new RegExp('^' + pat.replace(/:(\w+)/g, (_, k) => { keys.push(k); return '([^/]+)'; }) + '$');
    const m = p.match(re);
    if (m) {
      const params = Object.fromEntries(keys.map((k, i) => [k, decodeURIComponent(m[i + 1])]));
      const query = Object.fromEntries(new URLSearchParams(qs || ''));
      return { tab, fn, params, query, noTabs };
    }
  }
  return null;
}
const curPath = () => (location.hash.slice(1) || '/');

function render(anim) {
  const path = curPath();
  const r = match(path) || match('/');
  if (current) scrollMem[current.dataset.path] = current.scrollTop;
  let el;
  try { el = r.fn(r.params, r.query); }
  catch (e) { console.error(e); el = h('div', { class: 'page' }, h('div', { class: 'empty' }, 'Błąd widoku: ' + e.message)); }
  el.dataset.path = path;
  const app = document.getElementById('app');
  const old = current;
  app.appendChild(el);
  if (anim === 'pop' && scrollMem[path]) el.scrollTop = scrollMem[path];
  if (old) {
    if (anim === 'push') { el.classList.add('in-push'); old.classList.add('out-push'); }
    else if (anim === 'pop') { el.classList.add('in-pop'); old.classList.add('out-pop'); app.appendChild(old); }
    else el.classList.add('in-fade');
    const done = () => old.remove();
    if (anim === 'push' || anim === 'pop') setTimeout(done, 400); else done();
  }
  current = el;
  lastByTab[r.tab] = path;
  updateTabbar(r.tab, r.noTabs);
  el.dispatchEvent(new Event('shown'));
}

export function go(path, { replace = false, anim = 'push' } = {}) {
  if (path === curPath() && !replace) { render('fade'); return; }
  if (replace) history.replaceState({ d: depth }, '', '#' + path);
  else { depth++; history.pushState({ d: depth }, '', '#' + path); }
  render(replace ? 'fade' : anim);
}
window.go = go;
window.addEventListener('popstate', (e) => {
  const d = e.state?.d ?? 0;
  const anim = d < depth ? 'pop' : 'push';
  depth = d;
  render(anim);
});
export function refresh() { render('none'); }
window.refreshView = refresh;

function updateTabbar(tab, hidden) {
  if (!tabbar) {
    tabbar = h('nav', { class: 'tabbar' });
    document.body.appendChild(tabbar);
  }
  tabbar.classList.toggle('hidden', !!hidden);
  tabbar.innerHTML = '';
  const due = dueCount();
  for (const [id, label, ic, root] of TABS) {
    tabbar.appendChild(h('button', {
      class: 'tab' + (id === tab ? ' on' : ''),
      onclick: () => {
        haptic('select');
        if (id === tab) { if (curPath() !== root) go(root, { anim: 'pop' }); else current?.scrollTo({ top: 0, behavior: 'smooth' }); }
        else go(lastByTab[id] || root, { anim: 'fade' });
      },
    }, icon(ic), label, id === 'review' && due > 0 ? h('span', { class: 'dot' }, due > 99 ? '99+' : due) : null));
  }
}
window.updateTabbar = () => { const r = match(curPath()); if (r) updateTabbar(r.tab, r.noTabs); };

async function start() {
  await loadState();
  applyTheme();
  native.setTheme?.(state.settings.theme);
  try { await loadContent(); }
  catch (e) { console.error(e); document.getElementById('app').appendChild(h('div', { class: 'empty' }, 'Nie udało się wczytać treści: ' + e.message)); }
  history.replaceState({ d: 0 }, '', location.hash || '#/');
  render('none');
  const sp = document.getElementById('splash');
  if (sp) { sp.style.opacity = '0'; setTimeout(() => sp.remove(), 300); }
  if (!native.isNative && 'serviceWorker' in navigator && location.protocol.startsWith('http') && location.hostname !== 'localhost') {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  }
}
start();
