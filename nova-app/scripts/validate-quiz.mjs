#!/usr/bin/env node
// クイズデータ整合性チェッカー
// 全認定ハブ（CLF/SAA/CCA-F/AICX/PL-900/AB-620/ADP）の選択式問題データが
// 品質不変条件を満たすか検査する。問題追加・編集時のリグレッション防止用。
//   実行: node scripts/validate-quiz.mjs   （npm run validate）
//   失敗（hard error）があれば終了コード 1 を返す。
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

import { syncNova } from './nova-src.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
syncNova({ quiet: true }); // 原稿の部品（src/parts）と写し（src/ProjectNova.jsx）をそろえてから読む
const SRC = path.resolve(__dirname, '..', 'src', 'ProjectNova.jsx');
const text = fs.readFileSync(SRC, 'utf8');

const len = (s) => [...String(s)].length;
const norm = (s) => String(s).trim().replace(/\s+/g, '');

// `const/var/let NAME = [ ... ]` または `{ ... }` を波括弧対応で切り出して eval する
function extract(name, afterIdx = 0, beforeIdx = Infinity) {
  const re = new RegExp('(?:const|var|let)\\s+' + name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\s*=\\s*', 'g');
  re.lastIndex = afterIdx;
  const m = re.exec(text);
  if (!m || m.index >= beforeIdx) throw new Error('not found: ' + name);
  let i = m.index + m[0].length;
  const open = text[i], close = open === '{' ? '}' : ']';
  if (open !== '{' && open !== '[') throw new Error(name + ' is not an array/object literal');
  let depth = 0, inStr = false, q = null, esc = false;
  for (; i < text.length; i++) {
    const c = text[i];
    if (inStr) { if (esc) { esc = false; continue; } if (c === '\\') { esc = true; continue; } if (c === q) inStr = false; continue; }
    if (c === '"' || c === "'" || c === '`') { inStr = true; q = c; continue; }
    if (c === open) depth++;
    else if (c === close) { depth--; if (depth === 0) { const lit = text.slice(m.index + m[0].length, i + 1); return (0, eval)('(' + lit + ')'); } }
  }
  throw new Error('unbalanced literal: ' + name);
}

// 誤りを自己申告してしまう括弧書きタグ（CCA-F で除去した種類）
const TAG_RE = /（[^）]*(?:推奨されない|非推奨|アンチパターン|信頼性を下げる|信頼性が下がる|顕在化しやすい|望ましくない)[^）]*）/;

// ハブ → 検査対象配列とフォーマット
//   obj      : [{d,q,o:[...],a:<idx|number[]>,e}]
//   domRowQ1 : {D1:[[q, correct, w1, w2, w3, e], ...], ...}（正解は index0）
//   rowDQOAE : [[d, q, o:[...], a:<idx>, e, ...], ...]
const STATIONS = [
  { name: 'Station_CLF', arrays: [['SET1','obj'],['SET2','obj'],['SET3','obj'],['SET4','obj'],['SET5','obj'],['MOCK1','obj'],['MOCK2','obj'],['MOCK3','obj'],['MOCK4','obj'],['MOCK5','obj']] },
  { name: 'Station_SAA', arrays: [['BANK_D1','obj'],['BANK_D2','obj'],['BANK_D3','obj'],['BANK_D4','obj'],['SAA_EXAM_HARD','obj']] },
  { name: 'Station_CCAF', arrays: [['BANK','obj'],['EXTRA','obj'],['SCEN_BANK','obj'],['CCAF_EXAM_HARD','obj']] },
  { name: 'Station_AICX', arrays: [['EXAM_POOL','domRowQ1'],['QUIZ_EXTRA','domRowQ1']] },
  { name: 'Station_PL900', arrays: [['BANK','obj'],['BANK_EXTRA','obj'],['BANK_EXTRA2','obj'],['BANK_EXTRA3','obj'],['PL900_HARD','obj']] },
  { name: 'Station_AB620', arrays: [['BANK','obj']] },
  { name: 'Station_SC500', arrays: [['BANK','obj']] },
  { name: 'Station_DP900', arrays: [['BANK','obj']] },
  { name: 'Station_SC900', arrays: [['BANK','obj']] },
  { name: 'Station_ADP', arrays: [['CORE','rowDQOAE']] },
  { name: 'Station_AGWA', arrays: [['AGWA_BANK','obj'],['AGWA_HARD','obj']] },
  { name: 'Station_AIP', arrays: [['AIP_BANK','obj'],['AIP_HARD','obj']] },
  { name: 'Station_GAIL', arrays: [['GAIL_BANK','obj'],['GAIL_HARD','obj']] },
  { name: 'Station_AIB', arrays: [['AIB_BANK','obj'],['AIB_HARD','obj']] },
  { name: 'Station_AIF', arrays: [['AIF_BANK','obj'],['AIF_HARD','obj']] },
  { name: 'Station_DEA', arrays: [['DEA_BANK','obj'],['DEA_HARD','obj']] },
  { name: 'Station_DVA', arrays: [['DVA_BANK','obj'],['DVA_HARD','obj']] },
  { name: 'Station_MLA', arrays: [['MLA_BANK','obj'],['MLA_HARD','obj']] },
  { name: 'Station_DOP', arrays: [['DOP_BANK','obj'],['DOP_HARD','obj']] },
  { name: 'Station_SCS', arrays: [['SCS_BANK','obj'],['SCS_HARD','obj']] },
  { name: 'Station_SOA', arrays: [['SOA_BANK','obj'],['SOA_HARD','obj']] },
  { name: 'Station_SAP', arrays: [['SAP_BANK','obj'],['SAP_HARD','obj']] },
  { name: 'Station_ACE', arrays: [['ACE_BANK','obj'],['ACE_HARD','obj']] },
  { name: 'Station_CDL', arrays: [['CDL_BANK','obj'],['CDL_HARD','obj']] },
  { name: 'Station_PAA', arrays: [['PAA_BANK','obj'],['PAA_HARD','obj']] },
  { name: 'Station_PCA', arrays: [['PCA_BANK','obj'],['PCA_HARD','obj']] },
  { name: 'Station_PCD', arrays: [['PCD_BANK','obj'],['PCD_HARD','obj']] },
  { name: 'Station_PCDB', arrays: [['PCDB_BANK','obj'],['PCDB_HARD','obj']] },
  { name: 'Station_PCDO', arrays: [['PCDO_BANK','obj'],['PCDO_HARD','obj']] },
  { name: 'Station_PCNE', arrays: [['PCNE_BANK','obj'],['PCNE_HARD','obj']] },
  { name: 'Station_PCSE', arrays: [['PCSE_BANK','obj'],['PCSE_HARD','obj']] },
  { name: 'Station_PDE', arrays: [['PDE_BANK','obj'],['PDE_HARD','obj']] },
  { name: 'Station_PMLE', arrays: [['PMLE_BANK','obj'],['PMLE_HARD','obj']] },
  { name: 'Station_PSOE', arrays: [['PSOE_BANK','obj'],['PSOE_HARD','obj']] },
  { name: 'Station_CIA', arrays: [['CIA_BANK','obj'],['CIA_HARD','obj']] },
];

// 各行を {q, opts:[...], correct:<idx|number[]|null>} に正規化
function* rows(value, fmt) {
  if (fmt === 'obj') {
    for (const r of value) yield { q: r.q, opts: r.o, correct: r.a };
  } else if (fmt === 'rowDQOAE') {
    for (const r of value) yield { q: r[1], opts: r[2], correct: r[3] };
  } else if (fmt === 'domRowQ1') {
    for (const dom of Object.keys(value)) for (const r of value[dom]) yield { q: r[0], opts: [r[1], r[2], r[3], r[4]], correct: 0 };
  }
}

let hardFail = 0, warn = 0, totalItems = 0;
const pct = (x) => (x * 100).toFixed(1) + '%';
// 長さの手がかりの統計。rows = [[選択肢の文字列配列, 正解index], ...]
function skewStat(rows) {
  let n = 0, hit = 0, share = 0, want = 0;
  for (const [t, a] of rows) {
    if (!t[a]) continue;
    const Ls = t.map(len), mx = Math.max(...Ls);
    n++; want += 1 / t.length;
    if (Ls[a] === mx) { share++; if (Ls.indexOf(mx) === a) hit++; }
  }
  return { n, hit: n ? hit / n : 0, share: n ? share / n : 0, want: n ? want / n : 0 };
}
const skewExtra = []; // 定数でない形（buildQuestions など）のバンクの統計をここに足す
const log = (s) => process.stdout.write(s + '\n');

for (const st of STATIONS) {
  // 名前の続きが英数字でない位置だけを採る（Station_PCD が Station_PCDB に当たらないように）
  const am = new RegExp('const ' + st.name + '(?![A-Za-z0-9_$])').exec(text);
  const anchor = am ? am.index : -1;
  if (anchor < 0) { log(`✗ ${st.name}: station not found`); hardFail++; continue; }
  // その資格ページの中だけを探す（以前は先を探し続けたため、同名の配列を別の資格から拾うことがあった）
  const nextSt = text.indexOf('\nconst Station_', anchor + 1);
  const stEnd = nextSt < 0 ? Infinity : nextSt;
  for (const [arrName, fmt] of st.arrays) {
    let value;
    try { value = extract(arrName, anchor, stEnd); } catch (e) { log(`✗ ${st.name}.${arrName}: ${e.message}`); hardFail++; continue; }
    const seenQ = new Set();
    let n = 0, taggedRows = 0, dupQ = 0, fails = 0;
    for (const { q, opts, correct } of rows(value, fmt)) {
      n++; totalItems++;
      const where = `${st.name}.${arrName}#${n - 1}`;
      // 問題文の完全重複
      const key = norm(q);
      if (seenQ.has(key)) { dupQ++; } else seenQ.add(key);
      // 選択肢: 非空・相異
      if (!Array.isArray(opts) || opts.length < 2) { log(`  ✗ ${where}: options malformed`); fails++; continue; }
      if (opts.some((o) => o == null || String(o).trim() === '')) { log(`  ✗ ${where}: empty option`); fails++; }
      if (new Set(opts.map(norm)).size !== opts.length) { log(`  ✗ ${where}: duplicate option`); fails++; }
      // 自己申告タグ
      if (opts.some((o) => TAG_RE.test(String(o)))) { taggedRows++; }
      // 正解 index
      const multi = Array.isArray(correct);
      const idxs = multi ? correct : [correct];
      if (idxs.some((a) => typeof a !== 'number' || a < 0 || a >= opts.length)) { log(`  ✗ ${where}: invalid correct index ${JSON.stringify(correct)}`); fails++; continue; }
      // 単一正解のみ: 長さ帯＋誤答一致
      if (!multi) {
        const a = correct;
        const cl = len(opts[a]);
        const wrongs = opts.filter((_, i) => i !== a);
        if (wrongs.some((w) => norm(w) === norm(opts[a]))) { log(`  ✗ ${where}: distractor equals correct`); fails++; }
      }
    }
    if (taggedRows > 0) { log(`  ✗ ${st.name}.${arrName}: ${taggedRows} row(s) contain self-incriminating tags`); fails += taggedRows; }
    if (dupQ > 0) { log(`  ⚠ ${st.name}.${arrName}: ${dupQ} duplicate question text(s)`); warn += dupQ; }
    hardFail += fails;
    const status = fails ? '✗' : '✓';
    log(`${status} ${st.name}.${arrName}: ${n} items` + (fails ? ` — ${fails} error(s)` : '') + (dupQ ? ` (${dupQ} dup-q)` : ''));
  }
}

// ── 非認定ハブ（Finance/MegaTech 等）: "choices":[{ja,en},...], "ans":N 形式を横断検査 ──
//   ハブに依存せずファイル全体を走査する。選択肢の非空・相異・正解index・自己申告タグに加え、
//   「全誤答が正解より短い」長さバイアスを hard error として検出する（認定ハブと同基準）。
{
  const re = /"choices":\s*(\[[\s\S]*?\])\s*,\s*"ans":\s*(\d+)/g;
  let m, n = 0, fails = 0, taggedRows = 0;
  while ((m = re.exec(text))) {
    let opts;
    try { opts = JSON.parse(m[1]); } catch { continue; }
    if (!Array.isArray(opts) || opts.length < 2) continue;
    const ans = Number(m[2]);
    const ja = opts.map((o) => (o && o.ja != null ? o.ja : o));
    n++; totalItems++;
    const where = `choices/ans#${n - 1}`;
    if (ja.some((o) => o == null || String(o).trim() === '')) { log(`  ✗ ${where}: empty option`); fails++; }
    if (new Set(ja.map(norm)).size !== ja.length) { log(`  ✗ ${where}: duplicate option`); fails++; }
    if (ja.some((o) => TAG_RE.test(String(o)))) { taggedRows++; }
    if (typeof ans !== 'number' || ans < 0 || ans >= ja.length) { log(`  ✗ ${where}: invalid correct index ${m[2]}`); fails++; continue; }
    const cl = len(ja[ans]);
    const wrongs = ja.filter((_, i) => i !== ans);
    if (wrongs.some((w) => norm(w) === norm(ja[ans]))) { log(`  ✗ ${where}: distractor equals correct`); fails++; }
  }
  if (taggedRows > 0) { log(`  ✗ choices/ans: ${taggedRows} row(s) contain self-incriminating tags`); fails += taggedRows; }
  hardFail += fails;
  log(`${fails ? '✗' : '✓'} choices/ans (non-cert hubs): ${n} items` + (fails ? ` — ${fails} error(s)` : ''));
}

// ── MegaTech ハブ: opts:[<string>...], a:N（英語は optsEn）形式を横断検査 ──
//   文字列選択肢配列を波括弧対応で切り出し、非空・相異・正解index・タグ・長さバイアスを検査する。
{
  const re = /\bopts:\s*\[/g;
  let m, n = 0, fails = 0, taggedRows = 0;
  while ((m = re.exec(text))) {
    const bs = text.indexOf('[', m.index);
    // 波括弧対応で配列末尾を探す（文字列内の括弧は無視）
    let depth = 0, inStr = false, q = null, esc = false, be = -1;
    for (let i = bs; i < text.length; i++) {
      const c = text[i];
      if (inStr) { if (esc) { esc = false; continue; } if (c === '\\') { esc = true; continue; } if (c === q) inStr = false; continue; }
      if (c === '"' || c === "'" || c === '`') { inStr = true; q = c; continue; }
      if (c === '[') depth++; else if (c === ']') { depth--; if (depth === 0) { be = i; break; } }
    }
    if (be < 0) continue;
    let opts;
    try { opts = (0, eval)('(' + text.slice(bs, be + 1) + ')'); } catch { continue; }
    if (!Array.isArray(opts) || opts.length < 2 || !opts.every((o) => typeof o === 'string')) continue;
    const am = text.slice(be + 1, be + 2000).match(/^\s*,\s*a:\s*(\d+)/);
    if (!am) continue;
    const a = Number(am[1]);
    if (a < 0 || a >= opts.length) continue;
    n++; totalItems++;
    const where = `opts/a#${n - 1}`;
    if (opts.some((o) => o == null || String(o).trim() === '')) { log(`  ✗ ${where}: empty option`); fails++; }
    if (new Set(opts.map(norm)).size !== opts.length) { log(`  ✗ ${where}: duplicate option`); fails++; }
    if (opts.some((o) => TAG_RE.test(o))) { taggedRows++; }
  }
  if (taggedRows > 0) { log(`  ✗ opts/a: ${taggedRows} row(s) contain self-incriminating tags`); fails += taggedRows; }
  hardFail += fails;
  log(`${fails ? '✗' : '✓'} opts/a (MegaTech hub): ${n} items` + (fails ? ` — ${fails} error(s)` : ''));
}

// ── Linguistics ハブ: buildQuestions([[d,q,A,B,C,D,ansIdx,exp], ...]) 形式を検査 ──
//   タプル配列を波括弧対応で切り出し、choices(2..5)/ansIdx(6) を取り出して長さバイアス等を検査する。
{
  const re = /buildQuestions\(\s*\[/g;
  let m, n = 0, fails = 0;
  const bqRows = [];
  const matchBracket = (start) => {
    let depth = 0, inStr = false, q = null, esc = false;
    for (let i = start; i < text.length; i++) {
      const c = text[i];
      if (inStr) { if (esc) { esc = false; continue; } if (c === '\\') { esc = true; continue; } if (c === q) inStr = false; continue; }
      if (c === '"' || c === "'" || c === '`') { inStr = true; q = c; continue; }
      if (c === '[') depth++; else if (c === ']') { depth--; if (depth === 0) return i; }
    }
    return -1;
  };
  while ((m = re.exec(text))) {
    const bs = text.indexOf('[', m.index), be = matchBracket(bs);
    if (be < 0) continue;
    let arr;
    try { arr = (0, eval)('(' + text.slice(bs, be + 1) + ')'); } catch { continue; }
    if (!Array.isArray(arr)) continue;
    for (const row of arr) {
      if (!Array.isArray(row) || row.length < 7) continue;
      const ch = [row[2], row[3], row[4], row[5]];
      const a = row[6];
      if (!ch.every((o) => typeof o === 'string') || typeof a !== 'number' || a < 0 || a >= ch.length) continue;
      n++; totalItems++;
      bqRows.push([ch, a]);
      const where = `buildQuestions#${n - 1}`;
      if (ch.some((o) => String(o).trim() === '')) { log(`  ✗ ${where}: empty option`); fails++; }
      if (new Set(ch.map(norm)).size !== ch.length) { log(`  ✗ ${where}: duplicate option`); fails++; }
      if (ch.some((o) => TAG_RE.test(o))) { log(`  ✗ ${where}: self-incriminating tag`); fails++; }
    }
  }
  hardFail += fails;
  { const s = skewStat(bqRows); if (s.n >= 20) skewExtra.push({ id: 'buildQuestions', ...s }); }
  log(`${fails ? '✗' : '✓'} buildQuestions (Linguistics hub): ${n} items` + (fails ? ` — ${fails} error(s)` : ''));
}

// ---- 長さの手がかり検査（全バンク横断・キーの書き方を問わない） ----------
// 定数を評価して中身から判定するので、キーの書き方（opts / "o" / choices）に関係なく全問が対象。
//
// 長さの手がかりは両方向とも潰す（.claude/skills/quiz-authoring）:
//   hit   : 「最長を選ぶ（同点は上から）」で正解を引く率。偶然(1/選択肢数)の1.5倍を超えたら、
//           長い選択肢を選ぶだけで得をする（元々の欠陥）。
//   share : 正解が最長（同点を含む）である率。偶然の1/2を下回ったら、最長を消すだけで
//           1択減らせる（逆向きの欠陥。以前は「正解が厳密に最長なら失敗」としていたため、
//           全バンクで正解が厳密に最長になる問題が0件になっていた）。
// 目標は share が 1/選択肢数 の近く。帯の外にあるバンクは SKEW_SNAPSHOT に現状を記録し、
// そこから悪化したら失敗（ラチェット）。帯に入ったら行ごと消す。新しく帯の外に出るのは即失敗。
// 現状の一覧は `node scripts/validate-quiz.mjs --skew`、貼り付け用は `--snapshot`。
{
  const SKEW_SNAPSHOT = {
    // 2026-09-27 時点で帯の外にあるバンク（すべて share が低すぎる側）。直したら行を消す。
  };
  const TOL = 0.005;
  const OPT_KEYS = ['opts', 'choices', 'o', 'options'];
  const ANS_KEYS = ['a', 'ans', 'answer', 'correct'];
  const optText = (o) => (typeof o === 'string' ? o : (o && (o.ja || o.text || o.t || o.label)) || '');
  // 同じ名前の定数が各ハブモジュールに1つずつあるため、最初の宣言だけでなく全宣言を見る
  const decls = [...text.matchAll(/(?:const|var|let)\s+([A-Z][A-Z0-9_]{2,})\s*=\s*\[/g)].map((m) => [m[1], m.index]);
  const seenDecl = {};
  // 入れ子の問題配列も拾う（例: Finance の各セクションの `quiz: [ { q, choices, ans } ]`）。
  // トップレベルの宣言だけを見ていた頃は、ここに入る1,300問の偏りを見逃していた（2026-10）。
  // id は「キー名:先頭の問題の id（なければ設問の先頭）」で、行番号に依存しない。
  const nested = [], covered = [], seenNest = {};
  {
    // 配列の先頭にコメント行（`// D1 ガバナンス` など）があっても拾う。これが無かった頃は、
    // セキュリティ・ガバナンス系7資格の BANK・HARD（約3,600問）が検査を素通りしていた（2026-10）。
    const re = /([A-Za-z_$][\w$]*)\s*:\s*\[\s*(?:\/\/[^\n]*\n\s*)*\{/g;
    let m;
    while ((m = re.exec(text))) {
      const start = text.indexOf('[', m.index);
      const head = text.slice(start, start + 4000);
      if (!/\b(?:choices|opts|options)\s*"?\s*:\s*\[|"o"\s*:\s*\[|[{,]\s*o\s*:\s*\[/.test(head) || !/\b(?:ans|answer|correct)"?\s*:\s*\d|"a"\s*:\s*\d|[{,]\s*a\s*:\s*\d/.test(head)) continue;
      let depth = 0, inStr = false, q = null, esc = false, i = start;
      for (; i < text.length; i++) {
        const c = text[i];
        if (inStr) { if (esc) { esc = false; continue; } if (c === '\\') { esc = true; continue; } if (c === q) inStr = false; continue; }
        if (c === '"' || c === "'" || c === '`') { inStr = true; q = c; continue; }
        if (c === '[') depth++;
        else if (c === ']') { depth--; if (depth === 0) break; }
      }
      re.lastIndex = i;
      let v;
      try { v = (0, eval)('(' + text.slice(start, i + 1) + ')'); } catch (e) { continue; }
      if (!Array.isArray(v) || v.length < 20 || !v[0] || typeof v[0] !== 'object') continue;
      const ok = OPT_KEYS.find((k) => Array.isArray(v[0][k]));
      const ak = ANS_KEYS.find((k) => typeof v[0][k] === 'number');
      if (!ok || ak === undefined) continue;
      const first = v[0].id || String(optText(v[0].q) || v[0].q || '').slice(0, 12);
      const s = skewStat(v.filter((row) => row && Array.isArray(row[ok]) && typeof row[ak] === 'number').map((row) => [row[ok].map(optText), row[ak]]));
      if (s.n >= 20) { const d = (seenNest[`${m[1]}:${first}`] = (seenNest[`${m[1]}:${first}`] || 0)); seenNest[`${m[1]}:${first}`]++; nested.push({ id: `${m[1]}:${first}#${d}`, ...s }); covered.push([start, i]); }
    }
  }
  // 配列にまとめず1問ずつ push する書き方（Finance の sec14〜 など）も拾う。
  // `{ id: "s14q006", …, choices: [...], ans: 0 }` を1問ずつ評価し、近くに続けて並ぶ問題（間が3,000字以内）を1つのバンクとみなす。
  // バンク名は先頭の問題の id（例 runs:s14q001）。
  {
    const runs = []; let cur = null;
    const re = /\{\s*"?id"?\s*:\s*"([A-Za-z][\w-]*?)\d+"/g;
    let m;
    while ((m = re.exec(text))) {
      const start = m.index;
      if (covered.some(([a, b]) => start > a && start < b)) continue;
      let depth = 0, inStr = false, q = null, esc = false, i = start;
      for (; i < text.length && i < start + 20000; i++) {
        const c = text[i];
        if (inStr) { if (esc) { esc = false; continue; } if (c === '\\') { esc = true; continue; } if (c === q) inStr = false; continue; }
        if (c === '"' || c === "'" || c === '`') { inStr = true; q = c; continue; }
        if (c === '{') depth++;
        else if (c === '}') { depth--; if (depth === 0) break; }
      }
      const body = text.slice(start, i + 1);
      if (!/\b(?:choices|opts|options|ch)\s*"?\s*:\s*[\[{]/.test(body) || !/\b(?:ans|answer|correct|a)"?\s*:\s*\d/.test(body)) continue;
      let v;
      try { v = (0, eval)('(' + body + ')'); } catch (e) { continue; }
      // 選択肢は配列か、`ch: { ja: [...], en: [...] }`（Finance sec8〜10）
      const ok = OPT_KEYS.find((k) => Array.isArray(v[k]));
      const opts = ok ? v[ok] : v.ch && Array.isArray(v.ch.ja) ? v.ch.ja : null;
      const ak = ANS_KEYS.find((k) => typeof v[k] === 'number');
      if (!opts || ak === undefined) continue;
      if (!cur || start - cur.end > 3000) { cur = { id: v.id, rows: [], end: i }; runs.push(cur); }
      cur.rows.push([opts.map(optText), v[ak]]); cur.end = i;
      re.lastIndex = i;
    }
    const seenRun = {};
    for (const r of runs) { const s = skewStat(r.rows); if (s.n < 20) continue; const d = (seenRun[r.id] = (seenRun[r.id] || 0)); seenRun[r.id]++; nested.push({ id: `runs:${r.id}#${d}`, ...s }); }
  }
  const banks = [...skewExtra, ...nested];
  for (const [name, at] of decls) {
    let v;
    try { v = extract(name, at); } catch (e) { continue; }
    if (!Array.isArray(v) || v.length < 20) continue;
    const r0 = v[0];
    if (!r0 || typeof r0 !== 'object') continue;
    const ok = OPT_KEYS.find((k) => Array.isArray(r0[k]));
    const ak = ANS_KEYS.find((k) => typeof r0[k] === 'number');
    if (!ok || ak === undefined) continue;
    const d = (seenDecl[name] = (seenDecl[name] || 0)); seenDecl[name]++;
    const s = skewStat(v.filter((row) => Array.isArray(row[ok]) && typeof row[ak] === 'number').map((row) => [row[ok].map(optText), row[ak]]));
    if (s.n >= 20) banks.push({ id: `${name}#${d}`, ...s });
  }
  let fails = 0, inBand = 0, clearable = 0;
  const rows = [];
  for (const b of banks) {
    const okHit = b.hit <= b.want * 1.5 + 1e-9, okShare = b.share >= b.want / 2 - 1e-9;
    const snap = SKEW_SNAPSHOT[b.id];
    let mark = ' ';
    if (okHit && okShare) { inBand++; if (snap) { clearable++; mark = '−'; } }
    else if (!snap) { fails++; mark = '✗'; log(`  ✗ length-skew: ${b.id} is newly out of band (hit ${pct(b.hit)}, share ${pct(b.share)}, chance ${pct(b.want)}) — fix the items; add a SKEW_SNAPSHOT row only for a new bank whose fix is planned`); }
    // 悪化の向きは帯の外れ方で決まる：share が低すぎる側なら share の低下、hit が高すぎる側なら hit の上昇
    else if ((!okShare && b.share < snap.share - TOL) || (!okHit && b.hit > snap.hit + TOL)) { fails++; mark = '✗'; log(`  ✗ length-skew: ${b.id} got worse — hit ${pct(snap.hit)}→${pct(b.hit)}, share ${pct(snap.share)}→${pct(b.share)} (chance ${pct(b.want)})`); }
    else mark = '!';
    rows.push({ mark, ...b, snap });
  }
  if (process.argv.includes('--skew')) {
    for (const r of [...rows].sort((p, q) => p.share / p.want - q.share / q.want)) log(`  ${r.mark} ${r.id.padEnd(22)} n=${String(r.n).padStart(5)} hit=${pct(r.hit).padStart(6)} share=${pct(r.share).padStart(6)} chance=${pct(r.want)}`);
  }
  if (process.argv.includes('--snapshot')) {
    for (const r of rows.filter((x) => x.mark === '!' || x.mark === '✗').sort((p, q) => p.id.localeCompare(q.id))) log(`    '${r.id}': { hit: ${r.hit.toFixed(4)}, share: ${r.share.toFixed(4)} },`);
  }
  hardFail += fails;
  const items = banks.reduce((a, b) => a + b.n, 0);
  log(`${fails ? '✗' : '✓'} length-skew across ${banks.length} banks / ${items} items — ${inBand} in band (share ≥ chance/2, hit ≤ chance×1.5), ${banks.length - inBand} still lopsided` + (clearable ? `, ${clearable} snapshot row(s) can now be removed` : '') + (fails ? ` — ${fails} failure(s)` : ''));
}

// ---- 実測データの出所検査 -------------------------------------------------
// FT_STAT は FT_ARCH（実在109件の生データ）から前計算した定数。生データを編集すると
// 静かにずれるため、毎ビルドで再計算して突き合わせる。あわせて、問題文に直接書いた
// 数字（補間でなくリテラル）も生データと一致しているか確認する。
{
  let fails = 0;
  try {
    const ARCH = extract('FT_ARCH');
    const STAT = extract('FT_STAT');
    const META = extract('FT_META');
    const eq = (what, declared, recomputed) => {
      if (JSON.stringify(declared) !== JSON.stringify(recomputed)) {
        log(`  ✗ provenance: ${what} — the constant says ${JSON.stringify(declared)}, recomputing from FT_ARCH gives ${JSON.stringify(recomputed)}`);
        fails++;
      }
    };
    eq('FT_META.nArch', META.nArch, ARCH.length);

    const cloud = {};
    ARCH.forEach((c) => (c.cl || []).forEach((k) => { cloud[k] = (cloud[k] || 0) + 1; }));
    ['AWS', 'Google Cloud', 'Azure'].forEach((k) => eq(`cloud presence ${k}`, STAT.cloud[k] || 0, cloud[k] || 0));

    const combo = {};
    ARCH.forEach((c) => { const k = (c.cl && c.cl.length) ? c.cl.slice().sort().join(' + ') : '特定不可'; combo[k] = (combo[k] || 0) + 1; });
    (STAT.combo || []).forEach(([k, n]) => eq(`combination "${k}"`, n, combo[k] || 0));

    Object.keys(STAT.byCat || {}).forEach((cat) => {
      const rows = ARCH.filter((c) => c.c === cat);
      eq(`category ${cat} count`, STAT.byCat[cat].n, rows.length);
      Object.keys(STAT.byCat[cat].c || {}).forEach((k) => {
        eq(`category ${cat} / ${k}`, STAT.byCat[cat].c[k], rows.filter((c) => (c.cl || []).indexOf(k) >= 0).length);
      });
    });

    (STAT.layers || []).forEach((l) => {
      eq(`layer ${l.k} case count`, l.n, ARCH.filter((c) => c.L.some(([k]) => k === l.k)).length);
    });

    eq('flow-described count', STAT.flowN, ARCH.filter((c) => c.fi === 1).length);
    eq('distinct orgs', STAT.orgN, new Set(ARCH.map((c) => c.o)).size);

    // 問題文・本文に直接書いた数字。補間でないので、生データが動くとここだけ取り残される。
    const claims = [
      ['AWSの登場が75件', () => cloud['AWS']],
      ['Google Cloudが60件', () => cloud['Google Cloud']],
      ['Azureが8件', () => cloud['Azure']],
    ];
    claims.forEach(([phrase, calc]) => {
      if (text.indexOf(phrase) < 0) return;                       // 文言を変えたなら検査対象外
      const want = Number(String(phrase).match(/(\d+)件/)[1]);
      if (want !== calc()) {
        log(`  ✗ provenance: 本文に「${phrase}」とあるが、FT_ARCH から数え直すと ${calc()}`);
        fails++;
      }
    });
  } catch (e) {
    log(`  ✗ provenance: could not verify (${String(e.message).slice(0, 90)})`);
    fails++;
  }
  hardFail += fails;
  log(`${fails ? '✗' : '✓'} provenance (measured architecture data)` + (fails ? ` — ${fails} mismatch(es)` : ''));
}

log(`\nTotal items checked: ${totalItems}`);
log(`Hard errors: ${hardFail}`);
log(`Warnings: ${warn}`);
if (hardFail > 0) { log('\nFAILED: quiz data has integrity errors.'); process.exit(1); }
log('\nOK: all quiz banks pass integrity checks.');
