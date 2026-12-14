#!/usr/bin/env node
// 新規クイズ問題バッチの検査。ソースに差し込む「前」に回す。
//
//   node .claude/skills/quiz-authoring/check-batch.mjs new.json [--bank BANK_NAME]
//
// new.json は問題オブジェクトの JSON 配列。選択肢・正解のキーは自動判別する
// （o/oEn, opts, choices, options × a/ans/answer/correct）。
// --bank を渡すと ProjectNova.jsx の同名バンク全宣言と問題文を突き合わせ、
// 既存問題との重複も見る。
import fs from 'node:fs';
import path from 'node:path';

const [, , file, ...rest] = process.argv;
if (!file) { console.error('usage: check-batch.mjs <new.json> [--bank NAME]'); process.exit(2); }
const bankArg = rest.includes('--bank') ? rest[rest.indexOf('--bank') + 1] : null;

const len = (s) => [...String(s)].length;
const norm = (s) => String(s).replace(/\s+/g, '').replace(/[。、，．,.？?！!「」『』（）()]/g, '').toLowerCase();
const OPT_KEYS = ['opts', 'choices', 'o', 'options'];
const ANS_KEYS = ['a', 'ans', 'answer', 'correct'];
const Q_KEYS = ['q', 'qJa', 'question', 'stem', 'text'];
const optText = (o) => (typeof o === 'string' ? o : (o && (o.ja || o.text || o.t || o.label)) || '');

// 簡体字は cp932 で表せない字だけを見る（国・数・体などの新字体は日本語なので除外）。
// キリル文字は JIS X 0208 に収録されていて cp932 を通るため、別に見る必要がある。
const SIMPLIFIED = new Set([...'办类联备络赛长业误统这为对说样么个开无爱经济纪东车马鸟龙风飞书图华际']);
const CYRILLIC = /[Ѐ-ԯ]/;
const PADDING = ['と考えられる。', 'なお、', 'とも言える。', 'と思われる。', 'と言い換えることもできる'];
const SELF_TAG = /（[^）]*(?:推奨されない|非推奨|アンチパターン|信頼性を下げる|望ましくない)[^）]*）/;

const rows = JSON.parse(fs.readFileSync(file, 'utf8'));
if (!Array.isArray(rows)) { console.error('top level must be an array'); process.exit(2); }

const r0 = rows[0] || {};
const ok = OPT_KEYS.find((k) => Array.isArray(r0[k]));
const ak = ANS_KEYS.find((k) => typeof r0[k] === 'number');
const qk = Q_KEYS.find((k) => typeof r0[k] === 'string');
if (!ok || ak === undefined) { console.error('could not find option/answer keys on the first item'); process.exit(2); }

const errors = [], warnings = [];
const seenQ = new Map();
let answerIsLongest = 0, counted = 0, expected = 0, uniqN = 0, uniqAns = 0;
const rankCount = {};
const posCount = {};

rows.forEach((r, i) => {
  const at = (msg) => errors.push(`[${i}] ${msg}`);
  const opts = r[ok], a = r[ak];
  if (!Array.isArray(opts) || opts.length < 2) return at('options missing or fewer than 2');
  if (typeof a !== 'number' || a < 0 || a >= opts.length) return at(`correct index out of range: ${a}`);
  const t = opts.map(optText);
  if (t.some((x) => !x.trim())) at('empty option');
  if (new Set(t.map(norm)).size !== t.length) at('duplicate option');
  if (t.some((x) => SELF_TAG.test(x))) at('option tags itself as wrong');

  const L = t.map(len);
  const mx = Math.max(...L);
  counted++; expected += 1 / t.length;
  posCount[a] = (posCount[a] || 0) + 1;
  // 長さの手がかりは1問ずつではなくバッチ全体の率で見る（下の集計）。
  // 1問ずつ「最長を選ぶと正解ならエラー」にしていた頃は、正解がただ1つの最長になる問題を作れず、
  // 「ただ1つの最長は必ず誤り」＝最長を消すだけで1択減らせるバッチばかりになった（2026-12）。
  if (L[a] === mx) answerIsLongest++;
  // 正解の長さの順位（長い順・同点は表示順で先のものを上）。0 なら「最長を選ぶ（同点は先頭）」で当たる
  const rank = L.filter((x, j) => x > L[a] || (x === L[a] && j < a)).length;
  rankCount[rank] = (rankCount[rank] || 0) + 1;
  if (L.filter((x) => x === mx).length === 1) { uniqN++; if (L[a] === mx) uniqAns++; }

  const blob = [r[qk] || '', ...t, r.exp || r.e || '', r.expJa || ''].join(' ');
  for (const ch of blob) if (SIMPLIFIED.has(ch)) { at(`simplified-Chinese character ${ch}`); break; }
  if (CYRILLIC.test(blob)) at('Cyrillic character');
  for (const p of PADDING) if (t.some((x) => x.includes(p))) { at(`padding phrase ${JSON.stringify(p)}`); break; }

  if (qk) {
    const key = norm(r[qk]);
    // 設問文が同じでも、正解と選択肢一式が違えば別問題として扱う
    const sig = key + '|' + norm(t[a]) + '|' + t.map(norm).sort().join('~');
    if (seenQ.has(sig)) at(`duplicates item ${seenQ.get(sig)} (same stem, answer and options)`);
    else seenQ.set(sig, i);
    if (!seenQ.has('stem:' + key)) seenQ.set('stem:' + key, i);
    else if (seenQ.get('stem:' + key) !== i) warnings.push(`[${i}] shares its stem with item ${seenQ.get('stem:' + key)} — make sure it is genuinely a different question`);
  }
});

