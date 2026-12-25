#!/usr/bin/env node
// 選択式の問題で、画面に出る正解の位置（A〜D）が偏っていないかを見る。ビルドの前に走る。
// 2026-12-25 に見つけた2つの見落としを防ぐ：
//   ・Consulting Hub：原稿はきれいなのに、並べ替えの計算が壊れて、用語・ケース・グラフ選びの正解が画面では全問 D だった
//   ・TechHub・資格ハブ：原稿の正解が先頭に寄っているのに、並べ替えずに出していた（資格の本試験形式ケースなど）
// (1) 原稿から並べ替えの関数そのものを取り出し、画面と同じ計算をして数える。
// (2) 原稿の問題集を全部見て、正解の位置が寄っているのに「並べ替えて出す」一覧（SHUFFLED）に無いものがあれば止める。
// 実行: node scripts/validate-choicepos.mjs [src/parts のフォルダ]
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = process.argv[2] ? path.resolve(process.argv[2]) : path.resolve(here, '..', 'src', 'parts');
const dir = path.join(root, '30-consulting');
const err = [], rd = (f) => fs.readFileSync(path.join(dir, f), 'utf8');
const stop = (m) => { console.error('✗ 正解の位置の検査ができない: ' + m); process.exit(1); };
const files = Object.fromEntries(fs.readdirSync(dir).filter((f) => f.endsWith('.jsx')).map((f) => [f, rd(f)]));
const A = files['030-ATLAS_JA.jsx'], P = files['027-PRACTICE.jsx'];
if (!A || !P || !files['020-Q.jsx']) stop('020-Q・027-PRACTICE・030-ATLAS_JA がそろっていない');

function lit(t, name) { // const 名前 = [ … ] ／ { … } を取り出す
  const m = new RegExp('^const ' + name + ' = ', 'm').exec(t);
  if (!m) stop(name + ' が見つからない');
  let i = m.index + m[0].length, d = 0, q = null;
  const s = i;
  for (; i < t.length; i++) {
    const c = t[i];
    if (q) { if (c === '\\') i++; else if (c === q) q = null; continue; }
    if (c === '/' && t[i + 1] === '/') { while (i < t.length && t[i] !== '\n') i++; continue; }
    if (c === '"' || c === "'" || c === '`') { q = c; continue; }
    if (c === '[' || c === '{' || c === '(') d++;
    else if ((c === ']' || c === '}' || c === ')') && --d === 0) return (0, eval)('(' + t.slice(s, i + 1) + ')');
  }
  stop(name + ' の終わりが見つからない');
}
const block = /^function seededPerm\([\s\S]*?^}/m.exec(A), one = (n) => new RegExp('^function ' + n + '\\(.*$', 'm').exec(A);
const NAMES = ['permQuiz', 'permTerm', 'permCase', 'permChart'];
if (!block || NAMES.some((n) => !one(n))) stop('seededPerm か ' + NAMES.join('・') + ' が見つからない');
const F = new Function(block[0] + '\n' + NAMES.map((n) => one(n)[0]).join('\n') + '\nreturn { seededPerm, ' + NAMES.join(', ') + ' };')();

