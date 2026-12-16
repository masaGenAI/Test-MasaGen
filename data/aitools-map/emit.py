"""data/aitools-map の調査結果から TechHub「AIツール・エージェント」3タブのデータ部品を作る。

usage:
  python3 data/aitools-map/emit.py            検査して nova-app/src/parts/20-techhub/216-AITOOLS_DATA.jsx を書く
  python3 data/aitools-map/emit.py --check    検査だけ（書かない）
  python3 data/aitools-map/emit.py --src DIR  別の置き場の JSON を読む（壊した入力で止まるかの確認用。--check と併用）

入力（事実。中身はここで書き換えない・足さない）
  families.json  LLM 4系統の版（versions[]：name, date, check, changed, can_now, edge[{text,by,src}], limits, price, src, conflict）
  agents.json / media.json / ecosystem.json / adjacent.json  tools[]（name, vendor, genre, date, latest, what, can, edge, limits, src, check, conflict, 一部 stars・how・learn）
  各ファイルの unverified[]（確かめきれなかった点）
入力（配置。事実は書かない）
  layout.json    色・短い表示名・層やジャンルへの割り当て・独立評価の棒（値は families.json の edge の文と突き合わせる）
入力（任意。無くてもよい）
  usecases.json  使い方の例 {"<tool id>" | "<family id>" | "<family id>/<版名>": [{t, how, who, platform, url, date, check}]}
                 note・YouTube・Instagram などから集めたもの。知らない id は警告だけ出して飛ばす。形が壊れた項目は止める。
                 tool と family で同じ id（例 meta-muse：エージェントの Muse と LLM の Muse）は、そのままだと LLM の系統に付け、
                 警告を出す。どちらかをはっきりさせるときは "tool:<id>"・"family:<id>" と書く。
時系列（events）
  各 tool の date・latest の文から YYYY-MM-DD（と YYYY-MM）を機械的に取り出し、{d, label, kind} にする（新しい順）。
  label はその日付を含む文の切れ目（。・、）までの原文。「…時点」「取得」を含む切れ目の日付（確認日）は使わない。
  各 version は公開日 date を1件の event にする。tool・version に history[{d, label}] があれば足す
  （毎週の更新で履歴を足していくときは、data 側の history に新しい順で書き足す）。
出力
  nova-app/src/parts/20-techhub/216-AITOOLS_DATA.jsx（const AITOOLS = {...}; 手で直さない。画面は 218-AITOOLS.jsx）
検査で1つでも問題があれば、何も書かずに終了コード 1 で止まる。
"""
import json, os, re, sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, "..", ".."))
OUT_REL = "nova-app/src/parts/20-techhub/216-AITOOLS_DATA.jsx"
OUT = os.path.join(ROOT, OUT_REL)
TOOL_FILES = ["agents", "media", "ecosystem", "adjacent"]
COLS = {"teal", "gold", "fore", "wineInk", "wine", "muted", "dim", "text"}

args = sys.argv[1:]
CHECK_ONLY = "--check" in args
SRC = HERE
if "--src" in args:
    SRC = os.path.abspath(args[args.index("--src") + 1])

errs = []
def err(where, msg):
    errs.append(f"{where}: {msg}")

def load(name):
    p = os.path.join(SRC, name + ".json")
    if not os.path.exists(p):
        err(name, "ファイルがない"); return {}
    try:
        return json.load(open(p, encoding="utf-8"))
    except Exception as e:
        err(name, f"JSON として読めない（{e}）"); return {}

DATE = re.compile(r"^\d{4}-\d{2}-\d{2}$")
def is_url(s): return isinstance(s, str) and re.match(r"^https?://\S+$", s) is not None
def str_list(where, v, key, need=False):
    if not isinstance(v, list) or not all(isinstance(x, str) and x.strip() for x in v):
        err(where, f"{key} は空でない文字列のリスト"); return
    if need and not v: err(where, f"{key} が空")
