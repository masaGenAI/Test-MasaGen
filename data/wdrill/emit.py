"""data/wdrill の原稿から TechHub「書く演習」の部品を作る。
usage: python3 data/wdrill/emit.py
- 入力：bc.json・eval.json・gov.json・pov.json・case.json（題材）と component.jsx（画面）
- 出力：nova-app/src/parts/20-techhub/217-WDRILL.jsx（手で直さない）
"""
import json, os, re
HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, "..", ".."))
OUT = os.path.join(ROOT, "nova-app", "src", "parts", "20-techhub", "217-WDRILL.jsx")
J = lambda n: json.load(open(os.path.join(HERE, n), encoding="utf-8"))
js = lambda v: json.dumps(v, ensure_ascii=False, separators=(",", ":"))
bc, ev, gv, pov, case = J("bc.json")["items"], J("eval.json")["items"], J("gov.json")["items"], J("pov.json"), J("case.json")
# 最低限の形の検査（題材の中身は scratchpad の check.py と同じ観点で書いた）
for name, arr, n in [("bc", bc, 3), ("eval", ev, 3), ("gov", gv, 3), ("pov", pov["items"], 6)]:
    assert len(arr) == n, (name, len(arr))
    ids = [x["id"] for x in arr]; assert len(set(ids)) == len(ids), name
for it in bc + ev + gv: assert len(it["rubric"]) == 8, it["id"]
assert len(pov["rubric"]) == 8 and len(case["rubric"]) == 8
for x in ev: assert len(x["samples"]) == 8 and all(s["key"] in (0, 1, 2) for s in x["samples"]), x["id"]
for x in pov["items"]: assert x["tabs"], x["id"]
blob = js([bc, ev, gv, pov, case])
try: blob.encode("utf-8")
except UnicodeEncodeError: raise SystemExit("文字コード")
bad = re.findall(r"[Ѐ-ԯ]", blob)
assert not bad, "キリル文字"
comp = open(os.path.join(HERE, "component.jsx"), encoding="utf-8").read()
lines = [
    "// @@nova-part 20-techhub/217-WDRILL.jsx",
    "// 生成物：data/wdrill/emit.py が data/wdrill の原稿から作る。ここを手で直さない。",
    f"const WD_BC = {js(bc)};",
    f"const WD_EVAL = {js(ev)};",
    f"const WD_GOV = {js(gv)};",
    f"const WD_POV = {js(pov['items'])};",
    f"const WD_POV_RUBRIC = {js(pov['rubric'])};",
    f"const WD_CASE_MODEL = {js(case['model'])};",
    f"const WD_CASE_RUBRIC = {js(case['rubric'])};",
    comp.rstrip() + "\n",
]
open(OUT, "w", encoding="utf-8").write("\n".join(lines))
print("wrote", os.path.relpath(OUT, ROOT), os.path.getsize(OUT), "bytes")
