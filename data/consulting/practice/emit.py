"""data/consulting/practice の原稿から Consulting Hub の区分「実務の型」の部品を作る。
usage:
  python3 data/consulting/practice/emit.py                 # ここにある JSON から部品を作り直す
  python3 data/consulting/practice/emit.py --from <dir>    # 先に <dir> の bpr/change/delivery/tools/quiz.json をここへ写してから作る
- 入力：bpr.json（業務改革の進め方：8段階・業務フロー演習・ギャップ表・優先順位の2×2・現状把握の道具箱・分析の深さ・打ち手の型）、
        change.json（チェンジマネジメント：4つの局面・推進の役割・関わりの段階・パワーマップと演習・関係者分析・キーメッセージ・
                     コミュニケーション計画・手段・抵抗の型・見える化ボード・測り方）、
        delivery.json（デリバリーの基本：流れ・職位・16のスキル）、
        tools.json（Excel・PowerPoint の基本：関数・操作・スライドの書き方・グラフの選び方とドリル・ショートカット）、
        quiz.json（実務クイズ。[{t, ref, q, o[4], a, x}]。無ければ0問で作り、画面は「準備中」を出す）、
        component.jsx（画面）
- 出力：nova-app/src/parts/30-consulting/027-PRACTICE.jsx（ConsultingHubModule の中に入る。手で直さない）
- 形と件数（8段階・職位5・スキル16・選択肢4つ・正解の番号 0〜3 など）が合わないときは止める。
- 実務クイズの解答記録は問題の並びの位置（添字）で保存する（consulting_practice_quiz_v1）。
  問題は末尾に足すだけにし、途中に挿したり並べ替えたりしない（記録がずれる）。
"""
import json, os, re, shutil, sys
HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, "..", "..", ".."))
OUT = os.path.join(ROOT, "nova-app", "src", "parts", "30-consulting", "027-PRACTICE.jsx")
NAMES = ("bpr.json", "change.json", "delivery.json", "tools.json", "quiz.json")

if "--from" in sys.argv:
    src = sys.argv[sys.argv.index("--from") + 1]
    for n in NAMES:
        p = os.path.join(src, n)
        if os.path.exists(p):
            json.load(open(p, encoding="utf-8"))  # 読めないものは写さない
            shutil.copyfile(p, os.path.join(HERE, n))
            print("copied", n)

bad = []
def need(cond, msg):
    if not cond: bad.append(msg)
def load(n):
    return json.load(open(os.path.join(HERE, n), encoding="utf-8"))
def s_(v):
    return isinstance(v, str) and v.strip() != ""
def strs(v, n=None, lo=1):
    return isinstance(v, list) and len(v) >= lo and (n is None or len(v) == n) and all(s_(x) for x in v)
def tn(v, lo=1):
    return isinstance(v, list) and len(v) >= lo and all(isinstance(x, dict) and s_(x.get("t")) and s_(x.get("n")) for x in v)

# ---- 業務改革の進め方 ----
b = load("bpr.json")
need(s_(b.get("lead")), "bpr: lead が無い")
st = b.get("stages", [])
need(len(st) == 8, f"bpr: 段階は8（今 {len(st)}）")
need([s.get("id") for s in st] == [f"s{i}" for i in range(1, 9)], "bpr: 段階の id は s1〜s8 の順")
for s in st:
    i = s.get("id")
    need(s_(s.get("t")) and s_(s.get("goal")), f"bpr {i}: t・goal")
    need(tn(s.get("tasks")), f"bpr {i}: tasks（{{t,n}} の並び）")
    need(tn(s.get("outputs")), f"bpr {i}: outputs（{{t,n}} の並び）")
    for k in ("pitfalls", "check", "tips"):
        need(strs(s.get(k)), f"bpr {i}: {k}（文の並び）")
fe = b.get("flow_exercise", {})
for k in ("title", "company", "task"):
    need(s_(fe.get(k)), f"bpr 演習: {k}")
for k in ("memo", "notes", "rubric"):
    need(strs(fe.get(k)), f"bpr 演習: {k}")
