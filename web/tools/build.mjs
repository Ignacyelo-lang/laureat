// Budowanie aplikacji: kompilacja treści (Markdown + DSL) → JSON, bundling JS/CSS, PWA
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as esbuild from 'esbuild';
import katex from 'katex';
import { marked } from 'marked';
import { ARCHIVE } from './archive.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIST = path.join(ROOT, 'dist');
const CONTENT = path.join(ROOT, 'content');
const BUILT = Date.now();
const VERSION = process.env.APP_BUILD ? '1.0.' + process.env.APP_BUILD : '1.0.dev';
const PAGES = process.env.APP_PAGES || 'https://ignacyelo-lang.github.io/laureat/';
const REPO = process.env.APP_REPO || 'Ignacyelo-lang/laureat';
const warnings = [];
const warn = (f, m) => warnings.push(`${f}: ${m}`);

marked.use({ gfm: true, breaks: false });

// ---------- Markdown + matematyka + chemia ----------
function hash(str) {
  let h = 0x811c9dc5;
  for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 0x01000193); }
  return (h >>> 0).toString(36);
}
const chemTok = (t) => {
  if (/^(\+|→|⇌|←|=)$/.test(t)) return t;
  let out = '', i = 0;
  const m = t.match(/^(\d+(?:[.,]\d+)?)(?=[A-Z(\[])/);
  if (m) { out += m[1]; i = m[1].length; }
  for (; i < t.length; i++) {
    const ch = t[i];
    if (ch === '^') { out += '<sup>' + t.slice(i + 1).replace(/-/g, '−') + '</sup>'; break; }
    if (/\d/.test(ch) && i > 0 && /[A-Za-z)\]]/.test(t[i - 1])) {
      let j = i; while (j < t.length && /\d/.test(t[j])) j++;
      out += '<sub>' + t.slice(i, j) + '</sub>'; i = j - 1; continue;
    }
    out += ch;
  }
  return out;
};
function chem(s) {
  s = s.replace(/<=>/g, '⇌').replace(/->/g, '→').replace(/<-/g, '←');
  return '<span class="ce">' + s.split(/(\s+)/).map((tok) => (/^\s+$/.test(tok) ? tok : chemTok(tok))).join('') + '</span>';
}
function tex(src, display, file) {
  // walidacja przy budowaniu, renderowanie na urządzeniu (mniejsze paczki treści)
  try { katex.renderToString(src, { displayMode: display, throwOnError: true, output: 'html', strict: 'ignore', trust: false }); }
  catch (e) { warn(file, 'KaTeX: ' + e.message.slice(0, 120) + ' w: ' + src.slice(0, 60)); }
  const esc = src.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  return display ? `<span class="md">${esc}</span>` : `<span class="m">${esc}</span>`;
}
function md(text, file, inline = false) {
  const ph = [];
  const keep = (html) => { ph.push(html); return 'ZQPH' + (ph.length - 1) + 'QZ'; };
  let t = text;
  t = t.replace(/\$\$([\s\S]+?)\$\$/g, (_, m) => keep(tex(m.trim(), true, file)));
  t = t.replace(/(^|[^\\])\$([^\$\n]+?)\$/g, (_, pre, m) => pre + keep(tex(m, false, file)));
  t = t.replace(/\\\$/g, '$');
  t = t.replace(/~([^~\n]+?)~/g, (_, m) => keep(chem(m)));
  let out = inline ? marked.parseInline(t) : marked.parse(t);
  for (let k = 0; k < 3; k++) out = out.replace(/ZQPH(\d+)QZ/g, (_, i) => ph[+i]);
  return out.trim();
}

// ---------- parser pliku działu ----------
function parseFront(src) {
  const m = src.match(/^---\n([\s\S]*?)\n---\n/);
  const meta = {};
  if (!m) return { meta, body: src };
  for (const line of m[1].split('\n')) {
    const mm = line.match(/^(\w+):\s*(.*)$/);
    if (mm) meta[mm[1]] = mm[2].trim();
  }
  return { meta, body: src.slice(m[0].length) };
}

