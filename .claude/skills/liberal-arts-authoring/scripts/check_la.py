"""Liberal Arts Hub のデータを検査する。差し込みの前（作業フォルダ）と後（liberal-arts.html 全体）の両方に使う。

usage (リポジトリのルートで):
  python3 -I .claude/skills/liberal-arts-authoring/scripts/check_la.py            # liberal-arts.html 全体
  python3 -I .claude/skills/liberal-arts-authoring/scripts/check_la.py --quotes   # 名言コレクション（liberal-arts-quotes.js）も
見るもの：
  - 入門（intro）：本文・流れ・見取り図・言葉・ここから読む の数と長さ、名前が実在するか
  - 人物の why（なぜ重要か）・path（生涯の節目：生没年の範囲内・年の重複なし）、項目の why（背景と意義）・cmp（似たものとの違い）
  - 図解（figs・入門の maps）：種類が描けるもの、必要な項目がそろっているか
  - 新しく足した人物・項目：必須の項目、id と名前の重複、地域・時代、雑学（f・q・a・w3つ）の形
  - 文字：簡体字（cp932 で表せない漢字）・キリル文字・水増し表現（と考えられる・とも言える・なお、）
終了コード：問題が1件でもあれば1。
"""
import json, re, sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from la_data import load, QUOTES

FIG_REQ = {"pyramid": ["levels"], "flow": ["steps"], "cycle": ["steps"], "venn": ["sets"], "tree": ["root"],
           "axes": ["x", "y", "curves"], "matrix": ["x", "y", "xs", "ys", "cells"], "layers": ["layers"], "rings": ["rings"],
           "bars": ["items"], "table": ["cols", "rows"], "timeline": ["events"], "numline": ["min", "max", "marks"],
           "stars": ["points"], "flower": ["shape"], "garden": ["items"], "drink": ["items"], "sky": ["items"], "icon": ["items"]}
EXPLAIN = {"pyramid", "flow", "cycle", "venn", "tree", "axes", "matrix", "layers", "rings", "bars", "table", "timeline", "numline"}
PAD = [re.compile(x) for x in ["と考えられる", "(?<!ちら)とも言える", "なお、", "言うまでもなく", "ではないだろうか"]]
OK_CHARS = set("杮嬴")  # cp932 に無いが正しい日本語の字（杮落とし、嬴政＝秦の始皇帝・『キングダム』）
bad = []


def chars(where, s):
    for ch in s:
        if "Ѐ" <= ch <= "ԯ": bad.append(f"{where}: キリル文字 {ch}"); return
        if "一" <= ch <= "鿿" and ch not in OK_CHARS:
            try: ch.encode("cp932")
            except UnicodeEncodeError: bad.append(f"{where}: cp932 で表せない字（簡体字など） {ch}"); return
    for p in PAD:
        m = p.search(s)
        if m: bad.append(f"{where}: 水増し表現「{m.group(0)}」"); return


def walk_text(where, o):
    if isinstance(o, str): chars(where, o)
    elif isinstance(o, list): [walk_text(where, x) for x in o]
    elif isinstance(o, dict): [walk_text(where, v) for v in o.values()]


def L(s): return len(s or "")


def need(c, msg):
    if not c: bad.append(msg)


def fig(where, f):
    t = f.get("type")
    if t not in FIG_REQ: bad.append(f"{where}: 描けない図の種類 {t}"); return
    for k in FIG_REQ[t]:
        need(f.get(k) not in (None, "", []), f"{where}: 図「{f.get('title', '')}」({t}) に {k} が無い")
    need(L(f.get("title")) <= 30, f"{where}: 図の題が長い（30字まで）")
    # 描画関数（fgLab）は文字列か {l: …} しか読まない。{t: …} などで書くとラベルが空のまま描かれる
    def lab_ok(o): return (isinstance(o, str) and o.strip()) or (isinstance(o, dict) and isinstance(o.get("l"), str) and o["l"].strip())
    for k in ("levels", "steps", "sets", "layers", "rings"):
        if isinstance(f.get(k), list):
            need(all(lab_ok(o) for o in f[k]), f"{where}: 図「{f.get('title', '')}」の {k} に文字列か l の無い要素がある（ラベルが空で描かれる）")
    if t == "tree" and isinstance(f.get("root"), dict):
        def walk(n): return lab_ok(n) and all(walk(c) for c in n.get("children") or [])
        need(walk(f["root"]), f"{where}: 図「{f.get('title', '')}」の木に l の無い節がある")
    for k, req in (("events", ("y", "l")), ("items", ("l", "v")), ("marks", ("v", "l"))):
        if t in ("timeline", "bars", "numline") and isinstance(f.get(k), list):
            need(all(isinstance(o, dict) and all(o.get(r) not in (None, "") for r in req) for o in f[k]), f"{where}: 図「{f.get('title', '')}」の {k} に {'/'.join(req)} の無い要素がある")
    if t == "matrix" and isinstance(f.get("cells"), list):
        need(all(isinstance(c, dict) and c.get("t") for c in f["cells"]), f"{where}: 図「{f.get('title', '')}」の cells に t の無い要素がある")
    if t == "timeline":
        ys = [e.get("y") for e in f.get("events", [])]
        need(all(isinstance(y, int) for y in ys), f"{where}: 年表の年が整数でない")


