"""robots.txt で取得が許されるかを返す（許可なら終了コード 0、禁止・判定不能なら 1）。
使い方: python3 -I robots_ok.py <URL> [UA]
Claude-User と、渡された UA（既定 nova-refs-check）の両方で許可されているときだけ 0。
robots.txt は、ページを取りに行くときと同じ UA で読む（Python の既定の名前だけを断るサイトで、許可を禁止と取り違えないため）。
robots.txt が 401/403 のときは全面禁止、404 などで無いときは許可、5xx や通信の失敗で読めないときは禁止として扱う（urllib.robotparser と同じ規則）。"""
import sys, urllib.error, urllib.parse, urllib.request, urllib.robotparser
url = sys.argv[1]
ua = sys.argv[2] if len(sys.argv) > 2 else "nova-refs-check"
p = urllib.parse.urlsplit(url)
if p.scheme not in ("http", "https") or not p.netloc:
    print("robots_ok: URL ではない: " + url, file=sys.stderr); sys.exit(1)
rp = urllib.robotparser.RobotFileParser()
try:
    with urllib.request.urlopen(urllib.request.Request(p.scheme + "://" + p.netloc + "/robots.txt", headers={"User-Agent": ua}), timeout=30) as f:
        rp.parse(f.read().decode("utf-8").splitlines())
except urllib.error.HTTPError as e:
    if e.code in (401, 403) or e.code >= 500:
        print("robots_ok: robots.txt が %d（禁止として扱う）: %s" % (e.code, url), file=sys.stderr); sys.exit(1)
    rp.allow_all = True
except Exception as e:
    print("robots_ok: robots.txt を読めない（禁止として扱う）: %s" % e, file=sys.stderr); sys.exit(1)
name = ua.split("/")[0]
ok = rp.can_fetch("Claude-User", url) and rp.can_fetch(name, url)
if not ok:
    print("robots_ok: robots.txt が禁止: " + url, file=sys.stderr)
sys.exit(0 if ok else 1)
