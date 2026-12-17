"""Side Work Hub「発信プラン」（The Origins 版）のデータを検査して SW_DATA に入れる。

usage:
    python3 data/sidework/plan_tc.py [--dry-run] [--file <plan_tc.json>]

- 入力：plan_tc.json（The Chronicles のロードマップに合わせて作り直した発信プラン）
- 出力：nova-app/src/parts/70-sidework/010-head.jsx の SW_DATA.plan_tc
  （旧プラン SW_DATA.plan は消さない。シリーズの並び・記念日の表は画面で「旧計画（参考）」として残す）
- 検査（1つでも外れたら何も書かない）：
    - ロードマップ（SW_DATA.chronicles）と合うこと：1月・2月のテーマ数・投稿数・1テーマの分数が、ロードマップの成果物の文に書かれている
    - 足し算：週ごとのテーマ数の月合計＝月のテーマ数、テーマ数×4＝投稿数、工程の分数の合計＝月の分数
    - 題材の候補：100件・id の重複なし・分野は cats の値・問いの形（「か」または「か（…）」で終わる）・下調べ済み（pre）は企画帳にある企画の id
    - 最初のテーマの案（starter）：月のテーマ数と同じ数・候補にある id・重複なし
    - フェーズの日付が続いている、画面への案内（go）は Side Work Hub にある画面、簡体字・キリル文字なし
- 本数の割り振り・分数の目安・層の定義・題材の候補は仮説（plan_tc.json の assume）。計画書に書いてあることは fixed。
"""
import argparse
import datetime
import json
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import swdata  # noqa: E402
from chronicles import PAGES, odd_chars  # noqa: E402

HERE = os.path.dirname(os.path.abspath(__file__))


