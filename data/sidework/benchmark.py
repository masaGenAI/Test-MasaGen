"""参考アカウントのダイジェスト（sns-channel-digest の JSON）から、Side Work Hub の「ベンチマーク分析」を作る。

usage:
    python3 data/sidework/benchmark.py <digest.json> [--meta data/sidework/benchmarks/<handle>.json] [--dry-run]

- 入力：ダイジェストの JSON（channel・synthesis・items。items は id,url,date,likes,title,genre,video_title …）
        と、アカウントごとの設定（benchmarks/<handle>.json：参考アカウント一覧に足す1件、健康系のジャンル、
        synthesis に書かれた数と照合する項目）
- 出力：nova-app/src/parts/70-sidework/010-head.jsx の SW_DATA を書き換える
    - SW_DATA.benchmarks に {handle, platform, collected_at, stats, top, synthesis, checks …} を入れる（同じ handle は置き換え）
    - SW_DATA.accounts.list に、そのアカウントを1件入れる（同じ u は置き換え。via に「ベンチマーク」と記す）
- 数はすべて items から計算する。synthesis の数は照合だけに使い、食い違いは checks に残して画面に出す。
- 投稿の中身（要約・本文）は SW_DATA に入れない。入れるのは題・ジャンル・いいね・日付・リンクと集計だけ。
- 入力がおかしいとき（items が空、likes が数でない、日付の形が違う など）は何も書かずに止まる。
"""
import argparse
import bisect
import calendar
import datetime as dt
import json
import os
import re
import statistics
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import swdata  # noqa: E402

HERE = os.path.dirname(os.path.abspath(__file__))
# いいねの分布の区切り（下限）。最後の区切りは「以上」
BINS = [0, 10, 30, 100, 300, 1000, 3000]
TOP_N = 10
DATE_RE = re.compile(r"^\d{4}-\d{2}-\d{2}$")


def num(x):
    """中央値などを、整数ならそのまま整数で、そうでなければ小数1桁で持つ"""
    if isinstance(x, float) and x.is_integer():
        return int(x)
    return round(x, 1) if isinstance(x, float) else x


def fmt_of(v):
    v = str(v or "")
    for k in ("画像", "カルーセル", "リール", "動画"):
        if v.startswith(k):
            return k
    return "その他"


def bin_label(i):
    lo = BINS[i]
    if i + 1 < len(BINS):
        return f"{lo:,}〜{BINS[i + 1] - 1:,}"
    return f"{lo:,}以上"


def validate(d):
    errs = []
    if not isinstance(d, dict):
        return ["JSON の一番外側がオブジェクトではありません"]
    ch = d.get("channel")
    if not isinstance(ch, dict) or not str(ch.get("handle") or "").strip():
        errs.append("channel.handle がありません")
    elif not DATE_RE.match(str(ch.get("collected_at") or "")):
        errs.append("channel.collected_at が YYYY-MM-DD ではありません")
    items = d.get("items")
    if not isinstance(items, list) or not items:
        errs.append("items が空です（集計できません）")
        return errs
    ids = set()
    for k, it in enumerate(items):
        where = f"items[{k}]"
        if not isinstance(it, dict):
            errs.append(f"{where} がオブジェクトではありません")
            continue
        lk = it.get("likes")
        if isinstance(lk, bool) or not isinstance(lk, int) or lk < 0:
            errs.append(f"{where}.likes が0以上の整数ではありません：{lk!r}")
        if not DATE_RE.match(str(it.get("date") or "")):
            errs.append(f"{where}.date が YYYY-MM-DD ではありません：{it.get('date')!r}")
        else:
            try:
                dt.date.fromisoformat(it["date"])
            except ValueError:
                errs.append(f"{where}.date が実在しない日付です：{it['date']}")
        for f in ("title", "genre"):
            if not str(it.get(f) or "").strip():
                errs.append(f"{where}.{f} が空です")
        if not str(it.get("url") or "").startswith("https://"):
            errs.append(f"{where}.url が https:// で始まりません")
        i = it.get("id")
        if i in ids:
            errs.append(f"{where}.id が重複しています：{i}")
        ids.add(i)
    syn = d.get("synthesis", [])
    if not isinstance(syn, list) or any(not (isinstance(x, list) and len(x) == 2 and all(isinstance(y, str) and y.strip() for y in x)) for x in syn):
        errs.append("synthesis は [見出し, 本文] の並びにしてください")
    return errs


def compute(items):
    likes = [it["likes"] for it in items]
    out = {"n": len(items), "median": num(statistics.median(likes)), "over1000": sum(l > 1000 for l in likes), "max": max(likes)}
    # ジャンル別
    g = {}
    for it in items:
        g.setdefault(it["genre"], []).append(it["likes"])
    out["genres"] = sorted(
        ({"g": k, "n": len(v), "med": num(statistics.median(v)), "max": max(v), "over1000": sum(l > 1000 for l in v)} for k, v in g.items()),
        key=lambda r: (-r["n"], -r["med"], r["g"]),
    )
    # 形式別
    f = {}
    for it in items:
        f.setdefault(fmt_of(it.get("video_title")), []).append(it["likes"])
    out["formats"] = sorted(({"f": k, "n": len(v), "med": num(statistics.median(v))} for k, v in f.items()), key=lambda r: -r["n"])
    # いいねの分布
    h = [0] * len(BINS)
    for l in likes:
        h[bisect.bisect_right(BINS, l) - 1] += 1
    out["hist"] = [{"lab": bin_label(i), "lo": BINS[i], "n": h[i]} for i in range(len(BINS))]
    # 月別（その月のうち取得範囲に入る日数も添える：1日あたりの投稿数を出すため）
    dates = sorted(it["date"] for it in items)
    first, last = dt.date.fromisoformat(dates[0]), dt.date.fromisoformat(dates[-1])
    m = {}
    for it in items:
        m.setdefault(it["date"][:7], []).append(it["likes"])
    months = []
    for k in sorted(m):
        y, mo = int(k[:4]), int(k[5:7])
        a = max(first, dt.date(y, mo, 1))
        b = min(last, dt.date(y, mo, calendar.monthrange(y, mo)[1]))
        v = m[k]
        months.append({"m": k, "n": len(v), "days": (b - a).days + 1, "med": num(statistics.median(v)), "over1000": sum(l > 1000 for l in v)})
    out["months"] = months
    out["range"] = [dates[0], dates[-1]]
    return out


