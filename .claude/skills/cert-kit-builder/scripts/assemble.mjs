// 問題作成係の成果物（W/out/*.json）をまとめて、キットのデータ（W/data/*.json）にする。
//   node assemble.mjs <キットのフォルダ>
// - 全部の仕事を check_job で検査し、エラーがあれば止まる
// - 選択式は、正解の位置を A〜D に均等に散らす（種付き乱数。正解と同じ長さの誤りがあるときは、その誤りを正解より前に置く）
// - id・番号を振り直し、根拠のカード id（f）と小項目（t）を外す
// - 最後に quiz-authoring の check-batch.mjs で、クイズと模擬試験を検査する（エラー 0 が条件）
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { readJSON, writeJSON, ROOT } from "./common.mjs";
import { checkJob, L, norm } from "./check_job.mjs";

const dir = process.argv[2];
if (!dir) { console.error("usage: assemble.mjs <kitdir>"); process.exit(2); }
const spec = readJSON(path.join(dir, "spec.json"));
const jobs = readJSON(path.join(dir, "jobs.json")).jobs;
let bad = 0;
for (const j of jobs) {
  const r = checkJob(dir, j.name);
  if (r.err.length) { bad++; console.log(`NG  ${j.name}: エラー ${r.err.length} 件（先頭：${r.err[0]}）`); }
}
if (bad) { console.log(`組み立てを中止：${bad} 件の仕事にエラーがある`); process.exit(1); }
const out = (name) => readJSON(path.join(dir, "out", name + ".json"));
const domOrder = Object.fromEntries(spec.domains.map((d, i) => [d.id, i]));
const byDom = (a, b) => domOrder[a.d] - domOrder[b.d];
const dn = (d) => d.replace(/^D/, "");

// 種付き乱数（mulberry32）
function rng(seedStr) {
  let h = 1779033703 ^ seedStr.length;
  for (let i = 0; i < seedStr.length; i++) { h = Math.imul(h ^ seedStr.charCodeAt(i), 3432918353); h = (h << 13) | (h >>> 19); }
  let a = h >>> 0;
  return () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
const shuffle = (arr, r) => { const a = [...arr]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

function arrange(items, prefix, seed) {
  const r = rng(spec.id + ":" + seed);
  const count = [0, 0, 0, 0];
  const isTie = (it) => L(it.o[0]) === Math.max(...it.o.slice(1).map(L));
  // 同じ長さの誤りがある問題（正解を先頭に置けない）から先に位置を決める
  const order = [...items.keys()].sort((x, y) => Number(isTie(items[y])) - Number(isTie(items[x])));
  const pos = new Array(items.length);
  for (const i of order) {
    const cand = (isTie(items[i]) ? [1, 2, 3] : [0, 1, 2, 3]);
    const min = Math.min(...cand.map((p) => count[p]));
    const pick = shuffle(cand.filter((p) => count[p] === min), r)[0];
    pos[i] = pick; count[pick]++;
  }
  const seq = {};
  return items.map((it, i) => {
    const correct = it.o[0];
    let ds = shuffle(it.o.slice(1), r);
    if (isTie(it)) { // 同じ長さの誤りを先頭へ（「最長を選ぶ・同点は先頭」で正解を引かないように）
      const k = ds.findIndex((x) => L(x) === L(correct));
      ds = [ds[k], ...ds.filter((_, m) => m !== k)];
    }
    const o = [...ds.slice(0, pos[i]), correct, ...ds.slice(pos[i])];
    seq[it.d] = (seq[it.d] || 0) + 1;
    return { id: `${prefix}${dn(it.d)}-${String(seq[it.d]).padStart(3, "0")}`, d: it.d, q: it.q, o, a: pos[i], e: it.e };
  });
}

const pick = (kind) => jobs.filter((j) => j.kind === kind).flatMap((j) => out(j.name).items);
const bank = arrange(pick("bank").sort(byDom), "g", "bank");
const hard = arrange(pick("hard").sort(byDom), "h", "hard");
// 選択式どうしの重複（クイズと模擬試験をまたいで）
const seen = new Map(); let dup = 0;
[...bank, ...hard].forEach((q) => { const k = norm(q.q); if (seen.has(k)) { dup++; if (dup <= 5) console.log(`重複: ${q.id} と ${seen.get(k)}`); } else seen.set(k, q.id); });
if (dup) { console.log(`組み立てを中止：設問の重複 ${dup} 件`); process.exit(1); }

const wseq = {};
const written = pick("written").sort(byDom).map((w) => { wseq[w.d] = (wseq[w.d] || 0) + 1; return [w.d, wseq[w.d], w.q, w.a, w.e]; });
const misc = out("misc"), gl = out("glossary"), fg = out("figs");
const scen = [...misc.scen].sort(byDom).map((s, i) => ["S" + (i + 1), s.d, s.q, s.a, s.e]);
const confuse = misc.confuse.map((c) => [c.pair, c.diff, c.axis]);
const compare = misc.compare.map((c) => ({ title: c.title, cols: c.cols, rows: c.rows }));
const glossary = [...gl.glossary].sort(byDom).map((g) => [g.d, g.term, "-", g.short, ""]);
const trees = [...gl.trees].sort(byDom).map((t) => ({ title: t.title, tree: t.tree, d: t.d }));
const figs = fg.figs.map((f) => (f.kind === "flow" ? { kind: f.kind, titleJa: f.titleJa, nodes: f.nodes.map((n) => ({ id: n.id, labelJa: n.labelJa, detailJa: n.detailJa })), edges: f.edges } : { kind: f.kind, titleJa: f.titleJa, nodes: f.nodes.map((n) => ({ id: n.id, labelJa: n.labelJa, detailJa: n.detailJa })) }));
const cases = fg.cases.map((c, i) => ({ ...c, id: `${spec.id}-${i + 1}` }));

const D = path.join(dir, "data");
const data = { bank, hard, written, scen, confuse, glossary, compare, figs, trees, cases };
for (const [k, v] of Object.entries(data)) writeJSON(path.join(D, k + ".json"), v);
writeJSON(path.join(dir, "desc.json"), misc.desc);

// quiz-authoring の検査（クイズ・模擬試験）
let fail = 0;
for (const k of ["bank", "hard"]) {
  let txt = "";
  try { txt = execFileSync("node", [path.join(ROOT, ".claude/skills/quiz-authoring/check-batch.mjs"), path.join(D, k + ".json")], { encoding: "utf8" }); }
  catch (e) { txt = (e.stdout || "") + (e.stderr || ""); fail++; }
  const lines = txt.trim().split("\n");
  console.log(`check-batch ${k}: ` + lines.filter((l) => /answer-is-longest|answer position|^OK|^FAILED/.test(l)).join(" | "));
  if (fail) lines.filter((l) => /✗/.test(l)).slice(0, 8).forEach((l) => console.log(l));
}
const sz = Object.fromEntries(Object.entries(data).map(([k, v]) => [k, v.length]));
console.log((fail ? "NG" : "OK") + `: ${JSON.stringify(sz)}`);
process.exit(fail ? 1 : 0);
