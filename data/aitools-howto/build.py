#!/usr/bin/env python3
"""TechHub「AIツール活用方法」のデータを検査して、画面の部品 218-HOWTO_DATA.jsx を書く。
使い方（リポジトリのどこからでも）:
  python3 -I data/aitools-howto/build.py                    検査して書く
  python3 -I data/aitools-howto/build.py --check            検査だけ。生成した部品と食い違っていないかも見る
  python3 -I data/aitools-howto/build.py --tools F [--src S]  ツールの下書き F（配列）だけを検査する。S（元の一覧）を渡すと、元の項目が1つも落ちていないかも見る
  python3 -I data/aitools-howto/build.py --part 名前 F       picks・prompts・video の下書き F だけを検査する
入力:
  tools.json    ツールごと（g＝組、n＝名前、mk＝提供者、use＝使いどころ、start＝始め方、cases＝活用例の動画と秒、tips、cautions、checks＝公開情報との照合）
                checks の ok：page＝出典のページを開いて文と合うことを確かめた、no＝開けないか、合わない。確かめた日は meta.json の asof
  videos.json   動画（題名・発信者・公開日・実務論点マップの記事番号）
  picks.json    目的から選ぶ表（first＝第一候補、alt＝補助。どちらも tools の id か [日, 英] の名前）
  prompts.json  頼み方の型
  video.json    動画生成AI（種類・比較・単価・費用の計算・副業・ルール・出典）
事実は、動画の要点（発信者の説明）と、開いて確かめた公開情報に分けて書く。発信者の説明を、確かめた事実のように書かない。"""
import json, os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.abspath(os.path.join(HERE, "..", ".."))
OUT = os.path.join(ROOT, "nova-app/src/parts/20-techhub/218-HOWTO_DATA.jsx")
rd = lambda p: json.load(open(p, encoding="utf-8"))
A = sys.argv[1:]; ng = []; E = ng.append
GROUPS = ["office", "build", "always", "voice", "visual", "motion", "local"]
BAD = re.compile(r"[\u0400-\u052f]")
def ck(w, x, lo, hi, en_hi=0):
    """[日, 英] の組。日本語は lo〜hi 字、英語は空でなく、長くなりすぎない"""
    if not (isinstance(x, list) and len(x) == 2 and all(isinstance(v, str) and v.strip() for v in x)): return E(f"{w}: [日本語, 英語] でない｜{str(x)[:50]}")
    ja, en = x
    if not lo <= len(ja) <= hi: E(f"{w}: 日本語 {len(ja)} 字（{lo}〜{hi}）｜{ja[:40]}")
    if len(en) > (en_hi or max(60, hi * 4)): E(f"{w}: 英語が長い（{len(en)}）｜{en[:40]}")
    if re.search(r"[ぁ-んァ-ヴ一-龥]", en): E(f"{w}: 英語に日本語が残っている｜{en[:60]}")
    if BAD.search(ja + en): E(f"{w}: キリル文字")
    for c in ja:
        try: c.encode("cp932")
        except UnicodeEncodeError:
            if c not in "—–•é€£²·️☐〔〕": E(f"{w}: 使わない字 {c}｜{ja[:40]}")
    nj, ne = (sorted(set(re.findall(r"\d+(?:\.\d+)?", v.replace(",", "")))) for v in (ja, en))
    nj = [n for n in nj if n != "1"]  # 「1日」→ a day のように、英語では数字にしないのが自然
    if set(nj) - set(ne) and not re.search(r"[万億]|月", ja): E(f"{w}: 日本語の数字 {sorted(set(nj) - set(ne))} が英語に無い｜{ja[:40]}")
def url(w, u):
    if not isinstance(u, str) or not re.match(r"https://[^\s]+$", u): E(f"{w}: URL {str(u)[:60]}")