def metric(stats, key):
    parts = key.split(":")
    if len(parts) == 1:
        return stats.get(parts[0])
    kind, name, field = parts
    table = {"genre": ("genres", "g"), "format": ("formats", "f"), "month": ("months", "m")}.get(kind)
    if not table:
        return None
    rows = [r for r in stats[table[0]] if r[table[1]] == name]
    return rows[0].get(field) if rows else None


def main(argv=None):
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    ap.add_argument("digest")
    ap.add_argument("--meta")
    ap.add_argument("--dry-run", action="store_true")
    a = ap.parse_args(argv)
    try:
        d = json.load(open(a.digest, encoding="utf-8"))
    except (OSError, json.JSONDecodeError) as e:
        swdata.die(f"ダイジェストを読めません：{e}")
    errs = validate(d)
    if errs:
        print("\n".join("  - " + e for e in errs[:20]) + (f"\n  …ほか{len(errs) - 20}件" if len(errs) > 20 else ""), file=sys.stderr)
        swdata.die(f"ダイジェストの形に問題が {len(errs)} 件あります（何も書き換えていません）")
    ch = d["channel"]
    handle = ch["handle"].strip().lstrip("@")
    meta_path = a.meta or os.path.join(HERE, "benchmarks", handle + ".json")
    try:
        meta = json.load(open(meta_path, encoding="utf-8"))
    except (OSError, json.JSONDecodeError) as e:
        swdata.die(f"設定 {meta_path} を読めません：{e}")
    if meta.get("handle") != handle:
        swdata.die(f"設定の handle（{meta.get('handle')}）がダイジェスト（{handle}）と違います")
    acc = meta.get("account") or {}
    need = ["u", "name", "role", "score", "theme", "reason", "followers", "type"]
    miss = [k for k in need if acc.get(k) in (None, "")]
    if miss or acc.get("u") != handle:
        swdata.die(f"設定の account に足りない項目があります：{miss or ['u が handle と違う']}")
    if not (isinstance(acc["score"], int) and 3 <= acc["score"] <= 5):
        swdata.die("account.score は 3〜5 の整数にしてください（参考アカウントに載せるのは3以上）")

    items = d["items"]
    st = compute(items)
    top = sorted(items, key=lambda it: (-it["likes"], it["date"], it["title"]))[:TOP_N]
    hg = meta.get("health_genres") or []
    checks = []
    for c in meta.get("synthesis_checks") or []:
        got = metric(st, c["metric"])
        if got is None:
            swdata.die(f"照合の項目 {c['metric']} を items から計算できません")
        checks.append({"label": c["label"], "claimed": c["claimed"], "computed": got, "ok": got == c["claimed"]})
    bench = {
        "handle": handle,
        "platform": meta.get("platform") or "Instagram",
        "name": ch.get("name") or handle,
        "url": ch.get("url") or f"https://www.instagram.com/{handle}/",
        "tagline": ch.get("tagline") or "",
        "collected_at": ch["collected_at"],
        "range": st.pop("range"),
        "n": st.pop("n"),
        "stats": st,
        "health": {"genres": hg, "n": sum(r["n"] for r in st["genres"] if r["g"] in hg)},
        "top": [{"title": it["title"], "genre": it["genre"], "likes": it["likes"], "date": it["date"], "format": fmt_of(it.get("video_title")), "url": it["url"]} for it in top],
        "synthesis": [list(x) for x in d.get("synthesis", [])],
        "checks": checks,
    }

    doc = swdata.load()
    S = doc["data"]
    bl = S.setdefault("benchmarks", [])
    pos = next((i for i, b in enumerate(bl) if b.get("handle") == handle), None)
    if pos is None:
        bl.append(bench)
    else:
        bl[pos] = bench
    A = S.get("accounts")
    if not isinstance(A, dict) or not isinstance(A.get("list"), list):
        swdata.die("SW_DATA.accounts.list が見つかりません")
    row = {k: acc[k] for k in need}
    row["via"] = f"ベンチマーク（{ch['collected_at']}）"
    lp = next((i for i, r in enumerate(A["list"]) if r.get("u") == handle), None)
    if lp is None:
        A["list"].append(row)
    else:
        A["list"][lp] = row
    # accounts.total は「フォロー中で採点した候補の数」なので、ベンチマークで足したアカウントでは増やさない
    bad = [c for c in checks if not c["ok"]]
    print(f"@{handle}：{bench['n']}件（{bench['range'][0]}〜{bench['range'][1]}）・いいね中央値 {st['median']}・1,000超 {st['over1000']}件・上位{len(bench['top'])}件")
    print(f"synthesis との照合：{len(checks) - len(bad)}/{len(checks)} 一致" + "".join(f"\n  食い違い：{c['label']} synthesis {c['claimed']} → items {c['computed']}" for c in bad))
    print(f"参考アカウント：{len(A['list'])}件（{'置き換え' if lp is not None else '追加'}）・ベンチマーク：{len(bl)}件")
    swdata.save(doc, a.dry_run)


if __name__ == "__main__":
    main()
