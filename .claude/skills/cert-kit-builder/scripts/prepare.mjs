// task.json（こちらで決めたもの）＋ guide.json（事実係が試験ガイドから書いたもの）→ spec.json と jobs.json
//   node prepare.mjs <キットのフォルダ>
// jobs.json は、問題作成係に渡す仕事の一覧（種類・件数・分野の内訳・使う小項目）。
import path from "node:path";
import { readJSON, writeJSON, plan, STANDARD } from "./common.mjs";
const dir = process.argv[2];
if (!dir) { console.error("usage: prepare.mjs <kitdir>"); process.exit(2); }
const task = readJSON(path.join(dir, "task.json"));
const g = readJSON(path.join(dir, "guide.json"));
const aws = task.vendor === "AWS";

// 色：ベンダーと系統で分ける（キット内の配色。ハブの一覧のカードはベンダー共通の色）
const PAL = {
  ai: ["#6F3BD6", "#3E1E8C", "#F1EBFD", "#D4C2F8"], ops: ["#146EB4", "#0B3D66", "#E6F0FA", "#B9D3EC"], data: ["#067D68", "#044A3E", "#E3F4F1", "#A9DCD3"],
  build: ["#C45500", "#232F3E", "#FFF4E5", "#F3D3A3"], sec: ["#C0233D", "#7A1023", "#FCE8EC", "#F2B8C3"],
  gblue: ["#1A73E8", "#174EA6", "#E8F0FE", "#C6D6F2"], ggreen: ["#1E8E3E", "#137333", "#E6F4EA", "#B7DFC2"], gred: ["#C5221F", "#A50E0E", "#FCE8E6", "#F4C7C3"],
  gamber: ["#B06000", "#7A4100", "#FEF7E0", "#F9DFA4"], gpurple: ["#8430CE", "#5B1E91", "#F3E8FD", "#D7B7F3"], gteal: ["#007B83", "#00545A", "#E4F7FB", "#AEDCE3"],
};
const FAMILY = { aib: "ai", aif: "ai", mla: "ai", aip: "ai", soa: "ops", dop: "ops", dea: "data", dva: "build", sap: "build", scs: "sec",
  cdl: "gblue", gail: "gpurple", ace: "gblue", paa: "gpurple", pca: "gblue", pcdb: "gteal", pcd: "gamber", pde: "ggreen", pcdo: "gamber", pcse: "gred", pcne: "gteal", pmle: "gpurple", psoe: "gred" };
// AWS・Google 以外（例：IIA の CIA）は task.json の palette（PAL のキー）・docsJa・docsEn・unit で上書きする
PAL.purple = ["#7A4E9C", "#4B2E63", "#F3ECF8", "#D9C6E8"];
const [primary, deep, light, mid] = PAL[task.palette || FAMILY[task.id] || (aws ? "build" : "gblue")];
const C = `{ primary:"${primary}", deep:"${deep}", light:"${light}", mid:"${mid}", ink:"#202124", ok:"#188038", ng:"#D93025", warn:"#F29900" }`;
// 分野の色：deep → primary → 白に寄せた primary を等間隔で
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mix = (a, b, t) => "#" + a.map((x, i) => Math.round(x + (b[i] - x) * t).toString(16).padStart(2, "0")).join("").toUpperCase();
const N = g.domains.length;
const hues = g.domains.map((_, i) => { const t = N === 1 ? 0 : i / (N - 1); return t < 0.5 ? mix(hex(deep), hex(primary), t * 2) : mix(hex(primary), [255, 255, 255], (t - 0.5) * 2 * 0.42); });