// 正解の位置を数える。幅は、偶然のゆれ（標準偏差の3.3倍）か7ポイントの大きいほう
function look(name, pos, n = 4) {
  const N = pos.length, c = Array(n).fill(0);
  if (!N) { err.push(`${name}: 問題が0問`); return; }
  pos.forEach((x) => { if (!(x >= 0 && x < n)) err.push(`${name}: 正解の位置が選択肢の外（${x}）`); else c[x]++; });
  const p = 1 / n, w = Math.max(0.07, 3.3 * Math.sqrt(p * (1 - p) / N));
  c.forEach((k, i) => { if (Math.abs(k / N - p) > w) err.push(`${name}: 正解が ${'ABCDEF'[i]} に ${(k / N * 100).toFixed(0)}%（${k}/${N}問。${((p - w) * 100).toFixed(0)}〜${((p + w) * 100).toFixed(0)}% に収める）`); });
  console.log(`  ${name}: ${N}問  ` + c.map((k, i) => 'ABCDEF'[i] + ' ' + (k / N * 100).toFixed(0) + '%').join('・'));
}
const Q = lit(files['020-Q.jsx'], 'Q'), G = lit(A, 'GLOSSARY'), C = lit(A, 'CASE_OPTS'), PR = lit(P, 'PRACTICE'), PQ = lit(P, 'PRACTICE_QUIZ');
console.log('[validate-choicepos] Consulting Hub の正解の位置（画面に出る並び）');
const qp = Q.map((q, i) => F.permQuiz(i).indexOf(q.a));
look('応用クイズ・日次・模試', qp);
for (const d of [...new Set(Q.map((q) => q.d))].sort((a, b) => a - b)) look(`　分野${d + 1}`, qp.filter((_, i) => Q[i].d === d));
look('用語の暗記', G.map((g, i) => (g ? F.permTerm(i).indexOf(0) : null)).filter((x) => x != null));
look('ケース演習', C.flatMap((c, i) => c.map((_, j) => F.permCase(i, j + 1).indexOf(0))));
const drill = (function find(o) { if (Array.isArray(o) && o[0] && Array.isArray(o[0].w) && o[0].a && o[0].why) return o; if (o && typeof o === 'object') for (const v of Object.values(o)) { const r = find(v); if (r) return r; } return null; })(PR);
if (!drill) stop('グラフ選びの問題が見つからない');
look('グラフ選び', drill.map((x, k) => F.permChart(k, 1 + x.w.length).indexOf(0)));
look('実務クイズ', PQ.map((q) => q.a));

// 並べ替えそのもの：続いた番号の種で、24通りすべてが出て、どの選択肢もどの位置にも同じくらい来ること
const seen = new Set(), M = Array.from({ length: 4 }, () => [0, 0, 0, 0]), T = 2400;
for (let s = 0; s < T; s++) { const p = F.seededPerm(s, 4); if ([...p].sort().join() !== '0,1,2,3') err.push('seededPerm: 並べ替えになっていない'); seen.add(p.join('')); p.forEach((o, i) => { M[o][i]++; }); }
if (seen.size !== 24) err.push(`seededPerm: 24通りのうち ${seen.size} 通りしか出ない`);
M.forEach((r, o) => r.forEach((k, i) => { if (Math.abs(k / T - 0.25) > 0.04) err.push(`seededPerm: ${o + 1}番目の選択肢が ${'ABCD'[i]} に ${(k / T * 100).toFixed(0)}%`); }));
// 画面が別の並べ替えを使い始めたら、ここの数え方と合わなくなるので止める
const calls = Object.entries(files).filter(([f]) => f !== '020-Q.jsx').flatMap(([f, t]) => t.split('\n').map((l, i) => [f, i + 1, l])).filter(([, , l]) => /seededPerm\([^)]*,\s*4\)/.test(l) && !/^function perm/.test(l));
calls.forEach(([f, n]) => err.push(`${f}:${n} が seededPerm(…, 4) を直に呼んでいる。permQuiz などの関数にして、この検査にも足す`));