lanes = fe.get("lanes", [])
need(strs(lanes) and len(set(lanes)) == len(lanes), "bpr 演習: lanes")
ans = fe.get("answer", [])
need(isinstance(ans, list) and len(ans) >= 2, "bpr 演習: answer")
NEXT_N = {"start": 1, "task": 1, "doc": 1, "decision": 2, "end": 0}
for j, a in enumerate(ans):
    need(a.get("lane") in lanes, f"bpr 演習 #{j}: レーン {a.get('lane')} が lanes に無い")
    need(s_(a.get("t")), f"bpr 演習 #{j}: t")
    k = a.get("kind")
    need(k in NEXT_N, f"bpr 演習 #{j}: kind {k}（start/task/doc/decision/end）")
    nx = a.get("next", [])
    need(isinstance(nx, list) and all(isinstance(x, int) and 0 <= x < len(ans) and x != j for x in nx), f"bpr 演習 #{j}: next の番号")
    if k in NEXT_N:
        need(len(nx) == NEXT_N[k], f"bpr 演習 #{j}: {k} の next は {NEXT_N[k]} 本（今 {len(nx)}）")
need(sum(a.get("kind") == "start" for a in ans) >= 1 and sum(a.get("kind") == "end" for a in ans) >= 1, "bpr 演習: 開始と終了が要る")
ge = b.get("gap_example", {})
need(s_(ge.get("title")) and strs(ge.get("cols")), "bpr ギャップ表: title・cols")
need(isinstance(ge.get("rows"), list) and ge["rows"] and all(strs(r, len(ge.get("cols", []))) for r in ge["rows"]), "bpr ギャップ表: 各行の列数が cols と合わない")
pm = b.get("priority_matrix", {})
need(s_(pm.get("title")) and s_(pm.get("x")) and s_(pm.get("y")), "bpr 2×2: title・x・y")
cells = pm.get("cells", [])
need(tn(cells) and len(cells) == 4, "bpr 2×2: cells は4つ")
if len(cells) == 4:  # 画面は [大・高, 大・低, 小・高, 小・低] の順に置く
    for c, (e, f) in zip(cells, [("大", "高"), ("大", "低"), ("小", "高"), ("小", "低")]):
        need(f"{pm.get('y')}{e}" in c.get("t", "") and f"{pm.get('x')}{f}" in c.get("t", ""), f"bpr 2×2: 「{c.get('t')}」の位置（{pm.get('y')}{e}・{pm.get('x')}{f} の順）")
# 段階を深掘りする道具（現状把握の道具箱・分析の深さ・打ち手の型）
at = b.get("asis_tools", {})
need(s_(at.get("title")) and s_(at.get("lead")), "bpr 道具箱: title・lead")
tools_ = at.get("tools", [])
need(isinstance(tools_, list) and len(tools_) >= 3, "bpr 道具箱: tools は3つ以上")
need([x.get("id") for x in tools_] == [f"a{i}" for i in range(1, len(tools_) + 1)], "bpr 道具箱: id は a1, a2, … の順")
for x in tools_:
    i = x.get("id")
    need(s_(x.get("t")) and s_(x.get("purpose")) and s_(x.get("pit")), f"bpr 道具 {i}: t・purpose・pit")
    need(strs(x.get("how")) and strs(x.get("check")), f"bpr 道具 {i}: how・check（文の並び）")
    if "sheet" in x:
        sh = x["sheet"]
        need(s_(sh.get("title")) and strs(sh.get("cols")) and isinstance(sh.get("rows"), list) and sh["rows"] and all(strs(r, len(sh["cols"])) for r in sh["rows"]), f"bpr 道具 {i}: sheet（各行の列数が cols と合う）")
dp = b.get("depth", {})
need(s_(dp.get("title")) and s_(dp.get("lead")) and strs(dp.get("cols"), 4), "bpr 分析の深さ: title・lead・cols は4つ")
need(isinstance(dp.get("rows"), list) and len(dp.get("rows", [])) >= 2 and all(strs(r, 4) for r in dp.get("rows", [])), "bpr 分析の深さ: rows（各行4列）")
need(strs(dp.get("tests")), "bpr 分析の深さ: tests")
pt = b.get("patterns", {})
need(s_(pt.get("title")) and s_(pt.get("lead")) and s_(pt.get("note")), "bpr 打ち手の型: title・lead・note")
need(isinstance(pt.get("items"), list) and len(pt["items"]) >= 4 and all(s_(x.get("t")) and s_(x.get("q")) and s_(x.get("ex")) for x in pt["items"]), "bpr 打ち手の型: items（t・q・ex）")

