#!/usr/bin/env python3
"""TechHub ガバナンス道場「インシデント事例 › 毎月の分解」のデータを検査して、画面の定数を書く。月に1件ずつ足す。
使い方（リポジトリのどこからでも）:
  python3 -I data/agentsec/build_breakdowns.py                    検査して nova-app/src/parts/20-techhub/219-BREAKDOWN_DATA.jsx を書く
  python3 -I data/agentsec/build_breakdowns.py --check            検査だけ。生成した部品と食い違っていないかも見る
  python3 -I data/agentsec/build_breakdowns.py --file F           下書き F（配列）だけを検査する（事例がまだ無くても、INC で渡せば通る）
  python3 -I data/agentsec/build_breakdowns.py --file F --inc I   事例の下書き I（GOVDOJO_INCIDENTS と同じ形の配列）も検査する
  python3 -I data/agentsec/build_breakdowns.py --due 2027-01-01   その日の時点で、まだ無い月を出す（前の月までが対象）
入力: breakdowns.json（m＝月、inc＝事例の id、why、flow＝段と止め方、best＝最も早く安く止められた段、ask＝自社への問い、act＝来週までにできること）。
事実（何が起きたか・出典）は 200-GOVDOJO_SCENARIOS.jsx の GOVDOJO_INCIDENTS が正本で、ここには書かない。作り方は docs/govdojo-incidents-refresh.md。"""
import json, os, re, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from evidence import HERE, PARTS, checker, rd, write
arg = lambda k: sys.argv[sys.argv.index(k) + 1] if k in sys.argv else None
F, I = arg("--file"), arg("--inc"); B = rd(F or os.path.join(HERE, "breakdowns.json")); NEW = rd(I) if I else []
if arg("--due"):
    y, m = map(int, arg("--due").split("-")[:2]); have = {b["m"] for b in B}; first = min(have); out = []
    while True:
        y, m = (y, m - 1) if m > 1 else (y - 1, 12); k = f"{y}-{m:02d}"
        if k < first: break
        if k not in have: out.append(k)
    print("まだ無い月：" + "、".join(sorted(out)) if out else "そろっている（前の月まで）"); sys.exit(0)
ng = []; E = ng.append; ck = checker(E)
src = open(os.path.join(PARTS, "200-GOVDOJO_SCENARIOS.jsx"), encoding="utf-8").read(); i = src.index("const GOVDOJO_INCIDENTS = ["); src = src[i:src.index("\n];", i)]
date = dict(re.findall(r'^\s*\{"id": "([^"]+)", "date": "([^"]+)"', src, re.M)) | {x["id"]: x["date"] for x in NEW}
HOW = re.compile(r"ignore (all |any )?(previous|prior)|(以前|これまで|上記)の指示(を|は)(すべて)?無視|<script|curl .*\|\s*(sh|bash)|rm -rf", re.I)
if len({b["m"] for b in B}) != len(B) or len({b["inc"] for b in B}) != len(B): E("同じ月か、同じ事例が2つある")
if [b["m"] for b in B] != sorted(b["m"] for b in B): E("月の古い順に並べる")
for b in B:
    w = b.get("m", "?")
    if not re.match(r"20\d\d-(0[1-9]|1[0-2])$", w): E(f"{w}: 月の形（YYYY-MM）")
    if b["inc"] not in date: E(f"{w}: 事例 {b['inc']} が GOVDOJO_INCIDENTS に無い")
    ck(w + " why", b["why"], 30, 100)
    if not 4 <= len(b["flow"]) <= 7: E(f"{w}: 段 {len(b['flow'])}（4〜7）")
    for n, s in enumerate(b["flow"]):
        ck(f"{w} 段{n + 1}", s["s"], 12, 50); ck(f"{w} 段{n + 1} 止め方", s["stop"], 20, 90)
        if not re.match(r"P([1-9]|10)$", s["p"]): E(f"{w} 段{n + 1}: p {s['p']}")
        if not isinstance(s["can"], bool): E(f"{w} 段{n + 1}: can は true か false")
    if not isinstance(b["best"], int) or not 0 <= b["best"] < len(b["flow"]) or not b["flow"][b["best"]]["can"]: E(f"{w}: best は、止められた段（can: true）の番号")
    ck(w + " bestWhy", b["bestWhy"], 40, 130)
    if not 4 <= len(b["ask"]) <= 5: E(f"{w}: 問い {len(b['ask'])}（4〜5）")
    for n, a in enumerate(b["ask"]): ck(f"{w} 問い{n + 1}", a["q"], 18, 70); ck(f"{w} 問い{n + 1} ok", a["ok"], 20, 90)
    if not 2 <= len(b["act"]) <= 3: E(f"{w}: act {len(b['act'])}（2〜3）")
    for a in b["act"]: ck(w + " act", a, 15, 70)
    if HOW.search(json.dumps(b, ensure_ascii=False)): E(f"{w}: そのまま使える攻撃の文やコマンドに見える所がある")
CAT = ("inject", "agent", "supply", "abuse", "exposure", "content")
for x in NEW:
    w = x["id"]
    if not re.match(r"[a-z0-9-]+$", w) or not re.match(r"20\d\d-\d\d$", x["date"]) or x["cat"] not in CAT: E(f"{w}: id・date・cat")
    ck(w + " org", x["org"], 2, 60); ck(w + " t", x["t"], 8, 32); ck(w + " what", x["what"], 60, 270); ck(w + " lesson", x["lesson"], 25, 110)
    if not 3 <= len(x["chain"]) <= 5: E(f"{w}: chain {len(x['chain'])}（3〜5）")
    for c in x["chain"]: ck(w + " chain", c, 6, 28)
    for k in ("tech", "proc", "gov"): ck(f"{w} cause.{k}", x["cause"][k], 25, 150); ck(f"{w} fix.{k}", x["fix"][k], 20, 170)
    ck(w + " fix.vendor", x["fix"]["vendor"], 15, 170)
    if len(x["src"]) < 2 or any(not s["url"].startswith("https://") for s in x["src"]): E(f"{w}: 出典は2つ以上")
    if any(not re.match(r"(LLM|ASI)(0[1-9]|10)$", m) for m in x["map"]): E(f"{w}: map {x['map']}")
    if HOW.search(json.dumps(x, ensure_ascii=False)): E(f"{w}: そのまま使える攻撃の文やコマンドに見える所がある")
if ng: print(f"[breakdowns] {len(ng)} 件の問題。何も書かずに止めます："); [print("  - " + x) for x in ng]; sys.exit(1)
print(f"[breakdowns] 検査 OK：{len(B)} 件（{B[0]['m']}〜{B[-1]['m']}）" + (f"・事例の下書き {len(NEW)}" if NEW else ""))
if F: sys.exit(0)
out = ("// @@nova-part 20-techhub/219-BREAKDOWN_DATA.jsx\n// 生成物：data/agentsec/build_breakdowns.py が breakdowns.json から書く。手で直さない。\n"
       "const GOVBREAK = [\n" + ",\n".join("  " + json.dumps(b, ensure_ascii=False, separators=(",", ":")) for b in B) + "\n];\n")
sys.exit(write("219-BREAKDOWN_DATA.jsx", out, "--check" in sys.argv, "breakdowns"))
