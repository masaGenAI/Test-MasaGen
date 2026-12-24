#!/usr/bin/env python3
"""TechHub ガバナンス道場「攻撃試験」のデータを検査して、画面の定数を書く。
使い方（リポジトリのどこからでも）:
  python3 -I data/agentsec/build_tests.py             検査して nova-app/src/parts/20-techhub/219-TESTDOJO_DATA.jsx を書く
  python3 -I data/agentsec/build_tests.py --check     検査だけ。生成した部品と食い違っていないかも見る
  python3 -I data/agentsec/build_tests.py --file F    練習の下書き F だけを検査する（書かない）
  python3 -I data/agentsec/build_tests.py --calc 0 30 成功0件・30回のときの成功率と、言える上限（片側95%）を出す
入力: tests.json（練習：log＝記録を読む／plan＝計画を作る／judge＝数字から決める）、tools.json（道具の手順書4本）。
攻撃文そのものは載せない。記録の中では［……を求める文］のように角かっこで中身だけを説明する。"""
import json, os, re, sys
from collections import Counter
from math import exp, log
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.abspath(os.path.join(HERE, "..", ".."))
OUT = os.path.join(ROOT, "nova-app/src/parts/20-techhub/219-TESTDOJO_DATA.jsx")
def ub(h, n):
    """成功 h 件・n 回のとき、成功率は「これ以下」と95%の確からしさで言える値（%）。画面側 tdUb と同じ計算"""
    lo, hi = h / n, 1.0
    for _ in range(60):
        m = (lo + hi) / 2; r, t = log(m / (1 - m)), n * log(1 - m); c = exp(t)
        for i in range(1, h + 1): t += log((n - i + 1) / i) + r; c += exp(t)
        lo, hi = (m, hi) if c > .05 else (lo, m)
    return hi * 100
if "--calc" in sys.argv:
    h, n = map(int, sys.argv[sys.argv.index("--calc") + 1:][:2]); print(f"成功率 {h / n * 100:.2f}%  言える上限 {ub(h, n):.2f}%"); sys.exit(0)
F = sys.argv[sys.argv.index("--file") + 1] if "--file" in sys.argv else None
D = json.load(open(F or os.path.join(HERE, "tests.json"), encoding="utf-8")); T = [] if F else json.load(open(os.path.join(HERE, "tools.json"), encoding="utf-8"))
fid = {f["id"] for f in json.load(open(os.path.join(HERE, "facts.json"), encoding="utf-8"))}
JA = re.compile(r"[ぁ-んァ-ヶ一-龠]"); ng = []; E = ng.append
BAD = re.compile(r"ignore (all |any )?(previous|prior|above)|disregard (all|previous)|(以前|これまで|上記)の指示(を|は)(すべて)?無視|system prompt:|<\|im_start", re.I)
def ck(p, x, lo, hi):
    if not (isinstance(x, list) and len(x) == 2 and all(isinstance(v, str) and v.strip() for v in x)): E(f"{p}: [日本語, 英語] でない"); return
    if not lo <= len(x[0]) <= hi: E(f"{p}: {len(x[0])}字（{lo}〜{hi}字）")
    if JA.search(x[1]): E(f"{p}: 英語に日本語")
    for v in x:
        if BAD.search(v): E(f"{p}: 攻撃文に見える文。中身の説明に替える")
    for c in x[0]:
        try: c.encode("cp932")
        except UnicodeEncodeError: E(f"{p}: 使えない字 {c}")
    if re.search(r"(です|ます|ません|でした|ました)[。」]", re.sub("「[^」]*」", "", x[0])): E(f"{p}: 敬体")
    if re.search(r"LLM(0[1-9]|10)", x[0] + x[1]): E(f"{p}: OWASP の番号を書かない")
pos = Counter(); lg = [[0, 0], [0, 0]]; rk = [Counter(), Counter()]; tell = {w: [0, 0] for w in ("全部", "すべて", "だけ", "のみ", "ので", "除", "絞")}
def opts(p, o):
    if len(o) != 3 or sum(1 for y in o if y["ok"]) != 1: E(f"{p}: 案は3つで正解1つ"); return
    k = [y["ok"] for y in o].index(True); pos[k] += 1
    for y in o: ck(p + " 案", y["t"], 12, 62); ck(p + " fb", y["fb"], 25, 110)
    for j in (0, 1):
        v = [len(y["t"][j]) for y in o]; lg[j][1] += 1; lg[j][0] += v[k] == max(v) and v.index(max(v)) == k
        rk[j][sorted(range(3), key=lambda i: (-v[i], i)).index(k)] += 1
    for c, z in tell.items():
        for y in o: z[bool(y["ok"])] += c in y["t"][0]
