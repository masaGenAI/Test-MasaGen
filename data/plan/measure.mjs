#!/usr/bin/env node
// Daily Plan の分量を実物から測って data/plan/volume.json に書く。build.py がこの数字から所要時間を計算する。
//   ・クイズ：原稿（nova-app/src/parts）から、範囲ごとの問題数と、1問あたりの字数（問題文＋選択肢／解説）
//   ・読み物：ビルドした画面（nova-app/dist）を開き、折りたたみを全部開いたときの節ごとの字数（空白は数えない）
//   ・本：Book-Summary の要約1冊あたりの字数（分類ごとの平均）
// usage（リポジトリのルートで。先に cd nova-app && npm run build）: NODE_PATH=/opt/node-tools/node_modules node data/plan/measure.mjs
//   --check  クイズの問題数が volume.json と同じかだけを見る（validate-plan.mjs がビルドの前に流す）
import fs from 'fs';
import path from 'path';
import { createRequire } from 'module';
import { fileURLToPath } from 'url';
import { execFileSync } from 'child_process';

const here = path.dirname(fileURLToPath(import.meta.url)), ROOT = path.resolve(here, '..', '..'), PARTS = path.join(ROOT, 'nova-app/src/parts');
const len = (s) => [...String(s || '').replace(/\s/g, '')].length, avg = (a) => Math.round(a.reduce((x, y) => x + y, 0) / a.length);
const rd = (f) => fs.readFileSync(path.join(PARTS, f), 'utf8'), ja = (x) => (typeof x === 'string' ? x : (x && x.ja) || '');
const out = { asof: new Date().toISOString().slice(0, 10), quiz: {}, read: {}, book: {} };
function at(t, s) { // t の s 文字目から始まる [ … ] ／ { … } を取り出す
  let d = 0, q = null, i = s;
  for (; i < t.length; i++) {
    const c = t[i];
    if (q) { if (c === '\\') i++; else if (c === q) q = null; continue; }
    if (c === '/' && t[i + 1] === '/') { while (i < t.length && t[i] !== '\n') i++; continue; }
    if (c === '"' || c === "'" || c === '`') { q = c; continue; }
    if ('[{('.includes(c)) d++; else if (']})'.includes(c) && --d === 0) return (0, eval)('(' + t.slice(s, i + 1) + ')');
  }
  throw new Error('終わりが見つからない');
}
const lit = (t, name) => { const m = new RegExp('^(?:const|var|let) ' + name + ' = ', 'm').exec(t); if (!m) throw new Error(name + ' が見つからない'); return at(t, m.index + m[0].length); };
const put = (key, qs, f) => { if (!qs.length) throw new Error(key + ': 0問'); const v = qs.map(f); out.quiz[key] = { n: qs.length, q: avg(v.map((x) => x[0])), e: avg(v.map((x) => x[1])) }; };
const sum = (a) => a.reduce((x, y) => x + y, 0);

