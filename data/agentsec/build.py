#!/usr/bin/env python3
"""TechHub ガバナンス道場「学習の順路」と「エージェント・セキュリティ」のデータを検査して、画面の定数を書く。
使い方（リポジトリのどこからでも）:
  python3 -I data/agentsec/build.py            検査して nova-app/src/parts/20-techhub/219-AGENTSEC_DATA.jsx を書く
  python3 -I data/agentsec/build.py --check    検査だけ（書かない）
  python3 -I data/agentsec/build.py --src DIR  別の置き場の path/principles/facts を読む（壊した入力で止まるかの確認用。--check と併用）
入力: path.json（8つの能力・3段階・歩み）、principles.json（10の考え方）、facts.json（出典で確かめた事実。引用つき）
事実カードの形と引用の照合は check_facts.py。生成した部品は手で直さない。"""
import json, os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.abspath(os.path.join(HERE, "..", ".."))
SRC = sys.argv[sys.argv.index("--src") + 1] if "--src" in sys.argv else HERE
PARTS = os.path.join(ROOT, "nova-app/src/parts"); OUT = os.path.join(PARTS, "20-techhub/219-AGENTSEC_DATA.jsx")
def rd(f): return json.load(open(os.path.join(SRC, f), encoding="utf-8"))
def part(f): return open(os.path.join(PARTS, f), encoding="utf-8").read()
P, A, F = rd("path.json"), rd("principles.json"), rd("facts.json")
err = []; E = err.append
JA = re.compile(r"[ぁ-んァ-ヶ一-龠]")
def pair(x, w):
    if not (isinstance(x, list) and len(x) == 2 and all(isinstance(y, str) and y.strip() for y in x)): E(f"{w}: [日本語, 英語] の形でない"); return
    if not JA.search(x[0]): E(f"{w}: 日本語が無い")
    if JA.search(x[1]): E(f"{w}: 英語に日本語が混じる｜{x[1][:40]}")
    for c in x[0]:
        try: c.encode("cp932")
        except UnicodeEncodeError:
            if c not in "–—‑é": E(f"{w}: 使えない字 {c}")
        if 0x400 <= ord(c) <= 0x52F: E(f"{w}: キリル文字 {c}")
# 画面側の名前を原稿から読む
gov = part("20-techhub/220-GOVTPL.jsx"); modes = set(json.loads(re.search(r"const GOV_MODES = (\[[^\]]*\]);", gov).group(1)))
tabs = set(re.findall(r'\{ id: "(\w+)", k: "tab_', part("20-techhub/080-ARCH_SECTIONS.jsx")))
view = part("20-techhub/219-SECPATH.jsx"); figs = set(re.findall(r"(\w+): AsFig", view)); certs = set(re.findall(r"(\w+): \"", re.search(r"const GOV_CERT_NAME = \{(.*?)\};", view).group(1)))
hub = part("40-certification/320-HUB_STATIONS.jsx"); certs = {c for c in certs if f'id: "{c}"' in hub}
doms = set(re.findall(r'\{ id: "(D\d+)"', part("20-techhub/180-SlSkillsView.jsx")))
incs = set(re.findall(r'\{"id": "([^"]+)", "date"', part("20-techhub/200-GOVDOJO_SCENARIOS.jsx")))
wd = set(re.findall(r'\{ id: "(\w+)", cap:', part("20-techhub/217-WDRILL.jsx")))
fid = {f["id"]: f for f in F}; pid = {x["id"] for x in A["principles"]}
# 順路
ab = {a["id"] for a in P["abilities"]}
for a in P["abilities"]: pair(a["t"], a["id"] + ".t"); pair(a["can"], a["id"] + ".can")
def bank(b, w):
    if b["b"] not in ("gov", "itsec"): E(f"{w}: bank {b['b']}")
    for d in b.get("d", []):
        if d not in doms: E(f"{w}: 領域 {d} が無い")
def goto(g, w):
    if g.get("cert"): (g["cert"] in certs) or E(f"{w}: 資格 {g['cert']} が無い")
    elif g.get("tab"):
        if g["tab"] not in tabs: E(f"{w}: タブ {g['tab']} が無い")
        if g.get("x") and g["x"] not in wd: E(f"{w}: ワークドリル {g['x']} が無い")
    else:
        if g.get("m") not in modes: E(f"{w}: 画面 {g.get('m')} が無い")
        if g.get("p") and g["p"] not in pid: E(f"{w}: 考え方 {g['p']} が無い")
        for d in g.get("d", []): (d in doms) or E(f"{w}: 領域 {d} が無い")
        if g.get("d"): pair(g.get("l"), w + ".l")
