"""quiz_src.py の原稿から AISTACK_BANK を組み立てる。

- 正解位置は 0〜3 に均等に散らす（同じ位置が 1/4×1.5 を超えない）。
- 「最長を選ぶ（同点は先頭）」で正解を引かない並びにする。正解が同点最長なら、同じ長さの誤答を必ず前に置く。
- 正解が単独で最長の問題はエラーとして一覧にする（原稿を直す）。
出力: out/aistack-bank.json（check-batch 用）, out/AISTACK_BANK.js（部品に貼る定数）, 標準出力に統計。
"""
import json, os, sys, unicodedata
sys.path.insert(0, os.path.dirname(__file__))
from quiz_src import QS
from sources import SOURCES

L = lambda s: len(s)  # JS の [...str].length と同じ（BMP 外の字は使っていない）
HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, "out")
os.makedirs(OUT, exist_ok=True)

bad = []
# 画面とクイズの食い違いを止める（2026-12-02 のレッドチームで、直した画面に古い数字の問題が残っていたため）
#  1) 「本タブの要点・結論」「誤解の訂正」を問う問題は、正解の数字が画面の結論（LEAD）・誤解（MYTHS）の文にあること
#  2) 画面から外した言い方（RETIRED）が問題・選択肢・解説に残っていないこと
import re
import data_src as D
LEAD_TXT = " ".join(x[0] for x in D.LEAD)
MYTH_TXT = " ".join(m["m"][0] + " " + m["t"][0] for m in D.MYTHS)
NUM = re.compile(r"[0-9][0-9,\.]*(?:%|億ドル|兆ドル|倍|GW|TWh)")
RETIRED = ["御社", "利益プールの頂点", "計算資源を貸す層", "計算資源を貸すサービス", "横串B：責任と統制", "6層：サービス", "AIインフラに厚い",
           # 2026-12-21 に9層＋横断7軸へ組み替えた。旧構造の呼び方が残っていたら止める
           "横串", "Pillar A", "Pillar B", "Pillar C", "6層（0〜5層）", "0〜2層", "six layers"]
# オンプレなら自社で決める・買うので、「直接は決めない／買わない」はクラウドの場合と限定して書く（画面とクイズの両方）
QUALIFY = ["直接は決めない", "直接買わない", "直接は買わない"]
def _strings(v):
    if isinstance(v, str): yield v
    elif isinstance(v, dict):
        for x in v.values(): yield from _strings(x)
    elif isinstance(v, (list, tuple)):
        for x in v: yield from _strings(x)
for it in list(D.LAYERS) + list(D.PILLARS) + [D.USER] + [dict(t=x) for x in D.LEAD]:
    for t in _strings(it):
        if any(k in t for k in QUALIFY) and "クラウド" not in t:
            bad.append(f"[画面 {it.get('id', 'LEAD')}] 「直接は決めない／買わない」をクラウドの場合に限定していない :: {t[:40]}")
        for r in RETIRED:
            if r in t:
                bad.append(f"[画面 {it.get('id', 'LEAD')}] 画面から外した言い方「{r}」が残っている :: {t[:40]}")
for i, q in enumerate(QS):
    txt = q["q"] + q["A"][0] + "".join(w[0] for w in q["W"]) + q["e"]
    for r in RETIRED:
        if r in txt:
            bad.append(f"[{i}] 画面から外した言い方「{r}」が残っている :: {q['q'][:40]}")
    if any(k in txt for k in QUALIFY) and "クラウド" not in txt:
        bad.append(f"[{i}] 「直接は決めない／買わない」をクラウドの場合に限定していない :: {q['q'][:40]}")
    if "本タブ" in q["q"]:
        ref = LEAD_TXT if ("要点" in q["q"] or "結論" in q["q"]) else MYTH_TXT if ("誤解" in q["q"] or "訂正" in q["q"]) else None
        if ref is not None:
            for n in NUM.findall(q["A"][0]):
                if n not in ref:
                    bad.append(f"[{i}] 正解の数字 {n} が画面の{'結論' if ref is LEAD_TXT else '誤解'}に無い :: {q['q'][:40]}")