// ── クイズ ──
const NB = lit(rd('20-techhub/150-NOTEISSUE_BANK.jsx'), 'NOTEISSUE_BANK');
for (const d of [...new Set(NB.map((x) => x.d))]) put('noteissues:' + d, NB.filter((x) => x.d === d), (x) => [len(x.q) + sum(x.o.map(len)), len(x.e)]);
const Q = lit(rd('30-consulting/020-Q.jsx'), 'Q');
for (const d of [...new Set(Q.map((x) => x.d))]) put('consulting:' + d, Q.filter((x) => x.d === d), (x) => [len(x.j) + sum(x.o.map((o) => len(o[0]))), len(Array.isArray(x.x) ? x.x[0] : x.x)]);
const C = rd('40-certification/020-Station_CLF.jsx');
for (const k of ['SET1', 'SET2', 'SET3', 'SET4', 'SET5', 'MOCK1', 'MOCK2']) put('clf:' + k, lit(C, k), (x) => [len(x.q) + sum(x.o.map(len)), len(x.e)]);
const A = lit(rd('20-techhub/030-ARCH_QUIZ.jsx'), 'ARCH_QUIZ');
put('archquiz:choice', A.choice, (x) => [len(x.scene || x.q || x.desc || x.title) + sum(x.opts.map(len)), len(x.exp)]);
put('archquiz:fill', A.fill, (x) => [len(x.title) + len(x.desc) + sum(x.chain.map(len)) + sum(x.opts.map(len)), len(x.exp)]);
put('archquiz:anti', A.anti, (x) => [len(x.scene), len(x.bad) + len(x.why) + len(x.fix)]);
// Finance：部品の中の問題を、領域の印（dom）で拾う。模試（mock）の問題は入れない
const fin = Object.fromEntries(fs.readdirSync(path.join(PARTS, '10-finance')).map((f) => [f, rd('10-finance/' + f)]));
const F = [];
new Function('SECTIONS', fin['030-block.jsx'])(F);
const sec12 = F.find((x) => x.id === 'sec12');
for (const d of sec12.domains) put('sec12:' + d.id, sec12.data.quiz.filter((x) => x.dom === d.id), (x) => [len(ja(x.q)) + sum(x.choices.map((o) => len(ja(o)))), len(ja(x.ex || x.exp || x.explanation))]);
out.quiz['sec12:*'] = { figs: sec12.data.diagrams.length };
{
  const H = fin['010-head.jsx'], cut = { sec2: H.indexOf('(function registerSection2'), sec3: H.indexOf('SECTIONS.push({"id":"sec3"'), sec4: H.indexOf('SECTIONS.push({"id":"sec4"'), end: H.indexOf('SECTIONS.push({"id": "sec5"') };
  for (const [k, a, b] of [['sec2', cut.sec2, cut.sec3], ['sec3', cut.sec3, cut.sec4], ['sec4', cut.sec4, cut.end]]) {
    if (a < 0 || b < a) throw new Error('Finance の ' + k + ' が見つからない');
    const seg = H.slice(a, b), mock = seg.search(/_mock\.push\(|"mock": ?\[/), qs = [];
    for (const m of seg.matchAll(/\{"?id"?: ?"[^"]+", ?"dom": ?"ai"/g)) { const o = at(seg, m.index); if (o.q && (o.choices || o.o) && !String(o.id).startsWith('m')) qs.push(o); }
    put(k + ':ai', qs, (x) => [len(ja(x.q)) + sum((x.choices || x.o).map((o) => len(ja(o)))), len(ja(x.ex || x.exp || x.explanation))]);
  }
}

// --check：クイズの問題数だけを数え直し、volume.json と比べる（画面は開かない。ビルドの前に走る）
if (process.argv.includes('--check')) {
  const V = JSON.parse(fs.readFileSync(path.join(here, 'volume.json'), 'utf8')).quiz, ng = [];
  for (const k of new Set([...Object.keys(V), ...Object.keys(out.quiz)])) { const a = (V[k] || {}).n, b = (out.quiz[k] || {}).n; if (a !== b) ng.push(`${k}: 測ったときは ${a}問、いまは ${b}問`); }
  if (ng.length) { console.error('✗ Daily Plan の分量が古い（measure.mjs で測り直し、build.py を流す）:\n - ' + ng.join('\n - ')); process.exit(1); }
  console.log(`✓ Daily Plan の分量: クイズ ${Object.keys(V).length} 範囲の問題数は今の教材と同じ`); process.exit(0);
}

// ── 読み物（build.py が使う分だけ） ──
const keys = JSON.parse(execFileSync('python3', ['-I', path.join(here, 'build.py'), '--keys'], { encoding: 'utf8' }));
for (const k of keys.filter((x) => x.startsWith('data:'))) { // 画面では1つずつ開く教材は、元のデータの日本語を数える
  const deep = (o) => (Array.isArray(o) ? (o.length === 2 && o.every((x) => typeof x === 'string') ? len(o[0]) : sum(o.map(deep))) : o && typeof o === 'object' ? sum(Object.values(o).map(deep)) : 0);
  out.read[k] = deep(JSON.parse(fs.readFileSync(path.join(ROOT, 'data', k.slice(5)), 'utf8')));
}
const req = createRequire(path.join(ROOT, 'nova-app/package.json')), { chromium } = req('playwright-core');
const exe = ['/opt/pw-browsers/chromium', process.env.CHROMIUM_PATH].find((p) => p && fs.existsSync(p));
const URL0 = 'file://' + path.join(ROOT, 'nova-app/dist/index.html');
const EXPAND = () => {
  let n = 0;
  document.querySelectorAll('.fold-h[aria-expanded="false"]').forEach((x) => { x.click(); n++; });
  const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), L = [];
  while (w.nextNode()) if (['▼', '▸'].includes(w.currentNode.nodeValue.trim())) L.push(w.currentNode.parentElement);
  for (const e of L) {
    if (!e.isConnected || e.closest('nav,header')) continue;
    let c = e;
    for (let k = 0; k < 6 && c; k++) { const cur = getComputedStyle(c).cursor, up = c.parentElement && getComputedStyle(c.parentElement).cursor; if (c.tagName === 'BUTTON' || (cur === 'pointer' && up !== 'pointer')) break; c = c.parentElement; }
    if (!c || c.closest('nav,header') || c.classList.contains('fold-h') || c.textContent.length > 400 || /タブ一覧/.test(c.textContent)) continue;
    c.click(); n++;
  }
  document.querySelectorAll('details:not([open])').forEach((d) => { d.open = true; n++; });
  return n;
};
const groups = {}; // 画面（タブ＠切り替え）ごとに1回だけ開く
for (const k of keys.filter((x) => !x.startsWith('data:'))) { const m = /^(\w+)(?:@([^#+]*))?(\+)?(?:#(.+))?$/.exec(k); if (!m) throw new Error('読み物の指定が読めない: ' + k); (groups[m[1] + '@' + (m[2] || '') + (m[3] || '')] ||= []).push([k, m[4]]); }
const browser = await chromium.launch(exe ? { executablePath: exe } : {});
const one = async ([g, ks]) => {
  const [tab, v0] = g.split('@'), each = v0.endsWith('+'), view = v0.replace(/\+$/, '');
  const p = await (await browser.newContext({ viewport: { width: 1280, height: 1100 }, locale: 'ja-JP' })).newPage();
  p.setDefaultTimeout(30000);
  await p.goto(URL0 + '#/megatech/' + tab); await p.waitForTimeout(2600);
  if (view) { await p.evaluate((v) => { const a = [...document.querySelectorAll('button,.gh-btn,[role=button],[role=tab]')].filter((x) => x.offsetParent), t = (x) => x.innerText.trim().replace(/\n/g, ' '); const e = a.find((x) => t(x) === v) || a.find((x) => t(x).startsWith(v)); if (!e) throw new Error('切り替えが無い: ' + v); e.click(); }, view); await p.waitForTimeout(500); }
  const body = () => p.evaluate(() => document.body.innerText);
  let whole = 0;
  if (each) { // 1つ開くと前のが閉じるカード：1枚ずつ開いて増えた分を足す
    const base = len(await body()), n = await p.evaluate(() => [...document.querySelectorAll('span,div')].filter((x) => x.children.length === 0 && x.textContent.trim() === '▼').length);
    whole = base;
    for (let i = 0; i < n; i++) {
      await p.evaluate((i) => { const a = [...document.querySelectorAll('span,div')].filter((x) => x.children.length === 0 && ['▼', '▲'].includes(x.textContent.trim())); let c = a[i]; while (c && getComputedStyle(c.parentElement).cursor === 'pointer') c = c.parentElement; c.click(); }, i);
      await p.waitForTimeout(60); whole += Math.max(0, len(await body()) - base);
    }
  } else for (let k = 0; k < 4; k++) { const n = await p.evaluate(EXPAND); await p.waitForTimeout(220); if (!n) break; }
  if (!each) whole = len(await body());
  const folds = (await p.evaluate(() => [...document.querySelectorAll('.fold-h')].map((x) => x.parentElement.innerText))).map(len);
  for (const [k, r] of ks) {
    if (!r) { out.read[k] = whole; continue; }
    let n = 0;
    for (const x of r.split(',')) { const [a, b] = x.split('-').map(Number); for (let i = a; i <= (b || a); i++) { if (!folds[i - 1]) throw new Error(`${k}: ${i}番目の節が無い（全${folds.length}）`); n += folds[i - 1]; } }
    out.read[k] = n;
  }
  await p.context().close();
};
const G = Object.entries(groups);
for (let i = 0; i < G.length; i += 6) await Promise.all(G.slice(i, i + 6).map(one));

// ── 本 ──
{
  const p = await browser.newPage(); await p.goto('file://' + path.join(ROOT, 'nova-app/public/booksummaryhub.html')); await p.waitForTimeout(2500);
  out.book = await p.evaluate(() => {
    const L = (s) => [...String(s || '').replace(/<[^>]+>|\s/g, '')].length, D = (o) => (typeof o === 'string' ? L(o) : Array.isArray(o) ? o.reduce((a, x) => a + D(x), 0) : o && typeof o === 'object' ? Object.values(o).reduce((a, x) => a + D(x), 0) : 0);
    return Object.fromEntries(DATA.map((c) => { const B = [...(c.books || []), ...(c.children || []).flatMap((s) => s.books || [])].filter((x) => !x.src || x.src === 'flier'); return [c.title, { n: B.length, c: Math.round(B.reduce((a, x) => a + D([x.oneLiner, x.overview, x.points, x.takeaway]), 0) / (B.length || 1)) }]; }));
  });
}
await browser.close();
const sorted = (o) => Object.fromEntries(Object.entries(o).sort(([a], [b]) => (a < b ? -1 : 1)));
out.read = sorted(out.read);
fs.writeFileSync(path.join(here, 'volume.json'), JSON.stringify(out, null, 1) + '\n');
console.log(`書いた: data/plan/volume.json（クイズ ${Object.keys(out.quiz).length} 範囲・読み物 ${Object.keys(out.read).length} 節・本 ${Object.keys(out.book).length} 分類）`);
