"""作業フォルダの原稿を Liberal Arts Hub（nova-app/public/liberal-arts.html の LA_DATA）に差し込む。何度流しても同じ結果。

usage (リポジトリのルートで):
  python3 -I .claude/skills/liberal-arts-authoring/scripts/apply_la.py <work_dir> [--dry]
work_dir/<領域id>/ に置くもの（どれも任意）:
  （patch*.json・new*.json は分けて置いてよい）
  intro.json   入門 {"title","lead","stages":[{t,n}],"maps":[図],"keys":[{t,n}],"start":[名前],"startNote"}
  patch.json   既存への追記 {"people": {id: {"why","path":[{y,t,n?}]}}, "items": {id: {"why","cmp":[{t,n}],"figs_add":[図]}}}
  new.json     新しい人物・項目 {"people":[人物...], "items":[項目...]}（既存と同じ形。同じ id は置き換え）
差し込んだあと check_la.py を流し、問題があれば元に戻して止める（--dry は書かずに検査だけ）。
"""
import copy, json, os, subprocess, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from la_data import load, save, HTML

W = sys.argv[1]
D = load(); before = copy.deepcopy(D)
n = dict(intro=0, why=0, path=0, cmp=0, figs=0, newp=0, newi=0)
for did in sorted(os.listdir(W)):
    d = os.path.join(W, did)
    if not os.path.isdir(d) or did not in D["data"]: continue
    M = D["data"][did]
    f = os.path.join(d, "intro.json")
    if os.path.exists(f):
        D.setdefault("intro", {})[did] = json.load(open(f, encoding="utf-8")); n["intro"] += 1
    import glob
    for f in sorted(glob.glob(os.path.join(d, "new*.json"))):  # 大きい領域は new_1.json・new_2.json のように分けてよい
        nw = json.load(open(f, encoding="utf-8"))
        for kind, key in (("people", "newp"), ("items", "newi")):
            arr = M.setdefault(kind, []); pos = {e["id"]: i for i, e in enumerate(arr)}
            for e in nw.get(kind, []):
                if e["id"] in pos: arr[pos[e["id"]]] = e
                else: arr.append(e); n[key] += 1
    for f in sorted(glob.glob(os.path.join(d, "patch*.json"))):  # patch_people.json・patch_items.json のように分けてよい
        pt = json.load(open(f, encoding="utf-8"))
        for kind in ("people", "items"):
            byid = {e["id"]: e for e in M.get(kind, [])}
            for eid, ch in pt.get(kind, {}).items():
                e = byid.get(eid)
                if not e: print(f"見つからない: {did}/{kind}/{eid}"); continue
                for k in ("why", "path", "cmp"):
                    if k in ch: e[k] = ch[k]; n[k] += 1
                for fg in ch.get("figs_add", []):
                    if not any(x.get("title") == fg.get("title") for x in e.get("figs", [])):
                        e.setdefault("figs", []).append(fg); n["figs"] += 1
chk = os.path.join(os.path.dirname(os.path.abspath(__file__)), "check_la.py")
if "--dry" in sys.argv:
    # 書き込まずに検査だけ（作業フォルダの担当者が自分の分を確かめる）。--only <領域id> でその領域だけ報告
    import tempfile
    fd, tmp = tempfile.mkstemp(suffix=".html"); os.close(fd)
    open(tmp, "w", encoding="utf-8").write(open(HTML, encoding="utf-8").read()); save(D, tmp)
    args = [sys.executable, "-I", chk, "--html", tmp] + (["--only", sys.argv[sys.argv.index("--only") + 1]] if "--only" in sys.argv else [])
    r = subprocess.run(args, capture_output=True, text=True); os.remove(tmp)
    print("（--dry：書かずに検査）", n); print(r.stdout.strip()); sys.exit(r.returncode)
save(D)
r = subprocess.run([sys.executable, "-I", chk], capture_output=True, text=True)
if r.returncode != 0:
    save(before); print(r.stdout[-3000:]); print("検査に通らないので元に戻した"); sys.exit(1)
print("差し込み:", n); print(r.stdout.strip().splitlines()[0])