# ---- チェンジマネジメント ----
c = load("change.json")
need(s_(c.get("lead")), "change: lead が無い")
cv = c.get("curve", {})
need(s_(cv.get("title")) and s_(cv.get("lead")) and s_(cv.get("dip")), "change 局面: title・lead・dip")
need(isinstance(cv.get("stages"), list) and len(cv["stages"]) == 4 and all(all(s_(x.get(k)) for k in ("t", "voice", "sign", "act")) for x in cv["stages"]), "change 局面: stages は4つ（t・voice・sign・act）。図は4点で描く")
need(isinstance(c.get("roles"), list) and c["roles"] and all(all(s_(x.get(k)) for k in ("t", "who", "does", "pit")) for x in c["roles"]), "change 役割: t・who・does・pit")
cm = c.get("commitment", {})
need(s_(cm.get("title")) and s_(cm.get("lead")) and isinstance(cm.get("levels"), list) and len(cm["levels"]) >= 3 and all(all(s_(x.get(k)) for k in ("t", "sign", "push")) for x in cm["levels"]), "change 関わりの段階: title・lead・levels（t・sign・push）")
pw = c.get("powermap", {})
need(s_(pw.get("title")) and s_(pw.get("lead")) and s_(pw.get("x")) and s_(pw.get("y")), "change パワーマップ: title・lead・x・y")
pc = pw.get("cells", [])
need(tn(pc) and len(pc) == 4, "change パワーマップ: cells は4つ")
if len(pc) == 4:  # 画面は [大・反対, 大・賛成, 小・反対, 小・賛成] の順に置く（左上・右上・左下・右下）
    for cc_, (e, f) in zip(pc, [("大き", "反対"), ("大き", "賛成"), ("小さ", "反対"), ("小さ", "賛成")]):
        need(f"{pw.get('y')}が{e}" in cc_.get("t", "") and f in cc_.get("t", ""), f"change パワーマップ: 「{cc_.get('t')}」の位置（{pw.get('y')}が{e}・{f} の順）")
need(strs(pw.get("steps")) and strs(pw.get("cautions")), "change パワーマップ: steps・cautions")
sh = c.get("stakeholder", {})
need(s_(sh.get("title")) and strs(sh.get("cols")) and isinstance(sh.get("rows"), list) and sh["rows"] and all(strs(r, len(sh["cols"])) for r in sh["rows"]), "change 関係者分析: 各行の列数が cols と合わない")
ms = c.get("messages", {})
need(s_(ms.get("title")) and s_(ms.get("lead")) and tn(ms.get("themes")) and strs(ms.get("rules")), "change キーメッセージ: title・lead・themes・rules")
need(isinstance(ms.get("examples"), list) and ms["examples"] and all(strs(r, 2) for r in ms["examples"]), "change キーメッセージ: examples は [相手, 文]")
cp = c.get("comm_plan", {})
need(s_(cp.get("title")) and strs(cp.get("cols")) and isinstance(cp.get("rows"), list) and cp["rows"] and all(strs(r, len(cp["cols"])) for r in cp["rows"]), "change 計画: 各行の列数が cols と合わない")
need(isinstance(c.get("channels"), list) and c["channels"] and all(all(s_(x.get(k)) for k in ("t", "good", "bad")) for x in c["channels"]), "change 手段: t・good・bad")
need(isinstance(c.get("resistance"), list) and c["resistance"] and all(all(s_(x.get(k)) for k in ("t", "voice", "why", "act")) for x in c["resistance"]), "change 抵抗: t・voice・why・act")
bd = c.get("board", {})
need(s_(bd.get("title")) and s_(bd.get("lead")) and strs(bd.get("cols")) and strs(bd.get("rules")), "change ボード: title・lead・cols・rules")
kp = c.get("kpi", {})
need(s_(kp.get("title")) and s_(kp.get("lead")) and strs(kp.get("tips")), "change 測り方: title・lead・tips")
need(isinstance(kp.get("layers"), list) and len(kp["layers"]) == 3 and all(s_(x.get("t")) and s_(x.get("n")) and strs(x.get("ex")) for x in kp["layers"]), "change 測り方: layers は3つ（t・n・ex）")
cx = c.get("exercise", {})
for k in ("title", "company", "task"):
    need(s_(cx.get(k)), f"change 演習: {k}")