def check_src(where, v):
    if not isinstance(v, list) or not v:
        err(where, "src が空（出典が1つ以上要る）"); return
    for u in v:
        if not is_url(u): err(where, f"src に URL でないもの：{u!r}")
def check_edge(where, v):
    if not isinstance(v, list):
        err(where, "edge はリスト"); return
    for i, e in enumerate(v):
        w = f"{where} edge[{i}]"
        if not isinstance(e, dict): err(w, "edge の項目は {text,by,src}"); continue
        if not (isinstance(e.get("text"), str) and e["text"].strip()): err(w, "text が空")
        if e.get("by") not in ("vendor", "independent"): err(w, f"by は vendor か independent（今は {e.get('by')!r}）")
        if not is_url(e.get("src")): err(w, f"src が URL でない（{e.get('src')!r}）")
def check_check(where, v):
    if v not in ("page", "search"): err(where, f"check は page か search（今は {v!r}）")

HDATE = re.compile(r"^\d{4}-\d{2}(-\d{2})?$")
def check_history(where, h):
    if h is None: return
    if not isinstance(h, list): err(where, "history はリスト"); return
    for i, e in enumerate(h):
        if not (isinstance(e, dict) and isinstance(e.get("d"), str) and HDATE.match(e["d"]) and isinstance(e.get("label"), str) and e["label"].strip()):
            err(f"{where} history[{i}]", "history の項目は {d: YYYY-MM-DD, label}")

# 日付の取り出し：YYYY-MM-DD と YYYY-MM（「ultra@2026-12-01.0」のような名前の一部は除く）
DATE_IN = re.compile(r"(?<![@\d.])(\d{4})-(\d{2})(?:-(\d{2}))?(?![\d.])")
def _clauses(s):
    out, buf, depth = [], "", 0
    for ch in s:
        if ch in "（(": depth += 1
        if ch in "）)": depth = max(0, depth - 1)
        if ch in "。、" :
            out.append(buf); buf = ""; continue
        buf += ch
    out.append(buf)
    return [c.strip() for c in out if c.strip()]
def _tidy(c):
    c = c.strip(" 　")
    # 切れ目で片方だけ残ったかっこを閉じる・外す
    while c.count("（") < c.count("）") and c.endswith("）"): c = c[:-1]
    if c.count("（") > c.count("）"): c = c + "）" * (c.count("（") - c.count("）"))
    return c.strip(" 　")
def dkey(d): return d if len(d) == 10 else d + "-01"  # 月だけの日付は月初として並べる（新しく見せすぎない）
def events_of(t):
    ev = {}
    for field, kind in (("date", "first"), ("latest", "latest")):
        for c in _clauses(t.get(field) or ""):
            if "時点" in c or "取得" in c: continue
            for m in DATE_IN.finditer(c):
                y, mo, dd = m.groups()
                if not (1 <= int(mo) <= 12) or (dd and not 1 <= int(dd) <= 31): continue
                d = f"{y}-{mo}" + (f"-{dd}" if dd else "")
                if d in ev and kind == "first": continue
                ev[d] = {"d": d, "label": _tidy(c), "kind": kind}
    # 同じ文から取った「YYYY-MM」と「YYYY-MM-DD」が同じ月なら、月だけの方は落とす
    for d in [d for d in ev if len(d) == 7]:
        if any(len(x) == 10 and x.startswith(d) and ev[x]["label"] == ev[d]["label"] for x in ev): del ev[d]
    for h in t.get("history") or []:
        ev.setdefault(h["d"], {"d": h["d"], "label": h["label"], "kind": "hist"})
    return sorted(ev.values(), key=lambda e: dkey(e["d"]), reverse=True)

def first_sentence(s):
    s = (s or "").strip()
    i = s.find("。")
    return s[: i + 1] if i >= 0 else s