def main():
    path = sys.argv[sys.argv.index("--html") + 1] if "--html" in sys.argv else None
    only = sys.argv[sys.argv.index("--only") + 1].split(",") if "--only" in sys.argv else None
    D = load(path) if path else load()
    if only:
        D["data"] = {k: v for k, v in D["data"].items() if k in only}
        D["intro"] = {k: v for k, v in (D.get("intro") or {}).items() if k in only}
    doms = {d["id"]: d for d in D["domains"]}
    eras = D.get("eras", {})
    ntriv = 0
    for did, M in D["data"].items():
        P, I = M.get("people", []), M.get("items", [])
        names = set()
        for kind, arr in (("人物", P), ("項目", I)):
            ids = set()
            for e in arr:
                w = f"{did}/{e.get('id')}"
                need(e.get("id") and e["id"] not in ids, f"{w}: id が空か重複"); ids.add(e.get("id"))
                need(e.get("name") and e["name"] not in names, f"{w}: 名前が空か、同じ領域で重複（{e.get('name')}）"); names.add(e.get("name"))
                need(e.get("region") in ("海外", "日本"), f"{w}: 地域が 海外／日本 でない")
                need(L(e.get("tagline")) >= 8, f"{w}: tagline が短い")
                for t in e.get("trivia", []):
                    ntriv += 1
                    need(t.get("f") and t.get("q") and t.get("a") and len(t.get("w", [])) == 3, f"{w}: 雑学の形（f・q・a・w3つ）")
                    need(t.get("a") not in t.get("w", []), f"{w}: 雑学の正解が誤答と同じ")
                for f in e.get("figs", []): fig(w, f)
                if "why" in e: need(90 <= L(e["why"]) <= 260, f"{w}: why が {L(e['why'])}字（90〜260）")
                if kind == "人物":
                    need(isinstance(e.get("born"), int), f"{w}: born が整数でない")
                    if "path" in e:
                        ps = e["path"]; ys = [x.get("y") for x in ps]
                        need(3 <= len(ps) <= 7, f"{w}: path が {len(ps)}個（3〜7）")
                        need(all(isinstance(y, int) for y in ys) and len(set(ys)) == len(ys), f"{w}: path の年が整数でないか重複")
                        # 没年が無い人（存命、または古代で没年不詳）は、生年から110年までを生涯とみなす（死後の出来事を生涯の節目に入れない）
                        hi = e.get("died") or min(2026, e["born"] + 110)
                        need(all(isinstance(y, int) and e["born"] <= y <= hi for y in ys), f"{w}: path の年が生没年（{e['born']}〜{hi}）の外")
                        need(all(1 <= L(x.get("t")) <= 26 for x in ps), f"{w}: path の t は26字まで")
                else:
                    if "cmp" in e:
                        need(1 <= len(e["cmp"]) <= 3, f"{w}: cmp が {len(e['cmp'])}個（1〜3）")
                        need(all(L(c.get("t")) <= 26 and 25 <= L(c.get("n")) <= 150 for c in e["cmp"]), f"{w}: cmp の t（26字まで）・n（25〜150字）")
                walk_text(w, {k: v for k, v in e.items() if k not in ("look",)})
    for did, I in (D.get("intro") or {}).items():
        w = f"intro/{did}"
        need(did in doms, f"{w}: 領域が無い")
        need(250 <= L(I.get("lead")) <= 650, f"{w}: lead が {L(I.get('lead'))}字（250〜650）")
        need(4 <= len(I.get("stages", [])) <= 6, f"{w}: stages は4〜6")
        need(all(L(s.get("t")) <= 22 and 25 <= L(s.get("n")) <= 140 for s in I.get("stages", [])), f"{w}: stages の t（22字まで）・n（25〜140字）")
        need(1 <= len(I.get("maps", [])) <= 3, f"{w}: maps は1〜3")
        for f in I.get("maps", []): fig(w, f); need(f.get("type") in EXPLAIN, f"{w}: 見取り図に説明の図でない種類 {f.get('type')}")
        need(8 <= len(I.get("keys", [])) <= 12, f"{w}: keys は8〜12")
        need(all(L(k.get("t")) <= 20 and 10 <= L(k.get("n")) <= 70 for k in I.get("keys", [])), f"{w}: keys の t（20字まで）・n（10〜70字）")
        M = D["data"].get(did, {}); nm = {e["name"] for e in M.get("people", []) + M.get("items", [])}
        st = I.get("start", [])
        need(3 <= len(st) <= 6 and all(n in nm for n in st), f"{w}: start は3〜6個で、領域にある名前（無い名前: {[n for n in st if n not in nm]}）")
        walk_text(w, I)
    if "--quotes" in sys.argv and os.path.exists(QUOTES):
        s = open(QUOTES, encoding="utf-8").read()
        Q = json.loads(s[s.index("=") + 1:].strip().rstrip(";"))
        THEMES = set(Q["themes"])
        seen = set()
        for q in Q["quotes"]:
            w = f"quotes/{q.get('q', '')[:12]}"
            need(q.get("kind") in ("sports", "anime", "business"), f"{w}: kind（sports・anime・business）")
            need(q.get("field") and q.get("role"), f"{w}: field・role が要る")
            need(all(isinstance(x, dict) and x.get("ch") and x.get("t") and str(x.get("url", "https://")).startswith("https://") for x in q.get("src") or []), f"{w}: src は ch・t と https の url")
            need(q.get("theme") in THEMES, f"{w}: theme が一覧に無い")
            need(q.get("speaker") and q.get("q") and q.get("src"), f"{w}: speaker・q・src が要る")
            k = (q.get("q"), q.get("speaker")); need(k not in seen, f"{w}: 重複"); seen.add(k)
            walk_text(w, q)
    print(f"検査：領域 {len(D['data'])}・人物 {sum(len(M.get('people', [])) for M in D['data'].values())}・項目 {sum(len(M.get('items', [])) for M in D['data'].values())}・雑学 {ntriv}・入門 {len(D.get('intro') or {})}")
    if bad:
        print("\n".join(bad[:200])); print(f"問題 {len(bad)}件"); return 1
    print("問題 0件"); return 0


if __name__ == "__main__":
    sys.exit(main())
