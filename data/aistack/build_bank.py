"""quiz_src.py の原稿から AISTACK_BANK を組み立てる。

- 正解位置は 0〜3 に均等に散らす（同じ位置が 1/4×1.5 を超えない）。
- 「最長を選ぶ（同点は先頭）」で正解を引かない並びにする。正解が同点最長なら、同じ長さの誤答を必ず前に置く。
- 正解が単独で最長の問題はエラーとして一覧にする（原稿を直す）。
出力: out/aistack-bank.json（check-batch 用）, out/AISTACK_BANK.js（部品に貼る定数）, 標準出力に統計。
"""
import json, os, sys, unicodedata
sys.path.insert(0, os.path.dirname(__file__))
from quiz_src import QS
from sources import SOURCES

L = lambda s: len(s)  # JS の [...str].length と同じ（BMP 外の字は使っていない）
HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, "out")
os.makedirs(OUT, exist_ok=True)

bad = []
for i, q in enumerate(QS):
    for s in q["src"]:
        if s not in SOURCES:
            bad.append(f"[{i}] unknown source {s}")
    a = L(q["A"][0]); ws = [L(w[0]) for w in q["W"]]
    if a > max(ws):
        bad.append(f"[{i}] {q['d']} answer uniquely longest: A={a} W={ws} :: {q['q'][:40]}")
if bad:
    print("\n".join(bad)); sys.exit(1)

counts = [0, 0, 0, 0]
rows = []
for i, q in enumerate(QS):
    a_len = L(q["A"][0])
    ws = list(q["W"])
    mx = max(L(w[0]) for w in ws)
    tie = a_len == mx
    allowed = [1, 2, 3] if tie else [0, 1, 2, 3]
    pos = min(allowed, key=lambda p: (counts[p], (p - i) % 4))
    counts[pos] += 1
    if tie:  # 同じ長さの誤答を先頭へ
        k = next(j for j, w in enumerate(ws) if L(w[0]) == mx)
        ws.insert(0, ws.pop(k))
    o = [w[0] for w in ws]; oEn = [w[1] for w in ws]
    o.insert(pos, q["A"][0]); oEn.insert(pos, q["A"][1])
    rows.append(dict(d=q["d"], q=q["q"], qEn=q["qEn"], o=o, oEn=oEn, a=pos, e=q["e"], eEn=q["eEn"], src=q["src"]))

# 再現検査: 最長を選ぶ（同点は先頭）
hit = share = 0
hit_en = share_en = 0
for r in rows:
    Ls = [L(x) for x in r["o"]]; mx = max(Ls)
    if Ls[r["a"]] == mx:
        share += 1
        if Ls.index(mx) == r["a"]:
            hit += 1
    Le = [L(x) for x in r["oEn"]]; me = max(Le)
    if Le[r["a"]] == me:
        share_en += 1
        if Le.index(me) == r["a"]:
            hit_en += 1
n = len(rows)
print(f"items {n}  pos {counts}  JA share {share/n:.0%} hit {hit/n:.0%}  |  EN share {share_en/n:.0%} hit {hit_en/n:.0%}")
json.dump(rows, open(os.path.join(OUT, "aistack-bank.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)

def js(v):
    return json.dumps(v, ensure_ascii=False)
lines = ["const AISTACK_BANK = ["]
for r in rows:
    lines.append("  " + js(r) + ",")
lines[-1] = lines[-1].rstrip(",")
lines.append("];")
open(os.path.join(OUT, "AISTACK_BANK.js"), "w", encoding="utf-8").write("\n".join(lines) + "\n")
