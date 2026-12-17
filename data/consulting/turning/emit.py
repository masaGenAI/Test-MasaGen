"""data/consulting/turning の原稿から Consulting Hub の区分「事例に学ぶ」の部品を作る。
usage:
  python3 data/consulting/turning/emit.py                    # cases/*.json と patterns.json から部品を作り直す
  python3 data/consulting/turning/emit.py --add <file.json>  # 先に {"cases":[...]} を検査して cases/ に写してから作る
- 入力：patterns.json（型5・地域・共通パターン16の説明。書き下ろし）、cases/*.json（{"cases":[...]}。出典で確かめた事例）、component.jsx（画面）
- 出力：nova-app/src/parts/30-consulting/028-TURNING.jsx（ConsultingHubModule の中に入る。手で直さない）
- 事例の形・値（型・地域・パターンが一覧の値か、出典の URL、id の重複、同じ会社の同じ年の重複、簡体字・キリル文字）が合わないときは止める。
- 数字ごとの照合の結果（v・psrc・vnote）は verify.py が付ける（一次資料で照合なら psrc が要る）。
- 読んだ印は事例の id で保存する（consulting_turning_read_v1）。id を付け替えない。
"""
import glob, json, os, re, shutil, sys
HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, "..", "..", ".."))
OUT = os.path.join(ROOT, "nova-app", "src", "parts", "30-consulting", "028-TURNING.jsx")
CASES = os.path.join(HERE, "cases")
os.makedirs(CASES, exist_ok=True)

bad = []
def need(cond, msg):
    if not cond: bad.append(msg)
def s_(v):
    return isinstance(v, str) and v.strip() != ""
def strs(v, lo=1, hi=99):
    return isinstance(v, list) and lo <= len(v) <= hi and all(s_(x) for x in v)
def url(u):
    return isinstance(u, str) and re.match(r"^https?://[^\s\"'<>]+$", u) is not None
def odd_chars(t):
    out = []
    for ch in t:
        if "\u0400" <= ch <= "\u052f": out.append(ch)
        elif "\u4e00" <= ch <= "\u9fff":
            try: ch.encode("cp932")
            except UnicodeEncodeError: out.append(ch)
    return out

P = json.load(open(os.path.join(HERE, "patterns.json"), encoding="utf-8"))
TYPES = [t[0] for t in P["types"]]
REGIONS = P["regions"]
PATS = [p["id"] for p in P["patterns"]]
need(s_(P.get("lead")), "patterns: lead が無い")
need(len(TYPES) == 5 and len(set(TYPES)) == 5, "patterns: 型は5つ")
need(len(PATS) == 16 and len(set(PATS)) == 16, f"patterns: パターンは16（今 {len(PATS)}）")
for p in P["patterns"]:
    need(s_(p.get("def")) and strs(p.get("signs")) and strs(p.get("moves")) and s_(p.get("ask")), f"pattern {p.get('id')}: def・signs・moves・ask")