def tools(T, V):
    if len({t["id"] for t in T}) != len(T): E("tools: id が重なっている")
    for t in T:
        w = t["id"]
        if t["g"] not in GROUPS: E(f"{w}: 組 {t['g']}")
        ck(w + " n", t["n"], 3, 32); ck(w + " use", t["use"], 10, 46); ck(w + " start", t["start"], 8, 70)
        if not t["mk"]: E(f"{w}: mk が無い")
        if not t["cases"]: E(f"{w}: 活用例が無い")
        for i, c in enumerate(t["cases"]):
            ck(f"{w} 活用例{i + 1}", c["t"], 3, 34)
            if c["v"] not in V: E(f"{w} 活用例{i + 1}: 動画 {c['v']} が videos に無い")
            if not isinstance(c["s"], int) or c["s"] < 0: E(f"{w} 活用例{i + 1}: 秒 {c['s']}")
        if len({(c["v"], c["s"]) for c in t["cases"]}) != len(t["cases"]): E(f"{w}: 同じ動画の同じ時刻が2つある")
        for f in ("tips", "cautions"):
            for i, x in enumerate(t[f]): ck(f"{w} {f}{i + 1}", x["t"], 8, 80)
        for i, x in enumerate(t["checks"]):
            ck(f"{w} 照合{i + 1}", x["t"], 8, 110); url(f"{w} 照合{i + 1}", x["u"])
            if x.get("ok") not in ("page", "no"): E(f"{w} 照合{i + 1}: ok は page か no")
def picks(P, ids):
    names = {g["id"] for g in P["groups"]}
    for g in P["groups"]: ck("picks 組 " + g["id"], g["t"], 3, 20)
    for i, r in enumerate(P["rows"]):
        w = f"picks {i + 1}"; ck(w, r["need"], 5, 32)
        if r["g"] not in names: E(f"{w}: 組 {r['g']}")
        if not 1 <= len(r["first"]) <= 2: E(f"{w}: 第一候補は1〜2")
        for x in r["first"] + r["alt"]:
            if isinstance(x, list): ck(w + " 名前", x, 2, 32)
            elif x not in ids: E(f"{w}: ツール {x} が無い")
    for g in names:
        if not any(r["g"] == g for r in P["rows"]): E(f"picks: 組 {g} に行が無い")
def prompts(P, V):
    for i, x in enumerate(P["patterns"]):
        w = f"型{i + 1}"; ck(w + " 用途", x["use"], 2, 20); ck(w + " 本文", x["p"], 15, 260, 1000)
        if x.get("v") and x["v"] not in V: E(f"{w}: 動画 {x['v']}")
    for i, x in enumerate(P["camera"]): ck(f"撮影の言葉{i + 1}", x["w"], 2, 24); ck(f"撮影の言葉{i + 1} 見え方", x["see"], 5, 30); ck(f"撮影の言葉{i + 1} 使いどころ", x["use"], 2, 20)
def video(D):
    R = {r["id"] for r in D["refs"]}
    def walk(o, w):
        if isinstance(o, dict):
            for r in o.get("ref", []):
                if r not in R: E(f"{w}: 出典 {r} が無い")
            for k, v in o.items():
                if k != "ref": walk(v, f"{w}.{k}")
        elif isinstance(o, list):
            if len(o) == 2 and all(isinstance(x, str) for x in o) and re.search(r"[ぁ-んァ-ヴ一-龥]", o[0]): ck(w, o, 1, 260, 1000)
            else: [walk(x, f"{w}[{i}]") for i, x in enumerate(o)]
    walk({k: v for k, v in D.items() if k != "refs"}, "video")
    for r in D["refs"]:
        ck("出典 " + r["id"], r["t"], 4, 70); url("出典 " + r["id"], r["u"])
        if r["kind"] not in ("official", "public", "press", "article", "video"): E(f"出典 {r['id']}: kind {r['kind']}")
        if r.get("ok") not in ("page", "no"): E(f"出典 {r['id']}: ok は page か no")
    m = {x["id"]: x["usd"] for x in D["calc"]["models"]}
    for c in D["calc"]["cases"]:
        if c["model"] not in m: E(f"計算の例: モデル {c['model']}")
