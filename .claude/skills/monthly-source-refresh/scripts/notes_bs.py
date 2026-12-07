"""Book-Summary の note 枠（NOTE_BOOKS）に、新しい記事の要約を検査して差し込む。

usage (リポジトリのルートで):
  python3 -I .claude/skills/monthly-source-refresh/scripts/notes_bs.py check <batch.json> [--src-dir DIR] [--since YYYY-MM-DD]
  python3 -I .claude/skills/monthly-source-refresh/scripts/notes_bs.py apply <batch.json> [--src-dir DIR] [--since YYYY-MM-DD]

batch.json は NOTE_BOOKS と同じ形の配列（1件＝1記事）:
  {"id":"note_<account>_<n>","title","author","publisher":"note","year","oneLiner","overview",
   "points":[{"h","b"}...],"takeaway","url","srcNote":"note ・ YYYY-MM-DD","srcPaths":[["note","<account>"]],
   "themes":[...],"shelf":"..."}  （notes・kind・refBooks・diagram は任意）
--src-dir：記事本文を <id>.txt で置いたフォルダ。あれば、要約に出る数（10以上・小数・％）が本文にあるかを照らす。
apply は check に合格したときだけ書き込む。同じ id はその行を置き換える（2回流しても増えない）。
同じアカウントの最後の記事のあとに足し、SOURCE_DIGEST の「YYYY-MM-DD〜YYYY-MM-DDのN本」を数え直す。
"""
import json, os, re, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import Report, bad_chars, band, check_numbers, die, keigo_rate, load_batch, src_text, KEIGO

BOOK = os.path.join(os.getcwd(), "nova-app/public/booksummaryhub.html")
REQ = ["id", "title", "author", "publisher", "year", "oneLiner", "overview", "points", "takeaway", "url", "srcNote", "srcPaths", "themes", "shelf"]
NOTE_DATE = re.compile(r"^note ・ (\d{4}-\d{2}-\d{2})$")


def read_lines():
    if not os.path.exists(BOOK): die("booksummaryhub.html が無い（リポジトリのルートで実行する）")
    with open(BOOK, encoding="utf-8") as f: return f.read().split("\n")


def span(lines):
    s = next((i for i, l in enumerate(lines) if l.startswith("const NOTE_BOOKS = [")), None)
    if s is None: die("NOTE_BOOKS が無い")
    e = next(i for i in range(s + 1, len(lines)) if lines[i].startswith("];"))
    return s, e


def existing(lines):
    s, e = span(lines)
    return [json.loads(l.rstrip(",")) for l in lines[s + 1:e] if l.strip()], s, e


def accounts(lines):
    i = next((i for i, l in enumerate(lines[:5000]) if "{ id:'note'" in l), None)
    out = []
    for l in lines[i + 1:i + 40]:
        m = re.search(r'\{ id:"([^"]+)"', l)
        if m: out.append(m.group(1))
        if l.strip().startswith("] }"): break
    return out


def acct_of(b):
    p = (b.get("srcPaths") or [[None, None]])[0]
    return p[1] if len(p) > 1 and p[0] == "note" else None