def check_case(c, where):
    i = c.get("id")
    w = f"{where} {i}"
    need(isinstance(i, str) and re.match(r"^[a-z]{2,4}\d{1,3}$", i or "") is not None, f"{w}: id は英小文字＋数字")
    for k in ("company", "country", "industry", "period", "title", "before", "trigger", "after"):
        need(s_(c.get(k)), f"{w}: {k} が無い")
    need(c.get("region") in REGIONS, f"{w}: region「{c.get('region')}」が一覧に無い")
    need(c.get("type") in TYPES, f"{w}: type「{c.get('type')}」が一覧に無い")
    y = c.get("year")
    need(isinstance(y, int) and 1900 <= y <= 2026, f"{w}: year（数・1900〜2026）")
    need(strs(c.get("moves"), 1, 6), f"{w}: moves（1〜6文）")
    need(strs(c.get("lessons"), 1, 4), f"{w}: lessons（1〜4文）")
    need(strs(c.get("questions"), 1, 3), f"{w}: questions（1〜3文）")
    ps = c.get("patterns")
    need(isinstance(ps, list) and 1 <= len(ps) <= 3 and all(p in PATS for p in ps) and len(set(ps)) == len(ps), f"{w}: patterns は一覧の値を1〜3個（{ps}）")
    need(c.get("check") in ("page", "search"), f"{w}: check は page か search")
    src = c.get("src")
    need(isinstance(src, list) and src and all(url(u) for u in src), f"{w}: src（URL を1つ以上）")
    for n in c.get("numbers") or []:
        need(isinstance(n, dict) and s_(n.get("text")) and url(n.get("src")), f"{w}: numbers の text・src")
        if isinstance(n, dict):
            need(n.get("v") in (None, "primary_page", "primary", "secondary", "unconfirmed"), f"{w}: numbers の v「{n.get('v')}」")
            need(n.get("psrc") is None or url(n.get("psrc")), f"{w}: numbers の psrc が URL でない")
            need(n.get("v") not in ("primary_page", "primary") or url(n.get("psrc")), f"{w}: 一次資料で照合（v）なのに psrc が無い")
            need(n.get("vnote") is None or s_(n.get("vnote")), f"{w}: numbers の vnote")
    need(c.get("conflict") is None or isinstance(c.get("conflict"), str), f"{w}: conflict は文字列")
    txt = json.dumps(c, ensure_ascii=False)
    oc = odd_chars(txt)
    need(not oc, f"{w}: 簡体字・キリル文字 {''.join(sorted(set(oc)))}")
    need("確認済み" not in txt, f"{w}: 「確認済み」と書かない（check で示す）")

KEEP = ("id", "company", "company_en", "country", "region", "industry", "type", "period", "year", "title", "before", "trigger", "moves", "after", "numbers", "lessons", "questions", "patterns", "check", "src", "conflict")
def clean(c):
    return {k: c[k] for k in KEEP if k in c and c[k] not in (None, "", [])}

