"""robots.txt で取得が許されるかを返す（許可なら終了コード 0、禁止・判定不能なら 1）。
使い方: python3 -I robots_ok.py <URL> [UA]
Claude-User と、渡された UA（既定 nova-refs-check）の両方で許可されているときだけ 0。
robots.txt が 401/403 のときは全面禁止、404 などで無いときは許可として扱う（urllib.robotparser の規則）。"""
import sys, urllib.robotparser, urllib.parse
url = sys.argv[1]
ua = sys.argv[2] if len(sys.argv) > 2 else "nova-refs-check"
p = urllib.parse.urlsplit(url)
if p.scheme not in ("http", "https") or not p.netloc:
    print("robots_ok: URL ではない: " + url, file=sys.stderr); sys.exit(1)
rp = urllib.robotparser.RobotFileParser(p.scheme + "://" + p.netloc + "/robots.txt")
try:
    rp.read()
except Exception as e:
    print("robots_ok: robots.txt を読めない（禁止として扱う）: %s" % e, file=sys.stderr); sys.exit(1)
name = ua.split("/")[0]
ok = rp.can_fetch("Claude-User", url) and rp.can_fetch(name, url)
if not ok:
    print("robots_ok: robots.txt が禁止: " + url, file=sys.stderr)
sys.exit(0 if ok else 1)
