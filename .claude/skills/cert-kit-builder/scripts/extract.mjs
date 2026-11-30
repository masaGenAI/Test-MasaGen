// 既存のキット（Station_*）のデータを JSON に書き出す。往復の検査（AGWA を組み直して一致するか）と、既存キットの手直しに使う。
//   node extract.mjs <Station のファイル> <出力フォルダ> <接頭辞（例 AGWA）>
import fs from "node:fs";
import path from "node:path";
import { KINDS, APP, writeJSON } from "./common.mjs";
const { parseAstAsync } = await import(path.join(APP, "node_modules/vite/dist/node/index.js"));
const [file, out, P] = process.argv.slice(2);
if (!file || !out || !P) { console.error("usage: extract.mjs <Station file> <outdir> <PREFIX>"); process.exit(2); }
const code = fs.readFileSync(file, "utf8");
const ast = await parseAstAsync(code, { jsx: true });
const top = ast.body.find((n) => n.type === "VariableDeclaration" && /^Station_/.test(n.declarations[0].id.name || ""));
const body = top.declarations[0].init.callee.body.body;
const consts = new Map();
for (const s of body) if (s.type === "VariableDeclaration") for (const d of s.declarations) if (d.id.name && d.init) consts.set(d.id.name, code.slice(d.init.start, d.init.end));
for (const k of KINDS) {
  const name = k.name.replace("{P}", P);
  if (!consts.has(name)) { console.error("無い: " + name); continue; }
  const v = new Function("return (" + consts.get(name) + ");")();
  writeJSON(path.join(out, "data", k.file + ".json"), v);
  console.log(`${k.file.padEnd(9)} ${String(v.length).padStart(4)} 件  ← ${name}`);
}
