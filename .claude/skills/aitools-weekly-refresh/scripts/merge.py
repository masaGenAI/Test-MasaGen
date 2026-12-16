"""AIツール・エージェント（data/aitools-map/）に、週次の調査結果を検査して足す。

usage（リポジトリのルートで）:
  python3 -I .claude/skills/aitools-weekly-refresh/scripts/merge.py check <new.json> --today YYYY-MM-DD
  python3 -I .claude/skills/aitools-weekly-refresh/scripts/merge.py apply <new.json> --today YYYY-MM-DD

new.json:
  {"families": [{"id": "<既存の系統 id>", "now": "最新の版名（日付）", "versions": [<新しい版。research_brief.md の形>]}],
   "tools": [<新規または更新したツール。research_brief.md の形>],
   "usecases": {"<id>": [<usecase_brief.md の形>]},
   "unverified": {"families|agents|media|ecosystem|adjacent": ["確かめきれなかった点"]}}
- 版：同じ name が既にあれば置き換え、無ければ先頭（新しい順）に足す。版には図に出す短い名前 "short" を付ける（layout.json に入る）。
- layout.json の asof（確認日）と timeline.to（横軸の終わり）を今日にする。
- ツール：同じ id があれば、変わる前の latest を history に残してから置き換える。無ければジャンルに合うファイルに足す。
- 使い方の例：url が同じものは足さない。
- unverified は「[日付] 本文」の形で、指定したファイルの unverified に足す（古いものは消さない。確かめられたら人が消す）。
- 記録：log.json に実行日と件数を足す。
"""
import json, os, re, sys

D = os.environ.get("AITOOLS_DIR") or os.path.join(os.getcwd(), "data/aitools-map")
FILES = {"agents": "agents.json", "media": "media.json", "ecosystem": "ecosystem.json", "adjacent": "adjacent.json"}
DATE = re.compile(r"^20\d\d-\d\d-\d\d$")
JP_BAD = re.compile(r"[Ѐ-ԯ]")


def load(name, default=None):
    p = os.path.join(D, name)
    if not os.path.exists(p):
        if default is not None: return default
        sys.exit(f"{p} が無い（リポジトリのルートで実行する）")
    return json.load(open(p, encoding="utf-8"))


def save(name, obj):
    with open(os.path.join(D, name), "w", encoding="utf-8") as f:
        f.write(json.dumps(obj, ensure_ascii=False, indent=1) + "\n")


def file_for(genre):
    if genre.startswith("AIエージェント"): return "agents"
    if re.match(r"^(文章|画像|動画|音声|音楽)", genre): return "media"
    if re.search(r"Jarvis|LLM Wiki|GitHub|周辺ツール|パーソナルアシスタント|ナレッジ|活用事例", genre): return "ecosystem"
    return "adjacent"


def check(new, today):
    errs, warns = [], []
    fams = {f["id"]: f for f in load("families.json")["families"]}
    for f in new.get("families", []):
        if f.get("id") not in fams: errs.append(f"系統 {f.get('id')} が families.json に無い（新しい系統は人が足す）"); continue
        for v in f.get("versions", []):
            w = f"{f['id']} / {v.get('name', '?')}"
            for k in ("name", "short", "date", "check", "src"):
                if not v.get(k): errs.append(f"{w}: {k} が無い")
            if v.get("date") and not DATE.match(v["date"]): errs.append(f"{w}: date は YYYY-MM-DD")
            if v.get("date", "") > today: errs.append(f"{w}: date が今日より後")
            if v.get("check") not in ("page", "search"): errs.append(f"{w}: check は page|search")
            for e in v.get("edge", []):
                if e.get("by") not in ("vendor", "independent") or not e.get("src"): errs.append(f"{w}: edge には by（vendor|independent）と src が要る")
    for t in new.get("tools", []):
        w = t.get("id", "?")
        for k in ("id", "name", "vendor", "genre", "what", "check", "src"):
            if not t.get(k): errs.append(f"{w}: {k} が無い")
        if t.get("check") not in ("page", "search"): errs.append(f"{w}: check は page|search")
        for e in t.get("edge", []):
            if e.get("by") not in ("vendor", "independent") or not e.get("src"): errs.append(f"{w}: edge には by と src が要る")
    for k, arr in new.get("usecases", {}).items():
        for u in arr:
            if not u.get("url", "").startswith("http") or not u.get("t"): errs.append(f"使い方の例 {k}: t と url が要る")
            if u.get("platform") not in ("note", "YouTube", "Instagram", "X", "Web"): errs.append(f"使い方の例 {k}: platform が不正")
    unv = new.get("unverified") or {}
    if not isinstance(unv, dict) or any(k not in ("families",) + tuple(FILES) for k in unv): errs.append("unverified は {families|agents|media|ecosystem|adjacent: [文字列]} の形")
    if JP_BAD.search(json.dumps(new, ensure_ascii=False)): errs.append("キリル文字が入っている")
    for w in warns: print("WARN  " + w)
    for e in errs: print("NG    " + e)
    print(f"検査: {'不合格 ' + str(len(errs)) + ' 件' if errs else '合格'}")
    return not errs


