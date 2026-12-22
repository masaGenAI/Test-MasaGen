"""data/finance-refs/refs.json の各 URL を開いて確かめ、結果を checked.json に書く。
usage: python3 -I data/finance-refs/verify.py [--today YYYY-MM-DD]
- robots.txt が Claude-User か全体（*）でそのパスを拒否していれば開かない（blocked）。
- 開けたら HTTP 状態・最終 URL・<title> を記録する。ブラウザのふりはしない（User-Agent は汎用の名前）。
"""
import json, os, re, subprocess, sys, urllib.parse, urllib.robotparser
HERE = os.path.dirname(os.path.abspath(__file__))
UA = "nova-refs-check/1.0"
today = sys.argv[sys.argv.index("--today") + 1] if "--today" in sys.argv else None
refs = json.load(open(os.path.join(HERE, "refs.json"), encoding="utf-8"))
robots = {}
def allowed(u):
    p = urllib.parse.urlsplit(u); base = f"{p.scheme}://{p.netloc}"
    if base not in robots:
        r = subprocess.run(["curl", "-sS", "-m", "20", "-A", UA, base + "/robots.txt"], capture_output=True, text=True)
        rp = urllib.robotparser.RobotFileParser(); rp.parse(r.stdout.splitlines() if r.returncode == 0 else [])
        robots[base] = rp
    rp = robots[base]
    return rp.can_fetch("Claude-User", u) and rp.can_fetch("*", u)
out = {}
for r in refs:
    u = r["u"]
    if not allowed(u):
        out[r["id"]] = {"status": "blocked", "note": "robots.txt が拒否"}; print("BLOCK", r["id"]); continue
    res = subprocess.run(["curl", "-sS", "-L", "-m", "40", "-A", UA, "-o", "/tmp/_ref.html", "-w", "%{http_code} %{url_effective}", u], capture_output=True, text=True)
    code, _, final = res.stdout.partition(" ")
    title = ""
    try:
        s = open("/tmp/_ref.html", encoding="utf-8", errors="replace").read()
        m = re.search(r"<title[^>]*>(.*?)</title>", s, re.S | re.I); title = re.sub(r"\s+", " ", m.group(1)).strip()[:120] if m else ""
    except Exception: pass
    rec = {"status": code, "final": final, "title": title, "checked": today}
    if r.get("law_title"):  # e-Gov の画面は題名を出さないので、公式 API で法令名を確かめる
        lid = u.rstrip("/").split("/")[-1]
        a = subprocess.run(["curl", "-sS", "-m", "30", "-A", UA, f"https://laws.e-gov.go.jp/api/2/laws?law_id={lid}"], capture_output=True, text=True)
        try: got = json.loads(a.stdout)["laws"][0]["revision_info"]["law_title"]
        except Exception: got = ""
        rec["law_title"] = got
        if r["law_title"] not in got: rec["status"] = "law_title_mismatch"
    out[r["id"]] = rec
    print(code, r["id"], "|", title[:70], "" if final == u else "-> " + final[:80])
json.dump(out, open(os.path.join(HERE, "checked.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
