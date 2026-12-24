"""利用者が送ったファイル（<名前>_ai_tools.zip か、それを開いたフォルダ）から、まだ入れていない動画だけを取り出す。

usage (リポジトリのルートで):
  python3 -I .claude/skills/monthly-source-refresh/scripts/take_in.py <zip か フォルダ> --out <作業フォルダ>

読むのは nova/th.json（記事と英訳）と *_tools_guide.json（ツール別の活用例）だけ。中のプログラムは動かさない。
  - 実務論点マップに同じ動画（URL）があるものは外す。何度送っても増えない。
  - 記事番号は、今ある番号の続きに振り直す（送られた番号が 1 から始まっていても、前の記事を上書きしない）。
書き出すもの:
  th_<コーパス>.json     そのまま notes_th.py check → apply に渡す
  guide_<コーパス>.json  新しい動画の活用例があるツールだけ（AIツール活用方法に足す材料。data/aitools-howto/README.md）
新しい動画が0本なら何も書かず、その旨を出して終了コード0。形が違うときは終了コード2。
"""
import json, os, re, sys, zipfile
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import die
from notes_th import read

MAX = 20 * 1024 * 1024  # 1ファイルの上限


def vid(u):
    m = re.search(r"(?:v=|youtu\.be/|/shorts/|/live/|/embed/)([\w-]{11})", str(u or ""))
    return "yt:" + m.group(1) if m else str(u or "").split("#")[0].rstrip("/")


def members(src):
    """{名前: 中身} を返す。必要な JSON だけをメモリに読む（ディスクに展開しない）。"""
    want = lambda n: re.search(r"(^|/)nova/th\.json$", n) or re.search(r"(^|/)[^/]*tools_guide\.json$", n)
    out = {}
    if os.path.isdir(src):
        for d, _, fs in os.walk(src):
            for f in fs:
                p = os.path.join(d, f); n = os.path.relpath(p, src).replace(os.sep, "/")
                if want(n):
                    if os.path.getsize(p) > MAX: die(f"{n} が大きすぎる")
                    with open(p, encoding="utf-8") as h: out[n] = h.read()
    elif os.path.isfile(src) and zipfile.is_zipfile(src):
        with zipfile.ZipFile(src) as z:
            for i in z.infolist():
                n = i.filename.replace("\\", "/")
                if want(n):
                    if i.file_size > MAX: die(f"{n} が大きすぎる")
                    out[n] = z.read(i).decode("utf-8")
    else: die(f"{src} は zip でもフォルダでもない")
    return out


def parse(name, text):
    try: return json.loads(text)
    except ValueError as e: die(f"{name} を JSON として読めない（{e}）")


def main(src, out):
    got = members(src)
    th = [n for n in got if n.endswith("nova/th.json")]
    if len(th) != 1: die(f"nova/th.json が1つ要る（見つかったのは {len(th)}）")
    b = parse(th[0], got[th[0]])
    if not isinstance(b, dict) or not isinstance(b.get("articles"), list) or not b["articles"] or not isinstance(b.get("en"), dict):
        die('nova/th.json は {"articles": [...], "en": {...}} の形にする')
    arts = b["articles"]
    if any(not isinstance(a, dict) or not a.get("id") or not a.get("u") or not a.get("k") for a in arts): die("id・u・k の無い記事がある")
    ks = {a["k"] for a in arts}
    if len(ks) != 1: die("1つの zip に入れるコーパスは1つ: " + ", ".join(sorted(map(str, ks))))
    k = ks.pop()
    _, _, _, have = read("NOTE_ARTICLES"); _, _, _, corp = read("NOTE_CORPORA")
    if k not in {c["id"] for c in corp}: die(f"コーパス {k} が NOTE_CORPORA に無い（新しい情報源は、利用者が頼んだときだけ足す）")
    known = {vid(a.get("u")): a["id"] for a in have}
    top = max((int(m.group(1)) for a in have if (m := re.fullmatch(re.escape(k) + r"(\d+)", a["id"]))), default=0)
    new, en, ids, dup, seen = [], {}, {}, [], set()
    for a in sorted(arts, key=lambda x: str(x.get("d"))):  # 古い順に続きの番号を振る
        v = vid(a["u"])
        if v in known: dup.append(known[v]); continue
        if v in seen: die(f"ファイルの中で同じ動画が2回ある: {a['u']}")
        seen.add(v); top += 1; nid = f"{k}{top}"; ids[a["id"]] = nid
        if a["id"] in b["en"]: en[nid] = b["en"][a["id"]]
        new.append({**a, "id": nid})
    print(f"受け取った {len(arts)} 本（{k}）：取り込み済み {len(dup)}・新しい動画 {len(new)}")
    if not new: print("足すものは無い"); return
    os.makedirs(out, exist_ok=True)
    p = os.path.join(out, f"th_{k}.json")
    with open(p, "w", encoding="utf-8") as f: json.dump({"articles": new, "en": en}, f, ensure_ascii=False, indent=1)
    ds = sorted(str(a.get("d")) for a in new)
    print(f"  番号 {new[0]['id']}〜{new[-1]['id']}、公開日 {ds[0]}〜{ds[-1]} → {p}")
    guide = []
    for n in sorted(got):
        if n in th: continue
        g = parse(n, got[n])
        if not isinstance(g, list): die(f"{n} は配列にする")
        for t in g:
            cs = [c for c in t.get("cases", []) if vid(c.get("u")) in seen]
            if cs: guide.append({**t, "cases": cs})
    if guide:
        p = os.path.join(out, f"guide_{k}.json")
        with open(p, "w", encoding="utf-8") as f: json.dump(guide, f, ensure_ascii=False, indent=1)
        print(f"  新しい活用例 {sum(len(t['cases']) for t in guide)} 件（{len(guide)} ツール）→ {p}")
    else: print("  ツール別の活用例は無い（*_tools_guide.json が無いか、新しい動画の例が無い）")


if __name__ == "__main__":
    a = sys.argv[1:]
    if len(a) != 3 or a[1] != "--out": print(__doc__); sys.exit(2)
    main(a[0], a[2])
