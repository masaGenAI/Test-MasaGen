// キットの組み立て：spec.json ＋ data/*.json ＋ 型（AGWA）の画面コード → Station_<PFX> の部品ファイル
//   node build.mjs <キットのフォルダ> [--out <書き出し先>]
// 既定の書き出し先は nova-app/src/parts/40-certification/315-cloud-kits/<seq>-Station_<PFX>.jsx（seq は spec.seq）
import fs from "node:fs";
import path from "node:path";
import { KINDS, NEW_DIR, CERT_PARTS, readJSON, readTemplate, arrayBlock, plan, lit } from "./common.mjs";

const [dir, ...rest] = process.argv.slice(2);
if (!dir) { console.error("usage: build.mjs <kitdir> [--out <file>]"); process.exit(2); }
const spec = readJSON(path.join(dir, "spec.json"));
const P = spec.pfx, id = spec.id;
const outFile = rest.includes("--out") ? rest[rest.indexOf("--out") + 1] : path.join(NEW_DIR, `${String(spec.seq).padStart(3, "0")}-Station_${P}.jsx`);
const rel = path.relative(path.join(CERT_PARTS, ".."), outFile).split(path.sep).join("/");
const tpl = readTemplate();
const fail = (m) => { console.error("build: " + m); process.exit(1); };

for (const k of ["id", "pfx", "code", "ja", "en", "domains", "C", "exam", "unit"]) if (spec[k] == null) fail(`spec.json に ${k} がありません`);
if (!/^[a-z][a-z0-9]*$/.test(id)) fail("id は英小文字と数字だけ: " + id);
if (!/^[A-Z][A-Z0-9]*$/.test(P)) fail("pfx は英大文字と数字だけ: " + P);
const sumPct = spec.domains.reduce((a, d) => a + d.pct, 0);
if (Math.abs(sumPct - 100) > 1) fail(`分野の比率の合計が ${sumPct}%（100% 前後であること）`);

const pl = plan(spec);
const doms = spec.domains;
const N = doms.length;

// ---- 見出し（定数・色・分野・T）----
const PASS = spec.exam.passPct || 70;
const planStr = doms.map((d) => `${d.id}:${pl.mock[d.id]}`).join(" / ");
const t = spec.t || {};
const examDescJa = t.examDescJa || (`本番比率に沿った65問構成（${planStr}）。本番は${spec.exam.qText}問・${spec.exam.timeText}。各問は本番相当の長文シナリオ形式です。` +
  (spec.exam.passText ? `合格ラインは${spec.exam.passText}で、このキットでは目安を\${PASS}%とします。` : `合格点は公表されていないため、目安は\${PASS}%。`) +
  `ドメイン重点では分野別に集中演習できます。`);
const examDescEn = t.examDescEn || (`65-question format by official weight (${planStr}). Each item is an exam-style scenario. ` +
  (spec.exam.passTextEn ? `The official passing line is ${spec.exam.passTextEn}; this kit uses \${PASS}% as a guide.` : `Passing guide is \${PASS}%.`) +
  ` Domain-focus lets you drill one area at a time.`);
