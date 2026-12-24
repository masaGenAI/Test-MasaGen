#!/usr/bin/env python3
"""TechHub ガバナンス道場「論点体系」の77の問いの答えを検査して、画面の定数を書く。
使い方（リポジトリのどこからでも）:
  python3 -I data/agentsec/build_answers.py             検査して nova-app/src/parts/20-techhub/219-TAXANS_DATA.jsx を書く
  python3 -I data/agentsec/build_answers.py --check     検査だけ。生成した部品と食い違っていないかも見る
  python3 -I data/agentsec/build_answers.py --file F [--facts G]   下書き F だけを検査する（G は足りない事実の下書き。書かない）
  … --view V                                            問い・答え・指した根拠の本文を1つにまとめた V を書く（検算する人に渡す）
入力: answers.json（結論・判断の目安・よくある失敗・残す文書・根拠の指し先）、tax_facts.json（この画面のために確かめた事実。引用つき）。
根拠の指し先: reg:・kit:・lc:・ind:（.claude/skills/govdojo-maintenance/scripts/cite_index.py と同じ）、as:<facts.json の id>、tf:<tax_facts.json の id>。
問いの本文は 200-GOVDOJO_SCENARIOS.jsx の GTX_SEC・GTX_GOV が正本。id は「論点の id-何番目か」（例 S3-2）。"""
import json, os, re, sys
from collections import Counter
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))  # -I で動かすので、同じ場所の evidence.py を読めるようにする
from evidence import HERE, PARTS, checker, index, num, rd, reftext, write
arg = lambda k: sys.argv[sys.argv.index(k) + 1] if k in sys.argv else None
F = arg("--file"); A = rd(F or os.path.join(HERE, "answers.json")); G = rd(arg("--facts") or os.path.join(HERE, "tax_facts.json")); IDX = index(tax=G)
src = open(os.path.join(PARTS, "200-GOVDOJO_SCENARIOS.jsx"), encoding="utf-8").read(); Q = {}
for name in ("GTX_SEC", "GTX_GOV"):
    i = src.index(f"const {name} = ["); block = src[i:src.index("\n];", i)]
    for m in re.finditer(r'\{ id: "([SG]\d+)", t: \["([^"]+)"[\s\S]*?\n    q: \[([\s\S]*?)\]\],', block):
        for k, q in enumerate(re.findall(r'\["((?:[^"\\]|\\.)*)", "', m[3] + '"'), 1): Q[f"{m[1]}-{k}"] = q
ng = []; E = ng.append; ck = checker(E)
if len(Q) != 77: E(f"問いの数 {len(Q)}（77 のはず。GTX_SEC・GTX_GOV の書き方が変わった）")
ids = [a.get("id") for a in A]
if len(set(ids)) != len(ids): E("同じ問いの答えが2つある")
for i in ids:
    if i not in Q: E(f"{i}: そんな問いは無い")
if not F:
    for i in Q:
        if i not in ids: E(f"{i}: 答えが無い｜{Q[i][:40]}")
used = Counter()
for a in A:
    w = a["id"]
    ck(w + " a", a["a"], 45, 130)
    for k, lo, hi, n0, n1 in (("rule", 18, 80, 2, 4), ("trap", 18, 75, 1, 2), ("doc", 6, 45, 1, 3)):
        if not n0 <= len(a[k]) <= n1: E(f"{w}: {k} が {len(a[k])} 件（{n0}〜{n1}）")
        for x in a[k]: ck(f"{w} {k}", x, lo, hi)
    if not 1 <= len(a["cite"]) <= 4 or len(set(a["cite"])) != len(a["cite"]): E(f"{w}: 根拠は1〜4件（重複なし）")
    for c in a["cite"]:
        if c not in IDX: E(f"{w}: 根拠 {c} が無い")
        else: used[c] += 1
    ref = reftext(IDX, a["cite"])
    # 答えの中の数字は、指した根拠にあること（1〜5 の小さい数は数え上げとして許す。それ以外の目安は own に書く）
    own = set(map(str, a.get("own", [])))
    for x in [a["a"]] + a["rule"] + a["trap"]:
        for n in num(x[0]):
            if n not in num(ref) and n not in own and n not in {"0", "1", "2", "3", "4", "5"}: E(f"{w}: 数字 {n} が根拠に無い（この道場の目安なら own に入れる）｜{x[0][:36]}")
for f in G:
    if not F and "tf:" + f["id"] not in used: E(f"事実 {f['id']} がどの答えからも指されていない")
if ng: print(f"[answers] {len(ng)} 件の問題。何も書かずに止めます："); [print("  - " + x) for x in ng]; sys.exit(1)
kinds = Counter(c.split(":")[0] for c in used.elements()); print(f"[answers] 検査 OK：答え {len(A)}・根拠の指し先 {sum(used.values())}（{dict(kinds)}）・確かめた事実 {len(G)}")
if arg("--view"): json.dump([{**a, "question": Q[a["id"]], "ev": {c: {"text": IDX[c]["t"], "from": IDX[c]["s"], "date": IDX[c].get("d", "")} for c in a["cite"]}} for a in A], open(arg("--view"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
if F: sys.exit(0)
C = {c: IDX[c] for c in sorted(used)}
V = {a["id"]: {k: a[k] for k in ("a", "rule", "trap", "doc", "cite")} | ({"own": 1} if a.get("own") else {}) for a in A}
dump = lambda o: json.dumps(o, ensure_ascii=False, separators=(",", ":"))
out = ("// @@nova-part 20-techhub/219-TAXANS_DATA.jsx\n// 生成物：data/agentsec/build_answers.py が answers.json・tax_facts.json と検証済みの根拠から書く。手で直さない。\n"
       "const TAXANS = {\n" + ",\n".join(f'  "{k}":{dump(V[k])}' for k in Q) + "\n};\nconst TAXCITE = " + dump(C) + ";\n")
sys.exit(write("219-TAXANS_DATA.jsx", out, "--check" in sys.argv, "answers"))
