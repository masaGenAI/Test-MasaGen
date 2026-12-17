"""Side Work Hub「The Origins の台本」（下調べと台本の下書き）のデータを作り、検査して SW_DATA に入れる。

usage:
    python3 data/sidework/origins.py --merge <res.json> [--ver <ver.json>]   # 調べ役の結果（と照合役の結果）を origins.json に足す・置き換える
    python3 data/sidework/origins.py [--dry-run]                             # origins.json を検査して SW_DATA.origins に入れる

- origins.json：{"as_of", "note", "themes":[{id, q, title_ja, title_en, answer, facts[], disputed[], script_ja[], script_en[], caution, unverified[], audit}]}
    - facts は企画帳と同じ形：{t, src, url, tier(S/A/B/C), verified(bool), v:{verdict, quote[], url, note, date}}
      verdict は 一致／一部一致／不一致／原文なし／開けない（照合役が出典を開き直した結果）。verified は verdict が「一致」のときだけ true
    - 企画帳に出典つきの企画がある題材は "ep":"w14" を持ち、facts を持たない（画面は企画帳の事実を使う。台本の番号は企画の事実の番号）
- --merge の決まり：
    - 照合役の結果が無い事実は verified=false・v なし（「要原文確認」と出る）
    - t_fixed があれば事実の文を直し、元の文を t_old に残す。一部一致は、本文で確かめられる範囲に直した文になるので「一致」として扱い、メモにそう書く。
      alt があれば出典を付け替え、元の出典を src_old・url_old に残す
    - 台本は照合役が返した監査後の全文を採る（無ければ調べ役のもの）
- 検査（1つでも外れたら何も書かない）：
    - id は発信プラン（SW_DATA.plan_tc）の題材にあり、q が同じ。重複なし
    - ep がある題材：企画帳にその企画があり、台本の事実の番号が企画の事実の範囲内
    - ep がない題材：事実が3件以上、url は https、tier は S/A/B/C、verified=true は verdict「一致」で quote がある
    - 台本：日本語は5〜7行・ナレーション合計150〜300字、英語は合計75〜150語、事実の番号は範囲内、
      「不一致」「原文なし」の事実を台本が使っていない
    - 簡体字・キリル文字なし（出典の抜き書きは原文のままなので除く）、「確認済み」と書いていない（照合役のメモの語は取り込むときに言い換える）
"""
import argparse
import json
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import swdata  # noqa: E402
from chronicles import odd_chars  # noqa: E402

HERE = os.path.dirname(os.path.abspath(__file__))
FILE = os.path.join(HERE, "origins.json")
VERDICTS = ("一致", "一部一致", "不一致", "原文なし", "開けない")
URL = re.compile(r"^https://[^\s\"'<>]+$")


def load_file():
    if os.path.exists(FILE):
        with open(FILE, encoding="utf-8") as f:
            return json.load(f)
    return {"as_of": "", "note": "", "themes": []}


def merge(res_path, ver_path, today):
    doc = load_file()
    res = json.load(open(res_path, encoding="utf-8")).get("themes", [])
    ver = {t["id"]: t for t in (json.load(open(ver_path, encoding="utf-8")).get("themes", []) if ver_path else [])}
    by = {t["id"]: t for t in doc["themes"]}
    for r in res:
        v = ver.get(r["id"]) or {}
        t = {k: r.get(k) for k in ("id", "q", "title_ja", "title_en", "answer") if r.get(k) is not None}
        if r.get("ep"):
            t["ep"] = r["ep"]
        else:
            vf = {f.get("n"): f for f in v.get("facts", [])}
            facts = []
            for n, f in enumerate(r.get("facts", [])):
                o = {"t": f.get("t"), "src": f.get("src"), "url": f.get("url"), "tier": f.get("tier"), "verified": False}
                x = vf.get(n)
                if x:
                    alt = x.get("alt") or None
                    if alt and alt.get("url"):
                        o["src_old"], o["url_old"] = o["src"], o["url"]
                        o["src"], o["url"], o["tier"] = alt.get("src") or o["src"], alt["url"], alt.get("tier") or o["tier"]
                    verdict, note = x.get("verdict"), (x.get("note") or "").replace("確認済み", "確かめた")
                    fixed = (x.get("t_fixed") or "").strip()
                    if fixed and fixed != o["t"] and verdict in ("一致", "一部一致"):
                        o["t_old"], o["t"] = o["t"], fixed
                        if verdict == "一部一致":
                            # 本文で確かめられる範囲に文を直したので、直したあとの文は本文と一致する
                            verdict, note = "一致", ("元の文は本文と一部だけ一致していたので、本文で確かめられる範囲に文を直した。" + note)
                    q = x.get("quote") or (alt or {}).get("quote") or []
                    if isinstance(q, str):
                        q = [q]
                    o["v"] = {"verdict": verdict, "quote": [s for s in q if s], "url": x.get("url") or o["url"], "note": note, "date": today}
                    o["verified"] = verdict == "一致" and bool(o["v"]["quote"])
                facts.append(o)
            t["facts"] = facts
        t["disputed"] = r.get("disputed") or []
        t["script_ja"] = v.get("script_ja") or r.get("script_ja") or []
        t["script_en"] = v.get("script_en") or r.get("script_en") or []
        t["caution"] = r.get("caution") or ""
        t["unverified"] = r.get("unverified") or []
        if v.get("audit"):
            t["audit"] = v["audit"]
        by[t["id"]] = t
    doc["themes"] = sorted(by.values(), key=lambda t: t["id"])
    doc["as_of"] = today
    with open(FILE, "w", encoding="utf-8") as f:
        json.dump(doc, f, ensure_ascii=False, indent=1)
    print(f"origins.json：{len(res)}題材を足した（合計 {len(doc['themes'])}）")


