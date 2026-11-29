// cert-kit-builder の共通部品：パス、データの種類、JS リテラルへの書き出し、AGWA キット（型）の読み取り
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
export const ROOT = path.resolve(HERE, "..", "..", "..", "..");
export const APP = path.join(ROOT, "nova-app");
export const CERT_PARTS = path.join(APP, "src", "parts", "40-certification");
// 型にするキット（標準の構成。2026-11-17 に ADP の体裁へそろえたもの）
export const TEMPLATE = path.join(CERT_PARTS, "200-Station_AGWA.jsx");
// 新しいキットの置き場（320-HUB_STATIONS.jsx より前に並ぶよう、315- のフォルダにまとめる）
export const NEW_DIR = path.join(CERT_PARTS, "315-cloud-kits");

// データの種類：ファイル名、JS の定数名（{P} は接頭辞）、形
//   obj   : 1件1行の JS オブジェクト（キーは引用符なし）
//   row   : 1件1行の配列
//   json1 : 全体を1行の JSON（試験形式ケース）
export const KINDS = [
  { file: "bank", name: "{P}_BANK", form: "obj", comment: "// クイズ（4択）。正解の位置と「最長の選択肢」は偏らないように並べてある（quiz-authoring の check-batch を通過）" },
  { file: "hard", name: "{P}_HARD", form: "obj", comment: "// 模擬試験（4択・本番相当の長文シナリオ）。分野ごとのプールを5セットに重ならないよう割り振る" },
  { file: "written", name: "{P}_WRITTEN", form: "row", comment: "// 記述式：[分野, 番号, 設問, 答え, 解説]" },
  { file: "scen", name: "{P}_SCEN", form: "row", comment: "// シナリオ（記述式）：[番号, 分野, 設問, 答え, 解説]" },
  { file: "confuse", name: "CONFUSE", form: "row", comment: "// 混同しやすいポイント：[組, 違い, 判断軸]" },
  { file: "glossary", name: "GLOSSARY", form: "row", comment: "// 用語集：[分野, 用語, 略称, 一言]" },
  { file: "compare", name: "COMPARE", form: "obj", comment: "" },
  { file: "figs", name: "{P}_FIGS", form: "obj", comment: "" },
  { file: "trees", name: "{P}_TREES", form: "obj", comment: "// 図解タブの展開ツリー：{ title, tree, d }" },
  { file: "cases", name: "{P}_EXAM_CASES", form: "json1", comment: "" },
];

/** JS リテラル（キーは識別子なら引用符なし、文字列は JSON）。AGWA の書き方に合わせる */
export function lit(v) {
  if (Array.isArray(v)) return "[" + v.map(lit).join(",") + "]";
  if (v && typeof v === "object") return "{" + Object.entries(v).map(([k, x]) => (/^[A-Za-z_$][\w$]*$/.test(k) ? k : JSON.stringify(k)) + ":" + lit(x)).join(",") + "}";
  return JSON.stringify(v);
}

export function arrayBlock(name, items, form) {
  if (form === "json1") return `const ${name} = ${JSON.stringify(items)};`;
  return `const ${name} = [\n${items.map(lit).join(",\n")}\n];`;
}

export const readJSON = (p) => JSON.parse(fs.readFileSync(p, "utf8"));
export const writeJSON = (p, v) => { fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, JSON.stringify(v, null, 1) + "\n"); };

/** 型（AGWA）から、T の文字列と画面コードを取り出す */
export function readTemplate() {
  const s = fs.readFileSync(TEMPLATE, "utf8");
  const ti = s.indexOf("const T = {"), te = s.indexOf("\n};\n", ti) + 3;
  const ui = s.indexOf("function buildExamSets(bank) {");
  if (ti < 0 || te < 3 || ui < 0) throw new Error("型（AGWA）の形が想定と違います: " + TEMPLATE);
  return { text: s, T: s.slice(ti, te), UI: s.slice(ui) };
}

/** 最大剰余法で、合計 total を比率 weights に配る（同点は前の分野を優先） */
export function allocate(total, weights) {
  const sum = weights.reduce((a, b) => a + b, 0);
  const raw = weights.map((w) => (total * w) / sum);
  const out = raw.map(Math.floor);
  let left = total - out.reduce((a, b) => a + b, 0);
  const order = raw.map((r, i) => [r - Math.floor(r), i]).sort((a, b) => b[0] - a[0] || a[1] - b[1]);
  for (let k = 0; left > 0; k++, left--) out[order[k % order.length][1]]++;
  return out;
}

/** キットの各データの件数（分野別）。標準の構成（AGWA）の件数に合わせる */
export const STANDARD = { bank: 500, hardPerSet: 65, sets: 5, written: 400, scen: 35, confuse: 50, glossary: 280, compare: 20, figs: 15, trees: 25, cases: 3 };
export function plan(spec) {
  const w = spec.domains.map((d) => d.pct);
  const ids = spec.domains.map((d) => d.id);
  const by = (arr) => Object.fromEntries(ids.map((id, i) => [id, arr[i]]));
  const mock = allocate(STANDARD.hardPerSet, w);
  return {
    mock: by(mock),
    bank: by(allocate(STANDARD.bank, w)),
    hard: by(mock.map((n) => n * STANDARD.sets)),
    written: by(allocate(STANDARD.written, w)),
    scen: by(allocate(STANDARD.scen, w)),
    glossary: by(allocate(STANDARD.glossary, w)),
    trees: by(allocate(STANDARD.trees, w)),
  };
}