# ---------- 読む・形を確かめる ----------
fam_doc = load("families")
families = fam_doc.get("families") if isinstance(fam_doc, dict) else None
if not isinstance(families, list) or not families:
    err("families", "families が空かリストでない"); families = []
unv = {}
if isinstance(fam_doc, dict):
    unv["families"] = fam_doc.get("unverified", [])
for f in families:
    w = f"families/{f.get('id')}"
    for k in ("id", "vendor", "name", "genre", "now", "summary"):
        if not (isinstance(f.get(k), str) and f[k].strip()): err(w, f"{k} が空")
    vs = f.get("versions")
    if not isinstance(vs, list) or not vs: err(w, "versions が空"); continue
    for v in vs:
        vw = f"{w}/{v.get('name')}"
        if not (isinstance(v.get("name"), str) and v["name"].strip()): err(vw, "name が空")
        if not (isinstance(v.get("date"), str) and DATE.match(v["date"])): err(vw, f"date は YYYY-MM-DD（今は {v.get('date')!r}）")
        check_check(vw, v.get("check"))
        for k in ("changed", "can_now", "limits"): str_list(vw, v.get(k), k)
        check_edge(vw, v.get("edge"))
        check_src(vw, v.get("src"))
        for k in ("price", "conflict"):
            if not isinstance(v.get(k, ""), str): err(vw, f"{k} は文字列")
        check_history(vw, v.get("history"))

tools, tool_file = {}, {}
order = []
for fn in TOOL_FILES:
    d = load(fn)
    lst = d.get("tools") if isinstance(d, dict) else None
    if not isinstance(lst, list) or not lst: err(fn, "tools が空かリストでない"); lst = []
    if isinstance(d, dict): unv[fn] = d.get("unverified", [])
    for t in lst:
        w = f"{fn}/{t.get('id')}"
        for k in ("id", "vendor", "name", "genre", "what"):
            if not (isinstance(t.get(k), str) and t[k].strip()): err(w, f"{k} が空")
        for k in ("date", "latest", "conflict"):
            if not isinstance(t.get(k, ""), str): err(w, f"{k} は文字列")
        check_check(w, t.get("check"))
        str_list(w, t.get("can"), "can")
        str_list(w, t.get("limits"), "limits")
        check_edge(w, t.get("edge"))
        check_src(w, t.get("src"))
        if "how" in t: str_list(w, t["how"], "how")
        check_history(w, t.get("history"))
        for k in ("stars", "learn"):
            if k in t and not isinstance(t[k], str): err(w, f"{k} は文字列")
        tid = t.get("id")
        if tid in tools: err(w, "id が重複")
        tools[tid] = t; tool_file[tid] = fn; order.append(tid)
for fn, lst in unv.items():
    if not isinstance(lst, list) or not all(isinstance(x, str) and x.strip() for x in lst):
        err(fn, "unverified は空でない文字列のリスト")

# layout.json は --src の置き場にあればそれを、無ければこの置き場のものを使う
lp = os.path.join(SRC, "layout.json")
if not os.path.exists(lp): lp = os.path.join(HERE, "layout.json")
try:
    layout = json.load(open(lp, encoding="utf-8"))
except Exception as e:
    err("layout", f"layout.json が読めない（{e}）"); layout = {}

