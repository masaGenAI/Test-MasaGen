"""TechHub「開発の基礎」の用語カードを検査して、アプリが読む JSON を作る。

usage（リポジトリのルートで）:
  python3 data/devbasics/build.py            検査して nova-app/src/data/devbasics.json を書く
  python3 data/devbasics/build.py --check    検査だけ（書かない）
  python3 data/devbasics/build.py --src DIR  別の置き場の s1〜s6.json を読む（壊した入力で止まるかの確認用。--check と併用）

入力：data/devbasics/s1.json〜s6.json（段ごとの用語カードの配列）と stages.json（段の名前と順番）。
カードの形：id, st, t, en, one, oneEn, ana, anaEn, nova, novaEn, arch, archEn, trip, tripEn, cmd, rel[], quiz[], see[], src[], check。
決まり：事実は公式の説明を開いて確かめたものだけ（src に開けた URL）。nova はリポジトリで確かめた場所だけ。
検査で1つでも問題があれば、何も書かずに終了コード 1 で止まる。
"""
import json, os, re, sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, "..", ".."))
OUT = os.path.join(ROOT, "nova-app/src/data/devbasics.json")
DEVQ = os.path.join(ROOT, "nova-app/src/parts/20-techhub/020-DEV_QUIZ.jsx")
args = sys.argv[1:]
SRC = os.path.abspath(args[args.index("--src") + 1]) if "--src" in args else HERE
CHECK = "--check" in args

LIMIT = {"one": 60, "ana": 90, "nova": 110, "arch": 130, "trip": 90}   # 全角の字数。1割までは許す
LIMIT_EN = {"oneEn": 140, "anaEn": 220, "novaEn": 260, "archEn": 300, "tripEn": 220}
SEE = {"itsec", "cloud", "gh900", "lexicon", "aidd"}
NEED = ["id", "st", "t", "en", "one", "oneEn", "ana", "anaEn", "nova", "novaEn", "arch", "archEn", "trip", "tripEn", "rel", "quiz", "see", "src", "check"]
errs, warns = [], []
def err(w, m): errs.append(f"{w}: {m}")

stages = json.load(open(os.path.join(HERE, "stages.json"), encoding="utf-8"))
quiz_keys = set(re.findall(r'"key":"(\w+)","label"', open(DEVQ, encoding="utf-8").read()))
if not quiz_keys: err("DEV_QUIZ", "分野キーを読めない")
cards = []
for st in stages:
    p = os.path.join(SRC, f"s{st['st']}.json")
    if not os.path.exists(p): err(p, "ファイルがない"); continue
    try: arr = json.load(open(p, encoding="utf-8"))
    except Exception as e: err(p, f"JSON として読めない（{e}）"); continue
    if not isinstance(arr, list): err(p, "配列でない"); continue
    got = [c.get("id") for c in arr]
    if got != st["ids"]: err(p, f"id の並びが stages.json と違う：{got}")
    cards += arr
ids = [c.get("id") for c in cards]
for i in set(ids):
    if ids.count(i) > 1: err(i, "id が重複")
idset = set(ids)
JP = re.compile(r"[\u3040-\u30ff\u4e00-\u9fff]")
for c in cards:
    w = f"{c.get('id')}"
    for k in NEED:
        if k not in c: err(w, f"{k} がない")
    for k in ("t", "en", "one", "oneEn", "ana", "anaEn", "arch", "archEn", "trip", "tripEn", "nova", "novaEn"):
        if not (isinstance(c.get(k), str) and c[k].strip()): err(w, f"{k} が空")
    for k, n in LIMIT.items():
        s = c.get(k) or ""
        if len(s) > n * 1.1: err(w, f"{k} が長い（{len(s)}字・上限 {n}）")
    for k, n in LIMIT_EN.items():
        s = c.get(k) or ""
        if len(s) > n: err(w, f"{k} が長い（{len(s)}字・上限 {n}）")
        if JP.search(s): err(w, f"{k} に日本語が混じっている")
    if c.get("check") != "page": err(w, "check は page（公式の説明を開いて確かめたもの）")
    src = c.get("src")
    if not (isinstance(src, list) and 1 <= len(src) <= 4 and all(isinstance(u, str) and re.match(r"^https://\S+$", u) for u in src)): err(w, "src は https の URL を1〜4個")
    rel = c.get("rel") or []
    if not (isinstance(rel, list) and 1 <= len(rel) <= 5): err(w, "rel は1〜5個")
    for r in rel:
        if r not in idset: err(w, f"rel の「{r}」が60語の中にない")
        if r == c.get("id"): err(w, "rel に自分自身")
    for q in c.get("quiz") or []:
        if q not in quiz_keys: err(w, f"quiz の「{q}」が開発・言語道場の分野にない")
    for s in c.get("see") or []:
        if s not in SEE: err(w, f"see の「{s}」は {sorted(SEE)} のどれか")
    if not isinstance(c.get("cmd", ""), str): err(w, "cmd は文字列")
    if re.search(r"(と考えられる|とも言える|と言えるでしょう)", " ".join(str(c.get(k, "")) for k in LIMIT)): err(w, "ぼかしの言い回しがある")
n = sum(len(s["ids"]) for s in stages)
if len(cards) != n: err("全体", f"カードが {len(cards)} 枚（stages.json では {n} 語）")
if errs:
    print(f"[devbasics] 検査で {len(errs)} 件の問題。何も書かずに止めます："); [print("  - " + e) for e in errs]; sys.exit(1)
out = {"asof": json.load(open(os.path.join(HERE, "meta.json"), encoding="utf-8"))["asof"],
       "stages": [{k: s[k] for k in ("st", "name", "nameEn", "sub", "subEn")} for s in stages],
       "terms": [{k: c[k] for k in NEED + ["cmd"] if k in c} for c in cards]}
print(f"[devbasics] 検査 OK：{len(stages)} 段・{len(cards)} 語・出典 {len({u for c in cards for u in c['src']})} 件")
if not CHECK:
    open(OUT, "w", encoding="utf-8").write(json.dumps(out, ensure_ascii=False, indent=1) + "\n")
    print(f"[devbasics] wrote {os.path.relpath(OUT, ROOT)}")
