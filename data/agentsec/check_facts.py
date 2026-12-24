#!/usr/bin/env python3
"""TechHub「エージェント・セキュリティ」の事実カードを検査する。
使い方:
  python3 -I data/agentsec/check_facts.py <facts.json> --text <本文テキストの置き場>   引用が保存した本文にあるかまで見る
  python3 -I data/agentsec/check_facts.py data/agentsec/facts.json                     形だけを見る（引用の照合なし。tax_facts.json も同じ）
カード: {"id","p":"P1〜P10","ja","en","quote","url","src","date","kind":"primary|secondary","file"}
  file は --text の置き場にある、取得した本文のファイル名（差し込んだあとの facts.json には残さない）。
問題が1件でもあれば終了コード 1。"""
import json, os, re, sys, unicodedata
args = [a for a in sys.argv[1:] if not a.startswith("--")]
path = args[0]
tdir = None
if "--text" in sys.argv:
    tdir = sys.argv[sys.argv.index("--text") + 1]; path = [a for a in args if a != tdir][0]
F = json.load(open(path, encoding="utf-8"))
def norm(s):
    s = unicodedata.normalize("NFKC", s).lower()
    s = re.sub(r"[\u2018\u2019\u201c\u201d'\"`*_#]", "", s)
    s = re.sub(r"[\u2010-\u2015\u2212-]", "", s)
    return re.sub(r"\s+", "", s)
err, seen, cache = [], set(), {}
JA = re.compile(r"[ぁ-んァ-ヶ一-龠]")
for i, f in enumerate(F):
    t = f.get("id") or f"#{i}"
    tax = str(f.get("id") or "").startswith(("TS-", "TG-", "WK-"))  # 論点体系の答え・成果物の事実（tax_facts.json・work_facts.json）。考え方の番号 p は無くてよい
    for k in (("id",) if tax else ("id", "p")) + ("ja", "en", "quote", "url", "src", "date", "kind"):
        if not str(f.get(k) or "").strip(): err.append(f"{t}: {k} が空")
    if f.get("id") in seen: err.append(f"{t}: id が重複")
    seen.add(f.get("id"))
    if not tax and not re.fullmatch(r"P([1-9]|10)", f.get("p") or ""): err.append(f"{t}: p が P1〜P10 でない")
    if f.get("kind") not in ("primary", "secondary"): err.append(f"{t}: kind が primary/secondary でない")
    if not re.match(r"https://", f.get("url") or ""): err.append(f"{t}: url が https でない")
    if JA.search(f.get("en") or ""): err.append(f"{t}: en に日本語")
    if not JA.search(f.get("ja") or ""): err.append(f"{t}: ja に日本語が無い")
    if len(f.get("quote") or "") < 20: err.append(f"{t}: quote が短い")
    if len(f.get("quote") or "") > 600: err.append(f"{t}: quote が長い（600字まで）")
    # 主張の数字は引用にもあること（年月日は date・src でもよい）
    qn = set(re.findall(r"\d+(?:\.\d+)?", (f.get("quote") or "").replace(",", ""))) | set(re.findall(r"\d+", (f.get("date") or "") + (f.get("src") or "") + (f.get("url") or ""))) | set(re.findall(r"\d+\.\d+", f.get("src") or ""))
    # 英語の月名・数の単語は数字として扱う（2 December → 12、twelve → 12）
    MON = "january february march april may june july august september october november december".split()
    WORD = {w: str(i) for i, w in enumerate("zero one two three four five six seven eight nine ten eleven twelve".split())}
    for w in re.findall(r"[a-z]+", (f.get("quote") or "").lower()):
        if w in MON: qn.add(str(MON.index(w) + 1))
        if w in WORD: qn.add(WORD[w])
    for m in re.findall(r"(\d+(?:\.\d+)?) million", f.get("quote") or ""): qn.add(f"{float(m) * 100:g}")  # 1.8 million → 180万
    for n in re.findall(r"\d+(?:\.\d+)?", (f.get("ja") or "").replace(",", "")):
        if n not in qn and n.lstrip("0") not in {x.lstrip("0") for x in qn}: err.append(f"{t}: ja の数字 {n} が引用・日付・出典名に無い")
    if tdir:
        p = os.path.join(tdir, f.get("file") or "?")
        if not os.path.isfile(p): err.append(f"{t}: file が無い {f.get('file')}"); continue
        if p not in cache: cache[p] = norm(open(p, encoding="utf-8", errors="replace").read())
        if norm(f["quote"]) not in cache[p]: err.append(f"{t}: 引用が本文に無い｜{f['quote'][:60]}")
from collections import Counter
print(f"事実 {len(F)} 件", dict(sorted(Counter(f.get("p") or "" for f in F).items(), key=lambda x: int(x[0][1:]) if x[0] else 0)))
print("PROBLEMS", len(err)); [print(" -", e) for e in err]
sys.exit(1 if err else 0)
