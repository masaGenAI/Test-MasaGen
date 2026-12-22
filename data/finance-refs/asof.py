"""Finance の解説から「（2026年10月時点）」の書き込みを外し、どの項目の制度が何年何月時点かを asof.json に残す（1回きりの移行）。
usage: python3 -I data/finance-refs/asof.py [--apply]
- 対象は sec12（AIツールの料金。料金には時点を残す規約）以外の、解説（exp）の中の時点の書き込み。問題文（q）の時点は前提なので残す。
- 項目の鍵は「セクションid:項目id」（項目 id はセクションをまたいで重複するため）。
"""
import glob, json, os, re, sys
ROOT = os.getcwd(); OUT = os.path.join(ROOT, "data/finance-refs/asof.json")
files = [f for f in sorted(glob.glob(os.path.join(ROOT, "nova-app/src/parts/10-finance/0[0-6]?-*.jsx"))) if "030-" not in f and "065-" not in f]
STAMP = re.compile(r"（(20\d\d)年(\d{1,2})月時点）|、(20\d\d)年(\d{1,2})月時点）")
asof = json.load(open(OUT)) if os.path.exists(OUT) else {}
total = 0; plan = []
sec = None
for f in files:
    s = open(f, encoding="utf-8").read(); out = []; pos = 0
    secs = [(m.start(), m.group(1)) for m in re.finditer(r'(?:"id"\s*:\s*"|\bid:\s*")(sec\d+)"', s)]
    for m in STAMP.finditer(s):
        before = s[:m.start()]
        fld = max((before.rfind(k), k) for k in ['"exp"', "exp:", '"q"', " q:", '"sol"'])
        if fld[1] not in ('"exp"', "exp:"): continue
        idm = list(re.finditer(r'(?:"id"\s*:\s*"|\bid:\s*")([^"]+)"', before))
        cur = [n for p, n in secs if p < m.start()]
        if cur: sec = cur[-1]
        iid = idm[-1].group(1)
        if iid.startswith("sec"): sys.exit(f"ERROR: 項目 id が取れない {f}:{m.start()}")
        y, mo = (m.group(1), m.group(2)) if m.group(1) else (m.group(3), m.group(4))
        pm = re.fullmatch(r"s(\d+)x\d+", iid)
        if not pm: sys.exit(f"ERROR: 項目 id {iid} からセクションが分からない（{os.path.basename(f)}）")
        key = f"sec{pm.group(1)}:{iid}"  # 追加問題は次のセクションの直前に置かれていることがあるので、id の番号からセクションを決める
        rep = "" if m.group(1) else "）"
        # 同じ項目の英語の解説にある (as of October 2026) も外す
        en_i = s.find('"en"', m.end()) if '"exp"' == fld[1] else s.find("en:", m.end())
        plan.append((f, m.start(), m.end(), rep, key, f"{y}年{int(mo)}月", en_i))
        total += 1
print(f"外す時点の書き込み: {total} 件")
for p in plan: print("  ", os.path.basename(p[0]), p[4], p[5])
if "--apply" not in sys.argv: sys.exit(0)
for f in files:
    s = open(f, encoding="utf-8").read(); mine = sorted([p for p in plan if p[0] == f], key=lambda p: -p[1])
    for _, a, b, rep, key, ym, en_i in mine:
        seg_end = s.find("}", en_i)
        en_seg = s[en_i:seg_end]
        if " (as of October 2026)" in en_seg and ym == "2026年10月":
            s = s[:en_i] + en_seg.replace(" (as of October 2026)", "", 1) + s[seg_end:]
        s = s[:a] + rep + s[b:]
        asof[key] = ym
    open(f, "w", encoding="utf-8").write(s)
json.dump(asof, open(OUT, "w", encoding="utf-8"), ensure_ascii=False, indent=1); print("asof.json:", len(asof), "件")
