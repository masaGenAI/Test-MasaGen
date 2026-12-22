// 事実カード（facts.json）と試験の公式情報（guide.json）の検査。事実係が自分で回し、エラー 0 にしてから報告する。
//   node check_facts.mjs <キットのフォルダ>
import fs from "node:fs";
import path from "node:path";
import { allocate } from "./common.mjs";
const dir = process.argv[2];
if (!dir) { console.error("usage: check_facts.mjs <kitdir>"); process.exit(2); }
const err = [], warn = [];
const read = (f) => { try { return JSON.parse(fs.readFileSync(path.join(dir, f), "utf8")); } catch (e) { err.push(`${f} を JSON として読めない（${e.message.slice(0, 80)}）`); return null; } };
const g = read("guide.json"), facts = read("facts.json");
const ALLOWED = /^https:\/\/([a-z0-9-]+\.)*(aws\.amazon\.com|docs\.aws\.amazon\.com|d1\.awsstatic\.com|amazon\.com\/ai|cloud\.google\.com|docs\.cloud\.google\.com|services\.google\.com|support\.google\.com|developers\.google\.com|ai\.google\.dev|workspace\.google\.com|blog\.google|skills\.google|grow\.google|firebase\.google\.com|kubernetes\.io|theiia\.org|iiajapan\.com)\//;
const SIMPLIFIED = /[办类联备络赛长业误统这为对说样么个开无爱经济纪东车马鸟龙风飞书图华际]/;
if (g) {
  for (const k of ["code", "nameEn", "official", "guide", "exam", "domains"]) if (g[k] == null) err.push(`guide.json に ${k} がない`);
  if (g.guide && !ALLOWED.test(g.guide)) err.push("試験ガイドの URL が公式のドメインではない: " + g.guide);
  if (g.exam) {
    if (!(g.exam.minutes > 0)) err.push("exam.minutes（試験時間・分）がない");
    if (!g.exam.questions) err.push("exam.questions（問題数。幅なら \"50〜60\"）がない");
    if (!(g.exam.questionsMid > 0)) err.push("exam.questionsMid（問題数の中央値）がない");
  }
  const ds = g.domains || [];
  if (ds.length < 2 || ds.length > 12) err.push(`分野の数が ${ds.length}`);
  const sum = ds.reduce((a, d) => a + (Number(d.pct) || 0), 0);
  if (Math.abs(sum - 100) > 1.5) err.push(`分野の比率の合計が ${sum}%`);
  ds.forEach((d, i) => {
    // 部が分かれる試験（CIA など）は P1D1・P1D2… でもよい
    if (d.id !== "D" + (i + 1) && !/^P\d+D\d+$/.test(d.id)) err.push(`分野の id は D1, D2… の順に: ${d.id}`);
    for (const k of ["nameEn", "nameJa", "shortEn", "pct", "tasks"]) if (d[k] == null || d[k] === "") err.push(`${d.id} に ${k} がない`);
    if (d.shortEn && d.shortEn.length > 34) warn.push(`${d.id}.shortEn が長い（${d.shortEn.length}字。34字以内）`);
    if (!Array.isArray(d.tasks) || d.tasks.length < 1) err.push(`${d.id} の tasks（試験ガイドの小項目）がない`);
  });
}
if (facts && g && Array.isArray(g.domains)) {
  if (!Array.isArray(facts)) err.push("facts.json は配列");
  else {
    const ids = new Set(), byD = {}, byTask = {}, srcs = new Set(), seen = new Map();
    facts.forEach((f, i) => {
      const at = `facts[${i}]`;
      for (const k of ["id", "d", "task", "topic", "fact", "src"]) if (!f[k]) err.push(`${at} に ${k} がない`);
      if (ids.has(f.id)) err.push(`id の重複: ${f.id}`); ids.add(f.id);
      if (f.id && !/^F\d{3,4}$/.test(f.id)) err.push(`${at} の id は F001 の形: ${f.id}`);
      if (f.d && !g.domains.some((d) => d.id === f.d)) err.push(`${f.id} の分野 ${f.d} が guide.json にない`);
      byD[f.d] = (byD[f.d] || 0) + 1;
      byTask[f.task] = (byTask[f.task] || 0) + 1;
      if (f.src) { srcs.add(f.src.split("#")[0]); if (!ALLOWED.test(f.src)) err.push(`${f.id} の出典が公式のドメインではない: ${f.src}`); }
      const L = [...(f.fact || "")].length;
      if (L < 15 || L > 220) warn.push(`${f.id} の本文が ${L} 字（15〜220字）`);
      if (SIMPLIFIED.test(f.fact || "")) err.push(`${f.id} に簡体字`);
      const k = (f.fact || "").replace(/\s/g, "");
      if (seen.has(k)) err.push(`${f.id} は ${seen.get(k)} と同じ文`); else seen.set(k, f.id);
    });
    const want = allocate(Math.max(300, facts.length), g.domains.map((d) => Number(d.pct) || 0));
    g.domains.forEach((d, i) => { const n = byD[d.id] || 0; if (n < Math.floor(want[i] * 0.85)) err.push(`${d.id} のカードが ${n} 枚（比率からの目安 ${want[i]} 枚の85%未満）`); });
    if (facts.length < 300) err.push(`カードが ${facts.length} 枚（300枚以上）`);
    const tasks = g.domains.flatMap((d) => (d.tasks || []).map((t) => t.id));
    tasks.forEach((t) => { if ((byTask[t] || 0) < 3) err.push(`小項目 ${t} のカードが ${byTask[t] || 0} 枚（3枚以上）`); });
    Object.keys(byTask).forEach((t) => { if (!tasks.includes(t)) err.push(`カードの task「${t}」が guide.json の小項目にない`); });
    if (srcs.size < 25) err.push(`出典のページが ${srcs.size} 件（25件以上に散らす）`);
    console.log(`カード ${facts.length} 枚・分野別 ${JSON.stringify(byD)}・出典 ${srcs.size} ページ`);
  }
}
warn.slice(0, 20).forEach((w) => console.log("WARN  " + w));
err.slice(0, 40).forEach((e) => console.log("ERROR " + e));
console.log(err.length ? `NG: エラー ${err.length} 件・警告 ${warn.length} 件` : `OK: エラー 0 件・警告 ${warn.length} 件`);
process.exit(err.length ? 1 : 0);
