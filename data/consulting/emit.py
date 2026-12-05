"""data/consulting の原稿から Consulting Hub の「地図・スキル体系・自己診断」の部品を作る。
usage: python3 data/consulting/emit.py
- 入力：taxonomy.json（コンサルタント分類とスキル体系。2026-12 に受け取った最終成果物から取り出したデータ）、
        outputs.json（アウトプット集：報告書の骨子27件・現物の束12個・未作成の一覧）、
        sources_check.json（AI動向の出典を開いて確かめた記録。無ければ表示しない）、component.jsx（画面）
- 現物のファイルは nova-app/public/consulting-outputs/<種類>/ に置く。束の一覧とファイルが1対1で合うこと、
  Office 文書にマクロ・外部リンクが無いこと、SVG にスクリプト・外部参照が無いことを確かめる
- 出力：nova-app/src/parts/30-consulting/025-CAREER.jsx（ConsultingHubModule の中に入る。手で直さない）
件数（30種類・71スキル・専門スキル352・AI系142スキル313要素）が元の成果物と合わないときは止める。
"""
import json, os, re, sys, zipfile
HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, "..", ".."))
OUT = os.path.join(ROOT, "nova-app", "src", "parts", "30-consulting", "025-CAREER.jsx")
d = json.load(open(os.path.join(HERE, "taxonomy.json"), encoding="utf-8"))
bad = []
def need(cond, msg):
    if not cond: bad.append(msg)
need(len(d["groups"]) == 7, "系統は7")
need(len(d["types"]) == 30, f"種類は30（今 {len(d['types'])}）")
need(len(d["cats"]) == 8, "カテゴリは8")
need(len(d["skills"]) == 71, f"横断スキルは71（今 {len(d['skills'])}）")
need(len(d["ranks"]) == 5, "職位は5")
ids = [t[0] for t in d["types"]]
need(len(set(ids)) == 30, "種類IDの重複")
for s in d["skills"]:
    need(len(s["lv"]) == 5 and all(v in (1, 2, 3, 4) for v in s["lv"]), f"{s['id']} の職位別レベル")
    need(len(s["imp"]) == 30 and all(v in (1, 2, 3) for v in s["imp"]), f"{s['id']} の重要度")
    need(s["ai"] in d["ai"], f"{s['id']} のAIの影響の区分")
    need(s["cat"] in [c[0] for c in d["cats"]], f"{s['id']} のカテゴリ")
    need(s["id"] in d["samples"], f"{s['id']} の手本が無い")
common = [s["id"] for s in d["skills"] if s.get("common") in (True, "True")]
need(len(common) == 8, f"共通スキルは8（今 {len(common)}）")
for s in d["skills"]:
    s["common"] = s.get("common") in (True, "True")
need(sum(len(v["skills"]) for v in d["tsk"].values()) == int(d["nspec"]) == 352, "専門スキルは352")
x = d["x"]
nsk = sum(len(a["skills"]) for k in x["tree"] for a in x["tree"][k])
nel = sum(len(s["el"]) for k in x["tree"] for a in x["tree"][k] for s in a["skills"])
need(nsk == x["nsk"] == 142 and nel == x["nel"] == 313, f"AI系のスキル {nsk}・要素 {nel}（142・313）")
for v in d["vennTypes"] + d["vennSkills"]:
    need(not re.search(r"<script|\bon\w+\s*=|javascript:|<foreignObject|href\s*=", v["svg"], re.I), f"ベン図「{v['title']}」に危ない記述")
# ---- アウトプット集 ----
o = json.load(open(os.path.join(HERE, "outputs.json"), encoding="utf-8"))
o.pop("_note", None)
need(len(o["decks"]) == 27, f"報告書の骨子は27（今 {len(o['decks'])}）")
need(len(o["pkgs"]) == 12, f"現物の束は12（今 {len(o['pkgs'])}）")
need(set(o["fmap"]) == set(ids), "形式マップが30種類と一致しない")
KINDS = {"summary", "issue", "analysis", "options", "core", "impact", "plan", "risk", "decision"}
BLOCKS = {"p", "list", "table", "bars", "waterfall", "column", "kpi", "tree", "flow", "gantt", "matrix", "talk", "mail", "note", "code"}
skill_ids = {s["id"] for s in d["skills"]}
for k, dk in o["decks"].items():
    need(k in ids, f"報告書 {k} の種類が無い")
    need(len(dk["pages"]) == 11, f"報告書 {k} のページ数 {len(dk['pages'])}")
    for i, pg in enumerate(dk["pages"]):
        need(pg["kind"] in KINDS, f"{k} p{i+1} の種類 {pg['kind']}")
        for b in pg["body"]:
            need(b[0] in BLOCKS, f"{k} p{i+1} の描けない部品 {b[0]}")
            if b[0] == "matrix": need(len(b[3]) == 4, f"{k} p{i+1} マトリクスは4マス")
            if b[0] == "gantt": need(all(1 <= r[1] <= r[2] <= b[2] for r in b[1]), f"{k} p{i+1} 工程表の期間")
        for sid in pg.get("skills", []):
            need(sid in skill_ids, f"{k} p{i+1} のスキル {sid} が体系に無い")
    for key in ("objections", "constraints", "redlines", "forks"):
        need(key in dk["memo"], f"{k} の舞台裏に {key} が無い")