for i, q in enumerate(QS):
    for s in q["src"]:
        if s not in SOURCES:
            bad.append(f"[{i}] unknown source {s}")
    a = L(q["A"][0]); ws = [L(w[0]) for w in q["W"]]
    if a > max(ws):
        bad.append(f"[{i}] {q['d']} answer uniquely longest: A={a} W={ws} :: {q['q'][:40]}")
# 言い換えた重複を止める（2026-12-02 のレッドチーム：文面が違うだけの同じ問題が6組すり抜けていた）
#  1) 正解の文が近い（類似度0.8以上、どちらも10字以上）
#  2) 問題文が近く（0.75以上）、同じ数字を2つ以上共有している
import difflib, itertools
FIG_TOK = re.compile(r"[0-9][0-9,\.]*(?:%|億ドル|兆ドル|億円|兆円|倍|TWh|GW)")
for i, j in itertools.combinations(range(len(QS)), 2):
    ai, aj = QS[i]["A"][0], QS[j]["A"][0]
    if len(ai) >= 10 and len(aj) >= 10 and difflib.SequenceMatcher(None, ai, aj).ratio() >= 0.8:
        bad.append(f"[{i}]と[{j}] 正解がほぼ同じ（重複） :: {ai[:30]}")
        continue
    qi, qj = QS[i]["q"], QS[j]["q"]
    shared = set(FIG_TOK.findall(qi)) & set(FIG_TOK.findall(qj))
    if len(shared) >= 2 and difflib.SequenceMatcher(None, qi, qj).ratio() >= 0.75:
        bad.append(f"[{i}]と[{j}] 同じ数字を問う近い問題（重複） :: {sorted(shared)}")
# 問題ごとの根拠（evidence.json）：全問必須（2026-12-02 のレッドチームで、元の86問に記録が無かったため）。
# 記録の問題文が今の問題文と同じこと、画面の原稿（tab）を引いた根拠がまだ data_src.py にあること
# （画面を直したのに問題が古いままになるのを止める）、出典を引いた根拠が台帳の facts か引用の台帳（quotes.json）に
# そのままあること（作業中に読んだ本文はリポジトリに残らないので、後から確かめ直せる形で残す。record_quotes.py が書く）
EV_PATH = os.path.join(HERE, "evidence.json")
EV = json.load(open(EV_PATH, encoding="utf-8"))["items"] if os.path.exists(EV_PATH) else {}
QL_PATH = os.path.join(HERE, "quotes.json")
QL = json.load(open(QL_PATH, encoding="utf-8"))["sources"] if os.path.exists(QL_PATH) else {}
_n = lambda s: re.sub(r"\s+", " ", s).strip()
TAB_N = re.sub(r"\s+", " ", open(os.path.join(HERE, "data_src.py"), encoding="utf-8").read())
for i, q in enumerate(QS):
    rec = EV.get(str(i))
    if rec is None:
        bad.append(f"[{i}] 根拠の記録（evidence.json）が無い :: {q['q'][:40]}")
        continue
    if rec["q"] != q["q"]:
        bad.append(f"[{i}] 根拠の記録が古い（問題文が変わった）。evidence.json を直す :: {q['q'][:40]}")
    if not rec["ev"]:
        bad.append(f"[{i}] 根拠の引用が空 :: {q['q'][:40]}")
    for e in rec["ev"]:
        if e["src"] != "tab" and e["src"] not in SOURCES:
            bad.append(f"[{i}] 根拠の出典キーが台帳に無い {e['src']}")
        if not (8 <= len(e["quote"]) <= 300):
            bad.append(f"[{i}] 根拠の引用の長さが範囲外（8〜300字）")
        if e["src"] == "tab" and re.sub(r"\s+", " ", e["quote"]) not in TAB_N:
            bad.append(f"[{i}] 画面の原稿から根拠の文が消えた（問題を見直す）: {e['quote'][:30]}")
        if e["src"] != "tab" and e["src"] in SOURCES:
            qn = _n(e["quote"])
            if not (any(qn in _n(f) for f in SOURCES[e["src"]]["facts"]) or qn in QL.get(e["src"], {}).get("quotes", [])):
                bad.append(f"[{i}] 根拠の引用が台帳（facts）にも引用の台帳（quotes.json）にも無い。record_quotes.py で記録する: {e['quote'][:30]}")