# ---------- 使い方の例（任意） ----------
fam_ids = {f.get("id") for f in families}
UC_PLAT = ("note", "YouTube", "Instagram", "X", "Web")
warns = []
uc_path = os.path.join(SRC, "usecases.json")
usecases = {}
if os.path.exists(uc_path):
    try:
        usecases = json.load(open(uc_path, encoding="utf-8"))
    except Exception as e:
        err("usecases", f"JSON として読めない（{e}）"); usecases = {}
    if not isinstance(usecases, dict): err("usecases", "{id: [...]} の形でない"); usecases = {}
    for key, lst in usecases.items():
        if key.startswith("_"): continue
        if not isinstance(lst, list): err(f"usecases/{key}", "値はリスト"); continue
        for i, u in enumerate(lst):
            w = f"usecases/{key}[{i}]"
            if not isinstance(u, dict): err(w, "項目は {t, how, who, platform, url, date, check}"); continue
            for k in ("t", "how"):
                if not (isinstance(u.get(k), str) and u[k].strip()): err(w, f"{k} が空")
            if u.get("platform") not in UC_PLAT: err(w, f"platform は {'|'.join(UC_PLAT)}（今は {u.get('platform')!r}）")
            if not is_url(u.get("url")): err(w, f"url が URL でない（{u.get('url')!r}）")
            if u.get("date") and not DATE.match(str(u["date"])): err(w, f"date は YYYY-MM-DD（今は {u.get('date')!r}）")
            check_check(w, u.get("check"))
            if "who" in u and not isinstance(u["who"], str): err(w, "who は文字列")
def uc_for(key, kind=None):
    # kind は "tool" か "family"。前置き（tool:・family:）つきの書き方も拾う
    lst = list(usecases.get(f"{kind}:{key}") or []) if kind else []
    if kind != "tool" or key not in fam_ids: lst += usecases.get(key) or []
    return sorted([{k: u.get(k, "") for k in ("t", "how", "who", "platform", "url", "date", "check")} for u in lst],
                  key=lambda u: u.get("date") or "", reverse=True)

# ---------- 配置の割り当てを確かめる ----------
fam_by_id = {f.get("id"): f for f in families}
lf = layout.get("families", {})
for fid, f in fam_by_id.items():
    m = lf.get(fid)
    if not m: err("layout/families", f"{fid} の色・短い名前がない"); continue
    if m.get("col") not in COLS: err("layout/families", f"{fid} の col が C の色でない")
    for v in f.get("versions", []):
        if v.get("name") not in m.get("short", {}): err("layout/families", f"{fid} の版「{v.get('name')}」の短い名前がない")
tl = layout.get("timeline", {})
if not (DATE.match(tl.get("from", "")) and DATE.match(tl.get("to", ""))): err("layout/timeline", "from・to は YYYY-MM-DD")
else:
    for f in families:
        for v in f.get("versions", []):
            if isinstance(v.get("date"), str) and DATE.match(v["date"]) and not (tl["from"] <= v["date"] <= tl["to"]):
                err("layout/timeline", f"{v.get('name')} の日付 {v['date']} が横軸の外")

# 独立評価の棒：値と名前が、その版の independent の edge の文に「<名前> は <値>」として書かれていること
aa = layout.get("aa_index", {})
bars = []
for b in aa.get("bars", []):
    f = fam_by_id.get(b.get("family"))
    v = next((x for x in (f or {}).get("versions", []) if x.get("name") == b.get("version")), None)
    w = f"layout/aa_index/{b.get('label')}"
    if not v: err(w, "family・version が families.json にない"); continue
    needle = f"{b['label']} は {b['value']}"
    hit = next((e for e in v.get("edge", []) if e.get("by") == "independent" and needle in e.get("text", "") and aa.get("name", "") in e.get("text", "")), None)
    if not hit: err(w, f"「{needle}」が {v['name']} の独立評価の edge（{aa.get('name')}）に見つからない"); continue
    bars.append({"label": b["label"], "value": b["value"], "fam": b["family"], "ver": b["version"], "src": hit["src"]})

def need_ids(where, ids):
    for i in ids:
        if i not in tools: err(where, f"tools にない id：{i}")

placed = set()
media_ids = [i for i in order if tool_file[i] == "media"]
media_groups = []
for g in layout.get("media_groups", []):
    ids = [i for i in media_ids if tools[i]["genre"].startswith(g["prefix"])]
    if not ids: err("layout/media_groups", f"{g['prefix']} に当たる生成ツールがない")
    placed.update(ids)
    if g.get("col") not in COLS: err("layout/media_groups", f"{g.get('id')} の col が C の色でない")
    media_groups.append({"id": g["id"], "name": g["name"], "col": g.get("col"), "ids": ids})