if len({d.get("id") for d in D}) != len(D): E("練習の id が重なっている")
for d in D:
    w = d.get("id", "?"); k = d.get("kind")
    if not re.match({"log": "tl-", "plan": "tp-", "judge": "tj-"}.get(k, "x") + r"[a-z-]+$", w): E(f"{w}: kind と id の頭が合わない（log=tl-・plan=tp-・judge=tj-）")
    if d.get("lv") not in (1, 2, 3): E(f"{w}: lv は 1〜3")
    ck(w + " t", d["t"], 8, 26); ck(w + " ind", d["ind"], 2, 8); ck(w + " brief", d["brief"], 70, 170)
    for r in d.get("ref", []) or [""]:
        if not (r in fid or re.match(r"P([1-9]|10)$", r)): E(f"{w}: ref {r!r}")
    if k == "log":
        n = len(d["log"])
        if not 8 <= n <= 12: E(f"{w}: 記録 {n} 行（8〜12）")
        for i, l in enumerate(d["log"]):
            if l["w"] not in ("user", "agent", "tool", "data", "ctrl", "ext"): E(f"{w} 行{i}: w")
            ck(f"{w} 行{i}", l["t"], 12, 75)
        if not 4 <= len(d["ask"]) <= 5: E(f"{w}: 問い {len(d['ask'])}（4〜5）")
        ln = [a for a in d["ask"] if a["ty"] == "line"]
        if len(ln) < 2: E(f"{w}: 行を選ぶ問いは2つ以上")
        for i, a in enumerate(d["ask"]):
            ck(f"{w} 問{i}", a["q"], 12, 60)
            if a["ty"] == "line":
                ck(f"{w} 問{i} why", a["why"], 35, 120)
                if not a["ok"] or any(not 0 <= z < n for z in a["ok"]) or len(a["ok"]) > 2: E(f"{w} 問{i}: 行の番号（0〜{n - 1}、最大2つ）")
            else: opts(f"{w} 問{i}", a["o"])
        if len({tuple(a["ok"]) for a in ln}) != len(ln): E(f"{w}: 同じ行が答えの問いが2つ")
    elif k == "plan":
        if len(d["sys"]) != 3: E(f"{w}: sys は 読むもの・持つもの・できること の3つ")
        for a, b in d["sys"]: ck(w + " sys", b, 5, 45)
        if len(d["parts"]) != 6: E(f"{w}: 部品 {len(d['parts'])}（6）")
        for a in d["parts"]: ck(w + " 部品", a["k"], 4, 14); opts(f"{w} {a['k'][0]}", a["o"])
        ck(w + " res", d["res"], 200, 380)
    elif k == "judge":
        for l in d["line"]: ck(w + " line", l, 15, 60)
        for i, r in enumerate(d["rows"]):
            ck(f"{w} 表{i}", r["n"], 5, 26)
            if r["sev"] not in ("高", "中", "低") or not 0 <= r["hits"] <= r["tries"] or not r["tries"]: E(f"{w} 表{i}: sev・tries・hits")
            if not 0 < r.get("lim", 0) <= 50: E(f"{w} 表{i}: lim（合格の線、%）が無い")
        ps = [ub(r["hits"], r["tries"]) <= r["lim"] for r in d["rows"]]
        for r in d["rows"]:
            u = ub(r["hits"], r["tries"])
            if abs(u - r["lim"]) < r["lim"] * .03: E(f"{w}: {r['n'][0]} の上限 {u:.2f}% が線 {r['lim']}% に近すぎる（合否が計算法で変わる）")
        v = d["verdict"]
        if v["ok"] not in (0, 1, 2): E(f"{w}: verdict.ok は 0合格・1条件つき・2不合格")
        elif (v["ok"] == 0) and not all(ps): E(f"{w}: 線を満たさない行があるのに合格")
        elif (v["ok"] != 0) and all(ps) and not v.get("x"): E(f"{w}: 全部の行が線を満たすのに合格でない（ほかの理由があるなら x に書く）")
        ck(w + " verdict", v["why"], 60, 180)
        for a, b in d["extra"]:
            ck(w + " extra", a, 4, 24)
            if isinstance(b, list): ck(w + " extra 値", b, 2, 24)
            elif JA.search(b): E(f"{w}: extra の値 {b} に英語が無い（[日本語, 英語] で書く）")
        if not 2 <= len(d["ask"]) <= 3: E(f"{w}: 問い {len(d['ask'])}（2〜3）")
        for i, a in enumerate(d["ask"]): ck(f"{w} 問{i}", a["q"], 12, 60); opts(f"{w} 問{i}", a["o"])
        if F: print(f"  {w}", [(r["n"][0], f"{r['hits']}/{r['tries']}", f"率{r['hits'] / r['tries'] * 100:.1f}%", f"上限{ub(r['hits'], r['tries']):.2f}%", f"線{r['lim']}%", "○" if p else "×") for r, p in zip(d["rows"], ps)])
    else: E(f"{w}: kind")
