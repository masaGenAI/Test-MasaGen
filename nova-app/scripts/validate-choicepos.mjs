#!/usr/bin/env node
// Consulting Hub の4択で、画面に出る正解の位置（A〜D）が偏っていないかを見る。ビルドの前に走る。
// 原稿の並びだけを見ていたため、画面での並べ替えが壊れて「用語・ケース・グラフ選びの正解が全問 D」になっていたのを見落とした（2026-12-25）。
// ここでは原稿から並べ替えの関数そのものを取り出し、画面と同じ計算をして数える。  実行: node scripts/validate-choicepos.mjs [原稿のフォルダ]
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const here = path.dirname(fileURLToPath(import.meta.url));
const dir = process.argv[2] ? path.resolve(process.argv[2]) : path.resolve(here, '..', 'src', 'parts', '30-consulting');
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

if (err.length) { console.error('✗ 正解の位置が偏っている:\n - ' + [...new Set(err)].join('\n - ')); process.exit(1); }
console.log('✓ 正解の位置に偏りは無い');