function parseQuestion(head, lines, ctx) {
  const parts = head.trim().split(/\s+/);
  const type = parts[0];
  const pts = parseFloat(parts[1] || '1') || 1;
  let d = 2, id = null, tag = null, keep = false;
  for (const p of parts.slice(2)) {
    if (/^d[1-3]$/.test(p)) d = +p[1];
    else if (p.startsWith('id=')) id = p.slice(3);
    else if (p.startsWith('tag=')) tag = p.slice(4);
    else if (p === 'keep') keep = true;
  }
  const TYPES = ['single', 'multi', 'tf', 'match', 'order', 'fill', 'num', 'text', 'open'];
  if (!TYPES.includes(type)) warn(ctx.file, 'nieznany typ pytania: ' + type);
  // podział na sekcje dyrektyw
  const sec = { main: [] }; let cur = 'main';
  for (const l of lines) {
    const m = l.match(/^:: (\w+)\s*(.*)$/);
    if (m) { cur = m[1]; sec[cur] = sec[cur] || []; if (m[2]) sec[cur].push(m[2]); continue; }
    sec[cur].push(l);
  }
  const stemLines = [], opts = [], pairs = [], extraRight = [];
  for (const l of sec.main) {
    if (['single', 'multi', 'tf', 'order'].includes(type) && /^[+-] /.test(l)) opts.push({ ok: l[0] === '+', text: l.slice(2).trim() });
    else if (type === 'match' && /^=> /.test(l)) extraRight.push(l.slice(3).trim());
    else if (type === 'match' && / => /.test(l)) { const [a, b] = l.split(' => '); pairs.push([a.trim(), b.trim()]); }
    else stemLines.push(l);
  }
  const q = { id: null, t: type, p: pts, d };
  if (tag) q.tag = tag;
  if (keep) q.k = 1;
  let stemMd = stemLines.join('\n').trim();
  if (type === 'fill') {
    const blanks = [];
    stemMd = stemMd.replace(/\[\[([^\]]+)\]\]/g, (_, inner) => {
      const os = inner.split('|').map((x) => x.trim());
      const a = os.findIndex((x) => x.startsWith('+'));
      if (a < 0) warn(ctx.file, 'luka bez poprawnej odpowiedzi: ' + inner);
      blanks.push({ o: os.map((x) => md(x.replace(/^\+/, ''), ctx.file, true)), a });
      return '<span class="blank" data-i="' + (blanks.length - 1) + '"></span>';
    });
    q.blanks = blanks;
  }
  q.stem = md(stemMd, ctx.file);
  if (['single', 'multi', 'tf', 'order'].includes(type)) {
    q.o = opts.map((o) => md(o.text, ctx.file, true));
    if (type === 'single') { q.a = opts.findIndex((o) => o.ok); if (opts.filter((o) => o.ok).length !== 1) warn(ctx.file, 'single bez dokładnie 1 poprawnej: ' + stemMd.slice(0, 50)); }
    if (type === 'multi') { q.a = opts.map((o, i) => (o.ok ? i : -1)).filter((i) => i >= 0); if (!q.a.length) warn(ctx.file, 'multi bez poprawnych'); }
    if (type === 'tf') q.a = opts.map((o) => o.ok);
    if (type === 'order') q.a = opts.map((_, i) => i);
    if (opts.length < 2) warn(ctx.file, 'za mało opcji: ' + stemMd.slice(0, 50));
  }
  if (type === 'match') {
    q.l = pairs.map((p) => md(p[0], ctx.file, true));
    const rights = [];
    q.a = pairs.map((p) => { let i = rights.indexOf(p[1]); if (i < 0) { rights.push(p[1]); i = rights.length - 1; } return i; });
    for (const e of extraRight) if (!rights.includes(e)) rights.push(e);
    q.r = rights.map((r) => md(r, ctx.file, true));
    if (!pairs.length) warn(ctx.file, 'match bez par');
  }
  if (type === 'num') {
    const s = (sec.ans || []).join(' ').trim();
    const m = s.match(/^(-?[\d.,]+(?:e-?\d+)?)\s*(?:±\s*([\d.,]+%?))?\s*(.*)$/);
    if (!m) warn(ctx.file, 'num bez :: ans — ' + stemMd.slice(0, 50));
    else {
      q.a = parseFloat(m[1].replace(',', '.'));
      if (m[2]) q.tol = m[2].endsWith('%') ? { rel: parseFloat(m[2]) / 100 } : { abs: parseFloat(m[2].replace(',', '.')) };
      if (m[3]) q.u = m[3].trim();
    }
  }
  if (type === 'text') {
    q.a = (sec.ans || []).join(' ').split('|').map((x) => x.trim()).filter(Boolean);
    if (!q.a.length) warn(ctx.file, 'text bez :: ans');
  }
  if (type === 'open') {
    if (sec.model) q.model = md(sec.model.join('\n'), ctx.file);
    const crit = [];
    for (const l of sec.klucz || []) {
      const m = l.match(/^-\s*\(?(\d+(?:[.,]5)?)\s*(?:pkt)?\)?[:.]?\s*(.+)$/);
      if (m) crit.push({ p: parseFloat(m[1].replace(',', '.')), t: md(m[2], ctx.file, true) });
      else if (l.trim()) warn(ctx.file, 'zła linia klucza: ' + l);
    }
    if (!crit.length) crit.push({ p: pts, t: 'Odpowiedź zgodna z modelem' });
    const sum = crit.reduce((a, c) => a + c.p, 0);
    if (Math.abs(sum - pts) > 1e-9) warn(ctx.file, `suma kryteriów ${sum} ≠ ${pts}: ${stemMd.slice(0, 50)}`);
    q.crit = crit;
    if (!sec.model) warn(ctx.file, 'open bez :: model — ' + stemMd.slice(0, 50));
  }
  if (sec.wyj) q.exp = md(sec.wyj.join('\n'), ctx.file);
  q.id = id ? ctx.section + '-' + id : ctx.section + '-q' + hash(type + stemMd + JSON.stringify(opts.map((o) => o.text)) + JSON.stringify(pairs));
  if (ctx.ids.has(q.id)) { let k = 2; while (ctx.ids.has(q.id + '_' + k)) k++; q.id += '_' + k; }
  ctx.ids.add(q.id);
  return q;
}