for k in ("memo", "notes", "rubric"):
    need(strs(cx.get(k)), f"change 演習: {k}")
ca = cx.get("answer", [])
need(isinstance(ca, list) and len(ca) >= 3, "change 演習: answer")
for j, a in enumerate(ca if isinstance(ca, list) else []):
    need(s_(a.get("who")) and s_(a.get("act")), f"change 演習 #{j}: who・act")
    need(a.get("power") in ("大", "小"), f"change 演習 #{j}: power は 大・小（今 {a.get('power')}）")
    need(a.get("stance") in ("反対", "中立/不明", "賛成"), f"change 演習 #{j}: stance は 反対・中立/不明・賛成（今 {a.get('stance')}）")
need(len({a.get("who") for a in ca}) == len(ca), "change 演習: 関係者の名前が重複")
need(strs(c.get("pitfalls")), "change: pitfalls")

# ---- デリバリーの基本 ----
d = load("delivery.json")
need(s_(d.get("lead")), "delivery: lead が無い")
need(tn(d.get("flow")), "delivery: flow（{t,n} の並び）")
need(tn(d.get("roles")) and len(d["roles"]) == 5, f"delivery: 職位は5（今 {len(d.get('roles', []))}）")
sk = d.get("skills", [])
need(len(sk) == 16, f"delivery: スキルは16（今 {len(sk)}）")
need(len({s.get("id") for s in sk}) == len(sk), "delivery: スキルの id が重複")
for s in sk:
    i = s.get("id")
    need(s_(i) and s_(s.get("g")) and s_(s.get("t")) and s_(s.get("why")) and s_(s.get("example")), f"delivery {i}: id・g・t・why・example")
    need(tn(s.get("steps")), f"delivery {i}: steps（{{t,n}} の並び）")
    tp = s.get("template", {})
    need(isinstance(tp, dict) and s_(tp.get("title")) and strs(tp.get("fields")), f"delivery {i}: template（title・fields）")
    for k in ("check", "pitfalls"):
        need(strs(s.get(k)), f"delivery {i}: {k}")

# ---- Excel・PowerPoint の基本 ----
t = load("tools.json")
need(s_(t.get("lead")), "tools: lead が無い")
for f in t.get("excel_funcs", []):
    need(all(s_(f.get(k)) for k in ("f", "what", "syntax", "ex", "pit")), f"tools 関数 {f.get('f')}: f・what・syntax・ex・pit")
need(len(t.get("excel_funcs", [])) >= 1, "tools: excel_funcs")
for k in ("excel_skills", "ppt_skills"):
    need(isinstance(t.get(k), list) and t[k] and all(s_(x.get("t")) and strs(x.get("steps")) and s_(x.get("pit")) for x in t[k]), f"tools: {k}（t・steps・pit）")
need(tn(t.get("slide_writing")), "tools: slide_writing（{t,n} の並び）")
need(isinstance(t.get("chart_guide"), list) and t["chart_guide"] and all(all(s_(x.get(k)) for k in ("purpose", "chart", "avoid")) for x in t["chart_guide"]), "tools: chart_guide（purpose・chart・avoid）")
for j, x in enumerate(t.get("chart_drill", [])):
    need(s_(x.get("q")) and s_(x.get("a")) and s_(x.get("why")) and strs(x.get("w"), 3), f"tools ドリル #{j}: q・a・w[3]・why")
    need(x.get("a") not in (x.get("w") or []) and len(set(x.get("w") or [])) == len(x.get("w") or []), f"tools ドリル #{j}: 正解と誤答が重なる")
need(len(t.get("chart_drill", [])) >= 1, "tools: chart_drill")
need(isinstance(t.get("shortcuts"), list) and t["shortcuts"] and all(s_(x.get("k")) and x.get("app") in ("Excel", "PowerPoint") and s_(x.get("n")) for x in t["shortcuts"]), "tools: shortcuts（k・app＝Excel/PowerPoint・n）")

# ---- 実務クイズ（無ければ0問）----
QT = {"業務改革": "業務改革", "bpr": "業務改革", "業務改革の進め方": "業務改革",
      "デリバリー": "デリバリー", "delivery": "デリバリー", "デリバリーの基本": "デリバリー",
      "ツール": "ツール", "tools": "ツール", "Excel・PowerPoint": "ツール", "Excel・PowerPointの基本": "ツール", "Excel・PowerPoint の基本": "ツール",
      "チェンジ": "チェンジ", "change": "チェンジ", "チェンジマネジメント": "チェンジ"}
