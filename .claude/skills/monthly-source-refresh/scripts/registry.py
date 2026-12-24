"""月次ソース更新の台帳（data/source-refresh/registry.json）を作る・期限を出す・実行を記録する。

usage (リポジトリのルートで):
  python3 -I .claude/skills/monthly-source-refresh/scripts/registry.py scan
      Book-Summary（YouTube・note・Instagram）と TechHub（実務論点マップの各コーパス）の今の中身から、
      ソースごとの件数・最新日付・URL の手がかりを数え直して台帳に書く。人が書いた項目（url・collect・active・memo）は残す。
  python3 -I .claude/skills/monthly-source-refresh/scripts/registry.py due [--today YYYY-MM-DD] [--all]
      今月取り込む対象（active で、前回の実行から cadence_days 以上たったもの）と、取り込む期間（since＝最新日付の翌日）を出す。
      supply が "user" のソース（利用者がファイルを送るもの）は、集める対象と分けて最後に出す。
  python3 -I .claude/skills/monthly-source-refresh/scripts/registry.py record <key> --added N [--note "..."] [--carry] [--today YYYY-MM-DD]
      取り込み（0件でも）を runs.json に記録し、台帳の last_run を更新する。scan をやり直すと件数・最新日付も更新される。
      --carry：集められなかったソース。理由（--note）を残し、last_run は動かさない（来月も対象に残る）。
  python3 -I .claude/skills/monthly-source-refresh/scripts/registry.py check
      台帳と今の中身が食い違っていないか（件数・最新日付）を見る。食い違いがあれば終了コード1。
"""
import datetime as dt, json, os, re, sys

ROOT = os.getcwd()
BOOK = os.path.join(ROOT, "nova-app/public/booksummaryhub.html")
TH = os.path.join(ROOT, "nova-app/src/parts/20-techhub")
REG = os.path.join(ROOT, "data/source-refresh/registry.json")
RUNS = os.path.join(ROOT, "data/source-refresh/runs.json")
DATE = re.compile(r"(\d{4}-\d{2}-\d{2})")
KEEP = ("url", "collect", "supply", "active", "memo", "cadence_days", "last_run", "handle")  # 人が書く項目（scan で上書きしない）
PLATFORM = {"yt": "youtube", "note": "note", "ig": "instagram"}

# TechHub のコーパス → どこから集めたか（NOTE_CORPORA.sub と記事 URL から読み取ったもの。scan 後に人が直してよい）
TH_PLATFORM = {"sec": "note", "talent": "note", "arch": "note", "future": "note", "follow": "note", "audit": "note",
               "stabiji": "youtube", "bpr": "youtube", "hayatasu": "youtube", "mirudake": "youtube", "subs": "youtube", "iketomo": "youtube", "keito": "youtube", "studymeter": "web", "aina": "web", "gartner": "instagram"}


def die(msg):
    print("ERROR: " + msg, file=sys.stderr); sys.exit(2)


def load_json(p, default):
    if not os.path.exists(p): return default
    with open(p, encoding="utf-8") as f: return json.load(f)


def save_json(p, obj):
    os.makedirs(os.path.dirname(p), exist_ok=True)
    with open(p, "w", encoding="utf-8") as f:
        json.dump(obj, f, ensure_ascii=False, indent=1); f.write("\n")


def book_lines():
    if not os.path.exists(BOOK): die("booksummaryhub.html が見つからない（リポジトリのルートで実行する）")
    with open(BOOK, encoding="utf-8") as f: return f.read().split("\n")


def array_items(lines, name):
    """`const NAME = [` から `];` まで、1行1件の JSON を読む。"""
    start = next((i for i, l in enumerate(lines) if l.startswith(f"const {name} = [")), None)
    if start is None: die(f"{name} が見つからない")
    out = []
    for l in lines[start + 1:]:
        if l.startswith("];"): break
        s = l.strip().rstrip(",")
        if s: out.append(json.loads(s))
    return out


def sources_tree(lines):
    """SOURCES（JS のオブジェクト配列）を node で評価して読む。"""
    import subprocess
    i = next((i for i, l in enumerate(lines[:5000]) if l.startswith("const SOURCES = [")), None)
    if i is None: die("SOURCES が見つからない")
    j = next(j for j in range(i + 1, len(lines)) if lines[j].startswith("];"))
    src = "\n".join(lines[i:j + 1]).replace("const SOURCES =", "globalThis.S =", 1)
    r = subprocess.run(["node", "-e", src + "\nprocess.stdout.write(JSON.stringify(globalThis.S))"], capture_output=True, text=True)
    if r.returncode: die("SOURCES を読めない: " + r.stderr[:300])
    return json.loads(r.stdout)


