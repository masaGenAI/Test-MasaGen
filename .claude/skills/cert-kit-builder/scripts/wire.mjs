// 組み立てたキットを、資格ハブ・ポータル・検査に登録する（何度流しても同じ結果になる）。
//   node wire.mjs <キットのフォルダ> [<キットのフォルダ> …]
// 登録先：
//   40-certification/010-head.jsx      CERT_EXAM_TIME（本番の時間と問題数）
//   40-certification/320-HUB_STATIONS  HUB_STATIONS・CERT_LEVEL・CERT_CHECK・CERT_STORE
//   90-portal.jsx                      資格名（NOVA_CERT_NAME）・弱点の分野表（NOVA_DOM_REG）・復習キー（NOVA_REVIEW_KEYS）・目次の資格数
//   scripts/validate-quiz.mjs          ビルド前の問題検査
import fs from "node:fs";
import path from "node:path";
import { readJSON, APP } from "./common.mjs";

const dirs = process.argv.slice(2);
if (!dirs.length) { console.error("usage: wire.mjs <kitdir> [...]"); process.exit(2); }
const P = (rel) => path.join(APP, rel);
const files = {
  head: P("src/parts/40-certification/010-head.jsx"),
  hub: P("src/parts/40-certification/320-HUB_STATIONS.jsx"),
  portal: P("src/parts/90-portal.jsx"),
  vq: P("scripts/validate-quiz.mjs"),
};
const text = Object.fromEntries(Object.entries(files).map(([k, f]) => [k, fs.readFileSync(f, "utf8")]));
const fail = (m) => { console.error("wire: " + m); process.exit(1); };
const js = (v) => JSON.stringify(v);
// 宣言 `const NAME = {` / `[` の範囲（対応する閉じ括弧まで。文字列の中は数えない）
function span(s, decl) {
  const i = s.indexOf(decl); if (i < 0) fail("見つかりません: " + decl);
  let k = s.indexOf(decl.endsWith("[") ? "[" : "{", i), d = 0, q = null, esc = false;
  for (; k < s.length; k++) {
    const c = s[k];
    if (q) { if (esc) esc = false; else if (c === "\\") esc = true; else if (c === q) q = null; continue; }
    if (c === '"' || c === "'" || c === "`") { q = c; continue; }
    if (c === "{" || c === "[") d++; else if (c === "}" || c === "]") { d--; if (!d) return [i, k]; }
  }
  fail("閉じ括弧が見つかりません: " + decl);
}
// 宣言の閉じ括弧の直前に行を足す（すでに key があれば置き換え）
function upsertLine(s, decl, key, line) {
  const [i, end] = span(s, decl);
  const body = s.slice(i, end);
  const re = new RegExp(`\\n[ \\t]*${key}:[^\\n]*`);
  if (re.test(body)) return s.slice(0, i) + body.replace(re, "\n" + line) + s.slice(end);
  const lineStart = s.lastIndexOf("\n", end - 1);
  return s.slice(0, lineStart) + "\n" + line + s.slice(lineStart);
}