for g in P["stages"]:
    pair(g["t"], f"stage{g['id']}.t"); pair(g["exit"], f"stage{g['id']}.exit"); [bank(b, f"stage{g['id']}") for b in g["exitBank"]]
seen = set()
for s in P["steps"]:
    w = s["id"]
    if w in seen: E(f"{w}: 重複")
    seen.add(w)
    for k in ("t", "d", "ok"): pair(s[k], f"{w}.{k}")
    for a in s["ab"]: (a in ab) or E(f"{w}: 能力 {a} が無い")
    goto(s["go"], w); [goto(g, w) for g in s.get("also", [])]
    if s.get("bank"): bank(s["bank"], w)
for a in ab:
    n = sum(a in s["ab"] for s in P["steps"])
    if n < 2: E(f"能力 {a}: 歩みが {n} 件しか無い")
# 考え方
used = set()
if [x["id"] for x in A["principles"]] != [f"P{i}" for i in range(1, 11)]: E("考え方が P1〜P10 の順でない")
for x in A["principles"]:
    w = x["id"]
    for k in ("t", "one"): pair(x[k], f"{w}.{k}")
    [pair(y, f"{w}.shift") for y in x["shift"]]; len(x["shift"]) == 2 or E(f"{w}: shift は2つ")
    if x.get("say"): pair(x["say"], w + ".say")
    if x.get("fig") and x["fig"] not in figs: E(f"{w}: 図 {x['fig']} が無い")
    for i in x.get("inc", []): (i in incs) or E(f"{w}: 事例 {i} が無い")
    for f in x["facts"]:
        if f not in fid: E(f"{w}: 事実 {f} が無い")
        used.add(f)
    if len(x["facts"]) != len(set(x["facts"])): E(f"{w}: 事実が重複")
    if len(x["facts"]) < 5: E(f"{w}: 根拠が {len(x['facts'])} 件（5件以上）")
    for i, y in enumerate(x["why"]):
        pair(y["t"], f"{w}.why{i}")
        for f in y.get("f", []): (f in x["facts"]) or E(f"{w}.why{i}: {f} が facts に無い")
        # 本文の数字は、付けた事実の文にあること
        ref = " ".join(fid[f]["ja"] + fid[f]["date"] for f in y.get("f", []) if f in fid).replace(",", "")
        for n in re.findall(r"\d+(?:\.\d+)?", y["t"][0].replace(",", "")):
            if n not in {z.lstrip("0") or "0" for z in re.findall(r"\d+(?:\.\d+)?", ref)} | set(re.findall(r"\d+(?:\.\d+)?", ref)) and n not in ("1", "2", "3"): E(f"{w}.why{i}: 数字 {n} が根拠の事実に無い")
    for q, g in x["decide"]: pair(q, w + ".decide.q"); pair(g, w + ".decide.a")
    [pair(y, w + ".trap") for y in x["trap"]]
    if x.get("table"): [pair(c, w + ".table") for r in [x["table"]["head"]] + x["table"]["rows"] for c in r]
for f in F:
    if f["id"] not in used: E(f"事実 {f['id']} がどの考え方でも使われていない")
if err:
    print(f"[agentsec] {len(err)} 件の問題。何も書かずに止めます："); [print("  - " + e) for e in err]; sys.exit(1)
print(f"[agentsec] 検査 OK：考え方 {len(A['principles'])}・事実 {len(F)}・歩み {len(P['steps'])}・出典 {len({f['url'] for f in F})}")
if "--check" not in sys.argv:
    facts = {f["id"]: {k: f[k] for k in ("ja", "en", "url", "src", "date", "kind")} for f in F}  # 引用は画面に出さない
    dump = lambda o: json.dumps(o, ensure_ascii=False, separators=(",", ":"))
    s = ("// @@nova-part 20-techhub/219-AGENTSEC_DATA.jsx\n// 生成物：data/agentsec/build.py が path.json・principles.json・facts.json から書く。手で直さない。\n"
         f"const SECPATH = {dump(P)};\nconst AGENTSEC = {dump({'asof': A['asof'], 'principles': A['principles'], 'facts': facts})};\n")
    open(OUT, "w", encoding="utf-8").write(s); print("[agentsec] wrote", os.path.relpath(OUT, ROOT))
