#!/usr/bin/env python3
"""トップの「Daily Plan」（4週間・28日分）を作り、検査して nova-app/src/parts/86-PLAN_DATA.jsx を書く。

usage（リポジトリのルートで）:
  python3 -I data/plan/build.py          検査して部品を書く
  python3 -I data/plan/build.py --check  検査だけ。部品と食い違っていないかも見る
  python3 -I data/plan/build.py --list   28日分を文字で出す
  python3 -I data/plan/build.py --keys   measure.mjs が測る読み物の一覧（JSON）
  NODE_PATH=/opt/node-tools/node_modules node data/plan/measure.mjs   分量を実物から測り直して volume.json を書く（教材を大きく変えたあと）

条件（2026-12-25 に利用者が決めた）：平日は3時間まで、休日は4〜5時間、日曜に60分の振り返り、土曜に60分の予備。
TechHub を厚めに Mastery Track の並び順、Consulting は思考の応用クイズ、Finance はAIの料金から AI 関連を優先、
Book Summary は1日2〜3冊、資格は基礎系を平日も少しずつ。語学は3時間の外、講座は入れない。年末年始も曜日どおり。
分数は決め打ちにしない（2026-12-26 に見直し。前は読み物が実際の約4倍、模試は逆に20分以上足りなかった）。
volume.json の実測の字数から、読む速さ 1分400字、クイズは1問ごとに考える時間15秒を足して計算し、5分単位に切り上げる。
"""
import datetime as dt, json, os, re, sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))
PARTS = os.path.join(ROOT, "nova-app/src/parts")
OUT, VOL = os.path.join(PARTS, "86-PLAN_DATA.jsx"), os.path.join(HERE, "volume.json")
START = dt.date(2026, 12, 26)  # 土曜
CPM, THINK_SEC, BOOK_PICK = 400, 15, 1  # 1分に読む字数、1問で考える秒数、本を選んで一言残す分数（1冊）
ng = []

MEMO = (5, "自分の案件に当てはめて1行メモ", "one line applying it to your work")
# ── TechHub：Mastery Track（＝TechHub のタブ一覧）の並び順の1回分。
# [画面, 題（日, 英）, どこからどこまで（日, 英）, [(分量の指定, 割合)], 読む以外にすること (分, 日, 英), Mastery Track に付ける印 [(行, [区分])]]
# 分量の指定は measure.mjs が読む：タブ／タブ＠切り替え／タブ#節の番号／data:ファイル。末尾の + は1枚ずつ開くカード
U = [
    ("strategy", "戦略：9つの能力を自己評価する", "Strategy: rate the nine abilities", "9つの能力すべてに点を付け、次の一手を1つ決める", "Score all nine abilities and pick one next step", [("strategy", .5)], (10, "9つに点を付ける", "scoring"), [("Q-P1", [0])]),
    ("issues", "論点：大きな問いを小さく分ける", "Issues: break a big question down", "論点思考の型・仮説思考の型・論点マップ（大論点A〜I）", "Issue thinking, hypothesis thinking, and the issue map (A–I)", [("issues#1,2,5", 1)], MEMO, [("Q-P36", [0, 1, 4])]),
    ("issues", "論点：変換ドリルと仮説トレーナー", "Issues: conversion drills and the hypothesis trainer", "変換ドリル 1〜20枚目、仮説トレーナー 1題", "Conversion cards 1–20 and one hypothesis card", [("issues#3,4", 1)], (15, "20枚を言い換え、仮説を1枚書く", "rephrasing 20 cards and writing one hypothesis"), [("Q-P36", [2, 3])]),
    ("noteissues", "実務論点マップ：前半", "Practice issue map: part 1", "論点マップのテーマ1〜10（AIセキュリティ〜DX・生成AIの人材育成）", "Issue map, themes 1–10", [("noteissues#1-10", 1)], MEMO, []),
    ("noteissues", "実務論点マップ：Gartner・資料作成", "Practice issue map: Gartner and document work", "論点マップのテーマ11〜12", "Issue map, themes 11–12", [("noteissues#11-12", 1)], MEMO, []),
    ("noteissues", "実務論点マップ：思考法・業界動向", "Practice issue map: thinking and industry news", "論点マップのテーマ13〜14", "Issue map, themes 13–14", [("noteissues#13-14", 1)], MEMO, []),
    ("noteissues", "実務論点マップ：公開資料・IT監査", "Practice issue map: public decks and IT audit", "論点マップのテーマ15〜16", "Issue map, themes 15–16", [("noteissues#15-16", 1)], MEMO, []),
    ("noteissues", "実務論点マップ：AIツールの実務", "Practice issue map: AI tools at work", "論点マップのテーマ17〜21（AI Native〜AI検証チャンネル）", "Issue map, themes 17–21", [("noteissues#17-21", 1)], MEMO, [("Q-P17", [0])]),
    ("noteissues", "実務論点マップ：統治の論点と検証", "Practice issue map: governance and checks", "「統治の論点」と「一次ソースと検証」の2画面", "The Governance and Sources & checks screens", [("noteissues@統治の論点", 1), ("noteissues@一次ソースと検証", 1)], MEMO, [("Q-P17", [1, 2])]),
    ("agi", "AGI・ASI：近未来レーダー", "AGI/ASI: near-future radar", "レーダーの全項目（12〜36か月）", "Every item on the radar (12–36 months)", [("agi#1", 1)], MEMO, [("Q-P20", [0])]),
    ("agi", "AGI・ASI：I・III・IV", "AGI/ASI: I, III and IV", "I 変化の仮説8軸、III シナリオマトリクス、IV 後悔しない6手", "I eight axes, III scenario matrix, IV six no-regret moves", [("agi#2,4,5", 1)], (10, "自分の業界の仮説を2つ書く", "writing two hypotheses for your industry"), [("Q-P20", [1, 3, 4])]),
    ("agi", "AGI・ASI：II 仮説思考ドリル", "AGI/ASI: II hypothesis drills", "1〜15問目（全15問）。開く前に1分で自分の仮説を言う", "Questions 1–15 of 15; say your own hypothesis before opening", [("agi#3", 1)], (15, "15問 × 1分で仮説を言う", "15 × 1 min hypotheses"), [("Q-P20", [2])]),
    ("consult", "全体像：診断から定着までの流れ", "Service map: from diagnosis to adoption", "7フェーズと、各フェーズの出口ゲート", "Seven phases and their exit gates", [("consult", 1)], MEMO, [("Q-P37", "*")]),
    ("assess", "AX診断：現在地と、効果不振の原因", "AX assessment: position and weak results", "10問の診断、ADOPT DESIGN、診断ツリー6本", "Ten questions, ADOPT DESIGN and six triage branches", [("assess", 1)], (10, "1社を想定して10問に答える", "answering ten questions for one client"), [("Q-P2", [0, 1, 2])]),
    ("toolbox", "AX手法箱：I・II", "AX toolbox: I and II", "I 業務可視化の記法5、II 発掘・優先順位付け", "I five notations, II discovery and scoring", [("toolbox#1-2", 1)], (10, "業務を1つ図にする", "drawing one process"), [("Q-P11", [0, 1])]),
    ("toolbox", "AX手法箱：III・IV", "AX toolbox: III and IV", "III PoC設計・効果測定、IV Evals設計", "III PoC and benefits, IV evals design", [("toolbox#3-4", 1)], (10, "PoC の合否の条件を3つ書く", "writing three PoC pass criteria"), [("Q-P11", [2, 3])]),
    ("toolbox", "AX手法箱：V・VI", "AX toolbox: V and VI", "V データレディネス評価、VI 進行ゲートと設計キャンバス", "V data readiness, VI project gates and canvas", [("toolbox#5-6", 1)], (10, "キャンバスを1枚埋める", "filling in one canvas"), [("Q-P11", [4, 5])]),
]
for n, (a, b) in enumerate([("製造", "manufacturing"), ("金融", "finance"), ("小売・消費財", "retail and consumer goods"), ("物流・運輸", "logistics and transport"), ("ヘルスケア・製薬", "healthcare and pharma"), ("公共・自治体", "public sector"), ("エネルギー・公益", "energy and utilities"), ("建設・不動産", "construction and real estate")]):
    U.append(("industry", "業界別：" + a, "Industries: " + b, f"8業種の{n + 1}つ目。地図・バリューチェーン深掘り・商談実務ツールまで", f"Sector {n + 1} of 8: map, value-chain deep dive and meeting tools", [("industry@" + a, 1)], MEMO, [("Q-P5", [n])]))