def apply(new, today):
    fdoc = load("families.json"); fams = {f["id"]: f for f in fdoc["families"]}
    nv = 0
    for f in new.get("families", []):
        cur = fams[f["id"]]
        names = [v["name"] for v in cur["versions"]]
        for v in sorted(f.get("versions", []), key=lambda x: x["date"]):
            if v["name"] in names: cur["versions"][names.index(v["name"])] = v
            else: cur["versions"].insert(0, v); nv += 1
            names = [x["name"] for x in cur["versions"]]
        cur["versions"].sort(key=lambda x: x.get("date", ""), reverse=True)
        if f.get("now"): cur["now"] = f["now"]
    save("families.json", fdoc)
    lay = load("layout.json")
    lay["asof"] = today
    lay.setdefault("timeline", {})["to"] = today
    for f in new.get("families", []):
        m = lay.get("families", {}).get(f["id"])
        if m is None: continue
        for v in f.get("versions", []):
            if v.get("short"): m.setdefault("short", {})[v["name"]] = v["short"]
    save("layout.json", lay)
    docs = {k: load(v) for k, v in FILES.items()}
    where = {t["id"]: k for k, d in docs.items() for t in d["tools"]}
    added = updated = 0
    for t in new.get("tools", []):
        if t["id"] in where:
            arr = docs[where[t["id"]]]["tools"]; i = next(n for n, x in enumerate(arr) if x["id"] == t["id"])
            old = arr[i]
            hist = list(old.get("history", []))
            if old.get("latest") and old.get("latest") != t.get("latest"):
                ds = re.findall(r"20\d\d-\d\d-\d\d", old["latest"])
                hist.insert(0, {"d": max(ds) if ds else today, "label": old["latest"]})
            t = dict(t); t["history"] = hist
            arr[i] = t; updated += 1
        else:
            docs[file_for(t["genre"])]["tools"].append(t); added += 1
    for k, v in FILES.items(): save(v, docs[k])
    uc = load("usecases.json", {}); nu = 0
    for k, arr in new.get("usecases", {}).items():
        have = {u["url"] for u in uc.get(k, [])}
        for u in arr:
            if u["url"] not in have: uc.setdefault(k, []).append(u); have.add(u["url"]); nu += 1
    save("usecases.json", uc)
    nun = 0
    for stem, items in (new.get("unverified") or {}).items():
        fn = "families.json" if stem == "families" else FILES[stem]
        doc = load(fn); doc.setdefault("unverified", [])
        for u in items:
            if u not in doc["unverified"]: doc["unverified"].append(f"[{today}] {u}"); nun += 1
        save(fn, doc)
    log = load("log.json", [])
    log.append({"d": today, "versions": nv, "tools_added": added, "tools_updated": updated, "usecases": nu, "unverified": nun})
    save("log.json", log)
    print(f"差し込み: 版 +{nv}・ツール 追加 {added}／更新 {updated}・使い方の例 +{nu}・未確認 +{nun}")


if __name__ == "__main__":
    a = sys.argv[1:]
    if len(a) < 2 or a[0] not in ("check", "apply") or "--today" not in a: print(__doc__); sys.exit(2)
    today = a[a.index("--today") + 1]
    new = json.load(open(a[1], encoding="utf-8"))
    ok = check(new, today)
    if not ok: sys.exit(1)
    if a[0] == "apply": apply(new, today)
