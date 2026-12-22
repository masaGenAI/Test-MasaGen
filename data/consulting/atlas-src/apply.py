"""Consulting Hub「体系図」の各項目に、原典（src）・根拠の強さ（g・gn）・提唱者と年の訂正（by・y）を差し込む。

原稿：data/consulting/atlas-src/sources.json（id → {src:[{t,u}], g, gn, by, y}）。出典のページを開いて確かめたものだけ。
usage（リポジトリのルートで）: python3 data/consulting/atlas-src/apply.py [--check] [--src DIR]
  検査：id が体系図にある、g が S〜D、src の u は https、t がある、gn は 15〜120字。問題があれば何も書かずに止める。
  030-ATLAS_JA.jsx の ATLAS_JA（日本語）には src・g・gn・by・y を、ATLAS_EN（英語）には g だけを入れる（原典は画面が日本語版から引く）。何度流しても同じ結果。
"""
import json, os, re, sys
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "..", ".."))
P = os.path.join(ROOT, "nova-app/src/parts/30-consulting/030-ATLAS_JA.jsx")
SRC = sys.argv[sys.argv.index("--src") + 1] if "--src" in sys.argv else os.path.dirname(os.path.abspath(__file__))
S = json.load(open(os.path.join(SRC, "sources.json"), encoding="utf-8"))
lines = open(P, encoding="utf-8").read().split("\n")
def find(name):
    for i, l in enumerate(lines):
        if l.startswith(f"const {name} = {{"): return i
    raise SystemExit(f"{name} が見つからない")
def parse(i):
    l = lines[i]; body = l[l.index("{"):l.rstrip().rstrip(";").rindex("}") + 1]
    return json.loads(body), l[:l.index("{")], l[l.rstrip().rstrip(";").rindex("}") + 1:]
ij, ie = find("ATLAS_JA"), find("ATLAS_EN")
J, jp, js = parse(ij); E, ep, es = parse(ie)
ids = {x["id"] for x in J["items"]}
bad = []
for k, v in S.items():
    if k not in ids: bad.append(f"{k}: 体系図に無い id")
    if v.get("g") not in ("S", "A", "B", "C", "D"): bad.append(f"{k}: g が S〜D でない")
    for s in v.get("src", []):
        if not (isinstance(s.get("u"), str) and s["u"].startswith("https://") and s.get("t")): bad.append(f"{k}: src の形（t と https の u）")
    if v.get("gn") and not (15 <= len(v["gn"]) <= 120): bad.append(f"{k}: gn が {len(v['gn'])}字（15〜120）")
if bad:
    print(f"[atlas-src] 検査で {len(bad)} 件の問題。何も書かずに止めます："); print("\n".join("  - " + b for b in bad[:60])); sys.exit(1)
nsrc = sum(1 for v in S.values() if v.get("src"))
print(f"[atlas-src] 検査 OK：{len(S)} 項目（原典つき {nsrc}）")
if "--check" in sys.argv: sys.exit(0)
for it in J["items"]:
    v = S.get(it["id"])
    if not v: continue
    if v.get("src"): it["src"] = v["src"]
    it["g"] = v["g"]
    if v.get("gn"): it["gn"] = v["gn"]
    if v.get("by"): it["by"] = v["by"]
    if v.get("y"): it["y"] = v["y"]
# 英語版は日英の形の検査（キーの一致・日本語の混入）があるので g だけ入れる。原典は画面が日本語版から引く
for it in E["items"]:
    v = S.get(it["id"])
    if not v: continue
    it.pop("src", None)
    it["g"] = v["g"]
lines[ij] = jp + json.dumps(J, ensure_ascii=False) + js
lines[ie] = ep + json.dumps(E, ensure_ascii=False) + es
open(P, "w", encoding="utf-8").write("\n".join(lines))
print("[atlas-src] 030-ATLAS_JA.jsx に差し込んだ")