function parseCards(lines, ctx, lessonId) {
  const out = [];
  for (const l of lines) {
    if (!l.trim() || l.startsWith('//')) continue;
    const i = l.indexOf(' :: ');
    if (i < 0) { warn(ctx.file, 'fiszka bez " :: " — ' + l.slice(0, 60)); continue; }
    const f = l.slice(0, i).trim(), b = l.slice(i + 4).trim().replace(/\s*\\\\\s*/g, '\n\n');
    let id = ctx.section + '-c' + hash(f);
    if (ctx.ids.has(id)) { let k = 2; while (ctx.ids.has(id + '_' + k)) k++; id += '_' + k; }
    ctx.ids.add(id);
    const c = { id, f: md(f, ctx.file, true), b: b.includes('\n') ? md(b, ctx.file) : md(b, ctx.file, true) };
    if (lessonId) c.lesson = lessonId;
    out.push(c);
  }
  return out;
}

function renderBlock(type, args, lines, ctx, lesson) {
  const body = lines.join('\n');
  const title = args.trim();
  switch (type) {
    case 'def': return `<div class="box def"><div class="bt">${title ? md(title, ctx.file, true) : 'Definicja'}</div>${md(body, ctx.file)}</div>`;
    case 'tip': return `<div class="box tip"><div class="bt">${title ? md(title, ctx.file, true) : 'Zapamiętaj'}</div>${md(body, ctx.file)}</div>`;
    case 'warn': return `<div class="box warn"><div class="bt">${title ? md(title, ctx.file, true) : 'Uwaga — częsty błąd'}</div>${md(body, ctx.file)}</div>`;
    case 'note': return `<div class="box"><div class="bt">${title ? md(title, ctx.file, true) : 'Ciekawostka'}</div>${md(body, ctx.file)}</div>`;
    case 'ex': {
      const i = lines.findIndex((l) => /^:: rozw/.test(l));
      const task = i >= 0 ? lines.slice(0, i).join('\n') : body;
      const sol = i >= 0 ? lines.slice(i + 1).join('\n') : '';
      return `<div class="box ex"><div class="bt">${title ? md(title, ctx.file, true) : 'Przykład'}</div>${md(task, ctx.file)}${sol ? `<button class="show">Pokaż rozwiązanie</button><div class="sol">${md(sol, ctx.file)}</div>` : ''}</div>`;
    }
    case 'widget': {
      const m = title.match(/^(\w+)\s*(\{.*\})?$/);
      if (!m) { warn(ctx.file, 'zły widget: ' + title); return ''; }
      return `<div class="widget" data-w="${m[1]}" data-p='${(m[2] || '{}').replace(/'/g, '&#39;')}'></div>`;
    }
    case 'struct': return `<pre class="struct">${body.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</pre>${title ? `<div class="cap">${md(title, ctx.file, true)}</div>` : ''}`;
    case 'svg': return `<figure class="figure">${body}${title ? `<figcaption>${md(title, ctx.file, true)}</figcaption>` : ''}</figure>`;
    case 'q': {
      const q = parseQuestion(args, lines, ctx);
      if (lesson) q.lesson = lesson.id;
      ctx.questions.push(q);
      return `<div class="qinline" data-q="${q.id}"></div>`;
    }
    case 'fiszki': ctx.cards.push(...parseCards(lines, ctx, lesson?.id)); return '';
    default: warn(ctx.file, 'nieznany blok: ' + type); return '';
  }
}