U += [
    ("value", "価値ドライバー：AIレバー14本", "Value drivers: 14 AI levers", "4ドライバーのレバー14本を全部開く", "Open all 14 levers under the four drivers", [("value@+", 1)], MEMO, [("Q-P38", "*")]),
    ("proposal", "提案の型：I〜III", "Proposal kit: I–III", "I 骨子7ステップ、II 案件検査10項目、III CFOに耐える計算", "I skeleton, II ten deal checks, III CFO maths", [("proposal#1-3", 1)], (15, "自分の案件で骨子を7行書く", "writing a seven-line outline"), [("Q-P3", [0, 1, 2])]),
    ("proposal", "提案の型：IV・V", "Proposal kit: IV and V", "IV バトルカード5種、V 想定問答12", "IV five battlecards, V twelve objections", [("proposal#4-5", 1)], (12, "12の反論に声で答える", "answering 12 objections aloud"), [("Q-P3", [3, 4])]),
    ("proposal", "提案の型：VI・VII", "Proposal kit: VI and VII", "VI 契約形態の型、VII フル提案書12ページ", "VI contract forms, VII the 12-page sample", [("proposal#6-7", 1)], MEMO, [("Q-P3", [5, 6])]),
    ("proposal", "提案の型：VIII GOV GATE", "Proposal kit: VIII GOV GATE", "VIII 法務・情シス面談の突破法", "VIII getting through legal and IT", [("proposal#8", 1)], MEMO, [("Q-P3", [7])]),
    ("proposal", "提案の型：IX・X", "Proposal kit: IX and X", "IX FIN GATE、X LAYER MAP", "IX FIN GATE, X LAYER MAP", [("proposal#9-10", 1)], MEMO, [("Q-P3", [8, 9])]),
    ("proposal", "提案の型：XI・XII", "Proposal kit: XI and XII", "XI 見積り・契約・ステークホルダー、XII 財務3表への着地", "XI contracts and stakeholders, XII the three statements", [("proposal#11-12", 1)], (10, "財務3表への着地を1案件で書く", "tracing one deal to the statements"), [("Q-P3", [10, 11])]),
    ("agentshelf", "エージェント棚：前半", "Agent shelf: part 1", "金融・保険、製造・建設・インフラの18枚", "18 cards: finance, insurance, manufacturing, infrastructure", [("agentshelf@金融・保険", 1), ("agentshelf@製造・建設・インフラ", 1)], MEMO, [("Q-P6", [0, 1])]),
    ("agentshelf", "エージェント棚：後半", "Agent shelf: part 2", "小売・流通、サービス・ITの18枚", "18 cards: retail, distribution, services, IT", [("agentshelf@小売・流通", 1), ("agentshelf@サービス・IT", 1)], MEMO, [("Q-P6", [2, 3])]),
    ("aistack", "AIスタック：層と責任分界", "AI stack: layers and responsibility", "層の図、責任分界、お金の流れ、対立点3件、誤解8件", "Layers, responsibility splits, money flows, three debates, eight myths", [("aistack", 1), ("aistack#4", -1)], MEMO, []),
    ("dojo", "技術道場：アーキクイズ 四択判断", "Tech Dojo: Arch Quiz, choose one", "1〜44問目（全44問）", "Questions 1–44 of 44", "archquiz:choice", None, []),
    ("dojo", "技術道場：アーキクイズ 空欄埋め", "Tech Dojo: Arch Quiz, fill the blank", "1〜44問目（全44問）", "Questions 1–44 of 44", "archquiz:fill", None, []),
    ("dojo", "技術道場：アーキクイズ アンチパターン", "Tech Dojo: Arch Quiz, anti-patterns", "1〜44問目（全44問）。妥当な設計も混ざる", "Questions 1–44 of 44; sound designs are mixed in", "archquiz:anti", None, []),
    ("architect", "AIアーキテクト道場：役割とスキル", "AI Architect Dojo: role and skills", "「役割」と「スキルマップ」の2画面", "The Role and Skills Map screens", [("architect", 1), ("architect@スキルマップ", 1)], MEMO, [("Q-P39", [0, 1])]),
    ("architect", "AIアーキテクト道場：設計と思考法", "AI Architect Dojo: design and thinking", "「設計プロセス」と「思考法」の2画面", "The Design Process and How Architects Think screens", [("architect@設計プロセス", 1), ("architect@思考法", 1)], MEMO, [("Q-P39", [2, 6])]),
    ("architect", "AIアーキテクト道場：ユースケース", "AI Architect Dojo: use cases", "「ユースケース」の全件", "Every use case", [("architect@ユースケース", 1)], MEMO, [("Q-P39", [4])]),
    ("devbasics", "開発の基礎：作って公開するまで", "Dev basics: from building to publishing", "全段階の用語", "Terms for every stage", [("devbasics", 1)], MEMO, [("Q-P35", "*")]),
    ("govdojo/agent", "ガバナンス道場：エージェント・セキュリティ", "Governance Dojo: agent security", "10の考え方（カード1〜10枚目）", "Ten principles, cards 1–10", [("data:agentsec/principles.json", 1)], (10, "各カードの「決めること」に1行ずつ答える", "one line per card on what to decide"), [("Q-P27", "*")]),
    ("govdojo/diagrams", "ガバナンス道場：図解", "Governance Dojo: diagrams", "致死的三要素から、エージェントの5つの境界まで", "From the lethal trifecta to the five agent boundaries", [("govdojo@図解", 1)], (5, "5つの境界を見ずに描く", "drawing the five boundaries from memory"), [("Q-P12", [2])]),
    ("govdojo/incidents", "ガバナンス道場：インシデント事例8件", "Governance Dojo: eight incidents", "全36件のうち、注入とエージェントの8件", "Eight of 36, on injection and agents", [("govdojo@インシデント事例", 8 / 36)], (8, "8件に「ここで止められた」を1行", "one line each on where it could be stopped"), [("Q-P12", [3])]),
    ("govdojo/review", "ガバナンス道場：設計レビュー 基本2枚", "Governance Dojo: two basic design reviews", "構成図10枚のうち、基本の1〜2枚目", "Diagrams 1–2 of 10 (basic)", [("data:agentsec/reviews.json", .2)], (10, "穴に印を付け、残るリスクを書く", "marking gaps and writing residual risk"), [("Q-P28", [0, 4])]),
    ("govdojo/test", "ガバナンス道場：攻撃試験3題", "Governance Dojo: three attack tests", "練習12題のうち1〜3題目", "Exercises 1–3 of 12", [("data:agentsec/tests.json", .25)], (12, "合否と理由を口で説明する", "explaining pass or fail aloud"), [("Q-P29", [0, 1, 2])]),
    ("govdojo/qa", "ガバナンス道場：問いに答える S1〜S4", "Governance Dojo: answer the question, S1–S4", "全77問のうち1〜14問目", "Questions 1–14 of 77", [("data:agentsec/answers.json", 14 / 77)], (14, "14問 × 1分で声に出す", "14 × 1 min aloud"), [("Q-P30", [0, 1, 2, 3])]),
    ("govdojo/regmap", "ガバナンス道場：規制マップ", "Governance Dojo: regulation map", "50件のうち、自社に効く5件を選ぶ", "Pick the five of 50 that apply to your company", [("govdojo@規制マップ", 1)], (15, "5件を、義務か任意かを付けて言う", "stating five, mandatory or voluntary"), [("Q-P12", [5])]),
    ("govdojo/review", "ガバナンス道場：設計レビュー 標準2枚", "Governance Dojo: two standard design reviews", "構成図10枚のうち4〜5枚目（標準）", "Diagrams 4–5 of 10 (standard)", [("data:agentsec/reviews.json", .2)], (10, "穴に印を付け、残るリスクを書く", "marking gaps and writing residual risk"), [("Q-P28", [1, 2])]),
    ("itsec", "ITセキュリティ基盤：8つの領域", "IT Security: eight areas", "8領域の概要と「図解」の画面", "The eight areas and the Diagrams screen", [("itsec", 1), ("itsec@図解", 1)], MEMO, [("Q-P19", "*")]),
    ("govdojo/tools", "AIツールの統制", "Controls by AI tool", "ツールごとの統制を1周", "One pass through the controls for each tool", [("govdojo@AIツールの統制", 1)], MEMO, [("Q-P40", "*")]),
    ("bpr", "業務再設計（BPR）：I〜VII", "Process redesign (BPR): I–VII", "I 改善ロードマップ から VII 8つの論点 まで", "From I roadmap to VII eight issues", [("bpr#1-7", 1)], MEMO, [("Q-P18", "*")]),
    ("tacit", "暗黙知の形式知化：I〜V", "Tacit to explicit: I–V", "I 学問的土台 から V CTA 5技法 まで", "From I foundations to V CTA techniques", [("tacit#1-5", 1)], MEMO, [("Q-P10", [0, 1, 2, 3, 4])]),
    ("tacit", "暗黙知の形式知化：VI〜IX", "Tacit to explicit: VI–IX", "VI OK・NG集 から IX 難易度の評価 まで", "From VI do's and don'ts to IX difficulty", [("tacit#6-9", 1)], MEMO, [("Q-P10", [5, 6, 7, 8])]),
    ("xform", "変革の実務：I〜VI", "Transformation practice: I–VI", "I 役割の正体 から VI データ人材の再設計 まで", "From I roles to VI data talent", [("xform#1-6", 1)], MEMO, [("Q-P13", "*")]),
    ("casework", "ケース演習：CASE 1", "Case work: CASE 1", "10件のうち1件目。骨子を書いて自己採点", "Case 1 of 10: write the outline and score it", [("casework@CASE 1", 1)], (25, "白紙から骨子を書き、採点する", "writing from blank and scoring"), [("Q-P41", [0])]),
    ("wdrill", "書く演習：ビジネスケース1件", "Writing drill: one business case", "3題のうち1題目を白紙から", "Exercise 1 of 3, from a blank page", [("wdrill", 1)], (25, "白紙から組み、前提を3つ動かす", "building it and moving three assumptions"), [("Q-P42", [0])]),
    ("wdrill", "書く演習：統制設計1件", "Writing drill: one controls design", "白紙から7項目で書く", "Seven parts from a blank page", [("wdrill@統制とリスク", 1)], (25, "7項目を書き、模範と見比べる", "writing seven parts and comparing"), [("Q-P42", [2])]),
    ("factbook", "定量データ：提案の筋14本", "Factbook: 14 storylines", "ストーリーライン14本、引用の注意、提案材料6本", "14 storylines, citation cautions, six proposal kits", [("factbook#1-4", 1)], (5, "商談で使う数字を3つ選ぶ", "picking three figures for client talks"), []),
    ("factbook", "定量データ：市場と導入", "Factbook: market and adoption", "市場・マクロ24件、導入・普及19件", "24 market figures and 19 adoption figures", [("factbook#5-6", 1)], MEMO, [("Q-P53", [0, 1])]),
    ("archcase", "アーキテクチャ事例：2社を並べて読む", "Architecture cases: side by side", "IX の16組（全14節のうち9つ目）", "The 16 pairs in section IX", [("archcase#9", 1)], MEMO, [("Q-P24", [8])]),
    ("postmortem", "失敗学：前半", "Postmortems: part 1", "13件のうち1〜6件目（Zillow〜Samsung）", "Cases 1–6 (Zillow to Samsung)", [("postmortem", .5)], MEMO, [("Q-P8", [1, 2, 3, 4, 5, 6])]),
    ("postmortem", "失敗学：後半", "Postmortems: part 2", "13件のうち7〜12件目（Amazon〜Deloitte）と事象ファイル", "Cases 7–12 (Amazon to Deloitte) and the phenomena file", [("postmortem", .5)], MEMO, [("Q-P8", [0, 7, 8, 9, 10, 11, 12])]),
]
# クイズ：論点クイズは1テーマを4日で、Consulting は1分野を9日で、CLF-C02 は3週で5セット
ISSUE = [("N1", "統治の論点", "Governance issues"), ("N2", "AIセキュリティ", "AI security"), ("N3", "内部監査のAI化", "AI in internal audit"), ("N4", "人材育成と評価", "Talent and evaluation"), ("N5", "ソリューション設計", "Solution design")]
THINK = [("0", "ロジカルシンキング", "Logical Thinking"), ("1", "クリティカルシンキング", "Critical Thinking"), ("2", "ラテラルシンキング", "Lateral Thinking")]
CLF = [(0, [40, 33, 25]), (1, [25, 26, 50]), (2, [45, 25, 30]), (3, [25, 40, 35]), (4, [30, 35, 35])]  # 1セットを3回で。並びは 土日月｜水金土｜日月水｜金土日｜月水金
PRICE = [["models", "課金モデル総論", "Pricing Models Overview"], ["cost", "原価・トークン経済", "Cost & Token Economics"], ["value", "価値ベース価格・WTP", "Value-Based Pricing & WTP"], ["agent", "エージェント課金（従量/成果）", "Agent Pricing (Usage/Outcome)"], ["unit", "ユニットエコノミクス", "Unit Economics"], ["packaging", "パッケージング・階層設計", "Packaging & Tiering"], ["gtm", "GTM・収益運用", "GTM & Revenue Operations"], ["cases", "実例研究", "Case Studies"], ["buyer", "買い手・調達交渉", "Buyer & Procurement"], ["finance", "収益・会計インパクト", "Revenue & Accounting"]]  # 名前は Finance Hub の領域のボタンと同じ
FIN = [("sec12", "sec12:" + k, "AIの料金：" + a, "AI pricing: " + b, a, b) for k, a, b in PRICE] + [("sec4", "sec4:ai", "AI投資の評価", "Evaluating AI investments", "AI投資の評価", "AI Investment Appraisal"), ("sec3", "sec3:ai", "AI提案への接続", "Linking analysis to AI proposals", "AI提案への接続", "AI Proposal Link"), ("sec2", "sec2:ai", "AI効果の管理会計", "Management accounting for AI benefits", "AI効果の管理会計", "AI Benefit Accounting")]
BOOK = [("言語・思考", "Language and thinking"), ("AI・DX", "AI and DX"), ("経営・戦略", "Management and strategy"), ("マーケティング・営業", "Marketing and sales")]
WEEK = [
    {"t": ["論点を立てる", "Frame the issue"], "out": [["TechHub の「論点を立てる」を終え、AX手法箱と業界2つまで進む", "Finish “Frame the issue”, the AX toolbox and two industries"], ["ロジカルシンキング 189問（全237問の約8割）", "Logical Thinking: 189 of 237 questions"], ["AIの料金：課金モデル・原価・価値ベースの3領域を終える", "AI pricing: finish billing models, cost and value-based price"], ["CLF-C02 クイズ：セット1を終え、セット2の51問目まで", "CLF-C02 quiz: finish set 1 and reach question 51 of set 2"]]},
    {"t": ["現状を診て、提案を組む", "Read the client, build the offer"], "out": [["業界8つと「提案を組む」を終え、AIスタックへ入る", "Finish all eight industries and “Build the offer”, then start the AI stack"], ["ロジカルを終え、クリティカル 135問（約6割）", "Finish Logical; 135 questions of Critical (about 60%)"], ["AIの料金：エージェント課金・採算・階層設計・収益運用を終える", "AI pricing: finish agent billing, unit economics, tiers and revenue operations"], ["CLF-C02 クイズ：セット2・3を終え、セット4の25問目まで", "CLF-C02 quiz: finish sets 2 and 3, reach question 25 of set 4"]]},
    {"t": ["技術を設計し、守りを固める", "Design the system, set the controls"], "out": [["「技術を設計する」を終え、ガバナンス道場の回を8回", "Finish “Design the system” and do eight dojo sessions"], ["クリティカルを終え、ラテラル 81問（約3割）", "Finish Critical; 81 questions of Lateral (about a third)"], ["AIの料金：10領域600問を一巡する", "AI pricing: complete all ten areas (600 questions)"], ["CLF-C02 クイズ：全5セット499問を終える", "CLF-C02 quiz: complete all five sets (499 questions)"]]},
    {"t": ["業務を変え、書いて仕上げる", "Change the work, then write"], "out": [["「業務を変える」を終え、白紙から3本書く", "Finish “Change the work” and write three pieces from blank"], ["ラテラルを終え、3分野の間違いを解き直す", "Finish Lateral and redo misses in all three domains"], ["AI投資の評価・AI提案・AI効果の会計 各50問を終える", "Finish AI investments, proposals and benefit accounting (50 questions each)"], ["CLF-C02 模試2回。どちらも80%を超えたら受験日を決める", "Two CLF-C02 mocks; above 80% on both, pick an exam date"]]},
]