def check(p, data):
    errs = []

    def need(cond, msg):
        if not cond:
            errs.append(msg)

    def s_(v):
        return isinstance(v, str) and v.strip() != ""

    for k in ("as_of", "lead", "theme_note", "note"):
        need(s_(p.get(k)), f"{k} が無い")
    for k in ("fixed", "assume"):
        need(isinstance(p.get(k), list) and p[k] and all(s_(x) for x in p[k]), f"{k}（文の並び）")
    ppt = p.get("posts_per_theme")
    need(ppt == len(p.get("accounts", [])) and ppt and ppt > 0, f"posts_per_theme {ppt} ≠ アカウント数 {len(p.get('accounts', []))}")
    need(len(p.get("personas", [])) >= 2 and all(s_(x.get("name")) and s_(x.get("who")) and x.get("layer") in ("light", "core") and x.get("needs") and x.get("formats") and s_(x.get("tone")) and x.get("avoid") and s_(x.get("check")) for x in p.get("personas", [])), "personas")
    steps = p.get("steps", [])
    need(len(steps) >= 5 and all(s_(x.get("t")) and s_(x.get("d")) and isinstance(x.get("jan"), int) and isinstance(x.get("feb"), int) and s_(x.get("tool")) and (x.get("go") is None or x.get("go") in PAGES) for x in steps), "steps（t・d・jan・feb・tool・go）")
    need(len(p.get("funnel", [])) >= 3 and all(s_(x.get("stage")) and s_(x.get("what")) and s_(x.get("aim")) and s_(x.get("measure")) and s_(x.get("when")) for x in p.get("funnel", [])), "funnel")

    # 月の目標：ロードマップの文と合うか、足し算が合うか
    mt = p.get("month_targets", {})
    road = {m["ym"]: m for m in ((data.get("chronicles") or {}).get("roadmap") or {}).get("months", [])}
    need(bool(road), "SW_DATA.chronicles のロードマップが無い（先に chronicles.py を通す）")
    wk = p.get("weeks", [])
    for key, col in (("2027-01", "jan"), ("2027-02", "feb")):
        t = mt.get(key) or {}
        need(all(isinstance(t.get(k), int) for k in ("themes", "posts", "min")), f"month_targets {key}")
        if not all(isinstance(t.get(k), int) for k in ("themes", "posts", "min")):
            continue
        out = (road.get(key) or {}).get("out", "")
        for frag in (f"{t['themes']}テーマ", f"{t['posts']}投稿", f"制作{t['min']}分以内/テーマ"):
            need(frag in out, f"{key}: ロードマップの成果物に「{frag}」が無い（ロードマップ：{out}）")
        need(t["themes"] * (ppt or 0) == t["posts"], f"{key}: テーマ数×{ppt} ≠ 投稿数")
        sm = sum(w.get("themes", 0) for w in wk if str(w.get("start", "")).startswith(key))
        need(sm == t["themes"], f"{key}: 週ごとのテーマ数の合計 {sm} ≠ {t['themes']}")
        ms = sum(x.get(col, 0) for x in steps if isinstance(x.get(col), int))
        need(ms == t["min"], f"{key}: 工程の分数の合計 {ms} ≠ {t['min']}")
        st = (p.get("starter") or {}).get(key, [])
        need(len(st) == t["themes"] and len(set(st)) == len(st), f"{key}: 最初のテーマの案は {t['themes']}件（今 {len(st)}）で重複なし")
    prev = None
    for w in wk:
        try:
            d = datetime.date.fromisoformat(w.get("start", ""))
            need(d.weekday() == 0, f"週 {w.get('n')}: start {w.get('start')} が月曜でない")
            need(prev is None or (d - prev).days == 7, f"週 {w.get('n')}: 前の週から7日でない")
            prev = d
        except ValueError:
            need(False, f"週 {w.get('n')}: start の日付")
        need(isinstance(w.get("themes"), int) and w["themes"] > 0, f"週 {w.get('n')}: themes")
    need(isinstance(p.get("gate_themes"), int) and isinstance(p.get("after_per_week"), int) and p.get("after_per_week", 0) > 0, "gate_themes・after_per_week")
    gate = next((g.get("gate", "") for g in ((data.get("chronicles") or {}).get("roadmap") or {}).get("gates", []) if g.get("line") == "Media"), "")
    need(f"{p.get('gate_themes')}テーマ" in gate, f"gate_themes {p.get('gate_themes')} がロードマップの Media のゲート（{gate}）と合わない")

    ph = p.get("phases", [])
    need(len(ph) >= 3, "phases")
    last = None
    for x in ph:
        need(s_(x.get("name")) and s_(x.get("goal")) and s_(x.get("next")) and x.get("do") and x.get("src") in ("plan", "assume"), f"phase {x.get('n')}: name・goal・do・next・src")
        try:
            a, b = datetime.date.fromisoformat(x.get("from", "")), datetime.date.fromisoformat(x.get("to", ""))
            need(a <= b, f"phase {x.get('n')}: from > to")
            need(last is None or (a - last).days == 1, f"phase {x.get('n')}: 前のフェーズの翌日から始まっていない")
            last = b
        except ValueError:
            need(False, f"phase {x.get('n')}: 日付")
    need(len(p.get("measure", [])) >= 3 and all(isinstance(r, list) and len(r) == 3 for r in p.get("measure", [])), "measure は [測る数字, 基準, 見直し方]")
    need(len(p.get("weekly", [])) >= 5, "weekly")

    cats = [c[0] for c in p.get("cats", [])]
    th = p.get("themes", [])
    need(len(th) == 100, f"題材の候補は100件（今 {len(th)}）")
    ids = [t.get("id") for t in th]
    need(len(set(ids)) == len(ids) and all(re.match(r"^o\d{3}$", i or "") for i in ids), "題材の id（o001 の形・重複なし）")
    qs = [t.get("q") for t in th]
    need(len(set(qs)) == len(qs), "題材の問いが重なっている")
    eps = {e["id"] for k in ("wine", "history") for e in (data.get(k) or {}).get("episodes", [])}
    for t in th:
        need(t.get("cat") in cats, f"{t.get('id')}: 分野「{t.get('cat')}」")
        need(s_(t.get("q")) and re.search(r"か(（[^）]*）)?$", t.get("q", "")) is not None, f"{t.get('id')}: 問いの形（「…か」）になっていない：{t.get('q')}")
        for e in t.get("pre", []):
            need(e in eps, f"{t.get('id')}: 下調べ済みの企画 {e} が企画帳に無い")
    for key, st in (p.get("starter") or {}).items():
        need(all(i in ids for i in st), f"starter {key}: 候補に無い id")
    alls = [i for st in (p.get("starter") or {}).values() for i in st]
    need(len(set(alls)) == len(alls), "starter：同じ題材が2つの月に入っている")
    oc = odd_chars(json.dumps(p, ensure_ascii=False))
    need(not oc, "簡体字・キリル文字：" + "".join(sorted(set(oc))))
    return errs


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--dry-run", action="store_true")
    ap.add_argument("--file", default=os.path.join(HERE, "plan_tc.json"))
    a = ap.parse_args()
    with open(a.file, encoding="utf-8") as f:
        p = json.load(f)
    doc = swdata.load()
    errs = check(p, doc["data"])
    if errs:
        print("止めました（何も書いていません）：", file=sys.stderr)
        for e in errs:
            print("  " + e, file=sys.stderr)
        sys.exit(1)
    doc["data"]["plan_tc"] = p
    swdata.save(doc, dry_run=a.dry_run)
    mt = p["month_targets"]
    print(f"発信プラン（The Origins 版）：層{len(p['personas'])}・工程{len(p['steps'])}・フェーズ{len(p['phases'])}・週{len(p['weeks'])}・"
          f"1月 {mt['2027-01']['themes']}テーマ/{mt['2027-01']['posts']}投稿・2月 {mt['2027-02']['themes']}テーマ/{mt['2027-02']['posts']}投稿・題材の候補{len(p['themes'])}件"
          f"（下調べ済み {sum(1 for t in p['themes'] if t.get('pre'))}件）")


if __name__ == "__main__":
    main()
