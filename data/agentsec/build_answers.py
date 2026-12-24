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
import importlib.util, json, os, re, sys
from collections import Counter
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.abspath(os.path.join(HERE, "..", ".."))
PARTS = os.path.join(ROOT, "nova-app/src/parts/20-techhub"); OUT = os.path.join(PARTS, "219-TAXANS_DATA.jsx")
arg = lambda k: sys.argv[sys.argv.index(k) + 1] if k in sys.argv else None
F = arg("--file"); rd = lambda p: json.load(open(p, encoding="utf-8"))
A = rd(F or os.path.join(HERE, "answers.json")); G = rd(arg("--facts") or os.path.join(HERE, "tax_facts.json")) if (arg("--facts") or os.path.exists(os.path.join(HERE, "tax_facts.json"))) else []
spec = importlib.util.spec_from_file_location("cite_index", os.path.join(ROOT, ".claude/skills/govdojo-maintenance/scripts/cite_index.py")); ci = importlib.util.module_from_spec(spec); spec.loader.exec_module(ci)
REG = {r["id"]: r for r in ci.J("regs.json")}
IDX = {}
for p, t, s in ci.entries():
    x = {"t": t, "s": s}
    if p.startswith("reg:"): r = p.split(":")[1]; x["go"] = {"m": "regmap", "id": r}
    elif p.startswith("kit:"): x["go"] = {"m": "kit"}
    elif p.startswith("lc:"): x["go"] = {"m": "lowcode"}
    elif p.startswith("ind:"): x["go"] = {"m": "industry", "k": p.split(":")[1]}
    IDX[p] = x
for pre, L in (("as:", rd(os.path.join(HERE, "facts.json"))), ("tf:", G)):
    for f in L: IDX[pre + f["id"]] = {"t": [f["ja"], f["en"]], "s": [f["src"], f["src"]], "u": f["url"], "d": f["date"], **({"k2": 1} if f["kind"] == "secondary" else {})}
src = open(os.path.join(PARTS, "200-GOVDOJO_SCENARIOS.jsx"), encoding="utf-8").read(); Q = {}
for name in ("GTX_SEC", "GTX_GOV"):
    i = src.index(f"const {name} = ["); block = src[i:src.index("\n];", i)]
    for m in re.finditer(r'\{ id: "([SG]\d+)", t: \["([^"]+)"[\s\S]*?\n    q: \[([\s\S]*?)\]\],', block):
        for k, q in enumerate(re.findall(r'\["((?:[^"\\]|\\.)*)", "', m[3] + '"'), 1): Q[f"{m[1]}-{k}"] = q
JA = re.compile(r"[ぁ-んァ-ヶ一-龠]"); ng = []; E = ng.append
def ck(p, x, lo, hi):
    if not (isinstance(x, list) and len(x) == 2 and all(isinstance(v, str) and v.strip() for v in x)): E(f"{p}: [日本語, 英語] でない"); return
    if not lo <= len(x[0]) <= hi: E(f"{p}: {len(x[0])}字（{lo}〜{hi}字）")
    if JA.search(x[1]): E(f"{p}: 英語に日本語")
    for c in x[0]:
        try: c.encode("cp932")
        except UnicodeEncodeError: E(f"{p}: 使えない字 {c}")
    if re.search(r"(です|ます|ません|でした|ました)([。」]|$)", re.sub("「[^」]*」", "", x[0])): E(f"{p}: 敬体")
    if re.search(r"(が鍵となる|が重要である|が不可欠である|が求められる)。?$", x[0]): E(f"{p}: 締めの決まり文句")
if len(Q) != 77: E(f"問いの数 {len(Q)}（77 のはず。GTX_SEC・GTX_GOV の書き方が変わった）")
ids = [a.get("id") for a in A]
if len(set(ids)) != len(ids): E("同じ問いの答えが2つある")
for i in ids:
    if i not in Q: E(f"{i}: そんな問いは無い")
if not F:
    for i in Q:
        if i not in ids: E(f"{i}: 答えが無い｜{Q[i][:40]}")
used = Counter(); num = lambda s: {n.lstrip("0") or "0" for n in re.findall(r"\d+(?:\.\d+)?", s.replace(",", ""))}
for a in A:
    w = a["id"]
    ck(w + " a", a["a"], 45, 130)
    for k, lo, hi, n0, n1 in (("rule", 18, 80, 2, 4), ("trap", 18, 75, 1, 2), ("doc", 6, 45, 1, 3)):
        if not n0 <= len(a[k]) <= n1: E(f"{w}: {k} が {len(a[k])} 件（{n0}〜{n1}）")
        for x in a[k]: ck(f"{w} {k}", x, lo, hi)
    if not 1 <= len(a["cite"]) <= 4 or len(set(a["cite"])) != len(a["cite"]): E(f"{w}: 根拠は1〜4件（重複なし）")
    ref = ""
    for c in a["cite"]:
        if c not in IDX: E(f"{w}: 根拠 {c} が無い"); continue
        used[c] += 1; ref += " " + IDX[c]["t"][0] + " " + " ".join(IDX[c]["s"]) + " " + IDX[c].get("d", "")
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
if "--check" in sys.argv:
    if not os.path.exists(OUT) or open(OUT, encoding="utf-8").read() != out: print("[answers] 生成した部品が原稿と違う。build_answers.py を流し直す"); sys.exit(1)
else: open(OUT, "w", encoding="utf-8").write(out); print("[answers] wrote", os.path.relpath(OUT, ROOT))