V = rd(os.path.join(HERE, "videos.json"))
if "--tools" in A:
    F = rd(A[A.index("--tools") + 1]); tools(F, V)
    if "--src" in A:
        S = rd(A[A.index("--src") + 1]); by = {t["id"]: t for t in F}
        for s in S:
            t = by.get(s["id"])
            if not t: E(f"{s['id']}: 元にあるツールが無い"); continue
            for c in s["cases"]:
                if not any(x["v"] == c["v"] and x["s"] == c["s"] for x in t["cases"]): E(f"{s['id']}: 活用例が落ちている｜{c['t'][0]}（{c['v']} {c['s']}秒）")
            for f in ("tips", "cautions", "checks"):
                have = {y for x in t[f] for y in x.get("from", [])}
                for x in s[f]:
                    if set(x["from"]) - have: E(f"{s['id']}: {f} が落ちている｜{x['t'][0][:40]}")
elif "--part" in A:
    k, f = A[A.index("--part") + 1:][:2]; D = rd(f)
    dict(picks=lambda: picks(D, {t["id"] for t in rd(os.path.join(HERE, "tools.json"))} if os.path.exists(os.path.join(HERE, "tools.json")) else {t["id"] for t in rd(A[A.index("--ids") + 1])}), prompts=lambda: prompts(D, V), video=lambda: video(D))[k]()
else:
    T, P, Q, D, M = (rd(os.path.join(HERE, n + ".json")) for n in ("tools", "picks", "prompts", "video", "meta"))
    tools(T, V); picks(P, {t["id"] for t in T}); prompts(Q, V); video(D)
    used = {c["v"] for t in T for c in t["cases"]} | {x["v"] for x in Q["patterns"] if x.get("v")}
    if set(T_ := [t["g"] for t in T]) != set(GROUPS): E(f"組にツールが無い: {set(GROUPS) - set(T_)}")
if ng: print(f"[howto] {len(ng)} 件の問題。何も書かずに止めます："); [print("  - " + x) for x in ng]; sys.exit(1)
if "--tools" in A or "--part" in A: print("[howto] 検査 OK（下書き）"); sys.exit(0)
print(f"[howto] 検査 OK：ツール {len(T)}・活用例 {sum(len(t['cases']) for t in T)}・目的 {len(P['rows'])}・型 {len(Q['patterns'])}・動画 {len(V)}")
strip = lambda T: [{**{k: v for k, v in t.items() if k not in ("tips", "cautions", "checks", "from")}, "tips": [x["t"] for x in t["tips"]], "cautions": [x["t"] for x in t["cautions"]], "checks": [{"t": x["t"], "u": x["u"], "ok": x["ok"]} for x in t["checks"]]} for t in T]
row = lambda L: "[\n" + ",\n".join("  " + json.dumps(x, ensure_ascii=False, separators=(",", ":")) for x in L) + "\n]"
dump = lambda o: json.dumps(o, ensure_ascii=False, separators=(",", ":"))
out = ("// @@nova-part 20-techhub/218-HOWTO_DATA.jsx\n// 生成物：data/aitools-howto/build.py が tools.json ほかから書く。手で直さない。\n"
       f"const HOWTO_META = {dump(M)};\nconst HOWTO_TOOLS = {row(strip(T))};\nconst HOWTO_VIDEOS = {dump({k: V[k] for k in sorted(V)})};\nconst HOWTO_PICKS = {dump(P)};\nconst HOWTO_PROMPTS = {dump(Q)};\nconst HOWTO_VIDEO = {dump(D)};\n")
if "--check" in A:
    if not os.path.exists(OUT) or open(OUT, encoding="utf-8").read() != out: print("[howto] 生成した部品が原稿と違う。流し直す"); sys.exit(1)
else: open(OUT, "w", encoding="utf-8").write(out); print("[howto] wrote", os.path.relpath(OUT, ROOT))
