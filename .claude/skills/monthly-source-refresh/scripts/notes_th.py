"""TechHub「実務論点マップ」（NOTE_ARTICLES・NOTE_ART_EN・NOTE_CORPORA）に、新しい記事・動画・投稿を検査して足す。

usage (リポジトリのルートで):
  python3 -I .claude/skills/monthly-source-refresh/scripts/notes_th.py check <batch.json> [--src-dir DIR] [--since YYYY-MM-DD]
  python3 -I .claude/skills/monthly-source-refresh/scripts/notes_th.py apply <batch.json> [--src-dir DIR] [--since YYYY-MM-DD]

batch.json:
  {"articles": [{"id","d","w","t","th","c","e","a","s","u","k"}, ...],   ← NOTE_ARTICLES と同じ形（f＝図は任意）
   "en": {"<id>": {"t","c","a","e"}, ...}}                                ← 記事エクスプローラの英訳（各記事に必須）
  k はコーパス（NOTE_CORPORA の id）、th はそのコーパスのテーマ名（themes[].t のどれか）、s は A/B/C（エビデンスの強さ）。
apply は check に合格したときだけ書き込む。同じ id で同じ URL なら置き換え（2回流しても増えない）。同じ id で URL が違うときは止める。
利用者が送った zip は、先に take_in.py で新しい動画だけにして番号を振り直す。
同じコーパスの最後の記事のあとに足し、NOTE_CORPORA の period（終わりの日付）・n・テーマ別の件数を数え直す。
テーマごとの説明文（who・c・e・a）は数え直さないので、件数が大きく動いたテーマは人が読み直す（出力に出す）。
"""
import json, os, re, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import DATE, Report, bad_chars, band, check_numbers, die, load_batch, src_text

TH = os.path.join(os.getcwd(), "nova-app/src/parts/20-techhub")
FILES = {"NOTE_ARTICLES": "110-NOTE_ARTICLES.jsx", "NOTE_ART_EN": "130-NOTE_ART_EN.jsx", "NOTE_CORPORA": "100-NOTE_CORPORA.jsx"}
REQ = ["id", "d", "w", "t", "th", "c", "e", "a", "s", "u", "k"]
REQ_EN = ["t", "c", "a", "e"]


def read(name):
    p = os.path.join(TH, FILES[name])
    if not os.path.exists(p): die(f"{p} が無い（リポジトリのルートで実行する）")
    with open(p, encoding="utf-8") as f: lines = f.read().split("\n")
    pre = f"const {name} = "
    i = next((i for i, l in enumerate(lines) if l.startswith(pre)), None)
    if i is None: die(f"{FILES[name]} に {name} が無い")
    core = lines[i][len(pre):].rstrip().rstrip(";")
    obj = json.loads(core)
    if json.dumps(obj, ensure_ascii=False, separators=(",", ":")) != core:
        die(f"{name} の書き方が想定と違う（JSON で読み直すと元に戻らない）。手で確かめる")
    return p, lines, i, obj


def write(name, p, lines, i, obj):
    lines[i] = f"const {name} = " + json.dumps(obj, ensure_ascii=False, separators=(",", ":")) + ";"
    with open(p, "w", encoding="utf-8") as f: f.write("\n".join(lines))