// 合格ラインが公表されていないとき（「記載なし」「非公表」など）は無いものとして扱う
const passScore = g.exam.passScore && !/記載なし|非公表|not published|unpublished/i.test(String(g.exam.passScore)) ? g.exam.passScore : null;
const hours = (m) => (m % 60 === 0 ? `${m / 60}時間` : `${m}分`);
const vendorDocs = task.docsJa || (aws ? "AWS の公式ドキュメント" : "Google Cloud の公式ドキュメント");
const spec = {
  id: task.id, pfx: task.pfx, seq: task.seq, vendor: task.vendor, level: task.level,
  code: task.code, ja: g.nameJa || g.nameEn, en: g.nameEn,
  official: g.official, guide: g.guide,
  unit: task.unit || (aws ? "ドメイン" : "セクション"),
  C,
  domains: g.domains.map((d, i) => ({ id: d.id, name: d.nameJa, nameEn: d.shortEn || d.nameEn, pct: Number(d.pct), hue: hues[i] })),
  exam: {
    minutes: g.exam.minutes, q: g.exam.questionsMid, qText: String(g.exam.questions), timeText: hours(g.exam.minutes),
    passPct: g.exam.passPct || 70,
    passText: passScore ? `${passScore}` : null,
    passTextEn: passScore ? (g.exam.passScoreEn || String(passScore).replace(/[（(].*$/, "").trim()) : null,
    fee: g.exam.fee || "", languages: g.exam.languages || "",
  },
  renameNoteJa: `このキットの事実は、公式の試験ガイドと${vendorDocs}で ${task.today.slice(0, 4)}年${Number(task.today.slice(5, 7))}月に確かめたもの。サービスの名前・既定値・上限・料金は変わることがあるので、受験前に公式ドキュメントで確かめ直すこと。`,
  renameNoteEn: `Facts in this kit were checked against the official exam guide and ${task.docsEn || (aws ? "AWS" : "Google Cloud") + " documentation"} in ${["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"][Number(task.today.slice(5, 7)) - 1]} ${task.today.slice(0, 4)}.`,
  sourceComment: `事実はすべて公式の試験ガイドと${vendorDocs}で確かめたもの（${task.today.slice(0, 7)} 時点）。`,
  dataComment: `試験ガイドの各分野について、${vendorDocs}の本文で確かめた事実カードから作成し、検査スクリプトを通した。${task.today}`,
  hubCard: task.hubCard || null,
  storeKey: `${task.id}_study_v1`, reviewKey: `${task.id}_review_v1`,
  notes: g.notes || "",
  checked: g.checked || task.today,
};
writeJSON(path.join(dir, "spec.json"), spec);

// ---- 仕事の割り振り ----
const pl = plan(spec);
const tasksOf = Object.fromEntries(g.domains.map((d) => [d.id, (d.tasks || []).map((t) => t.id)]));
// 分野ごとの件数を、件数 size の仕事に先頭から順に詰める。分野が2つの仕事にまたがるときは、小項目を件数の比で分ける
function slice(counts, size) {
  const jobs = []; let cur = null;
  const push = () => { if (cur && cur.total) jobs.push(cur); cur = null; };
  for (const d of g.domains) {
    let left = counts[d.id] || 0;
    while (left > 0) {
      if (!cur) cur = { parts: [], total: 0 };
      const take = Math.min(left, size - cur.total);
      cur.parts.push({ d: d.id, n: take, of: counts[d.id] });
      cur.total += take; left -= take;
      if (cur.total >= size) push();
    }
  }
  push();
  // 小項目の割り当て：同じ分野を持つ仕事のあいだで、件数の比で小項目を分ける（全部の小項目がどれかの仕事に入る）
  for (const d of g.domains) {
    const holders = jobs.flatMap((j) => j.parts.filter((p) => p.d === d.id));
    const ts = tasksOf[d.id];
    if (holders.length <= 1) { holders.forEach((p) => (p.tasks = ts)); continue; }
    let k = 0;
    holders.forEach((p, i) => {
      const n = i === holders.length - 1 ? ts.length - k : Math.max(1, Math.round((ts.length * p.n) / p.of));
      p.tasks = ts.slice(k, k + n);
      if (!p.tasks.length) p.tasks = [ts[Math.min(k, ts.length - 1)]];
      k += n;
    });
  }
  return jobs;
}
const jobs = [];
slice(pl.bank, 125).forEach((j, i) => jobs.push({ name: `bank-${i + 1}`, kind: "bank", ...j }));
slice(pl.hard, Math.ceil(pl.hard && Object.values(pl.hard).reduce((a, b) => a + b, 0) / 3)).forEach((j, i) => jobs.push({ name: `hard-${i + 1}`, kind: "hard", ...j }));
slice(pl.written, 200).forEach((j, i) => jobs.push({ name: `written-${i + 1}`, kind: "written", ...j }));
jobs.push({ name: "misc", kind: "misc", scen: pl.scen, confuse: STANDARD.confuse, compare: STANDARD.compare });
jobs.push({ name: "glossary", kind: "glossary", glossary: pl.glossary, trees: pl.trees });
jobs.push({ name: "figs", kind: "figs", figs: STANDARD.figs, cases: STANDARD.cases });
writeJSON(path.join(dir, "jobs.json"), { kit: spec.id, mock: pl.mock, jobs });
console.log(`spec.json と jobs.json を書いた（${spec.code}・${N}分野 ${spec.domains.map((d) => d.id + ":" + d.pct + "%").join(" ")}・仕事 ${jobs.length} 件）`);
jobs.forEach((j) => console.log("  " + j.name.padEnd(10) + (j.parts ? j.parts.map((p) => `${p.d}×${p.n}[${p.tasks.join(",")}]`).join(" ") : JSON.stringify(Object.fromEntries(Object.entries(j).filter(([k]) => !["name", "kind"].includes(k)))))));