// 既存バンクとの重複
if (bankArg && qk) {
  // 原稿の部品（nova-app/src/parts）と写し（ProjectNova.jsx）をそろえてから読む
  try { (await import(path.resolve('nova-app/scripts/nova-src.mjs'))).syncNova({ quiet: true }); } catch (e) { console.error('nova-src sync: ' + e.message); process.exit(1); }
  const src = path.resolve('nova-app/src/ProjectNova.jsx');
  if (fs.existsSync(src)) {
    const text = fs.readFileSync(src, 'utf8');
    const existing = new Set();
    const re = new RegExp(`(?:const|var|let)\\s+${bankArg}\\s*=\\s*\\[`, 'g');
    let m;
    while ((m = re.exec(text))) {
      let d = 0, s = null, esc = false, k = text.indexOf('[', m.index);
      const open = k;
      for (; k < text.length; k++) {
        const c = text[k];
        if (s) { if (esc) esc = false; else if (c === '\\') esc = true; else if (c === s) s = null; continue; }
        if (c === '"' || c === "'" || c === '`') { s = c; continue; }
        if (c === '[' || c === '{') d++; else if (c === ']' || c === '}') { d--; if (d === 0) break; }
      }
      let v; try { v = eval('(' + text.slice(open, k + 1) + ')'); } catch { continue; }
      for (const row of v) { const q = row && row[qk]; if (typeof q === 'string') existing.add(norm(q)); }
    }
    rows.forEach((r, i) => { if (existing.has(norm(r[qk] || ''))) errors.push(`[${i}] question already exists in ${bankArg}`); });
    console.log(`checked against ${existing.size} existing ${bankArg} questions`);
  }
}

// --- 集計 ---
const n = rows.length;
const wantRate = counted ? expected / counted : 0.25;
const rate = counted ? answerIsLongest / counted : 0;
console.log(`items: ${n}`);
if (n < 100) errors.push(`batch has ${n} questions; the project minimum is 100`);

// 長さの手がかり（両方向）。帯はビルド側（nova-app/scripts/validate-quiz.mjs）と同じく
// 偶然(1/選択肢数)の 1/2〜1.5倍。
const pct = (x) => `${(x * 100).toFixed(0)}%`;
const hit = counted ? (rankCount[0] || 0) / counted : 0;
console.log(`answer-is-longest (ties included): ${pct(rate)} (want roughly ${pct(wantRate)})`);
console.log(`"pick the longest, ties to the first" hits: ${pct(hit)}`);
if (hit > wantRate * 1.5) errors.push(`"pick the longest option" wins ${pct(hit)} of the time (limit ${pct(wantRate * 1.5)})`);
else if (hit > wantRate * 1.25) warnings.push(`"pick the longest option" wins ${pct(hit)} of the time`);
if (rate < wantRate / 2) errors.push(`the answer is the longest option only ${pct(rate)} of the time — "discard the longest" is a free elimination`);
// 同点で 25% に見せかけても、ただ1つの最長が必ず誤りなら「最長を消す」が効く。ここを別に見る
if (uniqN >= 20) {
  const u = uniqAns / uniqN;
  console.log(`items with a single longest option: ${uniqN}, of which the answer is that option: ${uniqAns} (${pct(u)})`);
  if (u < wantRate / 2) errors.push(`when one option is clearly the longest it is the answer only ${pct(u)} of the time — "discard the single longest" is a free elimination`);
  if (u > wantRate * 1.5) errors.push(`when one option is clearly the longest it is the answer ${pct(u)} of the time — "pick the single longest" pays off`);
}
// 正解の長さの順位の分布。「2番目に長いものを選ぶ」「最短を選ぶ」も同じ欠陥
const ranks = Object.keys(rankCount).sort();
console.log(`answer length rank (0 = longest): ${ranks.map((k) => `${k}:${pct(rankCount[k] / counted)}`).join(' ')}`);
// 同じく、どの順位も偶然の 1/2 を下回らない（0 番が少なすぎると「表示順で最初の最長を消す」が効く）
const nOpt = Math.round(1 / wantRate);
for (let k = 0; k < nOpt; k++) {
  const share = (rankCount[k] || 0) / counted;
  if (k !== 0 && share > wantRate * 1.6) errors.push(`the answer is the length-rank-${k} option ${pct(share)} of the time — "pick by length" still pays off`);
  if (share < wantRate / 2) errors.push(`the answer is almost never the length-rank-${k} option (${pct(share)}) — "discard by length" is a free elimination`);
}

const pos = Object.keys(posCount).sort();
const posLine = pos.map((k) => `${k}:${(posCount[k] / counted * 100).toFixed(0)}%`).join(' ');
console.log(`answer position: ${posLine}`);
const maxPos = Math.max(...pos.map((k) => posCount[k] / counted));
if (maxPos > wantRate * 1.5) warnings.push(`the correct answer sits in one position ${(maxPos * 100).toFixed(0)}% of the time — spread it out`);

for (const w of warnings) console.log(`  ⚠ ${w}`);
for (const e of errors) console.log(`  ✗ ${e}`);
console.log(errors.length ? `\nFAILED: ${errors.length} error(s), ${warnings.length} warning(s)`
                          : `\nOK: 0 errors, ${warnings.length} warning(s)`);
process.exit(errors.length ? 1 : 0);
