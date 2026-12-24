# ガバナンス道場：学習の順路・エージェント・セキュリティ・設計レビュー・攻撃試験・論点体系の答え・成果物と口頭試問・毎月の事故分解の原稿

画面は TechHub › セキュリティ・ガバナンス道場の「学習の順路」「エージェント・セキュリティ」「設計レビュー」「攻撃試験」「論点体系」（答え）「問いに答える」「成果物と口頭試問」と、「インシデント事例」の中の「毎月の分解」。

| ファイル | 中身 |
|---|---|
| `path.json` | 8つの能力・3つの段階・28の歩み（行き先の画面・できたと言える条件・判定演習の合格の線） |
| `principles.json` | 10の考え方（一言・守り方の変化・なぜ・決めること・よくある失敗・役員への30秒・事例・根拠の番号） |
| `facts.json` | 根拠の事実。**出典の本文で確かめ、別の担当が検算したものだけ**。`quote` は本文の逐語（画面には出さない） |
| `check_facts.py` | 事実カードの検査（形・数字が引用にあるか・`--text` を付けると引用が保存した本文にあるか） |
| `build.py` | 全体を検査し、`nova-app/src/parts/20-techhub/219-AGENTSEC_DATA.jsx` を書く（生成物は手で直さない） |
| `reviews.json` | 設計レビューの構成図10枚。部品と矢印の設計書の記述（spec）、仕込んだ穴（flaws：考え方・理由・対策案3つ・直しても残ること）、穴に見えるが問題ない所（fine）、残るリスクの模範解答（res） |
| `build_reviews.py` | 構成図の検査（矢印が部品の上を通らないか、印が重ならないか、記述の長さや「〜ない」が穴の側に偏らないか、正解の位置と長さの偏り）をして `219-REVDOJO_DATA.jsx` を書く。`--file` で下書きだけ検査 |
| `tests.json` | 攻撃試験の練習12題（記録を読む・試験計画を作る・数字から決める、各4）。攻撃文は載せず、［……を求める文］のように中身だけを書く |
| `tools.json` | 道具の手順書4本（AgentDojo・PyRIT・garak・promptfoo）。`ran` は実際に動かして通った手順だけ true |
| `build_tests.py` | 練習と手順書の検査（攻撃文に見える文、合否と数字の食い違い、正解の位置・長さ・言葉の偏り）をして `219-TESTDOJO_DATA.jsx` を書く。`--calc 成功数 回数` で言える上限を計算 |
| `answers.json` | 論点体系の77の問いの答え（結論・判断の目安・よくある失敗・残す文書・根拠の指し先）。問いの本文は `200-GOVDOJO_SCENARIOS.jsx` の `GTX_SEC`・`GTX_GOV` が正本 |
| `tax_facts.json` | 答えのために足した事実（`tf:`）。`facts.json` と同じ決まりで、どの答えからも指されていない事実は入れない |
| `build_answers.py` | 答えの検査（77問そろっているか、根拠の指し先があるか、数字が根拠にあるか、長さ・文体）をして `219-TAXANS_DATA.jsx` を書く。`--view` で検算用に根拠の本文を並べる |
| `works.json` | 成果物8種の欄と採点表、案件2つ（資料・模範）、弱い例、役3人、口頭試問の質問24。会社・数字・事故は架空 |
| `work_facts.json` | 採点表のために足した事実（`wf:`）。決まりは `facts.json` と同じ |
| `build_works.py` | 成果物と質問の検査（欄の過不足、模範の数字が資料・根拠・計算式にあるか、取締役会の1枚が600字に収まるか、役×文書がそろうか）をして `219-WORKS_DATA.jsx` を書く。`--case`・`--oral` で下書きだけ検査 |
| `breakdowns.json` | 毎月の事故分解（月に1件）。段と止め方・最も早く止められた段・自社への問い。事実と出典は `200-GOVDOJO_SCENARIOS.jsx` の `GOVDOJO_INCIDENTS` が正本 |
| `build_breakdowns.py` | 分解の検査をして `219-BREAKDOWN_DATA.jsx` を書く。`--due <日付>` でまだ無い月を出す。`--file`・`--inc` で下書きだけ検査 |
| `evidence.py` | 根拠の索引と文の検査（上の3つの道具が共通で使う） |