let T = tpl.T;
const setT = (lang, key, val, isTemplate) => {
  // ja ブロック・en ブロックの中の key:"…" または key:`…` を置き換える
  const li = T.indexOf(`  ${lang}: {`);
  const le = T.indexOf("\n  },", li);
  if (li < 0 || le < 0) fail("T の形が想定と違います");
  const block = T.slice(li, le);
  const re = new RegExp(`(\\b${key}:)(\"(?:[^\"\\\\]|\\\\.)*\"|\`(?:[^\`\\\\]|\\\\.)*\`)`);
  if (!re.test(block)) fail(`T.${lang}.${key} が見つかりません`);
  const v = isTemplate ? "`" + val.replace(/`/g, "\\`") + "`" : JSON.stringify(val);
  T = T.slice(0, li) + block.replace(re, (m, a) => a + v) + T.slice(le);
};
setT("ja", "appTitle", t.appTitleJa || `${spec.code} 試験対策学習キット`);
setT("ja", "appSub", spec.en);
setT("ja", "examDesc", examDescJa, true);
setT("ja", "renameNote", spec.renameNoteJa);
setT("en", "appTitle", t.appTitleEn || `${spec.code} Exam Prep Kit`);
setT("en", "appSub", spec.en);
setT("en", "examDesc", examDescEn, true);
setT("en", "renameNote", spec.renameNoteEn);

const head = [
  `// @@nova-part ${rel}`,
  ``,
  `// ===== Station_${P}（${spec.en}）=====`,
  `const Station_${P} = (function(){`,
  `// ${spec.ja}（${spec.code}）対策キット。体裁は Google Cloud の Associate Data Practitioner キットと同じ標準の構成（日本語のみ）。`,
  `// ${spec.sourceComment || "事実はすべて公式の試験ガイドと公式ドキュメントで確かめたもの（2026-11 時点）。"}`,
  ``,
  `const C = ${spec.C};`,
  ``,
  `const DOMAINS = [`,
  ...doms.map((d, i) => `  { id:${JSON.stringify(d.id)}, name:${JSON.stringify(d.name)}, nameEn:${JSON.stringify(d.nameEn)}, pct:${d.pct}, hue:${JSON.stringify(d.hue)} },`),
  `];`,
  `const DOM_NAME = Object.fromEntries(DOMAINS.map(d=>[d.id,d.name]));`,
  `const DOM_NAME_EN = Object.fromEntries(DOMAINS.map(d=>[d.id,d.nameEn]));`,
  `const DOM_HUE = Object.fromEntries(DOMAINS.map(d=>[d.id,d.hue]));`,
  ``,
  `const PASS = ${PASS};`,
  `const DAILY_GOAL = 20;`,
  `const STORE_KEY = ${JSON.stringify(spec.storeKey || id + "_study_v1")};`,
  `const REVIEW_KEY = ${JSON.stringify(spec.reviewKey || id + "_review_v1")};`,
  ``,
  T.trimEnd(),
  ``,
  ``,
  `// ====== 教材データ（${spec.dataComment || "試験ガイドの各分野について、公式ドキュメントの本文で確かめた事実カードから作成し、検査スクリプトを通した。"}）===`,
].join("\n");

// ---- データ ----
const blocks = [];
for (const k of KINDS) {
  const f = path.join(dir, "data", k.file + ".json");
  if (!fs.existsSync(f)) fail("データがありません: " + f);
  const items = readJSON(f);
  if (k.comment) blocks.push(k.comment);
  blocks.push(arrayBlock(k.name.replace("{P}", P), items, k.form));
}

// ---- 画面コード（型の差し替え）----
let UI = tpl.UI;
const swaps = [];
const sub = (from, to, opts = {}) => {
  const n = typeof from === "string" ? UI.split(from).length - 1 : (UI.match(from) || []).length;
  if (opts.expect != null && n !== opts.expect) fail(`画面コードの差し替え「${String(from).slice(0, 40)}」が ${n} か所（想定 ${opts.expect}）`);
  if (!n && !opts.optional) fail(`画面コードに「${String(from).slice(0, 40)}」が見つかりません`);
  UI = typeof from === "string" ? UI.split(from).join(to) : UI.replace(from, to);
  swaps.push([String(from).slice(0, 30), n]);
};
const pctStr = doms.map((d) => d.pct).join("/");
sub(/  const plan = \{[^}\n]*\};[^\n]*/, `  const plan = { ${doms.map((d) => `${d.id}:${pl.mock[d.id]}`).join(", ")} }; // 合計65問（試験ガイドの比率 ${pctStr}%）。各分野のプールが配分×5問あるので5セットが重ならない`);
sub("AGWA_", P + "_");
sub('examId="agwa"', `examId=${JSON.stringify(id)}`, { expect: 1 });
sub('"cert:agwa-"', JSON.stringify(`cert:${id}-`), { expect: 1 });
sub('title="6セクションの出題比率"', `title=${JSON.stringify(`${N}${spec.unit}の出題比率`)}`, { expect: 1 });
// 分野バーの下の一文：「→ D1が最大（22%）、次いでD2・D4（各20%）。」
const byPct = [...doms].sort((a, b) => b.pct - a.pct);
const tops = byPct.filter((d) => d.pct === byPct[0].pct);
const rest2 = byPct.filter((d) => d.pct < byPct[0].pct);
const seconds = rest2.length ? rest2.filter((d) => d.pct === rest2[0].pct) : [];
const grp = (ds) => ds.map((d) => d.id).join("・") + (ds.length > 1 ? `（各${ds[0].pct}%）` : `（${ds[0].pct}%）`);
const barLine = `→ ${tops.map((d) => d.id).join("・")}が最大（${tops.length > 1 ? "各" : ""}${tops[0].pct}%）` + (seconds.length ? `、次いで${grp(seconds)}` : "") + "。";
sub(/→ D1が最大（22%）、次いでD2・D4（各20%）。/, barLine, { expect: 1 });
if (P !== "AGWA" && /AGWA|agwa/.test(UI)) fail("画面コードに AGWA の名残があります");

const out = head + "\n" + blocks.join("\n") + "\n\n" + UI;
fs.mkdirSync(path.dirname(outFile), { recursive: true });
fs.writeFileSync(outFile, out.endsWith("\n") ? out : out + "\n");
console.log(`OK: ${path.relative(process.cwd(), outFile)}（${(Buffer.byteLength(out) / 1024).toFixed(0)} KB）`);
