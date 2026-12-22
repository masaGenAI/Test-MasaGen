"""Linguistics Hub「豆知識」の出典の部品を作る。
usage: python3 -I data/linguistics-trivia/build.py [--check]
- sources.json（項目ごとの出典と確かめた結果）を検査し、nova-app/src/parts/80-linguistics/035-TRIVIA_SRC.jsx を書く。
- 止める条件：今の豆知識に無い key/slot、status の誤り、verified なのに出典が無い、出典の URL・題名・引用の欠け、
  unverified なのに出典がある、同じ項目の重複。
"""
import json, os, re, subprocess, sys
ROOT = os.getcwd(); HERE = os.path.join(ROOT, "data/linguistics-trivia")
PART = os.path.join(ROOT, "nova-app/src/parts/80-linguistics/040-FIELD_OVERVIEW.jsx")
OUT = os.path.join(ROOT, "nova-app/src/parts/80-linguistics/035-TRIVIA_SRC.jsx")
if not os.path.isdir(HERE): sys.exit("ERROR: リポジトリのルートで実行する")
js = r'''const fs=require("fs");const L=fs.readFileSync(process.argv[1],"utf8").split("\n");
let i=L.findIndex(l=>l.startsWith("const TRIVIA_DATA ="));let j=i+1;while(!L[j].startsWith("};"))j++;
const TD=eval("("+L.slice(i,j+1).join("\n").replace(/^const TRIVIA_DATA =/,"").replace(/;\s*$/,"")+")");
const k=L.findIndex(l=>l.startsWith("const TRIVIA_MORE = "));const TM=JSON.parse(L[k].replace(/^const TRIVIA_MORE = /,"").replace(/;\s*$/,""));
const out={};for(const key of Object.keys(TD)){out[key]=["m"].concat((TM[key]||[]).map((_,n)=>"x"+n));}
console.log(JSON.stringify(out));'''
slots = json.loads(subprocess.run(["node", "-e", js, PART], capture_output=True, text=True, check=True).stdout)
src = json.load(open(os.path.join(HERE, "sources.json"), encoding="utf-8"))
meta = src.get("checked"); items = src.get("items", [])
errs, seen = [], set()
if not meta or not re.fullmatch(r"\d{4}-\d{2}-\d{2}", meta): errs.append("checked（確かめた日）が無い")
for x in items:
    w = f"{x.get('key')}#{x.get('slot')}"
    if x.get("slot") not in slots.get(x.get("key"), []): errs.append(f"{w}: 今の豆知識に無い")
    if w in seen: errs.append(f"{w}: 重複")
    seen.add(w)
    st = x.get("status")
    if st not in ("verified", "unverified"): errs.append(f"{w}: status は verified / unverified（corrected は直してから verified にする）")
    s = x.get("src") or []
    if st == "verified" and not s: errs.append(f"{w}: verified なのに出典が無い")
    if st == "verified" and not x.get("quote"): errs.append(f"{w}: 出典本文の引用が無い")
    if st == "unverified" and s: errs.append(f"{w}: unverified なのに出典がある")
    for y in s:
        u = str(y.get("url", ""))
        if not (u.startswith("https://") or (u.startswith("http://") and y.get("http_only"))):
            errs.append(f"{w}: URL は https（https を出していないサイトだけ http_only: true で http を許す）")
        if not y.get("title"): errs.append(f"{w}: 出典の題名が無い")
if errs:
    print("\n".join("NG  " + e for e in errs)); print(f"検査: 不合格 {len(errs)} 件"); sys.exit(1)
total = sum(len(v) for v in slots.values()); ver = [x for x in items if x["status"] == "verified"]
print(f"検査: 合格（豆知識 {total} 件のうち、出典つき {len(ver)} 件・未確認 {total - len(ver)} 件）")
if "--check" in sys.argv: sys.exit(0)
data = {}
for x in ver:
    d = data.setdefault(x["key"], {"m": [], "x": []}); s = [{"title": y["title"], "url": y["url"]} for y in x["src"]]
    if x["slot"] == "m": d["m"] = s
    else:
        n = int(x["slot"][1:]); d["x"] += [[]] * (n + 1 - len(d["x"])); d["x"][n] = s
open(OUT, "w", encoding="utf-8").write(f'''// @@nova-part 80-linguistics/035-TRIVIA_SRC.jsx

// ===== 豆知識の出典（Linguistics Hub）=====
// 生成物：python3 -I data/linguistics-trivia/build.py が data/linguistics-trivia/sources.json から作る。ここを手で直さない。
// 各出典はページを開いて、豆知識の事実（年・人名・数）を本文で確かめたもの（確認日 {meta}）。確かめられなかった豆知識には出典を付けていない。
const TRIVIA_SRC = {json.dumps(data, ensure_ascii=False)};
''')
print("書き出し:", os.path.relpath(OUT, ROOT))