# 数字を書いた解説には時点を書く（quiz-authoring の規約。2026-12-02 のレッドチームで5問に抜けがあった）
FIG_E = re.compile(r"[0-9][0-9,\.]*(?:%|億|兆|倍|TWh|GW)")
DATE_E = re.compile(r"20[0-9]{2}|会計年度|FY")
for i, q in enumerate(QS):
    if FIG_E.search(q["e"]) and not DATE_E.search(q["e"]):
        bad.append(f"[{i}] 解説に数字があるのに時点（年）が無い :: {q['e'][:40]}")
    if FIG_E.search(q["eEn"]) and not re.search(r"20[0-9]{2}|FY|fiscal", q["eEn"]):
        bad.append(f"[{i}] 英語の解説に数字があるのに時点（年）が無い :: {q['eEn'][:40]}")
# 見ただけで消せる誤答を止める（2026-12-02 のレッドチーム：問題文を隠しても選択肢だけで87%当たった）。
# 言い切り・極端な語は誤答に偏る（誤答900個中48個・正解は1個）ので、1問に2つ以上の誤答に入れない
EXT = re.compile(r"不要|省[いけかく]|必ず|すべて|全て|だけで(十分|よい|足りる)|一切|常に|絶対|二度と|無関係|関係(が)?ない|気にしなくて|考えなくて|なくなる|ゼロに|しか(適用|使え|関係)")
ext_w = 0
for i, q in enumerate(QS):
    n_ext = sum(1 for w in q["W"] if EXT.search(w[0]))
    ext_w += n_ext
    if n_ext >= 2:
        bad.append(f"[{i}] 言い切りの語（不要・必ず・一切など）を含む誤答が{n_ext}つある（選択肢だけで消せる） :: {q['q'][:40]}")
if bad:
    print("\n".join(bad)); sys.exit(1)

SHORT = {"gartner26": ["Gartner", "Gartner"], "cma23": ["英CMA", "UK CMA"], "rapidus26": ["Rapidusの支援額", "Rapidus support figures"],
         "a2a_aaif": ["A2AのAAIF参加", "A2A joining AAIF"], "iso42001": ["ISO/IEC 42001", "ISO/IEC 42001"]}
counts = [0, 0, 0, 0]
rows = []
for i, q in enumerate(QS):
    a_len = L(q["A"][0])
    ws = list(q["W"])
    mx = max(L(w[0]) for w in ws)
    tie = a_len == mx
    allowed = [1, 2, 3] if tie else [0, 1, 2, 3]
    pos = min(allowed, key=lambda p: (counts[p], (p - i) % 4))
    counts[pos] += 1
    if tie:  # 同じ長さの誤答を先頭へ
        k = next(j for j, w in enumerate(ws) if L(w[0]) == mx)
        ws.insert(0, ws.pop(k))
    o = [w[0] for w in ws]; oEn = [w[1] for w in ws]
    o.insert(pos, q["A"][0]); oEn.insert(pos, q["A"][1])
    # 一次資料で確かめていない出典を使う問題は、解説にその旨を自動で書き添える（レッドチーム 2026-12-02）
    e, eEn = q["e"], q["eEn"]
    sec = [x for x in q["src"] if SOURCES[x].get("status") == "verified-secondary"]
    unf = [x for x in q["src"] if SOURCES[x].get("status") == "unfetched"]
    if sec:
        e += "（" + "・".join(SHORT.get(x, SOURCES[x]["name"])[0] for x in sec) + "は報道で確認）"
        eEn += " (" + ", ".join(SHORT.get(x, SOURCES[x]["name"])[1] for x in sec) + " checked via press reports)"
    if unf:
        e += "（" + "・".join(SHORT.get(x, SOURCES[x]["name"])[0] for x in unf) + "は規格番号のみ確認）"
        eEn += " (" + ", ".join(SHORT.get(x, SOURCES[x]["name"])[1] for x in unf) + ": standard number only)"
    rows.append(dict(d=q["d"], q=q["q"], qEn=q["qEn"], o=o, oEn=oEn, a=pos, e=e, eEn=eEn, src=q["src"]))

