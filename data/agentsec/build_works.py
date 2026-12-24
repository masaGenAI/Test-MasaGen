#!/usr/bin/env python3
"""TechHub ガバナンス道場「成果物と口頭試問」のデータを検査して、画面の定数を書く。
使い方（リポジトリのどこからでも）:
  python3 -I data/agentsec/build_works.py             検査して nova-app/src/parts/20-techhub/219-WORKS_DATA.jsx を書く
  python3 -I data/agentsec/build_works.py --check     検査だけ。生成した部品と食い違っていないかも見る
  python3 -I data/agentsec/build_works.py --case F    案件1つ分の模範の下書き F だけを検査する（{"id","model","weak"?}。書かない）
  python3 -I data/agentsec/build_works.py --oral F    口頭試問の質問の下書き F（配列）だけを検査する（書かない）
  … --facts G                                         足りない事実の下書き G を使う（work_facts.json の代わり）
入力: works.json（文書8種の欄と採点表・案件・模範・弱い例・役3人・質問24）、work_facts.json（採点表のために確かめた事実。引用つき。指し先は wf:）。
案件の会社・数字・事故は架空。模範の中の数字は、案件の資料・根拠・calc（式）のどれかに無いと止まる。"""
import json, os, re, sys
from collections import Counter
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from evidence import HERE, checker, index, num, rd, reftext, write
arg = lambda k: sys.argv[sys.argv.index(k) + 1] if k in sys.argv else None
W = rd(os.path.join(HERE, "works.json")); FC, FO = arg("--case"), arg("--oral")
wf = arg("--facts") or os.path.join(HERE, "work_facts.json"); G = rd(wf) if os.path.exists(wf) else []; IDX = index(work=G)
ng = []; E = ng.append; ck = checker(E); used = Counter()
DOC = {d["id"]: d for d in W["docs"]}; ORDER = ["threat", "impact", "control", "test", "audit", "accept", "incident", "board"]
CASE = {c["id"]: c for c in W["cases"]}; ROLE = [r["id"] for r in W["roles"]]
SMALL = {"0", "1", "2", "3", "4", "5"}
# 画面が利用者の文に出す手がかり（219-WORKS.jsx の WK_CHK）と同じ見分け方。模範は必ず通ること
HINT = {"num": (r"\d", r"\d"), "date": (r"\d+月|\d+日|\d{4}年|四半期|半年|毎月|毎週|毎年", r"\b(January|February|March|April|May|June|July|August|September|October|November|December|quarter|month|week|year|days?|20\d\d)", ),
        "who": (r"長|役員|部|室|担当|責任者|委員会|当番|監査|課|係", r"manager|executive|head|owner|team|committee|officer|audit|department|staff|operator|director|desk|clerk")}
def hint(w, x, chk):
    for c in chk:
        if c == "list3":
            for v in x:
                if len([l for l in v.split("\n") if l.strip()]) < 3: E(f"{w}: 3行以上に分かれていない")
        else:
            for v, r in zip(x, HINT[c]):
                if not re.search(r, v, re.I): E(f"{w}: {c}（{dict(num='数字', date='日付・期間', who='担当')[c]}）が無い｜{v[:30]}")
def cites(w, cs, lo, hi):
    if not lo <= len(cs) <= hi or len(set(cs)) != len(cs): E(f"{w}: 根拠 {len(cs)} 件（{lo}〜{hi}、重複なし）")
    for c in cs:
        if c not in IDX: E(f"{w}: 根拠 {c} が無い")
        else: used[c] += 1
sheet = lambda c: " ".join(r[0] for s in c["sheet"] for r in s["r"]) + " " + c["lead"][0]
def model(cid, M):
    base = num(sheet(CASE[cid])) | SMALL
    if list(M) != ORDER: E(f"{cid}: 文書の並び {list(M)}（{ORDER}）")
    for k, m in M.items():
        d = DOC.get(k)
        if not d: continue
        w = f"{cid}/{k}"
        if list(m["f"]) != [f["k"] for f in d["f"]]: E(f"{w}: 欄が docs と違う {list(m['f'])}")
        cites(w, m.get("cite", []), 0, 6); ok = base | num(reftext(IDX, m.get("cite", []))) | num(" ".join(a + " " + b for a, b in m.get("calc", [])))
        for f in d["f"]:
            x = m["f"].get(f["k"])
            if not x: continue
            ck(f"{w} {f['k']}", x, 30 if k == "board" else 40, 210)
            if x[0].count("\n") != x[1].count("\n"): E(f"{w} {f['k']}: 日本語と英語で行の数が違う")
            if re.search(r"^[・\-*●]", x[0], re.M): E(f"{w} {f['k']}: 行頭の記号は付けない")
            hint(f"{w} {f['k']}", x, f.get("chk", []))
            for n in num(x[0]) - ok: E(f"{w} {f['k']}: 数字 {n} が、案件の資料・根拠・calc に無い")
        if k == "board" and sum(len(m["f"][f["k"]][0]) for f in d["f"] if f["k"] in m["f"]) > 600: E(f"{w}: 1枚に収まらない（600字まで）")
def weak(w, d, x):
    if x["k"] not in [f["k"] for f in d["f"]]: E(f"{w}: 弱い例の欄 {x['k']}")
    ck(w + " 弱い例", x["t"], 30, 130); ck(w + " 弱い例の理由", x["why"], 35, 120)