画面の部品は `nova-app/src/parts/20-techhub/219-SECPATH.jsx`（手で直す）。図の判定（任せる段・実行前の可否・試行回数の計算）はそこにあり、「この道場の目安」か計算式そのもので、出典のある事実とは分けて表示している。設計レビューの画面は `219-REVDOJO.jsx`、攻撃試験は `219-TESTDOJO.jsx`、答えと「問いに答える」は `219-TAXANS.jsx`、成果物と口頭試問は `219-WORKS.jsx`、毎月の分解は `219-BREAKDOWN.jsx`。

## 直すとき
1. 事実を足す・直す：出典を `sh .claude/skills/govdojo-maintenance/scripts/fetch.sh` で取り、引用つきのカードにする → `check_facts.py --text` を PROBLEMS 0 → 別の担当が検算 → `facts.json`。
2. 本文を直す：`principles.json` の `why` の数字は、付けた事実（`f`）に無いと止まる。
3. `python3 -I data/agentsec/build.py` → `cd nova-app && npm run build`。
4. 判定演習（領域 D11、`pr` が考え方の番号）とシナリオ（`theme: "agent"`）は `190-GOVDOJO_BANK.jsx`・`200-GOVDOJO_SCENARIOS.jsx` が正本。D11 は末尾に足すだけにする（学習の記録が添字で残るため）。
5. 設計レビュー：`reviews.json` を直して `python3 -I data/agentsec/build_reviews.py`。会社・設計・穴は架空で、対策の考え方は `principles.json` に合わせる。図を足す手順は `.claude/skills/govdojo-maintenance/references/REVIEW_DESIGN_BRIEF.md`。
6. 攻撃試験：`tests.json`・`tools.json` を直して `python3 -I data/agentsec/build_tests.py`。練習の id は変えない（学習の記録が id で残る）。作り方は同じ場所の `TEST_DRILL_BRIEF.md`・`TEST_TOOLS_BRIEF.md`。
7. 論点体系の答え：`answers.json`・`tax_facts.json` を直して `python3 -I data/agentsec/build_answers.py`。規制マップ・業界・ローコード・実務キット（`data/govdojo/`）や `facts.json` の文を直したときも流し直す（答えの画面が根拠の本文を写しているため）。作り方は `TAX_ANSWER_BRIEF.md`、検算は `AUDIT_ANSWER_BRIEF.md`。
8. 成果物と口頭試問：`works.json`・`work_facts.json` を直して `python3 -I data/agentsec/build_works.py`。`data/govdojo/` の文を直したときも流し直す。案件を足すときは `WORKS_BRIEF.md`、質問は `ORAL_BRIEF.md`、検算は `AUDIT_WORKS_BRIEF.md`。
9. 毎月の事故分解：`docs/govdojo-incidents-refresh.md` の「月に1件の分解」の手順（月次ソース更新から呼ばれる）。

## 取れなかった出典（2026-12-24）
2026-12-24 に `robots_ok.py` の読み方を直した（robots.txt を Python の既定の名前で読んでいたため、許可を禁止と取り違えていた）。同じ日に、開けるようになった原文で次を確かめ直した。
- **原文で確かめた**：NIST の AI RMF 1.0・AI 600-1・SI RMF 2.0 草案・IR 8605／8605A 草案（規制マップ2項目）、ETSI EN 304 223 と TS 104 216、Notion・Fireworks・OpenAI の告知（事故の事例2件）。
- **まだ開いていない**：Anthropic・OpenAI の一部の記事、NIST AI 800-5 の本文（要旨だけ読んだ）、NCCoE のエージェントの身元のコンセプトペーパー（サイトが 403）。
- **開かない**：cisa.gov、iso.org、meti.go.jp、jftc.go.jp（robots.txt 自体が 403）、W3C の /TR/ と ai-native.jp（robots.txt が禁止）、cyber.gov.au（robots.txt が読めない）。CISA・NSA・ASD の共同指針は、CISA の告知と英国 NCSC の解説で確かめた範囲だけを書いている。
- PDF は `fetch.sh` で文字にならないことがある。取得した同じファイルを `pdftotext` で文字にする。

論点体系の答えでは、ISO/IEC 42005（AI影響評価。有料規格）、経済産業省の営業秘密管理指針、公正取引委員会の生成AIの報告書の本文を開けていない。該当する答えは、業界別チェックの検証済みの行で言える範囲にとどめた。次は出典が見つからず、この道場の判断として書いている：可逆の4条件（S3-3）、例外を認める4条件と期限（G2-2・G2-3）、顧客環境の接続の許可の形式と書き込みの原則禁止（G16-1〜G16-3）、夜間・休日の当番（G11-3）。EU AI法73条（重大インシデント）がいつから実際に効くかは、113条の本文だけでは言い切れないので、答えでは法務に確かめるとしている。
