"""CISA・AAIA キットに、記述式・シナリオ・本試験形式ケース・展開ツリー（日英）を足す。

原稿：data/abitus/<cisa|aaia>/（facts.json・guide.json・plan.json・written-1.json・written-2.json・misc.json）。
  事実カードは ISACA の公開ページ（出題範囲・ISACA Journal・ISACA Now など）と、NIST・EU などの公的なページで確かめたもの。
usage（リポジトリのルートで）: python3 data/abitus/build_extra.py <cisa|aaia> [--check]
  検査は check_extra.py（件数・分野の配分・日英・根拠カード・ケースの形）。通れば
  nova-app/src/parts/40-certification/<順番>-Station_<CISA|AAIA>_EXTRA.jsx を書く（手で直さない）。
  キット本体（310-Station_CISA.jsx・300-Station_AAIA.jsx）は、この定数を WRITTEN・SCEN・CASES・TREES に渡している。
"""
import json, os, subprocess, sys
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
cert = sys.argv[1]
W = os.path.join(ROOT, "data", "abitus", cert)
NAME = {"cisa": ("305", "CISA"), "aaia": ("295", "AAIA")}[cert]
chk = os.path.join(os.path.dirname(__file__), "check_extra.py")
# check_extra.py は W/out/<仕事>.json を読むので、原稿を一時フォルダの out/ に並べて流す
import tempfile, shutil
T = tempfile.mkdtemp()
for f in ("facts.json", "guide.json", "plan.json"): shutil.copy(os.path.join(W, f), T)
os.makedirs(os.path.join(T, "out"))
for j in ("written-1", "written-2", "misc"): shutil.copy(os.path.join(W, j + ".json"), os.path.join(T, "out", j + ".json"))
ok = True
for j in ("written-1", "written-2", "misc"):
    r = subprocess.run([sys.executable, "-I", chk, T, j], capture_output=True, text=True)
    print(r.stdout.strip().splitlines()[0] if r.stdout.strip() else r.stderr[-400:])
    if r.returncode != 0: ok = False; print(r.stdout)
shutil.rmtree(T)
if not ok: print(f"[{cert}] 検査に通らないので書かない"); sys.exit(1)
L = lambda n: json.load(open(os.path.join(W, n + ".json"), encoding="utf-8"))
wr = L("written-1") + L("written-2"); misc = L("misc")
order = {d["id"]: i for i, d in enumerate(L("guide")["domains"])}
wr.sort(key=lambda x: (order[x["d"]], int(x["k"])))
keys = set()
for x in wr:
    k = (x["d"], str(x["k"]))
    if k in keys: print(f"[{cert}] 番号の重複 {k}"); sys.exit(1)
    keys.add(k)
if "--check" in sys.argv: print(f"[{cert}] 検査 OK：記述式 {len(wr)}・シナリオ {len(misc['scen'])}・ケース {len(misc['cases'])}・ツリー {len(misc['trees'])}"); sys.exit(0)
js = lambda o: json.dumps(o, ensure_ascii=False, separators=(",", ":"))
pick = lambda x, ks: {k: x[k] for k in ks}
C = NAME[1]
out = [
    f"// @@nova-part 40-certification/{NAME[0]}-Station_{C}_EXTRA.jsx",
    "",
    f"// ===== {C} の記述式・シナリオ・本試験形式ケース・展開ツリー（日英）=====",
    f"// 生成物：python3 data/abitus/build_extra.py {cert} が data/abitus/{cert}/ の原稿から作る。ここを手で直さない。",
    "// 本番の試験は選択式だけ。これらは理解を深める練習用。根拠は ISACA の公開ページと、NIST・EU などの公的なページで確かめた事実カード。",
    f"const {C}_EXTRA = {{",
    f"  WRITTEN: {js([pick(x, ('d','k','q','qEn','a','aEn','e','eEn')) for x in wr])},",
    f"  SCEN: {js([pick(x, ('k','d','q','qEn','a','aEn','e','eEn')) for x in misc['scen']])},",
    f"  CASES: {js(misc['cases'])},",
    f"  TREES: {js(misc['trees'])},",
    "};",
    "",
]
p = os.path.join(ROOT, "nova-app", "src", "parts", "40-certification", f"{NAME[0]}-Station_{C}_EXTRA.jsx")
open(p, "w", encoding="utf-8").write("\n".join(out))
print(f"[{cert}] wrote {os.path.relpath(p, ROOT)}（{os.path.getsize(p)//1024} KB）：記述式 {len(wr)}・シナリオ {len(misc['scen'])}・ケース {len(misc['cases'])}・ツリー {len(misc['trees'])}")
