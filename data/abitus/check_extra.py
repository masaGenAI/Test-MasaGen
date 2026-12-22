"""CISA／AAIA に足す記述式・シナリオ・ケース・ツリー（日英）の検査。usage: python3 check_extra.py <W> <仕事名>"""
import json, os, re, sys, collections
W, job = sys.argv[1], sys.argv[2]
facts = {f["id"] for f in json.load(open(os.path.join(W, "facts.json"), encoding="utf-8"))}
doms = [d["id"] for d in json.load(open(os.path.join(W, "guide.json"), encoding="utf-8"))["domains"]]
plan = json.load(open(os.path.join(W, "plan.json"), encoding="utf-8"))[job]
data = json.load(open(os.path.join(W, "out", job + ".json"), encoding="utf-8"))
JA = re.compile(r"[\u3040-\u30ff\u3400-\u9fff]")
PAD = ["と考えられる", "とも言える", "と言えるだろう", "なお、なお"]
err, warn = [], []
def ja(w, s, lo, hi):
    if not isinstance(s, str) or not s.strip(): err.append(f"{w}: 日本語が空"); return
    if not (lo <= len(s) <= hi): err.append(f"{w}: {len(s)}字（{lo}〜{hi}）")
    try: s.encode("cp932")
    except UnicodeEncodeError as e:
        if "\u4e00" <= s[e.start] <= "\u9fff": err.append(f"{w}: 簡体字のおそれ「{s[e.start]}」")
    if re.search(r"[\u0400-\u052F]", s): err.append(f"{w}: キリル文字")
    for p in PAD:
        if p in s: err.append(f"{w}: 水増し「{p}」")
def en(w, s):
    if not isinstance(s, str) or not s.strip(): err.append(f"{w}: 英語が空")
    elif JA.search(s): err.append(f"{w}: 英語にかな・漢字")
def refs(w, x):
    fs = x.get("f") or []
    if not fs: err.append(f"{w}: f（根拠カード）が無い")
    for f in fs:
        if f not in facts: err.append(f"{w}: カード {f} が無い")
def qa(w, x, qlo, qhi):
    if x.get("d") not in doms: err.append(f"{w}: 分野 {x.get('d')}")
    ja(w + ".q", x.get("q"), qlo, qhi); ja(w + ".a", x.get("a"), 30, 160); ja(w + ".e", x.get("e"), 50, 240)
    for k in ("qEn", "aEn", "eEn"): en(f"{w}.{k}", x.get(k))
    refs(w, x)
if job.startswith("written"):
    cnt = collections.Counter(x.get("d") for x in data); seen = set(); starts = collections.Counter()
    for i, x in enumerate(data):
        w = f"[{i}]"; qa(w, x, 25, 130)
        key = (x.get("d"), str(x.get("k")))
        if key in seen: err.append(f"{w}: 番号 {key} が重複")
        seen.add(key); starts[(x.get("q") or "")[:6]] += 1
    for d, n in plan.items():
        if cnt.get(d, 0) != n: err.append(f"{d}: {cnt.get(d,0)} 件（{n} 件にする）")
    top = starts.most_common(1)
    if top and data and top[0][1] > len(data) * 0.12: err.append(f"同じ書き出し「{top[0][0]}」が {top[0][1]} 件")
    qs = collections.Counter(x.get("q") for x in data)
    if any(v > 1 for v in qs.values()): err.append("同じ設問がある")
else:
    sc, cs, tr = data.get("scen", []), data.get("cases", []), data.get("trees", [])
    if len(sc) != plan["scen"]: err.append(f"scen {len(sc)} 件（{plan['scen']}）")
    for i, x in enumerate(sc):
        qa(f"scen[{i}]", x, 60, 230)
        if not str(x.get("q", "")).startswith("【シナリオ】"): err.append(f"scen[{i}]: 設問は【シナリオ】で始める")
    if len(cs) != plan["cases"]: err.append(f"cases {len(cs)} 件（{plan['cases']}）")
    def bi(w, o, lst=False):
        if not isinstance(o, dict) or "ja" not in o or "en" not in o: err.append(f"{w}: {{ja, en}} が要る"); return
        if lst:
            if not isinstance(o["ja"], list) or len(o["ja"]) != len(o["en"]): err.append(f"{w}: 日英の数が違う")
            else:
                for j, v in enumerate(o["en"]):
                    if isinstance(v, list): [en(f"{w}.en[{j}][{k}]", c) for k, c in enumerate(v)]
                    else: en(f"{w}.en[{j}]", v)
        else: en(w + ".en", o["en"])
    pos = collections.Counter()
    for i, c in enumerate(cs):
        w = f"cases[{i}]"; bi(w + ".title", c.get("title")); bi(w + ".body", c.get("body"), True)
        if not (4 <= len(c.get("body", {}).get("ja", [])) <= 6): err.append(f"{w}: 本文は4〜6段落")
        for t, tb in enumerate(c.get("tables", [])):
            bi(f"{w}.tables[{t}].title", tb.get("title")); bi(f"{w}.tables[{t}].headers", tb.get("headers"), True); bi(f"{w}.tables[{t}].rows", tb.get("rows"), True)
        qs = c.get("questions", [])
        if not (5 <= len(qs) <= 6): err.append(f"{w}: 問いは5〜6問")
        for q in qs:
            ww = f"{w} 問{q.get('n')}"; bi(ww + ".q", q.get("q"))
            op = q.get("options", [])
            if len(op) != 4 or sum(1 for o in op if o.get("ok")) != 1: err.append(f"{ww}: 4択で正解1つ")
            for j, o in enumerate(op):
                bi(f"{ww}.options[{j}].label", o.get("label")); bi(f"{ww}.options[{j}].exp", o.get("exp"))
                if o.get("ok"): pos[j] += 1
    if cs and max(pos.values() or [0]) > 0.5 * sum(pos.values()): err.append(f"ケースの正解の位置が偏っている {dict(pos)}")
    if not (plan["trees"][0] <= len(tr) <= plan["trees"][1]): err.append(f"trees {len(tr)} 本（{plan['trees']}）")
    def node(w, n):
        if not n.get("label") or not n.get("labelEn"): err.append(f"{w}: label・labelEn")
        else: en(w + ".labelEn", n["labelEn"])
        if n.get("note") and not n.get("noteEn"): err.append(f"{w}: noteEn")
        for j, ch in enumerate(n.get("children") or []): node(f"{w}.{j}", ch)
    for i, t in enumerate(tr):
        if t.get("d") not in doms: err.append(f"trees[{i}]: 分野")
        en(f"trees[{i}].titleEn", t.get("titleEn")); node(f"trees[{i}].tree", t.get("tree") or {})
print(f"[{job}] " + (f"NG: エラー {len(err)} 件" if err else "OK: エラー 0 件"))
for e in err[:40]: print("  ✗", e)
sys.exit(1 if err else 0)