def check(batch, src_dir=None, since=None):
    rep = Report()
    _, _, _, arts = read("NOTE_ARTICLES"); _, _, _, en = read("NOTE_ART_EN"); _, _, _, corp = read("NOTE_CORPORA")
    cmap = {c["id"]: c for c in corp}
    ids = {a["id"]: a.get("u") for a in arts}; urls = {a.get("u") for a in arts}
    new = batch.get("articles") if isinstance(batch, dict) else None
    ben = batch.get("en", {}) if isinstance(batch, dict) else {}
    if not new: die('batch は {"articles": [...], "en": {...}} にする（articles は1件以上）')
    seen_id, seen_u = set(), set()
    for k, a in enumerate(new):
        w = f"#{k + 1} {a.get('id', '?')}"
        miss = [f for f in REQ if not a.get(f)]
        if miss: rep.err(w, "無い項目: " + ", ".join(miss)); continue
        c = cmap.get(a["k"])
        if not c: rep.err(w, f"コーパス {a['k']} が NOTE_CORPORA に無い"); continue
        if not re.fullmatch(rf"{re.escape(a['k'])}\d+", a["id"]): rep.err(w, f"id は {a['k']}<番号> にする")
        if not DATE.match(a["d"]): rep.err(w, "d は YYYY-MM-DD")
        elif since and a["d"] < since: rep.warn(w, f"日付 {a['d']} が取り込む期間（{since}〜）より前（補充なら可）")
        if a["th"] not in {t["t"] for t in c["themes"]}: rep.err(w, f"th「{a['th']}」が {a['k']} のテーマに無い（{' / '.join(t['t'] for t in c['themes'])}）")
        if a["s"] not in ("A", "B", "C"): rep.err(w, "s は A/B/C")
        if not re.match(r"https?://", a["u"]): rep.err(w, "u は記事・動画・投稿の URL")
        if a["id"] in ids and ids[a["id"]] != a["u"]: rep.err(w, f"同じ id が別の記事で使われている（{ids[a['id']]}）。このまま入れると前の記事が消えるので、続きの番号にする")
        elif a["id"] in ids: rep.warn(w, "同じ id が既にある（置き換えになる）")
        if a["u"] in urls and a["id"] not in ids: rep.err(w, "同じ URL の記事が別の id で既にある")
        if a["id"] in seen_id or a["u"] in seen_u: rep.err(w, "batch の中で id か URL が重複")
        seen_id.add(a["id"]); seen_u.add(a["u"])
        mine = [x for x in arts if x.get("k") == a["k"]] or arts
        for f in ("t", "c", "e", "a"):
            r = band([len(x.get(f, "")) for x in mine], floor=4)
            if r and not (r[0] <= len(a[f]) <= r[1]): rep.err(w, f"{f} {len(a[f])} 字が {a['k']} の既存の範囲 {r[0]}〜{r[1]} の外")
        bc = bad_chars(" ".join(a[f] for f in ("t", "c", "e", "a", "w")))
        if bc: rep.err(w, "簡体字・キリル文字の混入: " + "".join(sorted(set(bc)))[:10])
        check_numbers(rep, w, " ".join(a[f] for f in ("c", "e", "a")), src_text(src_dir, a["id"]))
        if src_dir and src_text(src_dir, a["id"]) is None: rep.warn(w, "本文ファイルが無いので数の照合をしていない")
        e = ben.get(a["id"]) or (en.get(a["id"]) if a["id"] in ids else None)
        if not e: rep.err(w, "英訳（en の同じ id）が無い"); continue
        miss = [f for f in REQ_EN if not e.get(f)]
        if miss: rep.err(w, "英訳に無い項目: " + ", ".join(miss))
        if any(re.search(r"[぀-ヿ一-鿿]", str(e.get(f, ""))) for f in REQ_EN): rep.err(w, "英訳に日本語が残っている")
    extra = set(ben) - {a.get("id") for a in new}
    if extra: rep.warn("en", "articles に無い id の英訳: " + ", ".join(sorted(extra))[:200])
    return rep


def apply(batch):
    pa, la, ia, arts = read("NOTE_ARTICLES"); pe, le, ie, en = read("NOTE_ART_EN"); pc, lc, ic, corp = read("NOTE_CORPORA")
    pos = {a["id"]: n for n, a in enumerate(arts)}
    added = replaced = 0
    for a in batch["articles"]:
        if a["id"] in pos: arts[pos[a["id"]]] = a; replaced += 1
        else:
            last = max((n for n, x in enumerate(arts) if x.get("k") == a["k"]), default=len(arts) - 1)
            arts.insert(last + 1, a); added += 1
            pos = {x["id"]: n for n, x in enumerate(arts)}
        en[a["id"]] = batch["en"].get(a["id"], en.get(a["id"]))
    notes = []
    for k in sorted({a["k"] for a in batch["articles"]}):
        c = next(c for c in corp if c["id"] == k)
        mine = [x for x in arts if x.get("k") == k]
        ds = sorted(x["d"] for x in mine)
        start = c.get("period", "").split("〜")[0] or ds[0]
        # 差し込む前の件数（テーマの n が空欄のコーパスもあるので、記事から数える）
        bids = {a["id"] for a in batch["articles"]}
        before = {t["t"]: sum(1 for x in mine if x.get("th") == t["t"] and x["id"] not in bids) for t in c["themes"]}
        c["period"] = f"{start}〜{ds[-1]}"
        if "n" in c: c["n"] = len(mine)
        for t in c["themes"]:
            n = sum(1 for x in mine if x.get("th") == t["t"])
            if t["n"] != "":  # 空欄のまま運用しているコーパスは空欄を保つ
                t["n"] = str(n) if isinstance(t["n"], str) else n
            if n - before[t["t"]] >= max(3, before[t["t"]] // 5):
                notes.append(f"{k}「{t['t']}」: {before[t['t']]}→{n} 本。テーマの説明（who・c・e・a）を読み直す")
        notes.append(f"{k}: {len(mine)} 本・期間 {c['period']}")
    write("NOTE_ARTICLES", pa, la, ia, arts); write("NOTE_ART_EN", pe, le, ie, en); write("NOTE_CORPORA", pc, lc, ic, corp)
    print(f"差し込み: 追加 {added}・置き換え {replaced}")
    for n in notes: print("  " + n)


if __name__ == "__main__":
    a = sys.argv[1:]
    if len(a) < 2 or a[0] not in ("check", "apply"): print(__doc__); sys.exit(2)
    src_dir = a[a.index("--src-dir") + 1] if "--src-dir" in a else None
    since = a[a.index("--since") + 1] if "--since" in a else None
    batch = load_batch(a[1])
    rep = check(batch, src_dir, since)
    rep.finish("TechHub（実務論点マップ）の検査")
    if a[0] == "apply": apply(batch)