// ── TechHub と資格ハブ ──
const all = []; // [相対パス, 中身]
(function walk(d) { for (const f of fs.readdirSync(d)) { const p = path.join(d, f); if (fs.statSync(p).isDirectory()) walk(p); else if (f.endsWith('.jsx')) all.push([path.relative(root, p), fs.readFileSync(p, 'utf8')]); } })(root);
const src = Object.fromEntries(all), pre = src['00-preamble.jsx'] || '', T5 = src['20-techhub/050-SA_INTERVIEW_QA.jsx'] || '', AQ = src['20-techhub/030-ARCH_QUIZ.jsx'], GS = src['20-techhub/200-GOVDOJO_SCENARIOS.jsx'];
const fn = (t, n) => { const m = new RegExp('^function ' + n + '\\([\\s\\S]*?^}', 'm').exec(t); return m ? m[0] : stop('関数 ' + n + ' が見つからない'); };
if (!AQ || !GS) stop('TechHub の部品がそろっていない');
const H = new Function(fn(pre, 'novaEvenOk') + '\n' + fn(pre, 'novaEvenCases') + '\nreturn { novaEvenOk, novaEvenCases };')();
const salt = /^const ARCH_SALT = \{.*\};$/m.exec(T5), ap = /^function archPerm\(.*$/m.exec(T5);
if (!salt || !ap) stop('archPerm が見つからない');
const archPerm = new Function(fn(T5, 'mulberry32') + '\n' + fn(T5, 'seededShuffle') + '\n' + salt[0] + '\n' + ap[0] + '\nreturn archPerm;')();
const okAt = (o) => o.findIndex((x) => x.ok), need = (t, s, w) => { if (!t.includes(s)) err.push(w + ' の並べ替えが外れている'); };
console.log('[validate-choicepos] TechHub');
const A3 = lit(AQ, 'ARCH_QUIZ');
for (const [k, name] of [['choice', '選択'], ['order', '並び順'], ['fill', '穴埋め']]) {
  look('アーキクイズ・' + name, A3[k].map((q, i) => archPerm(k, i, q.opts.length).indexOf(typeof q.a === 'number' ? q.a : q.opts.indexOf(q.a))));
}
// 中身を読まずに当たる手がかり：いちばん長い選択肢を選ぶ（同点は先頭）だけで何問当たるか。4択の偶然は25%。0% に近くても「最長を消す」手がかりになる
const wlen = (s) => [...String(s).replace(/\s/g, '')].length;
for (const [k, name] of [['choice', '四択判断'], ['fill', '空欄埋め']]) for (const [o, a, lg] of [['opts', 'a', '日'], ['optsEn', k === 'fill' ? 'aEn' : 'a', '英']]) {
  const hit = A3[k].filter((q, i) => { const w = q[o].map(wlen), ok = typeof q[a] === 'number' ? q[a] : q[o].indexOf(q[a]); if (ok < 0 || new Set(q[o]).size !== q[o].length) { err.push(`アーキクイズ・${name}（${lg}）${i + 1}問目: 正解が選択肢に無いか、同じ選択肢が2つある`); return false; } return archPerm(k, i, w.length).map((x) => [x, w[x]]).sort((x, y) => y[1] - x[1])[0][0] === ok; }).length;
  const r = hit / A3[k].length; console.log(`  アーキクイズ・${name}（${lg}）：最長を選ぶだけで当たる ${hit}/${A3[k].length}問（${(r * 100).toFixed(0)}%）`);
  if (r < 0.1 || r > 0.42) err.push(`アーキクイズ・${name}（${lg}）: 最長の選択肢を選ぶだけで ${(r * 100).toFixed(0)}% 当たる（10〜42% に収める）`);
}
// アンチパターン：妥当な設計と問題がある設計が半分ずつ、固まらずに出て、周ごとに入れ替わること。文の長さだけでは見分けられないこと
{
  const anti = new Function(fn(T5, 'mulberry32') + '\n' + fn(T5, 'seededShuffle') + '\n' + (/^function archAntiBad\(.*$/m.exec(T5) || [stop('archAntiBad が見つからない')])[0] + '\nreturn archAntiBad;')();
  const L4 = A3.anti, N = L4.length, v = [0, 1].map((lap) => L4.map((_, i) => anti(i, N, lap)));
  L4.forEach((q, i) => { for (const k of ['scene', 'good', 'bad', 'why', 'fix', 'sceneEn', 'goodEn', 'badEn', 'whyEn', 'fixEn']) if (!String(q[k] || '').trim()) err.push(`アーキクイズ・アンチパターン ${i + 1}問目: ${k} が無い`); if (v[0][i] === v[1][i]) err.push(`アーキクイズ・アンチパターン ${i + 1}問目: 次の周で入れ替わらない`); });
  const nb = v[0].filter(Boolean).length; let run = 1, mx = 1; for (let i = 1; i < N; i++) { run = v[0][i] === v[0][i - 1] ? run + 1 : 1; mx = Math.max(mx, run); }
  if (Math.abs(nb - N / 2) > 1) err.push(`アーキクイズ・アンチパターン: 「問題がある」が ${nb}/${N} 問（半分にする）`);
  if (mx > 6) err.push(`アーキクイズ・アンチパターン: 同じ答えが ${mx} 問続く（6問まで）`);
  let worst = 0;
  v.forEach((bad) => [['scene', 'good'], ['sceneEn', 'goodEn']].forEach(([b, g]) => { const w = L4.map((q, i) => wlen(bad[i] ? q[b] : q[g])); [...new Set(w)].forEach((th) => { const ok = w.filter((x, i) => (x >= th) === !bad[i]).length / N; worst = Math.max(worst, ok, 1 - ok); }); }));
  console.log(`  アーキクイズ・アンチパターン：問題がある ${nb}・妥当 ${N - nb}、文の長さだけで当たる最大 ${(worst * 100).toFixed(0)}%`);
  if (worst > 0.72) err.push(`アーキクイズ・アンチパターン: 文の長さだけで ${(worst * 100).toFixed(0)}% 当たる（72% まで。偶然でも60%前後にはなる）`);
  need(T5, 'archAntiBad(idx, list.length, lap)', 'アーキクイズ（アンチパターン）の出し分け');
}
need(T5, 'archPerm(mode, idx, q.opts.length)', 'アーキクイズ（選択・並び順）'); need(T5, 'archPerm("fill", idx, q.opts.length)', 'アーキクイズ（穴埋め）');
for (const [k, name] of [['CASE_DRILLS', 'ケース演習'], ['PLAYBOOK', 'プレイブック'], ['AIGP_QUIZ', '確認クイズ AIGP'], ['CISSP_QUIZ', '確認クイズ CISSP'], ['CC_QUIZ', '確認クイズ CC'], ['ISO42001F_QUIZ', '確認クイズ ISO 42001']]) {
  look(name, H.novaEvenOk(lit(T5, k).map((x) => (x.quiz || x).opts), 'th|' + k).map(okAt)); need(T5, `novaEvenOk(${k}.map(`, name);
}
const steps = lit(GS, 'GOVDOJO_SCENARIOS').flatMap((x) => x.steps);
const st = H.novaEvenOk(steps.map((x) => x.choices), 'th|GOVDOJO_SCENARIOS');
for (const n of [...new Set(st.map((x) => x.length))].sort()) look(`道場のシナリオ（${n}択）`, st.filter((x) => x.length === n).map(okAt), n);
need(GS, 'novaEvenOk(steps.map(', '道場のシナリオ');

const cases = [];
for (const [f, t] of all) {
  const n = (t.match(/^function ExamCaseRunner\(/gm) || []).length, u = (t.match(/novaEvenCases\(cases, ck/g) || []).length;
  if (n !== u) err.push(`${f}: 本試験形式ケースの画面（ExamCaseRunner）が novaEvenCases を通していない`);
  for (const m of t.matchAll(/^const (\w+_EXAM_CASES) = /gm)) { const v = lit(t, m[1]); const qs = H.novaEvenCases(v, m[1]).flatMap((c) => c.questions);
    qs.forEach((q) => { const k = q.options.filter((o) => o.ok).length; if (k !== 1) err.push(`${m[1]} 問${q.n}: 正解の印が ${k} 個（1つにする。無いと何を選んでも不正解になる）`); else cases.push(okAt(q.options)); }); }
}
need(src['40-certification/240-makeSecGovStation.jsx'] || '', 'novaEvenCases(cfg.CASES', '本試験形式ケース（共通の画面）');
console.log('[validate-choicepos] 資格ハブ'); look('本試験形式ケース', cases);

// ── 並べ替えの登録もれ ── 正解の位置が寄っている問題集は、画面で並べ替えているものだけ（どこで並べ替えるかを書いておく）
const SHUFFLED = {
  Q: 'permQuiz', DEV_QUIZ: 'seededShuffle（050）', ARCH_QUIZ: 'archPerm', SET3: 'CLF の shuffledQ', GOVDOJO_SCENARIOS: 'novaEvenOk',
  CASE_DRILLS: 'novaEvenOk', PLAYBOOK: 'novaEvenOk', AIGP_QUIZ: 'novaEvenOk', CISSP_QUIZ: 'novaEvenOk', CC_QUIZ: 'novaEvenOk', ISO42001F_QUIZ: 'novaEvenOk',
};
const OPT = /["']?\b(o|opts|options|choices)\b["']?\s*:\s*\[/;
let seenSets = 0, seenQ = 0;
for (const [f, t] of all) {
  if (f.startsWith('10-finance/')) continue; // Finance は全部を shuffledChoices で並べ替える（下で確かめる）
  const re = /^\s*(?:const|let|var) (\w+) ?= ?(?=[[{])/gm;
  let m;
  while ((m = re.exec(t))) {
    const s = m.index + m[0].length; let i = s, d = 0, q = null;
    for (; i < t.length; i++) { const c = t[i]; if (q) { if (c === '\\') i++; else if (c === q) q = null; continue; } if (c === '/' && t[i + 1] === '/') { while (i < t.length && t[i] !== '\n') i++; continue; } if (c === '"' || c === "'" || c === '`') { q = c; continue; } if (c === '[' || c === '{' || c === '(') d++; else if ((c === ']' || c === '}' || c === ')') && --d === 0) break; }
    const body = t.slice(s, i + 1);
    if (body.length < 800 || !OPT.test(body)) continue;
    let v; try { v = (0, eval)('(' + body + ')'); } catch (e) { continue; }
    re.lastIndex = i;
    const P = [];
    (function walk(o, depth) {
      if (!o || typeof o !== 'object' || depth > 9) return;
      if (!Array.isArray(o)) {
        const L = [o.o, o.opts, o.options, o.choices].find((x) => Array.isArray(x) && x.length >= 3 && x.length <= 6);
        if (L) {
          let a = [o.a, o.ans, o.answer, o.correct].find((x) => Number.isInteger(x) && x >= 0 && x < L.length);
          if (a == null && L.filter((x) => x && x.ok === true).length === 1) a = okAt(L);
          if (a != null) { P.push([a, L.length]); return; }
        }
      }
      for (const x of Object.values(o)) walk(x, depth + 1);
    })(v, 0);
    if (P.length < 10) continue;
    seenSets++; seenQ += P.length;
    const n = Math.min(...P.map((x) => x[1])), c = Array(6).fill(0); P.forEach(([a]) => c[a]++);
    const mx = Math.max(...c), lim = 1 / n + Math.max(0.12, 3.3 * Math.sqrt((1 / n) * (1 - 1 / n) / P.length));
    if (mx / P.length > lim && !SHUFFLED[m[1]] && !/_EXAM_CASES$/.test(m[1])) err.push(`${f} の ${m[1]}: 原稿の正解が ${'ABCDEF'[c.indexOf(mx)]} に ${(mx / P.length * 100).toFixed(0)}%（${mx}/${P.length}問）。画面で並べ替えるか、原稿の並びを散らし、並べ替えたら SHUFFLED に書く`);
  }
}
console.log(`[validate-choicepos] 原稿の問題集 ${seenSets}・${seenQ.toLocaleString()} 問を見た`);
if (seenQ < 40000) err.push(`原稿から読めた問題が少なすぎる（${seenQ}問）。読み方が合わなくなっている`);
need(src['10-finance/010-head.jsx'] || '', 'shuffledChoices(item, section.id)', 'Finance Hub の4択');

if (err.length) { console.error('✗ 正解の位置が偏っている:\n - ' + [...new Set(err)].join('\n - ')); process.exit(1); }
console.log('✓ 正解の位置に偏りは無い');