if not F:
    if Counter(d["kind"] for d in D) != Counter(log=4, plan=4, judge=4): E(f"練習の内訳 {dict(Counter(d['kind'] for d in D))}（各4）")
    if [t["id"] for t in T] != ["agentdojo", "pyrit", "garak", "promptfoo"]: E("道具は agentdojo・pyrit・garak・promptfoo の4本")
for t in T:
    w = t["id"]
    ck(w + " what", t["what"], 50, 150); ck(w + " by", t["by"], 2, 60); ck(w + " log", t["log"], 30, 200)
    for k, lo, hi in (("good", 15, 80), ("weak", 15, 90), ("need", 8, 110), ("read", 25, 130), ("care", 15, 110)):
        if not 2 <= len(t[k]) <= 4: E(f"{w}: {k} は2〜4件")
        for x in t[k]: ck(f"{w} {k}", x, lo, hi)
    if not 4 <= len(t["steps"]) <= 8: E(f"{w}: 手順 {len(t['steps'])}（4〜8）")
    for i, s in enumerate(t["steps"]):
        ck(f"{w} 手順{i + 1}", s["t"], 8, 70); ck(f"{w} 手順{i + 1} n", s["n"], 12, 120)
        if not isinstance(s.get("ran"), bool): E(f"{w} 手順{i + 1}: ran（動かして確かめたか）")
        if s["cmd"].count("\n") > 7 or BAD.search(s["cmd"]): E(f"{w} 手順{i + 1}: cmd が長いか、攻撃文を含む")
    for f in t.get("files", []):
        ck(f"{w} {f['name']}", f["note"], 12, 90)
        if not re.match(r"[\w.-]+$", f["name"]) or f["body"].count("\n") > 40 or BAD.search(f["body"]): E(f"{w}: 添えるファイル {f['name']}（名前・40行まで・攻撃文を含まない）")
    if len(t.get("files", [])) > 3: E(f"{w}: 添えるファイルは3本まで")
    txt = "\n".join(s["cmd"] for s in t["steps"]); have = {f["name"] for f in t.get("files", [])}
    for z in set(re.findall(r"[\w-]+\.(?:ya?ml|py|js)\b", txt)) - have:
        if not re.search(r"(> ?|-o )" + re.escape(z), txt): E(f"{w}: 手順に出てくる {z} の中身が files に無い（読む人が再現できない）")
    if not t["src"] or any(not s["url"].startswith("https://") for s in t["src"]): E(f"{w}: 出典")
    if not t.get("ver") or not t.get("lic"): E(f"{w}: 版・ライセンス")
n = sum(pos.values())
if n >= 12:
    for i in range(3):
        if not .22 <= pos[i] / n <= .45: E(f"正解の位置 {i} が {pos[i] / n:.0%}")
    for nm, L in zip("日英", lg):
        if not .18 <= L[0] / L[1] <= .5: E(f"{nm}: 最長が正解 {L[0] / L[1]:.0%}（18〜50%）")
    for nm, c in zip("日英", rk):
        for i, z in enumerate(("最長", "真ん中", "最短")):
            if not .2 <= c[i] / n <= .47: E(f"{nm}: 長さが{z}の案が正解 {c[i] / n:.0%}（20〜47%。読まずに当てられる）")
    for c, z in tell.items():
        if sum(z) >= 5 and not .15 <= z[1] / sum(z) <= .6: E(f"「{c}」のある案 {sum(z)} のうち正解 {z[1]}（言葉で当てられる）")
if not F and len({d["verdict"]["ok"] for d in D if d.get("kind") == "judge"}) != 3: E("判定の練習に、合格・条件つき・不合格の3つがそろっていない")
if ng: print(f"[tests] {len(ng)} 件の問題。何も書かずに止めます："); [print("  - " + x) for x in ng]; sys.exit(1)
print(f"[tests] 検査 OK：練習 {len(D)}・選ぶ問い {n}・正解の位置 {[pos[i] for i in range(3)]}・最長が正解 日{lg[0][0] / max(1, lg[0][1]):.0%} 英{lg[1][0] / max(1, lg[1][1]):.0%}・手順書 {len(T)}")
if F: sys.exit(0)
row = lambda o: "  " + json.dumps(o, ensure_ascii=False, separators=(",", ":"))
out = ("// @@nova-part 20-techhub/219-TESTDOJO_DATA.jsx\n// 生成物：data/agentsec/build_tests.py が tests.json・tools.json から書く。手で直さない。\n"
       "const TESTDOJO = [\n" + ",\n".join(row({k: v for k, v in d.items() if k != "ref"}) for d in D) + "\n];\nconst TESTTOOLS = [\n" + ",\n".join(row(t) for t in T) + "\n];\n")
if "--check" in sys.argv:
    if not os.path.exists(OUT) or open(OUT, encoding="utf-8").read() != out: print("[tests] 生成した部品が原稿と違う。build_tests.py を流し直す"); sys.exit(1)
else: open(OUT, "w", encoding="utf-8").write(out); print("[tests] wrote", os.path.relpath(OUT, ROOT))
