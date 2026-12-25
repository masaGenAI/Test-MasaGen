#!/usr/bin/env python3
"""トップの「今日の学習プラン」（4週間・28日分）を作り、検査して nova-app/src/parts/86-PLAN_DATA.jsx を書く。

usage（リポジトリのルートで）:
  python3 -I data/plan/build.py          検査して部品を書く
  python3 -I data/plan/build.py --check  検査だけ。部品と食い違っていないかも見る
  python3 -I data/plan/build.py --list   28日分を文字で出す

条件（2026-12-25 に利用者が決めた）：平日180分（朝120・夜60）、休日270分、日曜の朝60分は振り返り、土曜に予備60分。
TechHub を厚めに Mastery Track の並び順、Consulting は思考の応用クイズ、Finance はAIの料金から AI 関連を優先、
Book Summary は1日2〜3冊、資格は基礎系を平日も少しずつ。語学は3時間の外、講座は入れない。年末年始も曜日どおり。
"""
import datetime as dt, json, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
PARTS = os.path.join(ROOT, "nova-app/src/parts")
OUT = os.path.join(PARTS, "86-PLAN_DATA.jsx")
START = dt.date(2026, 12, 26)  # 土曜
ng = []

# ── TechHub：Mastery Track の並び順（出発点 → 論点を立てる → 現状を診る → 提案を組む）の読み物。1行＝1回分
T = "megatech/"
READ = [
    ("strategy", "戦略：9つの能力を自己評価する", "Strategy: rate yourself on the nine abilities"),
    ("issues", "論点：大きな問いを小さく分ける", "Issues: break a big question down"),
    ("consult", "全体像：診断から定着までの流れ", "Service map: from diagnosis to adoption"),
    ("factbook", "定量データ：商談で使う数字を3つ選ぶ", "Factbook: pick three figures for client talks"),
    ("noteissues", "実務論点マップ：論点マップ", "Practice issue map: the map"),
    ("noteissues", "実務論点マップ：統治の論点", "Practice issue map: governance"),
    ("noteissues", "実務論点マップ：一次ソースと検証、記事エクスプローラ", "Practice issue map: sources, checks and articles"),
    ("agi", "AGI・ASI：近未来レーダー", "AGI/ASI: near-future radar"),
    ("agi", "AGI・ASI I：変化の仮説8軸", "AGI/ASI I: eight axes of change"),
    ("agi", "AGI・ASI II：仮説思考ドリル15問", "AGI/ASI II: fifteen hypothesis drills"),
    ("agi", "AGI・ASI III：シナリオマトリクス", "AGI/ASI III: scenario matrix"),
    ("agi", "AGI・ASI IV：後悔しない6手", "AGI/ASI IV: six no-regret moves"),
    ("value", "価値ドライバー", "Value drivers"),
    ("assess", "AX成熟度診断：10問で現在地を出す", "Maturity assessment: ten questions"),
    ("assess", "ADOPT DESIGN：定着の設計図", "ADOPT DESIGN: planning for adoption"),
    ("assess", "効果不振の診断ツリー", "Triage tree for weak results"),
    ("toolbox", "手法箱 I：業務可視化の記法5", "Toolbox I: five process notations"),
    ("toolbox", "手法箱 II：発掘・優先順位付け", "Toolbox II: discovery and scoring"),
    ("toolbox", "手法箱 III：PoC設計・効果測定", "Toolbox III: PoC design and benefits"),
    ("toolbox", "手法箱 IV：Evals設計", "Toolbox IV: designing evals"),
    ("toolbox", "手法箱 V：データレディネス評価", "Toolbox V: data readiness"),
    ("toolbox", "手法箱 VI：進行ゲートと設計キャンバス", "Toolbox VI: project gates and design canvas"),
    ("industry", "業界別：製造", "Industries: manufacturing"),
    ("industry", "業界別：金融", "Industries: finance"),
    ("industry", "業界別：小売・消費財", "Industries: retail and consumer goods"),
    ("industry", "業界別：物流・運輸", "Industries: logistics and transport"),
    ("industry", "業界別：ヘルスケア・製薬", "Industries: healthcare and pharma"),
    ("industry", "業界別：公共・自治体", "Industries: public sector"),
    ("industry", "業界別：エネルギー・公益", "Industries: energy and utilities"),
    ("industry", "業界別：建設・不動産", "Industries: construction and real estate"),
    ("proposal", "提案の型 I：骨子7ステップ", "Proposal kit I: seven-step skeleton"),
    ("proposal", "提案の型 II：案件検査10項目", "Proposal kit II: ten deal checks"),
    ("proposal", "提案の型 III：CFOに耐える計算", "Proposal kit III: numbers a CFO accepts"),
    ("proposal", "提案の型 IV：バトルカード", "Proposal kit IV: battlecards"),
    ("proposal", "提案の型 V：想定問答12", "Proposal kit V: twelve objections"),
    ("proposal", "提案の型 VI：契約形態の型", "Proposal kit VI: contract forms"),
    ("proposal", "提案の型 VII：フル提案書12P", "Proposal kit VII: a 12-page sample deck"),
    ("proposal", "提案の型 VIII：GOV GATE", "Proposal kit VIII: GOV GATE"),
    ("proposal", "提案の型 IX：FIN GATE", "Proposal kit IX: FIN GATE"),
    ("proposal", "提案の型 X：LAYER MAP", "Proposal kit X: LAYER MAP"),
    ("proposal", "提案の型 XI：契約・ステークホルダー", "Proposal kit XI: contracts and stakeholders"),
    ("proposal", "提案の型 XII：財務3表への着地", "Proposal kit XII: landing on the three statements"),
    ("agentshelf", "エージェント棚：金融・保険、製造・建設・インフラ", "Agent shelf: finance, insurance, manufacturing, infrastructure"),
    ("agentshelf", "エージェント棚：小売・流通、サービス・IT", "Agent shelf: retail, distribution, services, IT"),
]
READ_HOW = ("読んだあと、自分の案件に当てはめて1行メモを書く", "Afterwards, write one line applying it to your own work")
# 平日の論点クイズ：1テーマを4日で一巡（1日25問）
ISSUE = [("統治の論点", "Governance issues"), ("AIセキュリティ", "AI security"), ("内部監査のAI化", "AI in internal audit"), ("人材育成と評価", "Talent and evaluation"), ("ソリューション設計", "Solution design")]
# Consulting：1分野を9日で一巡（1日27問）。最後の1日は間違えた問題
THINK = [("ロジカルシンキング", "Logical Thinking"), ("クリティカルシンキング", "Critical Thinking"), ("ラテラルシンキング", "Lateral Thinking")]
# Finance：AIの料金10分野を2回ずつ → AI投資の評価3回 → AI提案への接続3回 → AI効果の管理会計2回
PRICE = [("課金モデル総論", "Billing models"), ("原価・トークン経済", "Cost and token economics"), ("価値ベース価格・WTP", "Value-based price and WTP"), ("エージェント課金（従量/成果）", "Agent billing (usage / outcome)"), ("ユニットエコノミクス", "Unit economics"),
         ("パッケージング・階層設計", "Packaging and tiers"), ("GTM・収益運用", "GTM and revenue operations"), ("実例研究", "Real-world cases"), ("買い手・調達交渉", "Buyers and procurement"), ("収益・会計インパクト", "Revenue and accounting impact")]