def check(doc, data):
    errs = []

    def need(cond, msg):
        if not cond:
            errs.append(msg)

    def s_(v):
        return isinstance(v, str) and v.strip() != ""

    plan = {t["id"]: t for t in (data.get("plan_tc") or {}).get("themes", [])}
    eps = {e["id"]: e for k in ("wine", "history") for e in (data.get(k) or {}).get("episodes", [])}
    need(bool(plan), "SW_DATA.plan_tc が無い（先に plan_tc.py を通す）")
    need(re.match(r"^\d{4}-\d{2}-\d{2}$", doc.get("as_of") or "") is not None and s_(doc.get("note")), "as_of・note")
    ids = [t.get("id") for t in doc.get("themes", [])]
    need(len(set(ids)) == len(ids), "題材の id が重なっている")
    for t in doc.get("themes", []):
        w = t.get("id")
        need(w in plan and plan.get(w, {}).get("q") == t.get("q"), f"{w}: 発信プランの題材に無い、または問いが違う")
        for k in ("title_ja", "title_en", "answer"):
            need(s_(t.get(k)), f"{w}: {k}")
        if t.get("ep"):
            need(t["ep"] in eps, f"{w}: 企画 {t['ep']} が企画帳に無い")
            need("facts" not in t, f"{w}: ep がある題材は facts を持たない")
            facts = (eps.get(t["ep"]) or {}).get("facts", [])
            banned = {j for j, f in enumerate(facts) if (f.get("v") or {}).get("verdict") in ("不一致", "原文なし")}
        else:
            facts = t.get("facts") or []
            need(len(facts) >= 3, f"{w}: 事実は3件以上（今 {len(facts)}）")
            for j, f in enumerate(facts):
                need(s_(f.get("t")) and s_(f.get("src")) and URL.match(f.get("url") or "") is not None and f.get("tier") in ("S", "A", "B", "C"), f"{w} 事実{j + 1}: t・src・url(https)・tier")
                v = f.get("v")
                need(isinstance(f.get("verified"), bool), f"{w} 事実{j + 1}: verified")
                if v is not None:
                    need(v.get("verdict") in VERDICTS, f"{w} 事実{j + 1}: verdict「{v.get('verdict')}」")
                need(not f.get("verified") or (v and v.get("verdict") == "一致" and v.get("quote")), f"{w} 事実{j + 1}: verified=true は verdict「一致」で quote が要る")
            banned = {j for j, f in enumerate(facts) if (f.get("v") or {}).get("verdict") in ("不一致", "原文なし")}
        ja, en = t.get("script_ja") or [], t.get("script_en") or []
        need(5 <= len(ja) <= 7, f"{w}: 日本語の台本は5〜7行（今 {len(ja)}）")
        chars = sum(len(r.get("line") or "") for r in ja)
        need(150 <= chars <= 300, f"{w}: 日本語のナレーションは合計150〜300字（今 {chars}）")
        words = sum(len((r.get("line") or "").split()) for r in en)
        need(75 <= words <= 150, f"{w}: 英語は合計75〜150語（今 {words}）")
        used = set()
        for lab, rows in (("日本語", ja), ("英語", en)):
            for i, r in enumerate(rows):
                need(s_(r.get("line")), f"{w} {lab}{i + 1}行目: line")
                fs = r.get("facts")
                need(isinstance(fs, list) and all(isinstance(x, int) and 0 <= x < len(facts) for x in fs), f"{w} {lab}{i + 1}行目: 事実の番号 {fs}（事実は {len(facts)}件）")
                if isinstance(fs, list):
                    used.update(x for x in fs if isinstance(x, int))
        need(any(r.get("facts") for r in ja), f"{w}: 日本語の台本が事実を1つも指していない")
        need(not (used & banned), f"{w}: 台本が「不一致」「原文なし」の事実 {sorted(x + 1 for x in used & banned)} を使っている")
        txt = json.dumps(t, ensure_ascii=False)
        # 出典の抜き書き（v.quote）は原文のままなので、文字の検査から外す（原文に他言語の字が入ることがある）
        bare = json.loads(txt)
        for f in bare.get("facts", []):
            if isinstance(f.get("v"), dict):
                f["v"]["quote"] = []
        oc = odd_chars(json.dumps(bare, ensure_ascii=False))
        need(not oc, f"{w}: 簡体字・キリル文字 {''.join(sorted(set(oc)))}")
        need("確認済み" not in txt, f"{w}: 「確認済み」と書かない")
    return errs


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--dry-run", action="store_true")
    ap.add_argument("--merge")
    ap.add_argument("--ver")
    ap.add_argument("--date", default="2026-12-18")
    ap.add_argument("--file")
    a = ap.parse_args()
    global FILE
    if a.file:
        FILE = a.file
    if a.merge:
        merge(a.merge, a.ver, a.date)
        return
    doc = load_file()
    sw = swdata.load()
    errs = check(doc, sw["data"])
    if errs:
        print("止めました（何も書いていません）：", file=sys.stderr)
        for e in errs:
            print("  " + e, file=sys.stderr)
        sys.exit(1)
    sw["data"]["origins"] = doc
    swdata.save(sw, dry_run=a.dry_run)
    fs = [f for t in doc["themes"] for f in t.get("facts", [])]
    print(f"The Origins の台本：{len(doc['themes'])}題材（企画帳の事実を使うもの {sum(1 for t in doc['themes'] if t.get('ep'))}）・"
          f"新しい事実 {len(fs)}件・原文で一致 {sum(1 for f in fs if f.get('verified'))}件")


if __name__ == "__main__":
    main()