const report = [];
for (const dir of dirs) {
  const spec = readJSON(path.join(dir, "spec.json"));
  const desc = readJSON(path.join(dir, "desc.json"));
  const { id, pfx, code } = spec;
  const aws = spec.vendor === "AWS";
  const hc = spec.hubCard || {}; // AWS・Google 以外：{vendor, category, accent, deep}（task.json の hubCard）
  const station = `Station_${pfx}`;

  // 1. 試験時間
  text.head = upsertLine(text.head, "const CERT_EXAM_TIME = {", id, `  ${id}: { min: ${spec.exam.minutes}, q: ${spec.exam.q}, qText: ${js(spec.exam.qText)} },`);

  // 2. 資格の一覧（同じベンダーの最後の資格の後ろ。すでにあれば置き換え）
  const entry = [
    "  {", `    id: ${js(id)},`, `    official: ${js(spec.official)},`, `    code: ${js(code)},`, `    ja: ${js(spec.ja)},`, `    en: ${js(spec.en)},`,
    `    descJa: ${js(desc.ja)},`, `    descEn: ${js(desc.en)},`,
    `    accent: ${js(hc.accent || (aws ? "#FF9900" : "#1A73E8"))},`, `    deep: ${js(hc.deep || (aws ? "#232F3E" : "#174EA6"))},`,
    `    vendor: ${js(hc.vendor || (aws ? "AWS" : "Google Cloud"))},`, `    category: ${js(hc.category || (aws ? "aws" : "googlecloud"))},`, `    Comp: ${station},`, "  },",
  ].join("\n");
  {
    const [i, end] = span(text.hub, "const HUB_STATIONS = [");
    let body = text.hub.slice(i, end);
    const mine = new RegExp(`\\n  \\{\\n    id: ${js(id).replace(/[.*+?^${}()|[\]\\]/g, "\\$&")},[\\s\\S]*?\\n  \\},`);
    if (mine.test(body)) body = body.replace(mine, "\n" + entry);
    else {
      const cat = hc.category || (aws ? "aws" : "googlecloud");
      const re = new RegExp(`\\n    category: "${cat}",\\n    Comp: [A-Za-z_0-9]+,\\n  \\},`, "g");
      let last = -1, m; while ((m = re.exec(body))) last = m.index + m[0].length;
      if (last < 0) fail("同じベンダーの資格が一覧にありません: " + cat);
      body = body.slice(0, last) + "\n" + entry + body.slice(last);
    }
    text.hub = text.hub.slice(0, i) + body + text.hub.slice(end);
  }

  // 3. レベル・公式確認の控え・保存キー
  text.hub = upsertLine(text.hub, "const CERT_LEVEL = {", id, `  ${id}: ${js(spec.level)}, // ${code} ${spec.en}`);
  const ex = spec.exam;
  const okJa = `${spec.checked} に公式の試験ガイドで確認（${ex.timeText}・${ex.qText}問${ex.passText ? "・合格 " + ex.passText : ""}${ex.fee ? "・" + ex.fee : ""}）。` + (spec.notes ? `公式の注記：${spec.notes}` : "改定・廃止の告知なし。");
  const okEn = `Checked against the official exam guide on ${spec.checked} (${ex.minutes} min, ${ex.qText} questions${ex.passTextEn ? ", passing " + ex.passTextEn : ""}).` + (spec.notes ? " See the official notes." : " No change or retirement notice.");
  text.hub = upsertLine(text.hub, "const CERT_CHECK = {", id, `  ${id}: ["${spec.notes ? "changed" : "ok"}", ${js(okJa)}, ${js(okEn)}, ${js(spec.checked)}],`);
  {
    const [i, end] = span(text.hub, "const CERT_STORE = {");
    let body = text.hub.slice(i, end + 1);
    const re = new RegExp(`(\\{|, )${id}: "[^"]*"`);
    body = re.test(body) ? body.replace(re, `$1${id}: ${js(spec.storeKey)}`) : body.replace(/ \}$/, `, ${id}: ${js(spec.storeKey)} }`);
    text.hub = text.hub.slice(0, i) + body + text.hub.slice(end + 1);
  }

  // 4. ポータル：資格名・分野表・復習キー
  {
    const k0 = text.portal.indexOf("  const map = { saa_c03:"); if (k0 < 0) fail("NOVA_CERT_NAME の map がありません");
    const k1 = text.portal.indexOf("};", k0);
    let line = text.portal.slice(k0, k1 + 2);
    const re = new RegExp(`, ${id}: "[^"]*"`);
    line = re.test(line) ? line.replace(re, `, ${id}: ${js(code)}`) : line.replace(/, exammock12:/, `, ${id}: ${js(code)}, exammock12:`);
    text.portal = text.portal.slice(0, k0) + line + text.portal.slice(k1 + 2);
  }
  {
    const tag = "const NOVA_DOM_REG = ";
    const i = text.portal.indexOf(tag), j = text.portal.indexOf("\n", i);
    const raw = text.portal.slice(i + tag.length, j).replace(/;\s*$/, "");
    const reg = JSON.parse(raw);
    if (JSON.stringify(reg) !== raw) fail("NOVA_DOM_REG の書き方が JSON.stringify と違うので、自動では足せません");
    reg[spec.storeKey] = { cert: code, doms: Object.fromEntries(spec.domains.map((d) => [d.id, [d.name, d.nameEn]])) };
    text.portal = text.portal.slice(0, i) + tag + JSON.stringify(reg) + ";" + text.portal.slice(j);
  }
  {
    const [i, end] = span(text.portal, "const NOVA_REVIEW_KEYS = [");
    const body = text.portal.slice(i, end);
    if (!body.includes(js(spec.reviewKey))) {
      const ls = text.portal.lastIndexOf("\n", end - 1);
      text.portal = text.portal.slice(0, ls) + `\n  ${js(spec.reviewKey)},` + text.portal.slice(ls);
    }
  }

  // 5. ビルド前の問題検査
  {
    const line = `  { name: '${station}', arrays: [['${pfx}_BANK','obj'],['${pfx}_HARD','obj']] },`;
    if (!text.vq.includes(`name: '${station}'`)) {
      const [i, end] = span(text.vq, "const STATIONS = [");
      const ls = text.vq.lastIndexOf("\n", end - 1);
      text.vq = text.vq.slice(0, ls) + "\n" + line + text.vq.slice(ls);
    }
  }
  report.push(`${code}（${id}）`);
}

// 6. ポータル目次の資格数（横断模試を除いた HUB_STATIONS の数）
{
  const [i, end] = span(text.hub, "const HUB_STATIONS = [");
  const n = (text.hub.slice(i, end).match(/\n    id: "/g) || []).length - (text.hub.slice(i, end).includes('id: "govmix"') ? 1 : 0);
  const before = text.portal;
  text.portal = text.portal.replace(/tagJa: "\d+資格＋横断模試"/, `tagJa: "${n}資格＋横断模試"`).replace(/tagEn: "\d+ certs \+ cross mock"/, `tagEn: "${n} certs + cross mock"`);
  if (text.portal === before) console.log(`（目次の資格数は ${n}。書き方が想定と違うか、すでにこの数）`);
  else console.log(`目次の資格数を ${n} にした`);
}

for (const [k, f] of Object.entries(files)) fs.writeFileSync(f, text[k]);
console.log("登録した: " + report.join("、"));