FIN = [("sec12", "AIの料金：" + a, "AI pricing: " + b, k) for a, b in PRICE for k in (0, 1)]
FIN += [("sec4", "AI投資の評価", "Evaluating AI investments", k) for k in (0, 1, 1)]
FIN += [("sec3", "AI提案への接続", "Linking analysis to AI proposals", k) for k in (0, 1, 1)]
FIN += [("sec2", "AI効果の管理会計", "Management accounting for AI benefits", k) for k in (0, 1)]
FIN_HOW = [("図解・比較表で全体をつかみ、領域を絞って「未解答」から20問", "Skim the diagrams and comparison, then 20 unanswered questions in this area"),
           ("領域を絞って「未解答」から20問。迷った用語は用語集で確かめる", "20 unanswered questions in this area; check unclear terms in the glossary")]
BOOK = [("言語・思考", "Language and thinking"), ("AI・DX", "AI and DX"), ("経営・戦略", "Management and strategy"), ("マーケティング・営業", "Marketing and sales")]
WEEK = [
    {"t": ["論点を立てる", "Frame the issue"], "out": [["TechHub の「出発点」と実務論点マップを読み終える", "Finish “Start” and the practice issue map"], ["ロジカルシンキングを約8割まで解く", "Work through about 80% of Logical Thinking"], ["AIの料金：課金モデル、原価、価値ベース、エージェント課金の入口", "AI pricing: billing models, cost, value and the start of agent billing"], ["CLF-C02 クイズ セット1", "CLF-C02 quiz set 1"]]},
    {"t": ["現状を診る", "Read the client"], "out": [["価値ドライバー、AX診断、手法箱を読み終える", "Finish value drivers, the assessment and the toolbox"], ["ロジカルを終え、クリティカルシンキングへ進む", "Finish Logical and move into Critical Thinking"], ["AIの料金：エージェント課金、単位あたりの採算、階層、収益運用", "AI pricing: agent billing, unit economics, tiers and revenue operations"], ["CLF-C02 クイズ セット2", "CLF-C02 quiz set 2"]]},
    {"t": ["業界に当てはめる", "Apply it to industries"], "out": [["業界別8つと、提案の型 I〜III を読み終える", "Finish eight industries and proposal kit I–III"], ["クリティカルを終え、ラテラルシンキングへ進む", "Finish Critical and move into Lateral Thinking"], ["AIの料金10分野を一巡し、AI投資の評価へ進む", "Complete all ten AI-pricing areas and start on AI investments"], ["CLF-C02 クイズ セット3", "CLF-C02 quiz set 3"]]},
    {"t": ["提案を組む", "Build the offer"], "out": [["提案の型 IV〜XII とエージェント棚を読み終える", "Finish proposal kit IV–XII and the agent shelf"], ["ラテラルシンキングを一巡する", "Complete Lateral Thinking"], ["AI投資の評価、AI提案、AI効果の管理会計を一巡する", "Complete AI investments, AI proposals and AI benefit accounting"], ["CLF-C02 模試2回。80%を超えたら受験日を決める", "Two CLF-C02 mocks; above 80%, pick an exam date"]]},
]


