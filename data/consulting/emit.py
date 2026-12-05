"""data/consulting の原稿から Consulting Hub の「地図・スキル体系・自己診断」の部品を作る。
usage: python3 data/consulting/emit.py
- 入力：taxonomy.json（コンサルタント分類とスキル体系。2026-12 に受け取った最終成果物から取り出したデータ）、component.jsx（画面）
- 出力：nova-app/src/parts/30-consulting/025-CAREER.jsx（ConsultingHubModule の中に入る。手で直さない）
件数（30種類・71スキル・専門スキル352・AI系142スキル313要素）が元の成果物と合わないときは止める。
"""
import json, os, re, sys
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
if bad:
    print("\n".join(bad)); sys.exit(1)
comp = open(os.path.join(HERE, "component.jsx"), encoding="utf-8").read()
js = json.dumps(d, ensure_ascii=False, separators=(",", ":"))
out = ["// @@nova-part 30-consulting/025-CAREER.jsx",
       "// 生成物：data/consulting/emit.py が data/consulting の原稿から作る。ここを手で直さない。",
       f"const CC = {js};", comp.rstrip() + "\n"]
open(OUT, "w", encoding="utf-8").write("\n".join(out))
print("wrote", os.path.relpath(OUT, ROOT), os.path.getsize(OUT), "bytes · 種類30・スキル71・専門352・AI系142/313")
