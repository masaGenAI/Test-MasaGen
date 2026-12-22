"""Consulting Hub「構造化・言語化ドリル」の原稿（drills.json）を検査して nova-app/src/data/struct-drills.json を書く。

usage（リポジトリのルートで）: python3 data/consulting/struct/build.py [--check] [--src DIR]
  検査：9技法・各お題6問、必須の項目、字数のおおよその範囲、tag の値、出典は https、seen の動画が videos.json にある、
        簡体字・キリル文字が無い。問題があれば何も書かずに止める。
"""
import json, os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__))
SRC = sys.argv[sys.argv.index("--src") + 1] if "--src" in sys.argv else HERE
OUT = os.path.join(HERE, "..", "..", "..", "nova-app", "src", "data", "struct-drills.json")
D = json.load(open(os.path.join(SRC, "drills.json"), encoding="utf-8"))
V = json.load(open(os.path.join(SRC, "videos.json"), encoding="utf-8"))["videos"]
bad = []
def need(c, m):
    if not c: bad.append(m)
def L(s): return len(s or "")
def bad_chars(s):
    if re.search(r"[\u0400-\u052F]", s): return True
    try: s.encode("cp932")
    except UnicodeEncodeError as e:
        ch = s[e.start]
        return "\u4e00" <= ch <= "\u9fff"  # cp932 に無い漢字＝簡体字のおそれ
    return False
need(len(D.get("drills", [])) == 9, "技法は9つ")
ids = set()
for d in D.get("drills", []):
    w = d.get("id", "?")
    need(d.get("id") and d["id"] not in ids, f"{w}: id が空か重複"); ids.add(d.get("id"))
    need(d.get("tag") in ("構造化", "言語化", "抽象と具体"), f"{w}: tag")
    need(1 <= L(d.get("n")) <= 14, f"{w}: n の長さ")
    need(40 <= L(d.get("lead")) <= 160, f"{w}: lead {L(d.get('lead'))}字")
    need(40 <= L(d.get("use")) <= 180, f"{w}: use {L(d.get('use'))}字")
    need(3 <= len(d.get("steps", [])) <= 5, f"{w}: steps は3〜5")
    ex = d.get("ex") or {}
    need(ex.get("q") and 60 <= L(ex.get("a")) <= 400 and ex.get("why"), f"{w}: ex の形・長さ")
    ts = d.get("tasks", [])
    need(len(ts) == 6, f"{w}: お題は6問")
    for i, t in enumerate(ts):
        need(15 <= L(t.get("q")) <= 160 and t.get("hint") and 40 <= L(t.get("a")) <= 360, f"{w}#{i+1}: q・hint・a の形・長さ")
        need(2 <= len(t.get("pts", [])) <= 3, f"{w}#{i+1}: pts は2〜3")
    need(3 <= len(d.get("check", [])) <= 5, f"{w}: check は3〜5")
    b = d.get("basis") or {}
    need(b.get("t") and all(str(s.get("u", "")).startswith("https://") and s.get("t") for s in b.get("src", [])), f"{w}: basis の形・出典は https")
    need(all(isinstance(v, str) and v in V for v in d.get("seen", [])), f"{w}: seen の動画が videos.json に無い")
    need(not bad_chars(json.dumps(d, ensure_ascii=False)), f"{w}: 簡体字かキリル文字がある")
if bad:
    print(f"[struct] 検査で {len(bad)} 件の問題。何も書かずに止めます："); print("\n".join("  - " + x for x in bad[:80])); sys.exit(1)
out = {"asof": D.get("asof"), "drills": [{**d, "seen": [{"id": v, "t": V[v]["t"]} for v in d.get("seen", [])]} for d in D["drills"]]}
n = sum(len(d["tasks"]) for d in D["drills"])
print(f"[struct] 検査 OK：{len(D['drills'])} 技法・お題 {n} 問")
if "--check" in sys.argv: sys.exit(0)
json.dump(out, open(OUT, "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
print("[struct] wrote", os.path.relpath(OUT))