function parseSectionFile(file, subject, ids) {
  const src = fs.readFileSync(file, 'utf8').replace(/\r/g, '');
  const { meta, body } = parseFront(src);
  if (!meta.id) warn(file, 'brak id działu');
  const ctx = { file: path.relative(ROOT, file), section: meta.id, ids, questions: [], cards: [] };
  const lessons = [];
  let lesson = null, mode = 'pre', buf = [], chunks = [];
  const flushText = () => { if (buf.join('').trim()) chunks.push(md(buf.join('\n'), ctx.file)); buf = []; };
  const closeLesson = () => {
    if (!lesson) return;
    flushText();
    lesson.html = chunks.join('\n');
    const words = lesson.html.replace(/<[^>]+>/g, ' ').split(/\s+/).length;
    lesson.min = Math.max(2, Math.round(words / 160));
    lessons.push(lesson); lesson = null; chunks = [];
  };
  const lines = body.split('\n');
  for (let i = 0; i < lines.length; i++) {
    const l = lines[i];
    const hm = l.match(/^# (.+?)\s*(?:\{([\w-]+)\})?\s*$/);
    if (hm) {
      closeLesson(); flushText(); buf = [];
      const t = hm[1].trim();
      if (/^Zadania$/i.test(t)) { mode = 'zad'; continue; }
      if (/^Fiszki$/i.test(t)) { mode = 'fis'; continue; }
      mode = 'lesson';
      const id = hm[2] || meta.id + '-' + t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/ł/g, 'l').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40);
      if (ids.has(id)) warn(ctx.file, 'zduplikowane id lekcji ' + id);
      ids.add(id);
      lesson = { id, title: t };
      continue;
    }
    const bm = l.match(/^::: (\w+)\s*(.*)$/);
    if (bm) {
      const blk = [];
      i++;
      while (i < lines.length && lines[i] !== ':::') { blk.push(lines[i]); i++; }
      if (i >= lines.length) warn(ctx.file, 'niezamknięty blok ' + bm[1] + ' przy: ' + bm[2]);
      if (mode === 'lesson') { flushText(); const htmlBlk = renderBlock(bm[1], bm[2], blk, ctx, lesson); if (htmlBlk) chunks.push(htmlBlk); }
      else renderBlock(bm[1], bm[2], blk, ctx, null);
      continue;
    }
    if (mode === 'lesson') buf.push(l);
    else if (mode === 'fis') { if (l.trim()) ctx.cards.push(...parseCards([l], ctx, null)); }
    else if (mode === 'zad' && l.trim() && !l.startsWith('//') && !l.startsWith('## ')) warn(ctx.file, 'tekst poza blokiem w Zadaniach: ' + l.slice(0, 50));
  }
  closeLesson();
  return {
    id: meta.id, title: meta.title, stage: meta.stage || 'szk', order: +(meta.order || 50), beyond: meta.beyond === 'tak',
    summary: meta.summary || '', lessons, cards: ctx.cards, questions: ctx.questions,
  };
}