if "--keys" in sys.argv:
    print(json.dumps(sorted({k for u in U if isinstance(u[5], list) for k, _ in u[5]}), ensure_ascii=False)); sys.exit(0)
V = json.load(open(VOL, encoding="utf-8"))
up5 = lambda x: max(5, int(-(-round(x, 2) // 5) * 5))
num = lambda n: f"{n:,}"


def quiz_sec(k, e=True): v = V["quiz"][k]; return (v["q"] + (v["e"] if e else 0)) / CPM * 60 + THINK_SEC
def quiz_est(k, n, e=True):
    s = quiz_sec(k, e); return n * s / 60, (f"{n}問 × 約{s:.0f}秒", f"{n} × about {s:.0f} sec")


def unit(u):
    to, ja, en, rj, re_, src, w, mt = u
    if isinstance(src, str):
        n = V["quiz"][src]["n"]; est, e = quiz_est(src, n)
        if f"全{n}問" not in rj: ng.append(f"{ja}: 範囲の問題数が実数（{n}問）と違う")
        return dict(to="megatech/" + to, t=["解く：" + ja, "Solve: " + en], r=[rj, re_], e=list(e), est=est, q=n, mt=mt)
    miss = [k for k, _ in src if k not in V["read"]]
    if miss: ng.append(f"{ja}: volume.json に分量が無い（{miss}）。measure.mjs を流す"); return dict(to="megatech/" + to, t=[ja, en], r=[rj, re_], e=["", ""], est=0, mt=mt)
    c = sum(V["read"][k] * f for k, f in src); r = c / CPM; c100 = int(round(c / 100) * 100)
    v = ("書く：", "Write: ") if to in ("casework", "wdrill") else ("解く：", "Solve: ") if to in ("govdojo/review", "govdojo/test", "govdojo/qa") else ("読む：", "Read: ")
    return dict(to="megatech/" + to, t=[v[0] + ja, v[1] + en], r=[rj, re_], e=[f"約{num(c100)}字を読む {max(1, round(r))}分＋{w[1]} {w[0]}分", f"about {num(c100)} characters ({max(1, round(r))} min) + {w[2]} ({w[0]} min)"], est=r + w[0], mt=mt)


def pack(units, days):
    """並び順のまま28日に割り振る。1日の分数が目安に近くなる区切りを、端から順に全部比べて選ぶ"""
    m = [up5(u["est"]) for u in units]; N, D = len(m), len(days); INF = 10 ** 9
    best = [[(INF, 0)] * (N + 1) for _ in range(D + 1)]; best[0][0] = (0, 0)
    for d in range(D):
        lo, aim, hi = days[d]
        for i in range(N + 1):
            if best[d][i][0] >= INF: continue
            s = 0
            for j in range(i + 1, min(N, i + 4) + 1):
                s += m[j - 1]
                if s > hi: break
                c = best[d][i][0] + (s - aim) ** 2 + (4000 if s < lo else 0)
                if c < best[d + 1][j][0]: best[d + 1][j] = (c, i)
    if best[D][N][0] >= INF: ng.append("TechHub の読み物が28日に収まらない"); return [[] for _ in days]
    cut, i = [], N
    for d in range(D, 0, -1): p = best[d][i][1]; cut.append((p, i)); i = p
    return [units[a:b] for a, b in reversed(cut)]


def days():
    rest = [(START + dt.timedelta(days=i)).weekday() >= 5 for i in range(28)]
    slot = [(30, 50, 65) if not rest[i] else (35, 45, 60) if i >= 21 else (55, 80, 100) for i in range(28)]
    TH = pack([unit(u) for u in U], slot)
    clf = [(s, sum(ns[:j]), n, j == len(ns) - 1) for s, ns in CLF for j, n in enumerate(ns)]
    for s, ns in CLF:
        if sum(ns) != V["quiz"][f"clf:SET{s + 1}"]["n"]: ng.append(f"CLF セット{s + 1}: 分けた数の合計 {sum(ns)} が全{V['quiz'][f'clf:SET{s + 1}']['n']}問と違う")
    fins = []
    for sec, k, a, b, dj, de in FIN:
        n = V["quiz"][k]["n"]; h = (n + 1) // 2; fins += [(sec, k, a, b, dj, de, 0, h, n), (sec, k, a, b, dj, de, h, n - h, n)]
    out, q, co, fn, ct = [], 0, 0, 0, 0
    for i in range(28):
        wk, wd, S = i // 7, (START + dt.timedelta(days=i)).weekday(), []

        def add(k, c, est, t, r, e, to, d=("", ""), **x):
            S.append({"k": k, "c": c, "m": up5(est), "est": est, "t": list(t), "r": list(r), "e": list(e), "d": list(d), "to": to, **x})
        if wd == 6:
            add("wk", "", 60, ("週の振り返り", "Weekly review"), ("この画面の「きのうまでの残り」と「4週間の一覧」、弱点レーダー、Daily Review の30分", "Leftovers and the four-week view here, the weakness radar, then 30 min of Daily Review"),
                ("見直し 30分＋解き直し 30問 30分", "30 min looking back + 30 questions in 30 min"), "@review", ("次の週に直す分野を1つ決めたら終わり。初回は Mastery Track の開始日も入れる" if wk == 0 else "次の週に直す分野を1つ決めたら終わり", "Done when you have picked one weak area for next week" + (". First time: set the Mastery Track start date" if wk == 0 else "")))
        for j, u in enumerate(TH[i]): add(f"th{j + 1}", "TH", u["est"], u["t"], u["r"], u["e"], u["to"], **({"q": u["q"]} if "q" in u else {}), **({"mt": u["mt"]} if u["mt"] else {}))
        if not rest[i]:
            k, a, b = ISSUE[q // 4]; p = q % 4; n = V["quiz"]["noteissues:" + k]["n"]; sz = [n // 4 + (1 if z < n % 4 else 0) for z in range(4)]; s0 = sum(sz[:p]); est, e = quiz_est("noteissues:" + k, sz[p])
            add("tq", "TH", est, (f"解く：論点クイズ「{a}」", f"Solve: issue quiz, {b}"), (f"{s0 + 1}〜{s0 + sz[p]}問目（全{n}問）", f"Questions {s0 + 1}–{s0 + sz[p]} of {n}"), e, "megatech/noteissues",
                ("「論点クイズ」でテーマを選ぶ" if p == 0 else "「論点クイズ」の「前回の続き」から", "Issue quiz tab: choose the theme" if p == 0 else "Issue quiz tab: “Continue from last time”"), q=sz[p], **({"mt": [("Q-MNOTE", [q // 4])]} if p == 3 else {}))
            q += 1
        if co < 27:
            k, a, b = THINK[co // 9]; p = co % 9; n = V["quiz"]["consulting:" + k]["n"]; z = 27 if p < 8 else n - 216; est, e = quiz_est("consulting:" + k, z)
            add("co", "CO", est, (a, b), (f"{p * 27 + 1}〜{p * 27 + z}問目（全{n}問）", f"Questions {p * 27 + 1}–{p * 27 + z} of {n}"), e, "consulting/quiz", ("分野を選び、「まだ解いていない問題」を押して上から", "Choose the domain, turn on “Not answered yet”, work from the top"), q=z, **({"mt": [(f"Q-C{k}", "*")]} if p == 8 else {}))
        else:
            est, e = quiz_est("consulting:0", 25); add("co", "CO", est, ("3分野の間違い直し", "Redo misses in the three domains"), ("ロジカル・クリティカル・ラテラルの間違いから25問まで", "Up to 25 misses across the three domains"), e, "consulting/quiz", ("「苦手復習」を ON にする", "Turn on “Review Misses”"), q=25)
        co += 1
        if wk < 3 and (rest[i] or wd in (0, 2, 4)):
            s, s0, z, last = clf[ct]; ct += 1; n = V["quiz"][f"clf:SET{s + 1}"]["n"]; est, e = quiz_est(f"clf:SET{s + 1}", z)
            add("ct", "CT", est, (f"CLF-C02 クイズ セット{s + 1}", f"CLF-C02 quiz set {s + 1}"), (f"{s0 + 1}〜{s0 + z}問目（全{n}問）", f"Questions {s0 + 1}–{s0 + z} of {n}"), e, "certification/clf", ("終わるときに「セーブ」、次は「続きから」", "Press Save when you stop, Resume next time"), q=z, **({"mt": [("CLF-C02", [s])]} if last else {}))
        elif rest[i]:
            s = 1 if wd == 5 else 2; n = V["quiz"][f"clf:MOCK{s}"]["n"]; a1, e1 = quiz_est(f"clf:MOCK{s}", n, False)
            add("ct", "CT", a1 + 15, (f"CLF-C02 模試{s}", f"CLF-C02 mock {s}"), (f"1〜{n}問目を本番モードで通しで", f"Questions 1–{n} in one sitting, real mode"), (f"{e1[0]}＋間違いの見直し 15分", f"{e1[1]} + 15 min reviewing misses"), "certification/clf", ("正答率を書き留める。合格ラインは70%、目標は80%", "Note the score: 70% passes, aim for 80%"), q=n, mt=[("CLF-C02", [4 + s])])
        elif wd in (0, 2, 4):
            est, e = quiz_est("clf:SET1", 25); add("ct", "CT", est, ("CLF-C02 間違い直し", "CLF-C02: redo misses"), ("「復習」タブの上から25問", "The first 25 in the Review tab"), e, "certification/clf", ("リストが25問より少なければ、模試の弱い分野のクイズを足す", "If fewer than 25 remain, add quiz questions from your weakest domain"), q=25)
        else:
            add("rv", "", 20, ("復習：間違えた問題と期限の来たカード", "Review: missed questions and due cards"), ("Daily Review の上から20問", "The first 20 questions in Daily Review"), ("20問 × 約60秒", "20 × about 60 sec"), "@review")
        if fn < len(fins):
            sec, k, a, b, dj, de, s0, z, n = fins[fn]; est, e = quiz_est(k, z)
            add("fn", "FN", est, (a, b), (f"{s0 + 1}〜{s0 + z}問目（全{n}問）", f"Questions {s0 + 1}–{s0 + z} of {n}"), e, "finance/" + sec, (f"領域「{dj}」と「未解答」で絞って上から", f"Filter by “{de}” and “Unanswered”, work from the top"), q=z)
        else:
            est, e = quiz_est("sec12:models", 30); add("fn", "FN", est, ("AIの料金：間違い直し", "AI pricing: redo misses"), ("「まちがえた問題」から30問まで", "Up to 30 from “Missed”"), e, "finance/sec12", ("少なければ、残りは「未解答」から", "If fewer remain, fill up from “Unanswered”"), q=30)
        fn += 1
        g, B = BOOK[wk], V["book"][BOOK[wk][0]]; est = 3 * (B["c"] / CPM + BOOK_PICK)
        add("bk", "R", est, (f"本の要約 3冊：{g[0]}", f"Three book summaries: {g[1]}"), (f"flier の「{g[0]}」の未読から3冊（{((i % 7) * 3) + 1}〜{((i % 7) * 3) + 3}冊目／今週21冊）", f"Three unread from this flier category (books {((i % 7) * 3) + 1}–{((i % 7) * 3) + 3} of 21 this week)"), (f"3冊 ×（約{num(round(B['c'], -2))}字＋一言メモ1分）", f"3 × (about {num(round(B['c'], -2))} characters + a one-line note)"), "booksummary", ("読んだら「既読」を付ける", "Mark each as read"), n=3)
        if wd == 5: add("sp", "", 60, ("予備の時間：遅れを取り戻す", "Spare time: catch up"), ("「きのうまでの残り」を古い順に", "Leftovers, oldest first"), ("残りが無ければ休む", "If nothing is left, rest"), "")
        out.append(S)
    if ct != len(clf): ng.append(f"CLF のクイズが余る・足りない（{ct}/{len(clf)}）")
    return out


def routes():
    """画面の飛び先が実在するか。TechHub はタブの id と道場の画面、Finance はセクションの id、Consulting・資格は各ハブの id と突き合わせる"""
    rd = lambda p: open(os.path.join(PARTS, p), encoding="utf-8").read()
    tabs = set(re.findall(r'\{ id: "(\w+)", k: "tab_', rd("20-techhub/080-ARCH_SECTIONS.jsx")))
    gov = set(re.findall(r'"(\w+)"', re.search(r"const GOV_MODES = \[([^\]]*)\]", rd("20-techhub/220-GOVTPL.jsx")).group(1)))
    fin = set()
    for f in os.listdir(os.path.join(PARTS, "10-finance")): fin |= set(re.findall(r'["\']?id["\']?\s*:\s*["\'](sec\d+)["\']', rd("10-finance/" + f)))
    cons = rd("30-consulting/030-ATLAS_JA.jsx")
    return lambda to: (to in ("", "booksummary", "@review") or (to.startswith("megatech/govdojo/") and to[17:] in gov) or (to.startswith("megatech/") and to[9:] in tabs) or (to.startswith("finance/") and to[8:] in fin)
                       or (to.startswith("consulting/") and f'tab === "{to[11:]}"' in cons) or (to == "certification/clf" and 'id: "clf"' in rd("40-certification/320-HUB_STATIONS.jsx").replace("id:\"", "id: \"")))


def check(D):
    ok = routes(); JP = re.compile(r"[぀-ヿ一-鿿]"); portal = open(os.path.join(PARTS, "90-portal.jsx"), encoding="utf-8").read()
    tr = json.loads(re.sub(r",(\s*\})", r"\1", re.sub(r"(\w+): \[", r'"\1": [', re.search(r"const MQ_TAB_ROWS = (\{[\s\S]*?\n\});", portal).group(1))))
    order = [x for t in tr.values() for x in t]; tabs = list(tr)
    if START.weekday() != 5: ng.append("開始日が土曜でない（平日・休日の形がずれる）")
    for i, S in enumerate(D):
        wd = (START + dt.timedelta(days=i)).weekday(); w = f"{i + 1}日目"; tot = sum(s["m"] for s in S)
        if not ((240 <= tot <= 300) if wd >= 5 else (150 <= tot <= 180)): ng.append(f"{w}: 合計 {tot} 分（平日は150〜180、休日は240〜300に収める）")
        if len({s["k"] for s in S}) != len(S): ng.append(f"{w}: 項目の印が重複")
        for s in S:
            if s["m"] < s["est"] - .01 or s["m"] - s["est"] >= 5.01: ng.append(f"{w} {s['t'][0]}: {s['m']}分が見積もり {s['est']:.0f}分と合わない")
            if s["m"] > 85: ng.append(f"{w} {s['t'][0]}: 1回が {s['m']} 分で長すぎる")
            if not ok(s["to"]): ng.append(f"{w}: 飛び先 {s['to']} が無い")
            if any(not x.strip() for x in s["t"] + s["r"] + s["e"]): ng.append(f"{w}: 空の文（題・範囲・見積もり）")
            if JP.search(s["t"][1] + s["r"][1] + s["e"][1] + s["d"][1]): ng.append(f"{w}: 英語に日本語が残っている（{s['t'][1]}）")
            if s["c"] and s["k"] != "sp" and not re.search(r"\d", s["r"][0] + s["e"][0]): ng.append(f"{w} {s['t'][0]}: 範囲も見積もりも数字が無い")
            for row, _ in s.get("mt", []):
                if f'"{row}"' not in portal: ng.append(f"{w}: Mastery Track に行 {row} が無い")
        for c in ("TH", "CO", "FN", "R"):
            if not any(s["c"] == c for s in S): ng.append(f"{w}: 軸の {c} が無い")
        if (wd == 6) != any(s["k"] == "wk" for s in S): ng.append(f"{w}: 振り返りは日曜だけに置く")
        if (wd == 5) != any(s["k"] == "sp" for s in S): ng.append(f"{w}: 予備の時間は土曜だけに置く")
    # 読み物の順番が、TechHub のタブ一覧（＝Mastery Track）と同じか
    seq = [tabs.index("aisecurity" if u[0] == "govdojo/tools" else u[0].split("/")[0]) for u in U]
    if seq != sorted(seq):
        k = next(i for i in range(1, len(seq)) if seq[i] < seq[i - 1]); ng.append(f"読み物の順番が TechHub のタブ一覧と違う：「{U[k][1]}」")
    done = lambda w, f: sum(s.get("q", 0) for S in D[:(w + 1) * 7] for s in S if f(s))
    n = lambda c, t: V["quiz"][c + ":" + t]["n"]; T0 = lambda t: (lambda s: s["t"][0].startswith(t))
    want = [(0, 1, 189, done(0, T0("ロジカル"))), (1, 1, 135, done(1, T0("クリティカル"))), (2, 1, 81, done(2, T0("ラテラル"))), (0, 3, 51, done(0, T0("CLF")) - n("clf", "SET1")), (1, 3, 25, done(1, T0("CLF")) - sum(n("clf", f"SET{k}") for k in (1, 2, 3))), (2, 3, 499, done(2, T0("CLF"))), (2, 2, 600, done(2, T0("AIの料金")))]
    for w, k, x, y in want:
        if str(x) not in WEEK[w]["out"][k][0] or x != y: ng.append(f"第{w + 1}週の到達点「{WEEK[w]['out'][k][0]}」が、割り振った問題数（{y}問）と合わない")
    if sum(s["to"].startswith("megatech/govdojo") for S in D[14:21] for s in S) != 8: ng.append("第3週の到達点の「8回」が、割り振りと合わない")
    fin = "".join(open(os.path.join(PARTS, "10-finance", f), encoding="utf-8").read() for f in ("010-head.jsx", "030-block.jsx"))
    for *_, dj, de in FIN:
        if not re.search(r'ja"?:\s*"' + re.escape(dj) + r'",\s*"?en"?:\s*"' + re.escape(de) + '"', fin): ng.append(f"Finance の領域のボタンに「{dj}／{de}」が無い")
    for x in WEEK:
        if len(x["out"]) != 4 or JP.search(x["t"][1] + "".join(o[1] for o in x["out"])): ng.append("週の到達点が4つでない、または英語に日本語が残っている")


D = days(); check(D)
if "--list" in sys.argv:
    for i, S in enumerate(D):
        d = START + dt.timedelta(days=i); print(f"■ {d} {'月火水木金土日'[d.weekday()]} {sum(s['m'] for s in S)}分"); [print(f"   {s['m']:>2}分 {s['t'][0]}｜{s['r'][0]}｜{s['e'][0]}") for s in S]
if ng: print("計画の検査 NG:\n - " + "\n - ".join(ng)); sys.exit(1)
for S in D:
    for s in S: del s["est"]; s["d"] = s["d"] if s["d"][0] else None; s.update() if s["d"] else s.pop("d")
body = "// @@nova-part 86-PLAN_DATA.jsx\n// data/plan/build.py が作る。手で直さない。画面は 87-plan.jsx\n" + "const NOVA_PLAN = " + json.dumps({"id": "p" + START.strftime("%Y%m%d"), "start": START.isoformat(), "cpm": CPM, "think": THINK_SEC, "weeks": WEEK}, ensure_ascii=False, separators=(",", ":"))[:-1] + ",\"days\":[\n" + ",\n".join(json.dumps(S, ensure_ascii=False, separators=(",", ":")) for S in D) + "\n]};\n"
if "--list" in sys.argv: pass
elif "--check" in sys.argv:
    if not os.path.exists(OUT) or open(OUT, encoding="utf-8").read() != body: print("計画の検査 NG:\n - 部品が data/plan/build.py の結果と違う（流し直す）"); sys.exit(1)
    print("✓ Daily Plan: 28日・飛び先と時間配分はそろっている（分数は実測の分量から計算）")
else:
    open(OUT, "w", encoding="utf-8").write(body); print(f"書いた: {OUT}（28日・{sum(s['m'] for S in D for s in S) / 60:.1f}時間）")