if "--add" in sys.argv:
    src = sys.argv[sys.argv.index("--add") + 1]
    d = json.load(open(src, encoding="utf-8"))
    for c in d.get("cases", []):
        check_case(c, os.path.basename(src))
    have = [c.get("id") for f in glob.glob(os.path.join(CASES, "*.json")) if os.path.basename(f) != os.path.basename(src) for c in json.load(open(f, encoding="utf-8")).get("cases", [])]
    mine = [c.get("id") for c in d.get("cases", [])]
    need(len(set(mine)) == len(mine), f"{os.path.basename(src)}: ファイルの中で id が重なっている")
    need(not set(mine) & set(have), f"{os.path.basename(src)}: 既にある id と重なる {sorted(set(mine) & set(have))}")
    if bad:
        print("止めた（写していない）：", *bad, sep="\n  "); sys.exit(1)
    json.dump({"cases": [clean(c) for c in d["cases"]]}, open(os.path.join(CASES, os.path.basename(src)), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print("added", os.path.basename(src), len(d["cases"]))

cases = []
for f in sorted(glob.glob(os.path.join(CASES, "*.json"))):
    for c in json.load(open(f, encoding="utf-8")).get("cases", []):
        check_case(c, os.path.basename(f))
        cases.append(clean(c))
ids = [c.get("id") for c in cases]
dup = sorted({x for x in ids if ids.count(x) > 1})
need(not dup, f"id の重複：{dup}")
key = [(c.get("company_en") or c.get("company"), c.get("year")) for c in cases]
dk = sorted({str(x) for x in key if key.count(x) > 1})
need(not dk, f"同じ会社・同じ年の事例が重なっている：{dk}")
# 同じ会社が2件以上あるときは知らせる（別の転換点なら残してよい。同じ出来事の重複なら片方を消す）
_co = {}
for c in cases:
    _co.setdefault(re.sub(r"[（(].*", "", c.get("company", "")).strip(), []).append(f"{c.get('id')}:{c.get('year')}")
for k, v in sorted(_co.items()):
    if len(v) > 1: print("注意 同じ会社が複数：", k, v)
comp = open(os.path.join(HERE, "component.jsx"), encoding="utf-8").read()
need("TURNING" in comp and "function TurningTab" in comp and "function TurningPatternsTab" in comp, "component.jsx: TurningTab・TurningPatternsTab が無い")
if bad:
    print("止めた（部品を書いていない）：", *bad, sep="\n  "); sys.exit(1)

# 業界はばらばらに書かれるので、絞り込み用に大きな区分（sector）へまとめる。最初に当たった区分を採る
SECTORS = [
    ("金融", ["銀行", "証券", "金融", "保険", "決済", "フィンテック", "投資"]),
    ("半導体・電子部品", ["半導体", "電子部品", "電池"]),
    ("IT・ネット・通信", ["IT", "ソフト", "インターネット", "クラウド", "SNS", "通信", "EC", "プラットフォーム", "配車", "検索", "教育", "Eコマース", "ライドシェア", "スマートフォン"]),
    ("ゲーム・メディア・エンタメ", ["ゲーム", "メディア", "放送", "エンタ", "音楽", "映画", "玩具", "出版", "動画"]),
    ("電機・精密・機械", ["電機", "家電", "精密", "事務機", "カメラ", "写真", "時計", "機械", "重工", "複合企業", "携帯電話", "製造装置", "コンピュータ"]),
    ("自動車・モビリティ", ["自動車", "二輪", "EV"]),
    ("航空・物流・旅行", ["航空", "物流", "海運", "運輸", "旅行", "旅館", "リゾート", "ホテル"]),
    ("小売・外食", ["小売", "外食", "流通", "百貨店", "コンビニ", "家具"]),
    ("食品・飲料", ["食品", "飲料", "酒", "乳", "菓子", "アイス"]),
    ("医薬・ヘルスケア", ["製薬", "医薬", "医療", "ヘルスケア", "診断"]),
    ("アパレル・消費財", ["アパレル", "ファッション", "化粧品", "繊維", "日用品", "消費財", "たばこ"]),
    ("エネルギー・素材・インフラ", ["エネルギー", "電力", "石油", "化学", "素材", "鉄鋼", "建設", "不動産", "インフラ", "資源", "セメント", "建材", "鉱業"]),
]
def sector(ind):
    for name, keys in SECTORS:
        if any(k in ind for k in keys): return name
    return "その他"
for c in cases:
    c["sector"] = sector(c["industry"])
_other = sorted({c["industry"] for c in cases if c["sector"] == "その他"})
if _other: print("注意 業界の区分に当たらない：", _other)
cases.sort(key=lambda c: (c["region"] != "日本", c["year"], c["id"]))
data = {"lead": P["lead"], "types": P["types"], "regions": REGIONS, "sectors": [x[0] for x in SECTORS] + ["その他"], "patterns": P["patterns"], "cases": cases}
J = lambda v: json.dumps(v, ensure_ascii=False, separators=(",", ":"))
out = ["// @@nova-part 30-consulting/028-TURNING.jsx",
       "// 生成物：data/consulting/turning/emit.py が data/consulting/turning の原稿から作る。ここを手で直さない。",
       "const TURNING = " + J(data) + ";",
       comp.rstrip("\n"), ""]
open(OUT, "w", encoding="utf-8").write("\n".join(out))
from collections import Counter
_nv = Counter(n.get("v") or "none" for c in cases for n in c.get("numbers", []))
print("数字の照合：", dict(_nv))
print("wrote", os.path.relpath(OUT, ROOT), os.path.getsize(OUT), "bytes · 事例", len(cases),
      "· 日本", sum(c["region"] == "日本" for c in cases), "· 型", dict(Counter(c["type"] for c in cases)),
      "· 本文で確認", sum(c["check"] == "page" for c in cases))
