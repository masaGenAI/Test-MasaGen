"""答え（build_answers.py）・成果物（build_works.py）・事故分解（build_breakdowns.py）が共通で使う、根拠の索引と文の検査。
根拠の指し先: reg:・kit:・lc:・ind:（.claude/skills/govdojo-maintenance/scripts/cite_index.py と同じ）、
as:<facts.json の id>、tf:<tax_facts.json の id>、wf:<work_facts.json の id>。"""
import importlib.util, json, os, re
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.abspath(os.path.join(HERE, "..", ".."))
PARTS = os.path.join(ROOT, "nova-app/src/parts/20-techhub")
JA = re.compile(r"[ぁ-んァ-ヶ一-龠]")
rd = lambda p: json.load(open(p, encoding="utf-8"))
here = lambda n: os.path.join(HERE, n)
def index(tax=None, work=None):
    """指し先 → {t:[日,英], s:[出典の日,英], u:URL, d:日付, go:道場の行き先}。tax・work は下書きの事実に差し替えるとき"""
    spec = importlib.util.spec_from_file_location("cite_index", os.path.join(ROOT, ".claude/skills/govdojo-maintenance/scripts/cite_index.py")); ci = importlib.util.module_from_spec(spec); spec.loader.exec_module(ci)
    X = {}
    for p, t, s in ci.entries():
        x = {"t": t, "s": s}; k = p.split(":")
        if k[0] == "reg": x["go"] = {"m": "regmap", "id": k[1]}
        elif k[0] == "kit": x["go"] = {"m": "kit"}
        elif k[0] == "lc": x["go"] = {"m": "lowcode"}
        elif k[0] == "ind": x["go"] = {"m": "industry", "k": k[1]}
        X[p] = x
    get = lambda v, n: v if v is not None else (rd(here(n)) if os.path.exists(here(n)) else [])
    for pre, L in (("as:", rd(here("facts.json"))), ("tf:", get(tax, "tax_facts.json")), ("wf:", get(work, "work_facts.json"))):
        for f in L: X[pre + f["id"]] = {"t": [f["ja"], f["en"]], "s": [f["src"], f["src"]], "u": f["url"], "d": f["date"], **({"k2": 1} if f["kind"] == "secondary" else {})}
    return X
def checker(E):
    """E（問題を足す関数）に知らせる、[日本語, 英語] の1文の検査"""
    def ck(p, x, lo, hi, polite=False):
        if not (isinstance(x, list) and len(x) == 2 and all(isinstance(v, str) and v.strip() for v in x)): E(f"{p}: [日本語, 英語] でない"); return
        if not lo <= len(x[0]) <= hi: E(f"{p}: {len(x[0])}字（{lo}〜{hi}字）")
        if JA.search(x[1]): E(f"{p}: 英語に日本語")
        for c in x[0]:
            try: c.encode("cp932")
            except UnicodeEncodeError: E(f"{p}: 使えない字 {c}")
        if not polite and re.search(r"(です|ます|ません|でした|ました)([。」\n]|$)", re.sub("「[^」]*」", "", x[0])): E(f"{p}: 敬体")
        if re.search(r"(が鍵となる|が重要である|が不可欠である|が求められる)。?$", x[0]): E(f"{p}: 締めの決まり文句")
    return ck
num = lambda s: {n.lstrip("0") or "0" for n in re.findall(r"\d+(?:\.\d+)?", s.replace(",", ""))}
reftext = lambda X, cs: " ".join(X[c]["t"][0] + " " + " ".join(X[c]["s"]) + " " + X[c].get("d", "") for c in cs if c in X)
def write(name, out, check, tag):
    """生成した部品を書く。check なら、原稿と食い違っていないかだけを見て、違えば 1 を返す"""
    p = os.path.join(PARTS, name)
    if check:
        if not os.path.exists(p) or open(p, encoding="utf-8").read() != out: print(f"[{tag}] 生成した部品が原稿と違う。流し直す"); return 1
    else: open(p, "w", encoding="utf-8").write(out); print(f"[{tag}] wrote", os.path.relpath(p, ROOT))
    return 0
