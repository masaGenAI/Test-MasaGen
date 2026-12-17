"""事例集の数字を確かめ直した結果（resolve_*.json）を cases/*.json に当てる。
usage:
  python3 data/consulting/turning/verify.py [--dry-run] <resolve.json> [<resolve.json> ...]
- 入力：検算役が書いた {"items":[{id, num, verdict, how, psrc, quote, new_text, also, src2, conflict, why}]}
    verdict  match     … 一次資料が同じ数字を述べている
             fix       … 資料に合わせて数字・書き方を直す（new_text。本文の同じ数字は also で直す）
             secondary … 一次資料は見つからず、二次資料（報道・百科事典）と合う
             drop      … 探し直しても支える資料が見つからなかった（数字は消さず「再確認できず」と出す）
- 当て方：numbers[num] に v（照合の結果）・psrc（一次資料の URL）・vnote（注意）を付ける。
    v  primary_page … 一次資料の本文を開いて照合
       primary      … 一次資料を検索結果の要約で照合（本文は開けていない）
       secondary    … 二次資料で照合
       unconfirmed  … 再確認できず
  fix は text を new_text に替え、also の old→new を本文（title・before・trigger・moves・after）に当てる。
  食い違い（conflict）は事例の conflict に足す。
- 止める条件（何も書かない）：id・num が無い、fix に new_text が無い、also の old が本文に見つからない（もう当てた後なら通す）、verdict が上の4つでない。
- 当てた結果ファイルは verify/ に写して残す（いつ・何を根拠に直したかの記録）。そのあと emit.py を走らせる。
"""
import glob, json, os, re, shutil, sys
HERE = os.path.dirname(os.path.abspath(__file__))
CASES = os.path.join(HERE, "cases")
LEDGER = os.path.join(HERE, "verify")
URL = re.compile(r"^https?://[^\s\"'<>]+$")
FIELDS = ("title", "before", "trigger", "moves", "after")

args = [a for a in sys.argv[1:] if not a.startswith("--")]
dry = "--dry-run" in sys.argv
if not args:
    print(__doc__); sys.exit(1)

files = {}
by_id = {}
for f in sorted(glob.glob(os.path.join(CASES, "*.json"))):
    d = json.load(open(f, encoding="utf-8"))
    files[f] = d
    for c in d["cases"]:
        by_id[c["id"]] = (f, c)

bad, stat = [], {"primary_page": 0, "primary": 0, "secondary": 0, "unconfirmed": 0, "fix": 0, "also": 0, "skip": 0}

def sub_field(c, field, old, new):
    v = c.get(field)
    if isinstance(v, str):
        if old in v: c[field] = v.replace(old, new); return True
        return new in v
    if isinstance(v, list):
        hit = False
        for i, x in enumerate(v):
            if isinstance(x, str) and old in x: v[i] = x.replace(old, new); hit = True
        return hit or any(isinstance(x, str) and new in x for x in v)
    return False

for path in args:
    items = json.load(open(path, encoding="utf-8")).get("items", [])
    for it in items:
        w = f"{os.path.basename(path)} {it.get('id')}#{it.get('num')}"
        if it.get("id") not in by_id: bad.append(f"{w}: この id の事例が無い"); continue
        _, c = by_id[it["id"]]
        nums = c.get("numbers") or []
        n = it.get("num")
        if not isinstance(n, int) or not 0 <= n < len(nums): bad.append(f"{w}: numbers に {n} 番が無い（{len(nums)}個）"); continue
        ver = it.get("verdict")
        if ver not in ("match", "fix", "secondary", "drop"): bad.append(f"{w}: verdict「{ver}」"); continue
        num = nums[n]
        psrc = it.get("psrc") or ""
        if psrc and not URL.match(psrc): psrc = ""
        src2 = it.get("src2") or ""
        if src2 and not URL.match(src2): src2 = ""
        note = ""
        if ver == "fix":
            nt = (it.get("new_text") or "").strip()
            if not nt: bad.append(f"{w}: fix なのに new_text が無い"); continue
            if num.get("text") != nt:
                num["text"] = nt; stat["fix"] += 1
            for a in it.get("also") or []:
                fld, old, new = a.get("field"), a.get("old") or "", a.get("new") or ""
                if fld == "conflict": continue
                if fld not in FIELDS or not old or not new: bad.append(f"{w}: also の field・old・new（{fld}）"); continue
                if sub_field(c, fld, old, new): stat["also"] += 1
                else: bad.append(f"{w}: also の old が {fld} に見つからない：{old[:40]}")
            v = ("primary_page" if it.get("how") == "page" else "primary") if psrc else "secondary"
            note = "照合して数字・書き方を直した"
        elif ver == "match":
            if not psrc: bad.append(f"{w}: match なのに psrc が無い"); continue
            v = "primary_page" if it.get("how") == "page" else "primary"
        elif ver == "secondary":
            v = "secondary"
        else:
            v = "unconfirmed"
            note = (it.get("why") or "探し直しても支える資料が見つからなかった").strip()
        num["v"] = v
        if psrc: num["psrc"] = psrc
        elif src2 and v == "secondary": num["psrc"] = src2
        if note: num["vnote"] = note
        elif "vnote" in num: del num["vnote"]
        stat[v] += 1
        cf = (it.get("conflict") or "").strip()
        if cf and cf not in (c.get("conflict") or ""):
            c["conflict"] = ((c.get("conflict") or "").rstrip() + (" ／ " if c.get("conflict") else "") + cf)

if bad:
    print("止めた（何も書いていない）：", *bad, sep="\n  "); sys.exit(1)
print("照合の結果：", stat)
if dry:
    print("--dry-run のため書き込まない"); sys.exit(0)
for f, d in files.items():
    json.dump(d, open(f, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
os.makedirs(LEDGER, exist_ok=True)
for path in args:
    dst = os.path.join(LEDGER, os.path.basename(path))
    if os.path.abspath(path) != os.path.abspath(dst): shutil.copyfile(path, dst)
print("cases/ を書き直し、結果を verify/ に写した。次に emit.py を走らせる。")
