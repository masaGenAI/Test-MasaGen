"""CIA キット（日英）を、セキュリティ・ガバナンスと同じ日英両対応の画面（makeSecGovStation）向けに組み立てる。

原稿：data/abitus/cia/（bank・hard・written・ref・misc の各 json。日本語は cert-kit-builder で作ったもの、英語は翻訳を足したもの）と spec.json。
usage（リポジトリのルートで）: python3 data/abitus/build_cia.py [--check]
  検査：件数、英語の欄が空でない・かな漢字が無い、選択式は4択で正解の番号が範囲内、ケースは各問4択で正解1つ。
  問題が無ければ nova-app/src/parts/40-certification/312-Station_CIA.jsx を書く（手で直さない）。
"""
import json, os, re, sys
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
D = os.path.join(ROOT, "data", "abitus", "cia")
OUT = os.path.join(ROOT, "nova-app", "src", "parts", "40-certification", "312-Station_CIA.jsx")
J = lambda n: json.load(open(os.path.join(D, n + ".json"), encoding="utf-8"))
spec = J("spec")
bank = J("bank"); hard = J("hard"); written = J("written"); ref = J("ref"); misc = J("misc")
JA = re.compile(r"[\u3040-\u30ff\u3400-\u9fff]")
bad = []
def en_ok(where, v):
    if not isinstance(v, str) or not v.strip(): bad.append(f"{where}: 英語が空")
    elif JA.search(v): bad.append(f"{where}: 英語にかな・漢字")
for name, arr in (("bank", bank), ("hard", hard)):
    for i, q in enumerate(arr):
        w = f"{name}[{i}]"
        if len(q.get("o", [])) != 4 or len(q.get("oEn", [])) != 4: bad.append(f"{w}: 選択肢は日英とも4つ")
        if q.get("a") not in (0, 1, 2, 3): bad.append(f"{w}: 正解の番号")
        en_ok(w + ".qEn", q.get("qEn")); en_ok(w + ".eEn", q.get("eEn")); [en_ok(f"{w}.oEn{j}", x) for j, x in enumerate(q.get("oEn", []))]
for i, r in enumerate(written):
    for k in ("qEn", "aEn", "eEn"): en_ok(f"written[{i}].{k}", r.get(k))
for i, r in enumerate(misc["scen"]):
    for k in ("qEn", "aEn", "eEn"): en_ok(f"scen[{i}].{k}", r.get(k))
for i, g in enumerate(ref["glossary"]): en_ok(f"glossary[{i}].termEn", g.get("termEn")); en_ok(f"glossary[{i}].defEn", g.get("defEn"))
for i, c in enumerate(ref["confuse"]):
    if len(c) != 6: bad.append(f"confuse[{i}]: 6つ")
    else: [en_ok(f"confuse[{i}][{j}]", c[j]) for j in (3, 4, 5)]
def walk_en(where, o):
    if isinstance(o, dict):
        if "ja" in o:
            if "en" not in o: bad.append(f"{where}: en が無い")
            else:
                e = o["en"]
                if isinstance(e, str): en_ok(where, e)
                elif isinstance(e, list): [walk_en(f"{where}[{i}]", {"ja": None, "en": x}) if isinstance(x, (str, list)) else None for i, x in enumerate(e)]
        for k, v in o.items():
            if k not in ("ja", "en"): walk_en(f"{where}.{k}", v)
    elif isinstance(o, list):
        for i, v in enumerate(o): walk_en(f"{where}[{i}]", v)
    elif isinstance(o, str) and where.endswith("]") and False: pass
for i, c in enumerate(misc["cases"]):
    walk_en(f"cases[{i}]", c)
    for q in c["questions"]:
        if len(q["options"]) != 4 or sum(1 for o in q["options"] if o.get("ok")) != 1: bad.append(f"cases[{i}] 問{q.get('n')}: 4択で正解1つ")
want = {"bank": 500, "hard": 325, "written": 400, "scen": 35, "glossary": 280, "confuse": 50, "compare": 20, "figs": 15, "trees": 25, "cases": 3}
got = {"bank": len(bank), "hard": len(hard), "written": len(written), "scen": len(misc["scen"]), "glossary": len(ref["glossary"]), "confuse": len(ref["confuse"]), "compare": len(ref["compare"]), "figs": len(misc["figs"]), "trees": len(misc["trees"]), "cases": len(misc["cases"])}
for k in want:
    if got[k] != want[k]: bad.append(f"{k}: {got[k]} 件（{want[k]} 件のはず）")
if bad:
    print(f"[cia] 検査で {len(bad)} 件の問題。何も書かずに止めます："); print("\n".join("  - " + b for b in bad[:60])); sys.exit(1)
print("[cia] 検査 OK：" + "・".join(f"{k} {v}" for k, v in got.items()))
if "--check" in sys.argv: sys.exit(0)

