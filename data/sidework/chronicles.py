"""Side Work Hub の区分「事業構想（The Chronicles）」のデータを検査して SW_DATA に入れる。

usage:
    python3 data/sidework/chronicles.py [--dry-run] [--file <chronicles.json>]

- 入力：chronicles.json（計画書「The Chronicles｜事業構想・媒体・ツール・ロードマップ」2026-12-18 を画面用に写した原稿）
- 出力：nova-app/src/parts/70-sidework/010-head.jsx の SW_DATA.chronicles
- 検査（1つでも外れたら何も書かない）：
    - 件数：柱3・シリーズ3・事業ライン5・AI産業のレイヤー8（L7〜L1＋横断）・記事の構成7・製品5（開発順1〜5）・月13（2026-12〜2027-12）・検証ゲート6
    - 足し算：契約済の合計＝existing、追加候補の合計＝add、existing＋add＝initial_total、＋後続＝with_cloud、
      月商目標の合計＝year_total、12月の配分の合計＝12月の月商目標
    - 画面への案内（go）は Side Work Hub にある画面、他のハブへの案内（hash）は「ハブ/タブ」の形
    - リンクは https、簡体字・キリル文字なし
- 計画書の数字（価格・予算・月商目標）は仮説。画面にも仮説と出す。計画書を直したら chronicles.json を直してここを通す。
"""
import argparse
import json
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import swdata  # noqa: E402

HERE = os.path.dirname(os.path.abspath(__file__))
PAGES = {"home", "market", "media", "accounts", "planx", "plans", "neta", "m1", "video", "pipeline", "tools", "connect", "muse", "gate", "quality", "sources", "rules",
         "vision", "lines", "roadmap", "budget", "platform", "origins"}
HUBS = {"megatech", "consulting", "sidework", "finance", "certification"}
LINES = ["Media", "Publishing", "Digital Products", "AI Productivity", "Localization", "Research"]


def odd_chars(t):
    out = []
    for ch in t:
        if "\u0400" <= ch <= "\u052f":
            out.append(ch)
        elif "\u4e00" <= ch <= "\u9fff":
            try:
                ch.encode("cp932")
            except UnicodeEncodeError:
                out.append(ch)
    return out


