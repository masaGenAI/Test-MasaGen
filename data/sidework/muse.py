"""Side Work Hub「Museで回す」のデータを検査して SW_DATA に入れる。

usage:
    python3 data/sidework/muse.py [--dry-run]

- 入力：muse.json（画面の原稿）と muse_facts.json（事実の根拠。2026-12-17 時点の調査）
- 出力：nova-app/src/parts/70-sidework/010-head.jsx の SW_DATA
    - SW_DATA.muse（tool・connect を除いた原稿＋muse_facts.json の使い方の例）
    - SW_DATA.tools に1件、SW_DATA.connect.items に1件（同じ name は置き換え）
- 検査（1つでも外れたら何も書かない）：
    - check は page（記事で確認）／search（検索で確認）／none（未確認）／rule（このハブの決まり）のどれか
    - page・search の項目には src があり、src の URL はすべて muse_facts.json に載っているもの
      （muse_facts.json に無い出典＝確かめていない事実を足さないため）
    - 割り振り表の who は muse／both／human、go は Side Work Hub にある画面
    - tools・connect の項目は、既存の項目と同じキーの組
"""
import argparse
import json
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import swdata  # noqa: E402

HERE = os.path.dirname(os.path.abspath(__file__))
CHECKS = {"page", "search", "none", "rule"}
WHO = {"muse", "both", "human"}
PAGES = {"home", "market", "media", "accounts", "planx", "plans", "neta", "m1", "video", "pipeline", "tools", "connect", "muse", "gate", "quality", "sources", "rules"}


def fact_urls(f):
    urls = set()

    def walk(x):
        if isinstance(x, dict):
            for k, v in x.items():
                if k in ("src",) and isinstance(v, list):
                    urls.update(v)
                elif k == "url" and isinstance(v, str):
                    urls.add(v)
                else:
                    walk(v)
        elif isinstance(x, list):
            for v in x:
                walk(v)

    walk(f)
    return urls


def check(m, facts):
    errs = []
    urls = fact_urls(facts)

    def item(where, it, need_src=True):
        c = it.get("check")
        if c not in CHECKS:
            errs.append(f"{where}: check が {sorted(CHECKS)} のどれでもない：{c!r}")
            return
        src = it.get("src", [])
        if not isinstance(src, list):
            errs.append(f"{where}: src が配列ではない")
            return
        if c in ("page", "search") and need_src and not src:
            errs.append(f"{where}: check={c} なのに src が空")
        for u in src:
            if u not in urls:
                errs.append(f"{where}: muse_facts.json に無い出典：{u}")
        for k in ("t", "d", "text"):
            if k in it and not str(it[k]).strip():
                errs.append(f"{where}: {k} が空")

    if m.get("as_of") != facts.get("as_of"):
        errs.append(f"as_of が muse_facts.json（{facts.get('as_of')}）と違う：{m.get('as_of')}")
    for key in ("basics", "features", "not_yet", "cautions", "prompts"):
        arr = m.get(key)
        if not isinstance(arr, list) or not arr:
            errs.append(f"{key} が空")
            continue
        for i, it in enumerate(arr):
            item(f"{key}[{i}]", it)
    if len(m.get("prompts", [])) != 4:
        errs.append(f"依頼文は4本のはず：{len(m.get('prompts', []))}本")
    for i, p in enumerate(m.get("prompts", [])):
        if len(p.get("text", "")) < 200:
            errs.append(f"prompts[{i}]: 依頼文が短すぎる")
    stages = [s.get("stage") for s in m.get("matrix", [])]
    if stages != ["調べる", "企画する", "作る", "投稿", "確かめる"]:
        errs.append(f"割り振り表の段階の並びが違う：{stages}")
    for s in m.get("matrix", []):
        for j, r in enumerate(s.get("rows", [])):
            w = f"matrix[{s.get('stage')}][{j}]"
            item(w, r)
            if r.get("who") not in WHO:
                errs.append(f"{w}: who が {sorted(WHO)} のどれでもない：{r.get('who')!r}")
            if r.get("go") and r["go"] not in PAGES:
                errs.append(f"{w}: go の画面が無い：{r['go']}")
    for i, c in enumerate(m.get("cautions", [])):
        if not str(c.get("do", "")).strip():
            errs.append(f"cautions[{i}]: do（どうするか）が空")
    return errs


def upsert(arr, row, key="name"):
    pos = next((i for i, r in enumerate(arr) if r.get(key) == row[key]), None)
    if pos is None:
        arr.append(row)
        return "追加"
    arr[pos] = row
    return "置き換え"


def main(argv=None):
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    ap.add_argument("--src", default=os.path.join(HERE, "muse.json"))
    ap.add_argument("--facts", default=os.path.join(HERE, "muse_facts.json"))
    ap.add_argument("--dry-run", action="store_true")
    a = ap.parse_args(argv)
    try:
        m = json.load(open(a.src, encoding="utf-8"))
        facts = json.load(open(a.facts, encoding="utf-8"))
    except (OSError, json.JSONDecodeError) as e:
        swdata.die(f"原稿を読めません：{e}")
    errs = check(m, facts)
    doc = swdata.load()
    S = doc["data"]
    tool, conn = m.get("tool"), m.get("connect")
    tkeys = set().union(*[r.keys() for r in S.get("tools", [])]) if S.get("tools") else set()
    ckeys = set().union(*[r.keys() for r in (S.get("connect") or {}).get("items", [])]) if (S.get("connect") or {}).get("items") else set()
    if not isinstance(tool, dict) or set(tool) != tkeys:
        errs.append(f"tool のキーが既存のツールと違う：足りない {sorted(tkeys - set(tool or {}))}・余分 {sorted(set(tool or {}) - tkeys)}")
    elif tool.get("verified") is not False:
        errs.append("tool.verified は false（公式の本文は未確認）")
    if not isinstance(conn, dict) or set(conn) != ckeys:
        errs.append(f"connect のキーが既存の連携と違う：足りない {sorted(ckeys - set(conn or {}))}・余分 {sorted(set(conn or {}) - ckeys)}")
    uc = facts.get("usecases") or []
    for i, u in enumerate(uc):
        if not all(u.get(k) for k in ("t", "who", "platform", "url", "date", "check")):
            errs.append(f"muse_facts.json usecases[{i}] に欠けがある")
    if errs:
        print("\n".join("  - " + e for e in errs), file=sys.stderr)
        swdata.die(f"原稿に問題が {len(errs)} 件あります（何も書き換えていません）")

    body = {k: v for k, v in m.items() if k not in ("_about", "tool", "connect")}
    body["usecases"] = [{k: u[k] for k in ("t", "how", "who", "platform", "url", "date", "check") if k in u} for u in uc]
    S["muse"] = body
    r1 = upsert(S["tools"], tool)
    r2 = upsert(S["connect"]["items"], conn)
    n = lambda k: sum(1 for x in (body.get(k) or []))
    rows = sum(len(s["rows"]) for s in body["matrix"])
    print(f"Muse：前提{n('basics')}・機能{n('features')}・日本でまだ{n('not_yet')}・割り振り{rows}・依頼文{n('prompts')}・注意{n('cautions')}・使い方の例{n('usecases')}")
    print(f"ツール比較：{len(S['tools'])}件（{r1}）・MCP・連携：{len(S['connect']['items'])}件（{r2}）")
    swdata.save(doc, a.dry_run)


if __name__ == "__main__":
    main()