PUB = os.path.join(ROOT, "nova-app", "public", "consulting-outputs")
listed = set()
for k, p in o["pkgs"].items():
    need(k in ids, f"束 {k} の種類が無い")
    for f in p["files"]:
        need(f["dl"], f"束 {k} の {f['title']} にファイルが無い")
        for u in f["dl"]:
            need(u.startswith(f"files/{k}/"), f"束 {k} の {u} が別の種類の置き場")
            listed.add(u[len("files/"):])
ondisk = {os.path.relpath(os.path.join(r, n), PUB).replace(os.sep, "/") for r, _, fs in os.walk(PUB) for n in fs}
need(listed == ondisk, f"束の一覧と置いたファイルが合わない：一覧だけ {sorted(listed - ondisk)}・置き場だけ {sorted(ondisk - listed)}")
for rel in sorted(ondisk):
    fp = os.path.join(PUB, rel)
    if rel.endswith((".docx", ".xlsx", ".pptx")):
        names = zipfile.ZipFile(fp).namelist()
        need(not any("vbaProject" in n or "externalLink" in n or n.endswith(".bin") and "embeddings" not in n for n in names), f"{rel} にマクロか外部リンク")
    elif rel.endswith(".svg"):
        need(not re.search(r"<script|\bon\w+\s*=|javascript:|<foreignObject|(?:xlink:)?href\s*=\s*[\"'](?!#)", open(fp, encoding="utf-8").read(), re.I), f"{rel} にスクリプトか外部参照")
    elif rel.endswith(".zip"):
        need(len(zipfile.ZipFile(fp).namelist()) > 0, f"{rel} が空")
    need(os.path.getsize(fp) < 20 * 1024 * 1024, f"{rel} が大きすぎる")
for r in o["pending"]:
    need(r[0] in ("束の一部", "束が未作成") and r[1] in ids, f"未作成の行 {r[:2]}")
    if r[0] == "束が未作成": need(r[1] not in o["pkgs"], f"{r[1]} は束があるのに未作成になっている")
need(len(o["pkgs"]) + sum(r[0] == "束が未作成" for r in o["pending"]) == 30, "束あり＋束が未作成 が30種類にならない")
# ---- AI動向の出典の確認記録（任意）----
chk_path = os.path.join(HERE, "sources_check.json")
src_check, src_note, trend_check = {}, None, {}
if os.path.exists(chk_path):
    ck = json.load(open(chk_path, encoding="utf-8"))
    src_note = ck.get("note")
    for code, r in ck["sources"].items():
        need(code in x["src"], f"確認記録の出典 {code} が一覧に無い")
        need(re.fullmatch(r"20\d\d-\d\d-\d\d", r.get("date", "")) is not None and isinstance(r.get("ok"), bool), f"確認記録 {code} の形")
        src_check[code] = {"ok": r["ok"], "date": r["date"], "note": r.get("note", "")}
    for i, r in ck.get("trends", {}).items():
        need(i.isdigit() and int(i) < len(x["trends"]), f"確認記録の動向 {i} が無い")
        need(r.get("event") == x["trends"][int(i)][1], f"確認記録の動向 {i} の出来事が表と違う（表を直したら確かめ直す）")
        need(isinstance(r.get("ok"), bool), f"確認記録の動向 {i} の形")
    trend_check = {i: {"ok": r["ok"], "note": r.get("note", "")} for i, r in ck.get("trends", {}).items()}
if bad:
    print("\n".join(bad)); sys.exit(1)
d["srcCheck"] = src_check
d["trendCheck"] = trend_check
if src_note: d["srcCheckNote"] = src_note
comp = open(os.path.join(HERE, "component.jsx"), encoding="utf-8").read()
js = json.dumps(d, ensure_ascii=False, separators=(",", ":"))
out = ["// @@nova-part 30-consulting/025-CAREER.jsx",
       "// 生成物：data/consulting/emit.py が data/consulting の原稿から作る。ここを手で直さない。",
       f"const CC = {js};",
       f"const CCO = {json.dumps(o, ensure_ascii=False, separators=(',', ':'))};",
       comp.rstrip() + "\n"]
open(OUT, "w", encoding="utf-8").write("\n".join(out))
print("wrote", os.path.relpath(OUT, ROOT), os.path.getsize(OUT), "bytes · 種類30・スキル71・専門352・AI系142/313・報告書27・束12（ファイル", len(ondisk), "）・出典確認", len(src_check))