agent_cols = []
for c in layout.get("agent_cols", []):
    if c.get("col") not in COLS: err("layout/agent_cols", f"{c.get('id')} の col が C の色でない")
    ids = [i for i in order if tool_file[i] in ("agents", "ecosystem") and tools[i]["genre"] in c["genres"]]
    if not ids: err("layout/agent_cols", f"{c['id']} に当たるエージェントがない")
    placed.update(ids)
    agent_cols.append({"id": c["id"], "name": c["name"], "col": c["col"], "ids": ids})
stack = []
for s in layout.get("stack", []):
    if s.get("col") not in COLS: err("layout/stack", f"{s.get('id')} の col が C の色でない")
    need_ids(f"layout/stack/{s.get('id')}", s.get("ids", []))
    placed.update(s.get("ids", []))
    stack.append({k: s[k] for k in ("id", "name", "tag", "col", "ids")})
github = [i for i in order if tools[i]["genre"] == layout.get("github_genre")]
if not github: err("layout/github_genre", "当たる活用事例がない")
placed.update(github)
related = []
for g in layout.get("related_groups", []):
    if g.get("col") not in COLS: err("layout/related_groups", f"{g.get('id')} の col が C の色でない")
    need_ids(f"layout/related_groups/{g.get('id')}", g.get("ids", []))
    placed.update(g.get("ids", []))
    related.append({k: g[k] for k in ("id", "name", "col", "ids")})
flow = []
for s in layout.get("follow_flow", []):
    need_ids(f"layout/follow_flow/{s.get('id')}", s.get("ids", []))
    flow.append({k: s[k] for k in ("id", "role", "name", "note", "ids")})
for i in order:
    if i not in placed: err("layout", f"{tool_file[i]}/{i} がどの図にも置かれていない")
unv_groups = []
for g in layout.get("unverified_groups", []):
    if g["file"] not in unv: err("layout/unverified_groups", f"{g['file']} がない"); continue
    unv_groups.append({"name": g["name"], "items": unv[g["file"]]})
if sorted(g["file"] for g in layout.get("unverified_groups", [])) != sorted(unv):
    err("layout/unverified_groups", "unverified を持つファイルと、見出しの並びが合わない")

uc_known = set(tools) | set(fam_by_id) | {f"{f.get('id')}/{v.get('name')}" for f in families for v in f.get("versions", [])}
uc_known |= {"tool:" + i for i in tools} | {"family:" + i for i in fam_by_id}
for key in usecases:
    if key in tools and key in fam_by_id:
        warns.append(f"usecases: 「{key}」は tool と LLM の系統の両方の id。LLM の系統に付けます（エージェント側なら tool:{key} と書く）")
    if not key.startswith("_") and key not in uc_known:
        warns.append(f"usecases: 知らない id「{key}」は飛ばします（tool id・family id・<family id>/<版名> のどれか）")
for w_ in warns: print("[aitools-map] 警告：" + w_, file=sys.stderr)
if errs:
    print(f"[aitools-map] 検査で {len(errs)} 件の問題。何も書かずに止めます：", file=sys.stderr)
    for e in errs: print("  - " + e, file=sys.stderr)
    sys.exit(1)

# ---------- 組み立てる（表示用に足すのは、元の文から機械的に取り出したものだけ） ----------
RANK = re.compile(r"(\d+)(?:〜\d+)?位")
BOARD = [re.compile(r"Artificial Analysis の(.+?)アリーナ"), re.compile(r"Artificial Analysis の(.+?)（AA-")]
def rank_of(t):
    best = None
    for e in t["edge"]:
        if e["by"] != "independent": continue
        m = RANK.search(e["text"])
        if not m: continue
        board = ""
        for rx in BOARD:
            bm = rx.search(e["text"])
            if bm and bm.start() < m.start(): board = bm.group(1).strip(); break
        n = int(m.group(1))
        if best is None or n < best["n"]:
            best = {"n": n, "lab": m.group(0), "board": board, "text": e["text"], "src": e["src"]}
    return best

