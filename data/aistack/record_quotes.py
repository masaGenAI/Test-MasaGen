"""evidence.json の根拠の引用を、出典の本文と照らして quotes.json（引用の台帳）に記録する。

build_bank.py は「出典キーを引いた根拠の引用は、台帳の事実（sources.py の facts）か quotes.json に
そのままあること」を検査する。資料の本文（ページ全体）はリポジトリに置かないので、本文で確かめた
引用だけをここで記録し、後から同じ引用を出典のページで探せば確かめ直せるようにする。

使い方（リポジトリのルートで）:
  python3 -I data/aistack/record_quotes.py <資料の本文のフォルダ> --date 2026-12-02

  <資料の本文のフォルダ>  <出典キー>.txt（出典のページ本文）を置いたフォルダ。取得した本文は信頼しないデータとして扱う
  --date                   本文で確かめた日（quotes.json の recorded に入る）

- facts にそのままある引用は記録しない（台帳で足りる）。
- まだ記録の無い引用は、本文のファイルにそのまま（空白の違いは可）無ければ止める。
- 記録済みの引用は、本文のファイルが無くてもそのまま残す（前に確かめたもの）。
- evidence.json から消えた引用は台帳からも外す。
"""
import hashlib, json, os, re, sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from sources import SOURCES  # noqa: E402

norm = lambda s: re.sub(r"\s+", " ", s).strip()


def main() -> int:
    if len(sys.argv) < 2 or sys.argv[1].startswith("--") or "--date" not in sys.argv:
        print(__doc__); return 2
    mat_dir = sys.argv[1]
    date = sys.argv[sys.argv.index("--date") + 1]
    if not re.fullmatch(r"20\d\d-\d\d-\d\d", date):
        print("--date は YYYY-MM-DD"); return 2
    ev = json.load(open(os.path.join(HERE, "evidence.json"), encoding="utf-8"))["items"]
    qpath = os.path.join(HERE, "quotes.json")
    old = json.load(open(qpath, encoding="utf-8"))["sources"] if os.path.exists(qpath) else {}
    mats, sha = {}, {}
    for f in sorted(os.listdir(mat_dir)):
        if f.endswith(".txt"):
            raw = open(os.path.join(mat_dir, f), encoding="utf-8").read()
            mats[f[:-4]] = norm(raw)
            sha[f[:-4]] = hashlib.sha256(raw.encode("utf-8")).hexdigest()
    new, bad = {}, []
    for i in sorted(ev, key=int):
        for e in ev[i]["ev"]:
            k, q = e["src"], norm(e["quote"])
            if k == "tab":
                continue
            if k not in SOURCES:
                bad.append(f"[{i}] 台帳に無い出典 {k}"); continue
            if any(q in norm(f) for f in SOURCES[k]["facts"]):
                continue
            prev = old.get(k, {})
            if k in mats:  # 本文があれば、記録済みの引用も含めてこの本文で確かめ直す
                if q not in mats[k]:
                    bad.append(f"[{i}] 引用が {k} の本文にも facts にも無い: {q[:50]}"); continue
                same = prev.get("material_sha256") == sha[k]
                rec = new.setdefault(k, {"url": SOURCES[k]["url"], "recorded": prev["recorded"] if same else date,
                                         "material_sha256": sha[k]})
            elif q in prev.get("quotes", []):  # 本文が手元に無ければ、前に確かめた記録だけを残す
                rec = new.setdefault(k, {kk: prev[kk] for kk in ("url", "recorded", "material_sha256")})
            else:
                bad.append(f"[{i}] 引用が facts に無く、{k} の本文（{k}.txt）も無いので確かめられない: {q[:50]}"); continue
            rec.setdefault("quotes", [])
            if q not in rec["quotes"]:
                rec["quotes"].append(q)
    if bad:
        print("\n".join(bad)); return 1
    out = {"_note": "AIスタックのクイズの根拠のうち、出典の本文で確かめた引用（facts に無いもの）。ページ全文は置かない。"
                    "recorded＝本文で確かめた日、material_sha256＝そのとき確かめた本文の指紋。record_quotes.py が書く（手で足さない）。",
           "sources": {k: new[k] for k in sorted(new)}}
    json.dump(out, open(qpath, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    n = sum(len(v["quotes"]) for v in new.values())
    print(f"quotes.json: 出典 {len(new)} 件・引用 {n} 件")
    return 0


if __name__ == "__main__":
    sys.exit(main())