function parseReqs(file) {
  if (!fs.existsSync(file)) return [];
  const groups = []; let stage = null, group = null;
  for (const l of fs.readFileSync(file, 'utf8').replace(/\r/g, '').split('\n')) {
    let m;
    if ((m = l.match(/^## (szk|rej|woj)\s*(.*)$/))) { stage = m[1]; group = null; continue; }
    if ((m = l.match(/^### (.+)$/))) { group = { stage, title: m[1].trim(), items: [] }; groups.push(group); continue; }
    if ((m = l.match(/^- (?:\[([^\]]*)\]\s*)?(.+)$/)) && group) {
      const text = m[2].trim();
      group.items.push({ id: 'r' + hash(stage + text), t: md(text, file, true), l: (m[1] || '').split(',').map((x) => x.trim()).filter(Boolean) });
    }
  }
  return groups;
}
function parseSheets(file, subject) {
  if (!fs.existsSync(file)) return [];
  const src = fs.readFileSync(file, 'utf8').replace(/\r/g, '');
  const out = [];
  const parts = src.split(/^# /m).filter((p) => p.trim());
  for (const p of parts) {
    const nl = p.indexOf('\n');
    const head = p.slice(0, nl).trim(); const bodyMd = p.slice(nl + 1);
    const m = head.match(/^(.+?)\s*(?:\{([\w-]+)\})?$/);
    const withWidgets = bodyMd.replace(/^::: widget (\w+)\s*(\{.*\})?\s*\n:::\s*$/gm, (_, w, p) => `\n<div class="widget" data-w="${w}" data-p='${(p || '{}').replace(/'/g, '&#39;')}'></div>\n`);
    out.push({ id: m[2] || subject + '-s' + hash(head), title: m[1], html: md(withWidgets, path.relative(ROOT, file)) });
  }
  return out;
}

const SUBJ = { fiz: 'Fizyka', chem: 'Chemia', mat: 'Matematyka', bio: 'Biologia' };
function buildContent() {
  fs.mkdirSync(path.join(DIST, 'content'), { recursive: true });
  const manifest = { app: VERSION, built: BUILT, subjects: {} };
  let totals = { lessons: 0, cards: 0, questions: 0 };
  for (const [id, name] of Object.entries(SUBJ)) {
    const dir = path.join(CONTENT, id);
    const ids = new Set();
    const sections = [];
    if (fs.existsSync(dir)) {
      for (const f of fs.readdirSync(dir).filter((f) => f.endsWith('.md') && !f.startsWith('_')).sort()) sections.push(parseSectionFile(path.join(dir, f), id, ids));
    }
    sections.sort((a, b) => a.order - b.order);
    const data = { id, name, built: BUILT, sections, req: parseReqs(path.join(dir, '_wymagania.md')), sheets: parseSheets(path.join(dir, '_sciaga.md'), id) };
    const lessonIds = new Set(sections.flatMap((s) => s.lessons.map((l) => l.id)));
    for (const g of data.req) for (const it of g.items) for (const l of it.l) if (!lessonIds.has(l)) warn(id + '/_wymagania.md', 'nieznana lekcja ' + l);
    const json = JSON.stringify(data);
    const file = id + '.json';
    fs.writeFileSync(path.join(DIST, 'content', file), json);
    const st = sections.reduce((a, s) => ({ lessons: a.lessons + s.lessons.length, cards: a.cards + s.cards.length, questions: a.questions + s.questions.length }), { lessons: 0, cards: 0, questions: 0 });
    for (const k in totals) totals[k] += st[k];
    manifest.subjects[id] = { file, built: BUILT, hash: hash(json), size: json.length, ...st };
    console.log(`  ${name.padEnd(11)} działy ${String(sections.length).padStart(2)}  lekcje ${String(st.lessons).padStart(3)}  fiszki ${String(st.cards).padStart(4)}  zadania ${String(st.questions).padStart(4)}  (${(json.length / 1024).toFixed(0)} KB)`);
  }
  fs.writeFileSync(path.join(DIST, 'content', 'manifest.json'), JSON.stringify(manifest));
  fs.writeFileSync(path.join(DIST, 'content', 'archive.json'), JSON.stringify(ARCHIVE));
  console.log(`  RAZEM: lekcje ${totals.lessons}, fiszki ${totals.cards}, zadania ${totals.questions}`);
}

async function buildApp() {
  await esbuild.build({
    entryPoints: [path.join(ROOT, 'src/main.js')], bundle: true, minify: !process.env.DEV, format: 'iife', target: ['safari16'],
    outfile: path.join(DIST, 'app.js'), legalComments: 'none', logLevel: 'warning',
  });
  // CSS: style + KaTeX (tylko woff2)
  let kcss = fs.readFileSync(path.join(ROOT, 'node_modules/katex/dist/katex.min.css'), 'utf8');
  kcss = kcss.replace(/src:url\(fonts\/([^)]+\.woff2)\) format\("woff2"\)(,url\([^)]+\) format\("[^"]+"\))*/g, 'src:url(fonts/$1) format("woff2")');
  const css = await esbuild.transform(fs.readFileSync(path.join(ROOT, 'src/styles.css'), 'utf8'), { loader: 'css', minify: true });
  fs.writeFileSync(path.join(DIST, 'app.css'), kcss + '\n' + css.code);
  fs.mkdirSync(path.join(DIST, 'fonts'), { recursive: true });
  for (const f of fs.readdirSync(path.join(ROOT, 'node_modules/katex/dist/fonts')).filter((f) => f.endsWith('.woff2'))) {
    fs.copyFileSync(path.join(ROOT, 'node_modules/katex/dist/fonts', f), path.join(DIST, 'fonts', f));
  }
  for (const f of fs.readdirSync(path.join(ROOT, 'public'))) {
    if (f === 'icon-1024.png') continue;
    fs.copyFileSync(path.join(ROOT, 'public', f), path.join(DIST, f));
  }
  const html = fs.readFileSync(path.join(ROOT, 'src/index.html'), 'utf8')
    .replace(/%VERSION%/g, VERSION).replace(/%PAGES%/g, PAGES).replace(/%REPO%/g, REPO).replace(/%BUILT%/g, String(BUILT));
  fs.writeFileSync(path.join(DIST, 'index.html'), html);
  fs.writeFileSync(path.join(DIST, 'manifest.webmanifest'), JSON.stringify({
    name: 'Laureat', short_name: 'Laureat', start_url: './', display: 'standalone', background_color: '#000000', theme_color: '#000000', lang: 'pl',
    icons: [{ src: 'icon-192.png', sizes: '192x192', type: 'image/png' }, { src: 'icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any maskable' }],
  }));
  // service worker z listą plików (tryb offline w przeglądarce)
  const files = [];
  const walk = (d, rel = '') => { for (const f of fs.readdirSync(d)) { const p = path.join(d, f); if (fs.statSync(p).isDirectory()) walk(p, rel + f + '/'); else if (f !== 'sw.js') files.push(rel + f); } };
  walk(DIST);
  fs.writeFileSync(path.join(DIST, 'sw.js'), `const V='laureat-${BUILT}';const F=${JSON.stringify(['./', ...files])};
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(F)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
if(u.search.includes('t=')){return}
e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)))});`);
}

fs.rmSync(DIST, { recursive: true, force: true });
fs.mkdirSync(DIST, { recursive: true });
console.log('Laureat ' + VERSION + ' — treści:');
buildContent();
await buildApp();
if (warnings.length) { console.log('\nOSTRZEŻENIA (' + warnings.length + '):'); for (const w of warnings) console.log('  ⚠ ' + w); }
if (process.env.STRICT && warnings.length) process.exit(1);
console.log('Gotowe → dist/');