def sources_children(lines, src, _cache={}):
    """ソース（yt・note・ig）直下の子＝チャンネル・アカウント。孫（再生リストなど）はチャンネルに含めて数える。"""
    if "tree" not in _cache: _cache["tree"] = sources_tree(lines)
    node = next((n for n in _cache["tree"] if n.get("id") == src), None)
    if node is None: die(f"SOURCES に {src} が無い")
    return [{"id": c["id"], "title": c.get("title", ""), "sub": c.get("sub", "")} for c in node.get("children", [])]


def latest(dates):
    ds = sorted(d for d in dates if d)
    return ds[-1] if ds else None


def scan_book():
    lines = book_lines()
    data = {"yt": array_items(lines, "YT_BOOKS"), "note": array_items(lines, "NOTE_BOOKS"), "ig": array_items(lines, "IG_BOOKS")}
    out = {}
    for src, items in data.items():
        for kid in sources_children(lines, src):
            mine = [b for b in items if any(len(p) >= 2 and p[0] == src and p[1] == kid["id"] for p in b.get("srcPaths", []))]
            dates = [(DATE.search(b.get("srcNote", "")) or [None, None])[1] for b in mine]
            last = latest(dates)
            sample = next((b.get("url") for b in mine if (DATE.search(b.get("srcNote", "")) or [None, None])[1] == last), None)
            hint = None
            if src == "note" and sample:
                m = re.match(r"https://note\.com/([^/]+)/", sample)
                hint = f"https://note.com/{m.group(1)}" if m else None
            key = f"bs:{src}/{kid['id']}"
            out[key] = {"key": key, "hub": "booksummary", "platform": PLATFORM[src], "path": [src, kid["id"]],
                        "title": kid["title"], "sub": kid["sub"], "count": len(mine), "latest": last,
                        "sample_url": sample, "url_hint": hint}
    return out


def th_const(fname, name):
    with open(os.path.join(TH, fname), encoding="utf-8") as f:
        for l in f:
            if l.startswith(f"const {name} = "):
                s = l[len(f"const {name} = "):].rstrip().rstrip(";")
                return json.loads(s)
    die(f"{fname} に {name} が無い")


def scan_techhub():
    arts = th_const("110-NOTE_ARTICLES.jsx", "NOTE_ARTICLES")
    corp = th_const("100-NOTE_CORPORA.jsx", "NOTE_CORPORA")
    out = {}
    for c in corp:
        mine = [a for a in arts if a.get("k") == c["id"]]
        last = latest(a.get("d") for a in mine)
        sample = next((a.get("u") for a in mine if a.get("d") == last), None)
        key = f"th:{c['id']}"
        out[key] = {"key": key, "hub": "techhub", "platform": TH_PLATFORM.get(c["id"], "web"), "corpus": c["id"],
                    "title": c["title"], "sub": c.get("sub", ""), "count": len(mine), "latest": last,
                    "period": c.get("period"), "sample_url": sample, "url_hint": None}
    return out


def cmd_scan():
    now = scan_book(); now.update(scan_techhub())
    reg = load_json(REG, {"updated": None, "sources": {}})
    old = reg.get("sources", {})
    merged = {}
    for k, v in now.items():
        prev = old.get(k, {})
        for f in KEEP:
            if f in prev: v[f] = prev[f]
        v.setdefault("active", True)
        v.setdefault("cadence_days", 27)
        v.setdefault("last_run", None)
        v.setdefault("url", v.get("url_hint"))
        v.setdefault("collect", None)
        merged[k] = v
    gone = sorted(set(old) - set(now))
    reg = {"updated": dt.date.today().isoformat(), "note": "scan で数え直す。url・collect・supply・active・memo・cadence_days・last_run は人が書く（scan で消えない）。",
           "sources": dict(sorted(merged.items()))}
    save_json(REG, reg)
    print(f"台帳を更新: {len(merged)} ソース（Book-Summary {sum(1 for k in merged if k.startswith('bs:'))}・TechHub {sum(1 for k in merged if k.startswith('th:'))}）")
    if gone: print("台帳にあって中身に無いソース（消えた・名前が変わった？）: " + ", ".join(gone))
    miss = [k for k, v in merged.items() if v.get("active") and not v.get("url")]
    if miss: print(f"url が未設定: {len(miss)} 件（初回の月次で確かめて registry.json に書く）")