# 再現検査: 最長を選ぶ（同点は先頭）
hit = share = 0
hit_en = share_en = 0
for r in rows:
    Ls = [L(x) for x in r["o"]]; mx = max(Ls)
    if Ls[r["a"]] == mx:
        share += 1
        if Ls.index(mx) == r["a"]:
            hit += 1
    Le = [L(x) for x in r["oEn"]]; me = max(Le)
    if Le[r["a"]] == me:
        share_en += 1
        if Le.index(me) == r["a"]:
            hit_en += 1
n = len(rows)
# 「ほかの選択肢と最も似ている選択肢」を選ぶと当たる手がかり（2026-12-02：誤答を正解の言い換えで作ると、
# 正解が真ん中に来て、書き直した60問ではこれだけで47%当たった）。2文字の重なり（Jaccard）で測り、全体で30%を超えたら止める
_bg = lambda s: {s[k:k + 2] for k in range(len(s) - 1)}
_jac = lambda a, c: len(_bg(a) & _bg(c)) / max(1, len(_bg(a) | _bg(c)))
# 逆向きの「仲間外れ（ほかと最も似ていない選択肢）」も同じ（誤答3つを同じ形にそろえると正解だけが浮く。2026-12-02 に50%になった）
_sc = lambda o: [sum(_jac(o[i], o[j]) for j in range(4) if j != i) for i in range(4)]
cen_hit = sum(1 for r in rows if max(range(4), key=lambda i: _sc(r["o"])[i]) == r["a"])
odd_hit = sum(1 for r in rows if min(range(4), key=lambda i: _sc(r["o"])[i]) == r["a"])
if cen_hit / n > 0.30:
    print(f"「最も似た選択肢」を選ぶと {cen_hit}/{n} = {cen_hit/n:.0%} 当たる（30%以下にする。誤答どうしで要素や言い回しを共有させる）"); sys.exit(1)
if odd_hit / n > 0.30:
    print(f"「仲間外れの選択肢」を選ぶと {odd_hit}/{n} = {odd_hit/n:.0%} 当たる（30%以下にする。誤答の1つは正解と同じ文の形にする）"); sys.exit(1)
# 逆向きの偏りも手がかりになる（2026-12-02：両方をほぼ0%にしたら、両端を除いて選ぶと38%当たった）。どちらも15%以上にする。
# 英語で最長を選んだときの当たりも 15〜35% に収める（正解の英語がほとんど最長にならないと、最長を消すだけで絞れる）
if cen_hit / n < 0.15 or odd_hit / n < 0.15:
    print(f"「最も似た」{cen_hit/n:.0%}・「仲間外れ」{odd_hit/n:.0%}：どちらも15%以上にする（低すぎても両端を消すだけで絞れる）"); sys.exit(1)
if not (0.15 <= hit_en / n <= 0.35):
    print(f"英語で最長を選ぶと {hit_en/n:.0%} 当たる（15〜35%に収める）"); sys.exit(1)
print(f"items {n}  pos {counts}  JA share {share/n:.0%} hit {hit/n:.0%}  |  EN share {share_en/n:.0%} hit {hit_en/n:.0%}  |  言い切りの誤答 {ext_w}/{3*n}  |  最も似た選択肢 {cen_hit/n:.0%}・仲間外れ {odd_hit/n:.0%}")
json.dump(rows, open(os.path.join(OUT, "aistack-bank.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)

def js(v):
    return json.dumps(v, ensure_ascii=False)
lines = ["const AISTACK_BANK = ["]
for r in rows:
    lines.append("  " + js(r) + ",")
lines[-1] = lines[-1].rstrip(",")
lines.append("];")
open(os.path.join(OUT, "AISTACK_BANK.js"), "w", encoding="utf-8").write("\n".join(lines) + "\n")