def check(batch, lines, src_dir=None, since=None):
    rep = Report()
    old, _, _ = existing(lines)
    accs = accounts(lines)
    ids = {b["id"] for b in old}; urls = {b.get("url") for b in old}
    if not isinstance(batch, list) or not batch: die("batch は1件以上の配列にする")
    seen_id, seen_url = set(), set()
    for k, b in enumerate(batch):
        w = f"#{k + 1} {b.get('id', '?')}"
        for f in REQ:
            if f not in b or b[f] in ("", None, []): rep.err(w, f"{f} が無い")
        if rep.errors and any(e.startswith(w) for e in rep.errors): continue
        acct = acct_of(b)
        if acct not in accs: rep.err(w, f"srcPaths のアカウント {acct} が SOURCES の note に無い（新しいアカウントは先に SOURCES と SOURCE_DIGEST を足す）"); continue
        if not re.fullmatch(rf"note_{re.escape(acct)}_\d+", b["id"]): rep.err(w, f"id は note_{acct}_<番号> にする")
        if b["publisher"] != "note": rep.err(w, "publisher は note")
        if not re.fullmatch(r"\d{4}", str(b["year"])): rep.err(w, "year は4桁")
        if not str(b["url"]).startswith("https://note.com/"): rep.err(w, "url は https://note.com/ の記事")
        m = NOTE_DATE.match(b["srcNote"])
        if not m: rep.err(w, "srcNote は「note ・ YYYY-MM-DD」")
        else:
            if str(b["year"]) != m.group(1)[:4]: rep.err(w, "year と srcNote の年が違う")
            if since and m.group(1) < since: rep.warn(w, f"公開日 {m.group(1)} が取り込む期間（{since}〜）より前（取りこぼしの補充なら可）")
        if b["id"] in ids: rep.warn(w, "同じ id が既にある（置き換えになる）")
        if b["url"] in urls and b["id"] not in ids: rep.err(w, "同じ url の記事が別の id で既にある")
        if b["id"] in seen_id or b["url"] in seen_url: rep.err(w, "batch の中で id か url が重複")
        seen_id.add(b["id"]); seen_url.add(b["url"])
        if not isinstance(b["points"], list) or any(not isinstance(p, dict) or not p.get("h") or not p.get("b") for p in b["points"]):
            rep.err(w, "points は {h, b} の配列"); continue
        heads = [p["h"] for p in b["points"]]
        if len(set(heads)) != len(heads): rep.err(w, "要点の見出しが重複")
        # 長さ：同じアカウントの既存記事の実測（5〜95%点を少し広げた範囲）
        mine = [x for x in old if acct_of(x) == acct] or old
        for name, val, vals in [("oneLiner", len(b["oneLiner"]), [len(x.get("oneLiner", "")) for x in mine]),
                                ("overview", len(b["overview"]), [len(x["overview"]) for x in mine if x.get("overview")]),
                                ("takeaway", len(b["takeaway"]), [len(x.get("takeaway", "")) for x in mine]),
                                ("要点の数", len(b["points"]), [len(x.get("points", [])) for x in mine])]:
            r = band(vals, floor=1)
            if r and not (r[0] <= val <= r[1]): rep.err(w, f"{name} {val} が既存の範囲 {r[0]}〜{r[1]} の外")
        rb = band([len(p.get("b", "")) for x in mine for p in x.get("points", [])], floor=20)
        for p in b["points"]:
            if rb and not (rb[0] <= len(p["b"]) <= rb[1]): rep.err(w, f"要点「{p['h'][:16]}」の本文 {len(p['b'])} 字が既存の範囲 {rb[0]}〜{rb[1]} の外")
        blob = " ".join([b["title"], b["oneLiner"], b["overview"], b["takeaway"]] + [p["h"] + p["b"] for p in b["points"]])
        bc = bad_chars(blob)
        if bc: rep.err(w, "簡体字・キリル文字の混入: " + "".join(sorted(set(bc)))[:10])
        if keigo_rate([x.get("overview", "") for x in mine]) < 0.05 and KEIGO.search(b["overview"] + b["takeaway"]):
            rep.err(w, "です・ます調が混じっている（既存はである調）")
        check_numbers(rep, w, blob.replace(b["title"], ""), src_text(src_dir, b["id"]))
        if src_dir and src_text(src_dir, b["id"]) is None: rep.warn(w, "本文ファイルが無いので数の照合をしていない")
    return rep


def apply(batch, lines):
    old, s, e = existing(lines)
    by_id = {}
    for i in range(s + 1, e):
        if lines[i].strip(): by_id[json.loads(lines[i].rstrip(","))["id"]] = i
    added = replaced = 0
    for b in batch:
        line = json.dumps(b, ensure_ascii=False, separators=(",", ":")) + ","
        if b["id"] in by_id:
            lines[by_id[b["id"]]] = line; replaced += 1; continue
        s, e = span(lines)
        acct = acct_of(b)
        last = max((i for i in range(s + 1, e) if lines[i].strip() and acct_of(json.loads(lines[i].rstrip(","))) == acct), default=e - 1)
        lines.insert(last + 1, line); added += 1
        by_id = {json.loads(lines[i].rstrip(","))["id"]: i for i in range(s + 1, e + 1) if lines[i].strip()}
    # 末尾の行の「,」を元の書き方（最後の行も , で終わる）にそろえる
    s, e = span(lines)
    for i in range(s + 1, e):
        if lines[i].strip() and not lines[i].endswith(","): lines[i] += ","
    # SOURCE_DIGEST の期間と本数を数え直す
    items, _, _ = existing(lines)
    notes = []
    for acct in sorted({acct_of(b) for b in batch}):
        mine = [x for x in items if acct_of(x) == acct]
        ds = sorted(NOTE_DATE.match(x["srcNote"]).group(1) for x in mine if NOTE_DATE.match(x.get("srcNote", "")))
        pat = re.compile(r'("note/' + re.escape(acct) + r'":\{"summary":"[^"]*?)(\d{4}-\d{2}-\d{2})〜(\d{4}-\d{2}-\d{2})の(\d+)本')
        k = next((i for i, l in enumerate(lines) if pat.search(l)), None)
        if k is None: notes.append(f"SOURCE_DIGEST の note/{acct} に「〜の N本」が無いので数え直していない"); continue
        lines[k] = pat.sub(lambda m: f"{m.group(1)}{ds[0]}〜{ds[-1]}の{len(mine)}本", lines[k], count=1)
        notes.append(f"note/{acct}: {ds[0]}〜{ds[-1]}の{len(mine)}本 に更新")
    with open(BOOK, "w", encoding="utf-8") as f: f.write("\n".join(lines))
    print(f"差し込み: 追加 {added}・置き換え {replaced}")
    for n in notes: print("  " + n)


if __name__ == "__main__":
    a = sys.argv[1:]
    if len(a) < 2 or a[0] not in ("check", "apply"): print(__doc__); sys.exit(2)
    src_dir = a[a.index("--src-dir") + 1] if "--src-dir" in a else None
    since = a[a.index("--since") + 1] if "--since" in a else None
    batch = load_batch(a[1]); lines = read_lines()
    rep = check(batch, lines, src_dir, since)
    if a[0] == "check": rep.finish("note（Book-Summary）の検査")
    else:
        rep.finish("note（Book-Summary）の検査")
        apply(batch, lines)