js = lambda o: json.dumps(o, ensure_ascii=False, separators=(",", ":"))
doms = [{"id": d["id"], "name": d["name"], "nameEn": d["nameEn"], "pct": d["pct"], "range": f"約{d['pct']}%", "hue": d["hue"]} for d in spec["domains"]]
# 模試：5セットが重ならないよう、各分野は難問の数の1/5
cnt = {}
for q in hard: cnt[q["d"]] = cnt.get(q["d"], 0) + 1
plan = {d["id"]: max(1, cnt.get(d["id"], 0) // 5) for d in spec["domains"]}
strip = lambda q: {k: q[k] for k in ("d", "q", "qEn", "o", "oEn", "a", "e", "eEn")}
fig = lambda f: {k: v for k, v in f.items()}
lines = [
    "// @@nova-part 40-certification/312-Station_CIA.jsx",
    "",
    "// ===== CIA（Certified Internal Auditor・IIA）=====",
    "// 生成物：python3 data/abitus/build_cia.py が data/abitus/cia/ の原稿から作る。ここを手で直さない。",
    "// 事実は IIA の公式資料（グローバル内部監査基準 2024年版など）で 2026-12 に確かめたもの。英語は日本語の原稿を訳したもの。",
    "// 選択式の配列は Station_CIA の中に置く（scripts/validate-quiz.mjs が Station_CIA の後ろで CIA_BANK・CIA_HARD を探す）",
    "const Station_CIA = (() => {",
    f"const CIA_BANK = {js([strip(q) for q in bank])};",
    f"const CIA_HARD = {js([strip(q) for q in hard])};",
    "return makeSecGovStation({",
    f"  EXAM_PLAN: {js(plan)},",
    '  C: { primary:"#7A4E9C", deep:"#4B2E63", light:"#F3ECF8", mid:"#D9C6E8", ink:"#1F1A2B", ok:"#1F8A70", ng:"#C0392B", accent:"#9B6BBF" },',
    '  PASS: 70, STORE_KEY: "cia_hub_study_v1",',
    '  noteJa: "CIA（IIA）の非公式学習補助です。IIA との提携・公式認定ではありません。本番は3科目（第1部125問・150分、第2部・第3部は各100問・120分）の選択式で、合格は600（250〜750のスケールスコア）。出題範囲（2025年版）と受験料は IIA の公式ページで確かめてください。記述式・シナリオ・本試験形式ケースは理解を深める練習用です。",',
    '  noteEn: "Unofficial study aid for the CIA (The IIA). Not affiliated with or endorsed by The IIA. The real exam has three parts (Part 1: 125 questions, 150 min; Parts 2 and 3: 100 questions, 120 min each) and a passing score of 600 on a 250-750 scale. Check the 2025 syllabus and fees on the IIA website. Written items, scenarios and exam-style cases are practice for understanding.",',
    '  T: {',
    '    ja: { appTitle:"CIA", appSub:"公認内部監査人・IIA", tabHome:"進捗", tabQuiz:"クイズ", tabExam:"模擬試験", tabCases:"本試験形式ケース", tabReview:"復習", tabDiagram:"図解", tabCompare:"比較表", tabConfuse:"混同", tabGlossary:"用語集", loading:"読み込み中..." },',
    '    en: { appTitle:"CIA", appSub:"Certified Internal Auditor · The IIA", tabHome:"Progress", tabQuiz:"Quiz", tabExam:"Mock exam", tabCases:"Exam-style cases", tabReview:"Review", tabDiagram:"Diagrams", tabCompare:"Compare", tabConfuse:"Confusables", tabGlossary:"Glossary", loading:"Loading..." },',
    '  },',
    f"  DOMAINS: {js(doms)},",
    "  BANK: CIA_BANK,",
    "  HARD: CIA_HARD,",
    f"  WRITTEN: {js([{k: r[k] for k in ('d','k','q','qEn','a','aEn','e','eEn')} for r in written])},",
    f"  SCEN: {js([{k: r[k] for k in ('k','d','q','qEn','a','aEn','e','eEn')} for r in misc['scen']])},",
    f"  CASES: {js(misc['cases'])},",
    f"  TREES: {js(misc['trees'])},",
    f"  CONFUSE: {js(ref['confuse'])},",
    f"  COMPARE: {js(ref['compare'])},",
    f"  GLOSSARY: {js([{k: g[k] for k in ('d','term','termEn','def','defEn')} for g in ref['glossary']])},",
    f"  FIGS: {js(misc['figs'])},",
    "  DIAGRAMS: [],",
    "});",
    "})();",
    "",
]
open(OUT, "w", encoding="utf-8").write("\n".join(lines))
print("[cia] wrote", os.path.relpath(OUT, ROOT), f"（{os.path.getsize(OUT)//1024} KB）")