def oral(O):
    if Counter((o["role"], o["doc"]) for o in O) != Counter((r, d) for r in ROLE for d in ORDER): E(f"質問 {len(O)}：役3人×文書8つで1問ずつ（24）になっていない")
    for i, o in enumerate(O):
        w = f"質問 {o['role']}/{o['doc']}"
        for k, lo, hi in (("q", 18, 80), ("aim", 18, 80), ("good", 60, 200), ("weak", 12, 80), ("why", 25, 110), ("next", 12, 70)): ck(f"{w} {k}", o[k], lo, hi)
        if o["case"] not in CASE: E(f"{w}: case {o['case']}"); continue
        cites(w, o.get("cite", []), 0, 3); m = CASE[o["case"]].get("model", {}).get(o["doc"], {})
        ok = num(sheet(CASE[o["case"]])) | SMALL | num(reftext(IDX, o.get("cite", []))) | num(" ".join(a + " " + b for a, b in m.get("calc", []) + o.get("calc", []))) | num(" ".join(v[0] for v in m.get("f", {}).values()))
        for n in num(o["good"][0] + o["next"][0]) - ok: E(f"{w}: 数字 {n} が、案件の資料・模範・根拠に無い")
if FC:
    c = rd(FC); model(c["id"], c["model"])
    for k, x in c.get("weak", {}).items(): weak(f"{c['id']}/{k}", DOC[k], x)
elif FO: oral(rd(FO))
else:
    if [d["id"] for d in W["docs"]] != ORDER: E("文書は8つ、決まった順")
    for d in W["docs"]:
        w = d["id"]; ck(w + " t", d["t"], 4, 14); ck(w + " read", d["read"], 4, 40); ck(w + " use", d["use"], 12, 60)
        for x in d["from"]:
            if ORDER.index(x) >= ORDER.index(w): E(f"{w}: from の {x} が後の文書")
        for f in d["f"]: ck(f"{w} {f['k']}", f["t"], 2, 16); ck(f"{w} {f['k']} h", f["h"], 10, 60)
        if len(d["rub"]) != 5: E(f"{w}: 採点表は5行")
        for i, r in enumerate(d["rub"]): ck(f"{w} 採点{i + 1}", r["t"], 8, 50); ck(f"{w} 採点{i + 1} w", r["w"], 8, 70); cites(f"{w} 採点{i + 1}", r.get("cite", []), 0, 3)
        if not any(r.get("cite") for r in d["rub"]): E(f"{w}: 採点表に根拠が1つも無い")
        weak(w, d, d["weak"]) if "weak" in d else E(f"{w}: 弱い例が無い")
    for c in W["cases"]:
        w = c["id"]; ck(w + " t", c["t"], 6, 24); ck(w + " ind", c["ind"], 2, 10); ck(w + " lead", c["lead"], 60, 180)
        for s in c["sheet"]:
            ck(w + " " + s["h"][0], s["h"], 2, 24)
            for r in s["r"]: ck(f"{w} {s['h'][0]}", r, 20, 120)
        model(w, c["model"]) if "model" in c else E(f"{w}: 模範が無い")
    rv = {r["id"] for r in rd(os.path.join(HERE, "reviews.json"))}
    for c in W["cases"]:
        if c["rv"] not in rv: E(f"{c['id']}: 構成図 {c['rv']} が無い")
    for r in W["roles"]:
        for k, lo, hi in (("t", 4, 14), ("set", 30, 90), ("open", 20, 90), ("agenda", 60, 160)): ck(f"役 {r['id']} {k}", r[k], lo, hi, polite=k == "open")
    if len(W["axes"]) != 5: E("講評の軸は5つ")
    oral(W.get("oral", []))
    for f in G:
        if "wf:" + f["id"] not in used: E(f"事実 {f['id']} がどこからも指されていない")
if ng: print(f"[works] {len(ng)} 件の問題。何も書かずに止めます："); [print("  - " + x) for x in ng]; sys.exit(1)
print(f"[works] 検査 OK：文書 {len(DOC)}・案件 {len(CASE)}・質問 {len(W.get('oral', []))}・根拠の指し先 {sum(used.values())}・確かめた事実 {len(G)}")
if FC or FO: sys.exit(0)
for c in W["cases"]:
    for m in c["model"].values(): m.pop("calc", None)
for o in W["oral"]: o.pop("calc", None)
dump = lambda o: json.dumps(o, ensure_ascii=False, separators=(",", ":"))
row = lambda L: "[\n" + ",\n".join("  " + dump(x) for x in L) + "\n]"
out = ("// @@nova-part 20-techhub/219-WORKS_DATA.jsx\n// 生成物：data/agentsec/build_works.py が works.json・work_facts.json と検証済みの根拠から書く。手で直さない。\n"
       f"const WORKDOCS = {row(W['docs'])};\nconst WORKCASES = {row(W['cases'])};\nconst WORKROLES = {row(W['roles'])};\nconst WORKAXES = {dump(W['axes'])};\nconst WORKORAL = {row(W['oral'])};\nconst WORKCITE = {dump({c: IDX[c] for c in sorted(used)})};\n")
sys.exit(write("219-WORKS_DATA.jsx", out, "--check" in sys.argv, "works"))