def days():
    out, r, q, co, fn = [], 0, 0, 0, 0
    for i in range(28):
        d, wk = START + dt.timedelta(days=i), i // 7
        wd, S = d.weekday(), []
        rest = wd >= 5

        def add(k, c, b, m, t, h, to, **x): S.append({"k": k, "c": c, "b": b, "m": m, "t": list(t), "d": list(h), "to": to, **x})
        if wd == 6:
            first = i < 7
            add("wk", "", "am", 60, ("週の振り返り", "Weekly review"), (("この画面で残りを確かめ、弱点レーダーを見る（30分）。今日のメニューを30分にして解き直す（30分）。初回は Mastery Track の開始日もそろえる" if first else "4週間の一覧で達成率と残りを確かめ、弱点レーダーで次に直す分野を1つ決める（30分）。今日のメニューを30分にして解き直す（30分）"),
                 ("Check what is left here and look at the weakness radar (30 min), then redo missed questions with Today's Menu set to 30 min. First time only: set the Mastery Track start date" if first else "Check progress and leftovers in the four-week view, pick one weak area from the radar (30 min), then redo missed questions with Today's Menu set to 30 min")), "")
        for j in range(3 if rest else 1):
            to, a, b = READ[r]; r += 1
            add("th" + str(j + 1), "TH", "am" if not rest or j < 2 else "pm", 25 if rest else 40, ("読む：" + a, "Read — " + b), READ_HOW, T + to)
        if not rest:
            a, b = ISSUE[q // 4]; p = q % 4; q += 1
            add("tq", "TH", "am", 30, (f"解く：論点クイズ「{a}」25問", f"Solve — issue quiz: {b}, 25 questions"), (["テーマを選び、1問目から", "「前回の続き」から", "「前回の続き」から", "「前回の続き」から、このテーマの終わりまで"][p] + "（実務論点マップ › 論点クイズ）", ["Choose the theme and start at question 1", "Use “Continue from last time”", "Use “Continue from last time”", "Continue to the end of this theme"][p] + " (Practice Issue Map › Issue quiz)"), T + "noteissues", q=25)
        if co < 27:
            a, b = THINK[co // 9]; p = co % 9
            add("co", "CO", "am", 30, (f"{a} 27問" if p < 8 else f"{a} 残り全部", f"{b}: 27 questions" if p < 8 else f"{b}: all that is left"), ("分野を選び、「まだ解いていない問題」を押してから解く", "Choose the domain and turn on “Not answered yet”"), "consulting/quiz", q=27 if p < 8 else 15)
        else:
            add("co", "CO", "am", 30, ("3分野の間違い直し", "Redo misses in the three domains"), ("「復習モード」にして、間違えた問題だけを解き直す", "Turn on review mode and redo only the missed questions"), "consulting/quiz", q=15)
        co += 1
        n = wk + 1
        if rest:
            if wk < 3: add("ct", "CT", "pm", 45, (f"CLF-C02 クイズ セット{n}：35問", f"CLF-C02 quiz set {n}: 35 questions"), ("終わるときに「セーブ」を押すと、次に続きから解ける", "Press Save when you stop so you can resume"), "certification/clf", q=35)
            else: add("ct", "CT", "pm", 45, (f"CLF-C02 模試 セット{1 if wd == 5 else 2}", f"CLF-C02 mock set {1 if wd == 5 else 2}"), ("45分で通しで解き、正答率を書き留める", "Do it in one 45-minute sitting and note the score"), "certification/clf", q=50)
        elif wd in (0, 2, 4):
            if wk == 3: add("ct", "CT", "am", 20, ("CLF-C02 模試の間違い直し", "CLF-C02: redo mock misses"), ("間違えた分野を1つ選び、クイズを15問", "Pick one weak domain and do 15 quiz questions"), "certification/clf", q=15)
            elif wd == 4: add("ct", "CT", "am", 20, (f"CLF-C02 セット{n} の仕上げ：15問", f"CLF-C02 set {n}: last 15 questions"), ("残りを解き、間違えた問題を見直す", "Finish the set and review the misses"), "certification/clf", q=15)
            else: add("ct", "CT", "am", 20, (f"CLF-C02 クイズ セット{n}：15問", f"CLF-C02 quiz set {n}: 15 questions"), ("「続きから」で再開し、終わりに「セーブ」", "Resume, then press Save when you stop"), "certification/clf", q=15)
        else:
            add("rv", "", "am", 20, ("復習：間違えた問題と期限の来たカード", "Review: missed questions and due cards"), ("下の「今日のメニュー」を15分にして、上から順に", "Set Today's Menu below to 15 min and work from the top"), "")
        sec, a, b, p = FIN[fn]; fn += 1
        nq = 17 if sec in ("sec4", "sec3") else 20  # 50問の領域を3回で一巡
        add("fn", "FN", "pm", 30 if rest else 35, (f"{a} {nq}問", f"{b}: {nq} questions"), [x.replace("20", str(nq)) for x in FIN_HOW[p]], "finance/" + sec, q=nq)
        g, nb = BOOK[wk], 3 if rest else 2
        add("bk", "R", "pm", 30 if rest else 25, (f"本の要約 {nb}冊：{g[0]}", f"{nb} book summaries: {g[1]}"), ("flier の分類から選び、読んだら既読を付ける", "Pick from this flier category and mark each as read"), "booksummary", n=nb)
        if wd == 5: add("sp", "", "pm", 60, ("予備の時間：遅れを取り戻す", "Spare time: catch up"), ("残りの一覧から片付ける。残りが無ければ休む", "Clear the list of leftovers; if there are none, rest"), "")
        S.sort(key=lambda x: 0 if x["b"] == "am" else 1)
        out.append(S)
    if r != len(READ): ng.append(f"読み物が余る・足りない（{r}/{len(READ)}）")
    if fn != len(FIN): ng.append(f"Finance が余る・足りない（{fn}/{len(FIN)}）")
    return out


def routes():
    """画面の飛び先が実在するか。TechHub はタブの id、Finance はセクションの id、Consulting・資格は各ハブの id と突き合わせる"""
    rd = lambda p: open(os.path.join(PARTS, p), encoding="utf-8").read()
    tabs = set(re.findall(r'\{ id: "(\w+)", k: "tab_', rd("20-techhub/080-ARCH_SECTIONS.jsx")))
    fin = set()
    for f in os.listdir(os.path.join(PARTS, "10-finance")): fin |= set(re.findall(r'["\']?id["\']?\s*:\s*["\'](sec\d+)["\']', rd("10-finance/" + f)))
    cons = rd("30-consulting/030-ATLAS_JA.jsx")
    return lambda to: (to == "" or to == "booksummary" or (to.startswith("megatech/") and to[9:] in tabs) or (to.startswith("finance/") and to[8:] in fin)
                       or (to.startswith("consulting/") and f'tab === "{to[11:]}"' in cons) or (to == "certification/clf" and 'id: "clf"' in rd("40-certification/320-HUB_STATIONS.jsx").replace("id:\"", "id: \"")))


def check(D):
    ok = routes(); JP = re.compile(r"[぀-ヿ一-鿿]")
    if START.weekday() != 5: ng.append("開始日が土曜でない（平日・休日の形がずれる）")
    for i, S in enumerate(D):
        wd = (START + dt.timedelta(days=i)).weekday(); w = f"{i + 1}日目"
        tot, am = sum(s["m"] for s in S), sum(s["m"] for s in S if s["b"] == "am")
        if tot != (270 if wd >= 5 else 180): ng.append(f"{w}: 合計 {tot} 分（平日180・休日270にする）")
        if wd < 5 and am != 120: ng.append(f"{w}: 朝が {am} 分（120にする）")
        if len({s["k"] for s in S}) != len(S): ng.append(f"{w}: 項目の印が重複")
        for s in S:
            if not ok(s["to"]): ng.append(f"{w}: 飛び先 {s['to']} が無い")
            if any(not x.strip() for x in s["t"] + s["d"]): ng.append(f"{w}: 空の文")
            if JP.search(s["t"][1] + s["d"][1]): ng.append(f"{w}: 英語に日本語が残っている（{s['t'][1]}）")
        for c, need in (("TH", 1), ("CO", 1), ("FN", 1), ("R", 1)):
            if sum(s["c"] == c for s in S) < need: ng.append(f"{w}: 軸の {c} が無い")
        if (wd == 6) != any(s["k"] == "wk" for s in S): ng.append(f"{w}: 振り返りは日曜だけに置く")
        if (wd == 5) != any(s["k"] == "sp" for s in S): ng.append(f"{w}: 予備の時間は土曜だけに置く")
    for x in WEEK:
        if len(x["out"]) != 4 or JP.search(x["t"][1] + "".join(o[1] for o in x["out"])): ng.append("週の到達点が4つでない、または英語に日本語が残っている")


D = days(); check(D)
if ng: print("計画の検査 NG:\n - " + "\n - ".join(ng)); sys.exit(1)
body = "// @@nova-part 86-PLAN_DATA.jsx\n// data/plan/build.py が作る。手で直さない。画面は 87-plan.jsx\n" + "const NOVA_PLAN = " + json.dumps({"id": "p" + START.strftime("%Y%m%d"), "start": START.isoformat(), "weeks": WEEK}, ensure_ascii=False, separators=(",", ":"))[:-1] + ",\"days\":[\n" + ",\n".join(json.dumps(S, ensure_ascii=False, separators=(",", ":")) for S in D) + "\n]};\n"
if "--list" in sys.argv:
    for i, S in enumerate(D):
        d = START + dt.timedelta(days=i); print(f"■ {d} {'月火水木金土日'[d.weekday()]} {sum(s['m'] for s in S)}分"); [print(f"   {'朝' if s['b'] == 'am' else '夜'} {s['m']:>2}分 {s['t'][0]}") for s in S]
elif "--check" in sys.argv:
    if not os.path.exists(OUT) or open(OUT, encoding="utf-8").read() != body: print("計画の検査 NG:\n - 部品が data/plan/build.py の結果と違う（流し直す）"); sys.exit(1)
    print("✓ 学習プラン: 28日・飛び先と時間配分はそろっている")
else:
    open(OUT, "w", encoding="utf-8").write(body); print(f"書いた: {OUT}（28日・{sum(s['m'] for S in D for s in S) / 60:.1f}時間）")