def check(c):
    errs = []

    def need(cond, msg):
        if not cond:
            errs.append(msg)

    def s_(v):
        return isinstance(v, str) and v.strip() != ""

    for k in ("as_of", "brand", "tagline_en", "tagline_ja", "lead", "source_note", "first_task", "series_note", "media_note", "media_revenue", "stack_note"):
        need(s_(c.get(k)), f"{k} が無い")
    need(re.match(r"^\d{4}-\d{2}-\d{2}$", c.get("as_of", "")) is not None, "as_of は YYYY-MM-DD")
    need(len(c.get("pillars", [])) == 3, "pillars は3つ")
    ser = c.get("series", [])
    need(len(ser) == 3 and all(s_(x.get("name")) and s_(x.get("concept")) and s_(x.get("tagline")) and x.get("themes") for x in ser), "series は3つ（name・concept・themes・tagline）")
    for x in ser:
        h = x.get("hub")
        need(h is None or (h.get("go") in PAGES and s_(h.get("note"))), f"series {x.get('id')}: hub.go が Side Work Hub の画面でない")
    need(len(c.get("media_channels", [])) >= 4 and all(s_(x.get("name")) and s_(x.get("use")) and s_(x.get("prio")) for x in c.get("media_channels", [])), "media_channels")
    need(len(c.get("media_tools", [])) >= 10 and all(s_(x.get("step")) and x.get("tools") and s_(x.get("use")) for x in c.get("media_tools", [])), "media_tools")
    need(len(c.get("media_flow", [])) >= 5, "media_flow")
    lines = c.get("lines", [])
    need([x.get("name") for x in lines] == ["Publishing", "Digital Products", "AI Productivity", "Localization", "Research"], "lines は Publishing・Digital Products・AI Productivity・Localization・Research の順")
    for x in lines:
        w = f"line {x.get('name')}"
        need(s_(x.get("what")) and s_(x.get("revenue")) and s_(x.get("start")), f"{w}: what・revenue・start")
        need(isinstance(x.get("channels"), list) and x["channels"] and all(isinstance(r, list) and len(r) == 2 for r in x["channels"]), f"{w}: channels は [優先度, 媒体] の並び")
        for n in x.get("nova", []):
            hb = (n.get("hash") or "").split("/")
            need(len(hb) == 2 and hb[0] in HUBS and re.match(r"^[a-z0-9_-]+$", hb[1] or "") is not None and s_(n.get("t")), f"{w}: nova の hash「{n.get('hash')}」")
    st = c.get("stack", [])
    need([x.get("l") for x in st] == ["L7", "L6", "L5", "L4", "L3", "L2", "L1", "横断"], "stack は L7〜L1＋横断 の8行")
    need(len(c.get("article", [])) == 7, "article は7項目")
    pr = c.get("products", [])
    need([x.get("n") for x in pr] == [1, 2, 3, 4, 5] and all(s_(x.get("name")) and s_(x.get("fn")) and s_(x.get("price")) for x in pr), "products は開発順1〜5")
    need(len(c.get("tech", [])) >= 8, "tech")
    p = c.get("platform", {})
    need(all(p.get(k) for k in ("inputs", "steps", "db", "engine", "outputs", "tail", "repo", "repo_note")), "platform の項目")
    need([o[0] for o in p.get("outputs", [])] == LINES, "platform.outputs は6事業の順")

    b = c.get("budget", {})
    it = b.get("items", [])
    need(all(s_(x.get("name")) and isinstance(x.get("yen"), int) and x.get("group") in ("existing", "add", "later") for x in it), "budget.items（name・yen・group）")
    sm = lambda g: sum(x["yen"] for x in it if x.get("group") == g and isinstance(x.get("yen"), int))
    need(sm("existing") == b.get("existing"), f"契約済の合計 {sm('existing')} ≠ existing {b.get('existing')}")
    need(sm("add") == b.get("add"), f"追加候補の合計 {sm('add')} ≠ add {b.get('add')}")
    need(b.get("existing", 0) + b.get("add", 0) == b.get("initial_total"), "existing＋add ≠ initial_total")
    need(b.get("initial_total", 0) + sm("later") == b.get("with_cloud"), "initial_total＋後続 ≠ with_cloud")
    need(isinstance(b.get("add_cap"), int), "add_cap")

    r = c.get("roadmap", {})
    ms = r.get("months", [])
    want = ["2026-12"] + [f"2027-{m:02d}" for m in range(1, 13)]
    need([m.get("ym") for m in ms] == want, "roadmap.months は 2026-12〜2027-12 の13か月")
    need(all(s_(m.get("focus")) and s_(m.get("out")) and (m.get("target") is None or isinstance(m.get("target"), int)) for m in ms), "roadmap.months の focus・out・target")
    tot = sum(m["target"] for m in ms if isinstance(m.get("target"), int))
    need(tot == r.get("year_total"), f"月商目標の合計 {tot} ≠ year_total {r.get('year_total')}")
    mix = r.get("dec_mix", [])
    need([x[0] for x in mix] == LINES, "dec_mix は6事業の順")
    if ms and isinstance(ms[-1].get("target"), int):
        need(sum(x[1] for x in mix) == ms[-1]["target"], f"12月の配分の合計 {sum(x[1] for x in mix)} ≠ 12月の月商目標 {ms[-1]['target']}")
    need([g.get("line") for g in r.get("gates", [])] == LINES and all(s_(g.get("gate")) for g in r.get("gates", [])), "gates は6事業の順")

    need(len(c.get("synergy", [])) >= 6, "synergy")
    stt = c.get("status", {})
    need(all(isinstance(stt.get(k), list) and stt[k] for k in ("fixed", "hypo", "todo")), "status（fixed・hypo・todo）")
    for h in c.get("hub_map", []):
        need(h.get("go") in PAGES and s_(h.get("plan")) and s_(h.get("t")) and s_(h.get("d")), f"hub_map: {h.get('plan')} の go「{h.get('go')}」")
    for n, u in c.get("links", []):
        need(s_(n) and isinstance(u, str) and re.match(r"^https://[^\s\"'<>]+$", u) is not None, f"links: {n} の URL")
    oc = odd_chars(json.dumps(c, ensure_ascii=False))
    need(not oc, "簡体字・キリル文字：" + "".join(sorted(set(oc))))
    return errs


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--dry-run", action="store_true")
    ap.add_argument("--file", default=os.path.join(HERE, "chronicles.json"))
    a = ap.parse_args()
    with open(a.file, encoding="utf-8") as f:
        c = json.load(f)
    errs = check(c)
    if errs:
        print("止めました（何も書いていません）：", file=sys.stderr)
        for e in errs:
            print("  " + e, file=sys.stderr)
        sys.exit(1)
    doc = swdata.load()
    doc["data"]["chronicles"] = c
    swdata.save(doc, dry_run=a.dry_run)
    r = c["roadmap"]
    print(f"The Chronicles：柱3・シリーズ3・事業ライン5・製品5・レイヤー8・月{len(r['months'])}・ゲート{len(r['gates'])}・"
          f"月額 {c['budget']['existing']:,}＋{c['budget']['add']:,}＝{c['budget']['initial_total']:,}円・年間目標 {r['year_total']}万円")


if __name__ == "__main__":
    main()