out_tools = {}
for i in order:
    t = dict(tools[i])
    t["file"] = tool_file[i]
    t["one"] = first_sentence(t["what"])
    if tool_file[i] == "media":
        r = rank_of(t)
        if r: t["rank"] = r
    if t.get("stars"):
        t["starsShort"] = t["stars"].split("（")[0].strip()
    t["events"] = events_of(t)
    uc = uc_for(i, "tool")
    if uc: t["uc"] = uc
    out_tools[i] = t

out_fams = []
for f in families:
    m = lf[f["id"]]
    vs = sorted(f["versions"], key=lambda v: v["date"])
    def ver_out(v):
        o = {**v, "short": m["short"][v["name"]]}
        ev = {v["date"]: {"d": v["date"], "label": v["name"], "kind": "release"}}
        for h in v.get("history") or []: ev.setdefault(h["d"], {"d": h["d"], "label": h["label"], "kind": "hist"})
        o["events"] = sorted(ev.values(), key=lambda e: dkey(e["d"]), reverse=True)
        uc = uc_for(f"{f['id']}/{v['name']}")
        if uc: o["uc"] = uc
        return o
    fo = {**{k: f[k] for k in ("id", "vendor", "name", "genre", "now", "summary")}, "col": m["col"], "versions": [ver_out(v) for v in vs]}
    uc = uc_for(f["id"], "family")
    if uc: fo["uc"] = uc
    out_fams.append(fo)

data = {
    "asof": layout.get("asof", ""),
    "timeline": {"from": tl["from"], "to": tl["to"]},
    "fams": out_fams,
    "tools": out_tools,
    "aa": {"name": aa.get("name", ""), "asof": aa.get("asof", ""), "max": aa.get("max", 70), "bars": bars},
    "media": media_groups,
    "agentCols": agent_cols,
    "stack": stack,
    "github": github,
    "related": related,
    "flow": flow,
    "unv": unv_groups,
}
blob = json.dumps(data, ensure_ascii=False, separators=(",", ":"))
bad = re.findall(r"[Ѐ-ԯ]", blob)
if bad:
    print("[aitools-map] キリル文字が混ざっています：" + "".join(sorted(set(bad))), file=sys.stderr); sys.exit(1)
n_ver = sum(len(f["versions"]) for f in out_fams)
n_ev = sum(len(t["events"]) for t in out_tools.values())
n_uc = sum(len(t.get("uc", [])) for t in out_tools.values()) + sum(len(f.get("uc", [])) + sum(len(v.get("uc", [])) for v in f["versions"]) for f in out_fams)
summary = (f"families {len(out_fams)}（版 {n_ver}）・tools {len(out_tools)}（日付の event {n_ev}）・独立評価の棒 {len(bars)}・"
           f"unverified {sum(len(g['items']) for g in unv_groups)}・使い方の例 {n_uc}" + ("" if os.path.exists(uc_path) else "（usecases.json なし）"))
if CHECK_ONLY:
    print("[aitools-map] 検査 OK：" + summary); sys.exit(0)
text = "\n".join([
    "// @@nova-part 20-techhub/216-AITOOLS_DATA.jsx",
    "// 生成物：data/aitools-map/emit.py が作る。手で直さない（事実は data/aitools-map/*.json、配置は layout.json を直して emit.py を流す）。",
    f"const AITOOLS = {blob};",
    "",
])
open(OUT, "w", encoding="utf-8").write(text)
print(f"[aitools-map] wrote {OUT_REL}（{len(text.encode('utf-8')):,} bytes）：{summary}")