def parse_today(args):
    if "--today" in args:
        return dt.date.fromisoformat(args[args.index("--today") + 1])
    return dt.date.today()


def cmd_due(args):
    reg = load_json(REG, None)
    if not reg: die("台帳が無い。先に scan を実行する")
    today = parse_today(args)
    rows = []
    for k, v in reg["sources"].items():
        if not v.get("active", True): continue
        lr = v.get("last_run")
        days = (today - dt.date.fromisoformat(lr)).days if lr else None
        due = days is None or days >= int(v.get("cadence_days", 27))
        if v.get("supply") == "user": due = not lr or lr[:7] != today.isoformat()[:7]  # 送ってもらう日がずれても、毎月かならず案内する
        if not due and "--all" not in args: continue
        since = (dt.date.fromisoformat(v["latest"]) + dt.timedelta(days=1)).isoformat() if v.get("latest") else None
        rows.append((k, v, since, days))
    wait = [r for r in rows if r[1].get("supply") == "user"]
    rows = [r for r in rows if r[1].get("supply") != "user"]
    print(f"{today} 時点で取り込む対象: {len(rows)} 件")
    for k, v, since, days in rows:
        last = f"前回 {v['last_run']}（{days}日前）" if v.get("last_run") else "前回なし"
        print(f"- {k}  [{v['platform']}] {v['title']}  件数 {v['count']}・最新 {v.get('latest')} → 取り込む期間 {since or '全期間'}〜{today}  ／ {last}"
              + ("" if v.get("url") else "  ※url 未設定"))
    if wait: print(f"利用者がファイルを送るもの: {len(wait)} 件（自分では集めない。届いていなければ --carry で持ち越し、報告で頼む。references/user_file.md）")
    for k, v, since, days in wait:
        print(f"- {k}  {v['title']}  件数 {v['count']}・最新 {v.get('latest')} → 送ってもらう期間 {since or '全期間'}〜{today}")


def cmd_record(args):
    if not args or args[0].startswith("--"): die("record <key> --added N")
    key = args[0]
    if "--added" not in args: die("--added N が要る（0件でも記録する）")
    added = int(args[args.index("--added") + 1])
    note = args[args.index("--note") + 1] if "--note" in args else ""
    today = parse_today(args).isoformat()
    reg = load_json(REG, None)
    if not reg or key not in reg["sources"]: die(f"台帳に {key} が無い")
    carry = "--carry" in args  # 集められなかった（ログイン・429・字幕なし等）。last_run を動かさず、来月も対象に残す
    if carry and not note: die("--carry には --note で理由を書く")
    if not carry: reg["sources"][key]["last_run"] = today
    save_json(REG, reg)
    runs = load_json(RUNS, [])
    runs.append({"date": today, "key": key, "added": added, "carried": carry, "note": note})
    save_json(RUNS, runs)
    print(f"記録: {today} {key} +{added}" + ("（持ち越し）" if carry else ""))


def cmd_check():
    reg = load_json(REG, None)
    if not reg: die("台帳が無い。先に scan を実行する")
    now = scan_book(); now.update(scan_techhub())
    bad = []
    for k, v in now.items():
        r = reg["sources"].get(k)
        if not r: bad.append(f"{k}: 台帳に無い（scan で足す）"); continue
        if r.get("count") != v["count"] or r.get("latest") != v["latest"]:
            bad.append(f"{k}: 台帳 {r.get('count')}件/{r.get('latest')} ≠ 中身 {v['count']}件/{v['latest']}")
    for k in reg["sources"]:
        if k not in now: bad.append(f"{k}: 中身に無い")
    if bad:
        print("台帳と中身の食い違い:"); [print("  " + b) for b in bad]; sys.exit(1)
    print(f"OK: 台帳と中身が一致（{len(now)} ソース）")


if __name__ == "__main__":
    a = sys.argv[1:]
    if not a: print(__doc__); sys.exit(2)
    {"scan": lambda: cmd_scan(), "due": lambda: cmd_due(a[1:]), "record": lambda: cmd_record(a[1:]), "check": lambda: cmd_check()}.get(a[0], lambda: die("scan / due / record / check"))()
