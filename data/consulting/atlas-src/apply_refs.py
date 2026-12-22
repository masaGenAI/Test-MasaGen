"""Consulting Hub の図解・用語集の出典を検査して nova-app/src/data/cons-refs.json を書く。

原稿：data/consulting/atlas-src/refs_diagrams.json・refs_glossary.json（画面の名前 → {atlas?|who?,src?,own?,basis?}）。
  atlas がある項目は sources.json（体系図）の src と、ATLAS_JA の by・y を「提唱」として流用する。
usage（リポジトリのルートで）: python3 data/consulting/atlas-src/apply_refs.py [--check] [--src DIR]
  検査：名前が図解・用語集にある、atlas の id が体系図にある、src は t と https の u、own には basis。
  図解・用語集の全件に原稿があること。問題があれば何も書かずに止める。
"""
import json, os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__))
SRC = sys.argv[sys.argv.index("--src") + 1] if "--src" in sys.argv else HERE
ROOT = os.path.abspath(os.path.join(HERE, "..", "..", ".."))
P = os.path.join(ROOT, "nova-app/src/parts/30-consulting/030-ATLAS_JA.jsx")
OUT = os.path.join(ROOT, "nova-app/src/data/cons-refs.json")
L = open(P, encoding="utf-8").read().split("\n")
i0 = L.index("const DIAGRAMS = ["); dg = []
for l in L[i0 + 1:]:
    if l.startswith("];"): break
    m = re.search(r'tj: "([^"]+)"', l)
    if m: dg.append(m.group(1))
g0 = L.index("const GLOSSARY = ["); gl = []
for l in L[g0 + 1:]:
    if l.startswith("];"): break
    gl += [m.group(1) for m in re.finditer(r't: "((?:[^"\\]|\\.)+)", e: "', l)]
A = json.loads([l for l in L if l.startswith("const ATLAS_JA = {")][0].split("= ", 1)[1].rstrip(";"))
AI = {x["id"]: x for x in A["items"]}
S = json.load(open(os.path.join(HERE, "sources.json"), encoding="utf-8"))
RD = json.load(open(os.path.join(SRC, "refs_diagrams.json"), encoding="utf-8"))
RG = json.load(open(os.path.join(SRC, "refs_glossary.json"), encoding="utf-8"))
bad = []
def chk(kind, names, R):
    out = {}
    for n in names:
        if n not in R: bad.append(f"{kind}: 「{n}」の原稿が無い"); continue
    for n, v in R.items():
        if n not in names: bad.append(f"{kind}: 「{n}」は画面に無い名前"); continue
        if v.get("atlas"):
            a = v["atlas"]
            if a not in AI: bad.append(f"{kind}: 「{n}」の atlas {a} が体系図に無い"); continue
            it = AI[a]; y = it.get("y") if it.get("y") and it.get("y") != "—" and not re.search(r"\d", it["by"]) else ""
            out[n] = {"atlas": a, "who": it["by"] + ((f"・{y}" if "（" in y else f"（{y}）") if y else ""), "src": S.get(a, {}).get("src", [])}
            continue
        src = v.get("src", [])
        if not all(isinstance(s.get("u"), str) and s["u"].startswith("https://") and s.get("t") for s in src): bad.append(f"{kind}: 「{n}」の src の形（t と https の u）")
        if v.get("own") and not v.get("basis"): bad.append(f"{kind}: 「{n}」は own なのに basis が無い")
        o = {k: v[k] for k in ("who", "src", "own", "basis") if v.get(k)}
        out[n] = o
    return out
OD = chk("図解", dg, RD); OG = chk("用語集", gl, RG)
if bad:
    print(f"[refs] 検査で {len(bad)} 件の問題。何も書かずに止めます："); print("\n".join("  - " + b for b in bad[:60])); sys.exit(1)
n = lambda O: sum(1 for v in O.values() if v.get("src"))
print(f"[refs] 検査 OK：図解 {len(OD)}（出典つき {n(OD)}）・用語集 {len(OG)}（出典つき {n(OG)}）")
if "--check" in sys.argv: sys.exit(0)
json.dump({"dg": OD, "gl": OG}, open(OUT, "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
print("[refs] wrote", os.path.relpath(OUT, ROOT))