# ref が指せる先（component.jsx の prRefLabel と同じ順で解決できるもの）
_comp_src = open(os.path.join(HERE, "component.jsx"), encoding="utf-8").read()
_m = re.search(r"const PR_REF = \{(.*?)\n\};", _comp_src, re.S)
REFS = set(re.findall(r"(\w+):\s*\"", _m.group(1))) if _m else set()
need(bool(REFS), "component.jsx の PR_REF が読めない")
for _sec in ((b.get("stages") or []), ((b.get("asis_tools") or {}).get("tools") or []), (d.get("skills") or [])):
    REFS |= {x.get("id") for x in _sec if isinstance(x, dict) and x.get("id")}
REFS |= {x.get("f") for x in (t.get("excel_funcs") or []) if isinstance(x, dict) and re.fullmatch(r"[A-Z]{2,}", str(x.get("f")))}
qp = os.path.join(HERE, "quiz.json")
quiz = load("quiz.json") if os.path.exists(qp) else []
need(isinstance(quiz, list), "quiz: 配列ではない")
seen = set()
for j, q in enumerate(quiz if isinstance(quiz, list) else []):
    need(isinstance(q, dict), f"quiz #{j}: 形")
    if not isinstance(q, dict): continue
    need(q.get("t") in QT, f"quiz #{j}: t「{q.get('t')}」（業務改革・デリバリー・ツール・チェンジ）")
    if q.get("t") in QT: q["t"] = QT[q["t"]]
    need(s_(q.get("q")) and s_(q.get("x")), f"quiz #{j}: q・x")
    need(strs(q.get("o"), 4) and len(set(q.get("o") or [])) == 4, f"quiz #{j}: 選択肢は重ならない4つ")
    need(isinstance(q.get("a"), int) and not isinstance(q.get("a"), bool) and 0 <= q["a"] <= 3, f"quiz #{j}: 正解の番号 a は 0〜3（今 {q.get('a')!r}）")
    need(q.get("ref") is None or isinstance(q.get("ref"), str), f"quiz #{j}: ref は文字列")
    need(q.get("ref") is None or q.get("ref") in REFS, f"quiz #{j}: ref「{q.get('ref')}」が画面のどこも指していない（段階・道具・スキルの id、component.jsx の PR_REF、関数名）")
    need(q.get("q") not in seen, f"quiz #{j}: 問題文が重複")
    seen.add(q.get("q"))

# 簡体字・キリル文字が混じっていないか（よく紛れる字だけ）
ALL = json.dumps([b, c, d, t, quiz], ensure_ascii=False)
need(not re.search(r"[Ѐ-ӿ]", ALL), "キリル文字が混じっている")
hit = sorted(set(re.findall(r"[们这说时进过还对于没问题发现实际应该关头见车东门马鱼鸟书买卖]", ALL)))
need(not hit, f"簡体字らしい字が混じっている：{''.join(hit)}")

if bad:
    print("\n".join(bad)); sys.exit(1)

P = {"bpr": b, "change": c, "delivery": d, "tools": t}
comp = open(os.path.join(HERE, "component.jsx"), encoding="utf-8").read()
J = lambda v: json.dumps(v, ensure_ascii=False, separators=(",", ":"))
out = ["// @@nova-part 30-consulting/027-PRACTICE.jsx",
       "// 生成物：data/consulting/practice/emit.py が data/consulting/practice の原稿から作る。ここを手で直さない。",
       f"const PRACTICE = {J(P)};",
       f"const PRACTICE_QUIZ = {J(quiz)};",
       comp.rstrip() + "\n"]
open(OUT, "w", encoding="utf-8").write("\n".join(out))
by = {k: sum(q["t"] == k for q in quiz) for k in ("業務改革", "デリバリー", "ツール", "チェンジ")}
print("wrote", os.path.relpath(OUT, ROOT), os.path.getsize(OUT), "bytes · 段階8・演習の手順", len(ans), "・道具", len(tools_), "・局面4・パワーマップ演習", len(ca), "人・職位5・スキル16・関数", len(t["excel_funcs"]),
      "・ドリル", len(t["chart_drill"]), "・クイズ", len(quiz), by if quiz else "（quiz.json が無いので準備中）")
