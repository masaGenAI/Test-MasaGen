# data/consulting — Consulting Hub の「コンサルタント地図・スキル体系・自己診断」の原稿

Consulting Hub（`#consulting/cmap`・`cskills`・`cdiag`・`couts`・`cai`）の部品 `nova-app/src/parts/30-consulting/025-CAREER.jsx` は、ここから生成する。
部品を手で直さず、ここを直して `python3 data/consulting/emit.py` で作り直す。

| ファイル | 中身 |
|---|---|
| `taxonomy.json` | 2026-12 に受け取った最終成果物「コンサルタント分類とスキル体系」（HTML）の埋め込みデータをそのまま取り出したもの。7系統30種類、横断スキル8カテゴリ71項目（共通8）、5職位×4段階、種類別の専門スキル352項目、スキルごとの弱い例・筋の良い例、ベン図、AI・データ系9種類（142スキル・313要素） |
| `outputs.json` | 同じ最終成果物の「アウトプット集」（HTML）から取り出した、経営への報告書の骨子27件（各11ページ・舞台裏のメモつき）、形式マップと形式の選び方、現物の束12個の概要（束ごとの概要ページから取り出したファイル説明）、未作成の成果物25件（整合性チェック結果.xlsx の「3_未作成の成果物」シート） |
| `sources_check.json` | （あれば）AI・データ系の「最新動向と出典」の出典を開いて確かめた記録。画面で確認済み／未確認を出す |
| `component.jsx` | 画面（地図・スキル体系・自己診断と、手本の文書を描く部品） |
| `emit.py` | 件数（30・71・8・352・142・313、報告書27・束12）と形を検査して部品を書く。ベン図の SVG にスクリプトやリンクが無いこと、束の一覧と `nova-app/public/consulting-outputs/` のファイルが1対1で合うこと、Office 文書にマクロ・外部リンクが無いこと、SVG にスクリプト・外部参照が無いことも確かめる |

現物のファイルは `nova-app/public/consulting-outputs/<種類ID>/` に置く（画面からそのままダウンロードする。公開版にも入る。Book-Summary ではない）。
D8・D9 の `README.md.zip` は受け取った時点で中身が空（0件）だったので置いていない。
未作成の扱いは xlsx の「3_未作成の成果物」シートに合わせた（元の HTML の pend 印は D7・D9 の「経営への報告書（スライド）」未作成を含んでいないため）。

## 決まりごと
- 中身は日本語だけ。英語の表示では見出しだけ英語にし、「日本語のみ」と出す。
- 例の企業・数値はすべて架空（元の成果物の注記どおり）。
- 重要度・職位別レベル・AIの影響は、元の成果物が「筆者の見立て」としているもの。画面の注記に残す。
- 自己診断の入力は端末に保存する（`consulting_career_v1`）。キーを変えない。
- 開閉（折りたたみ）は TechHub と同じ決まり：主な中身は開いたまま、補助の中身は畳む。畳んでも見出しに要約（件数・名前・進み具合）を出す。開け閉めは端末に覚え（`consulting_fold_v1`、キーは 画面:節）、畳める節が2つ以上の画面には「すべて開く／すべて閉じる」を出す。部品は `component.jsx` の `CcFoldScope`・`CcFoldBar`・`CcFold`。
- スキルから応用クイズへのリンクは `component.jsx` の `CC_SKILL_QUIZ`。
- AI動向の出典は `sources_check.json` に、開いた本文で確かめた点だけを「確認済み」として記録する（検索結果の抜粋だけは未確認）。動向の表を直したら、`emit.py` が記録との食い違いで止まるので確かめ直す。2026-12-05 時点（通信許可を足して再確認）で動向19件中15件・出典15件中13件が確認済み。残りは相手のサイトが拒否して開けない出典（McKinsey 本文・Forbes・AAIF のページ）か、本文に記載が無いもの（AIGP の FRIA）。

## practice/ — 区分「実務の型」（`#consulting/bpr`・`change`・`delivery`・`tools`・`practicequiz`）
部品 `nova-app/src/parts/30-consulting/027-PRACTICE.jsx` は `data/consulting/practice/` から生成する。部品を手で直さず、ここを直して `python3 data/consulting/practice/emit.py` で作り直す（`--from <dir>` を付けると、先に `<dir>` の bpr/change/delivery/tools/quiz.json をここへ写す）。

| ファイル | 中身 |
|---|---|
| `bpr.json` | 業務改革の進め方：8段階（ねらい・やること・成果物・落とし穴・確認・コツ）、業務フロー図の演習（聞き取りメモ・模範解答のスイムレーン。判断の next は1つ目が「はい」・2つ目が「いいえ」）、ギャップ分析の表、優先順位の2×2、段階を深掘りする道具（現状把握の道具箱 a1〜・分析を症状で止めない・打ち手の型） |
| `change.json` | チェンジマネジメント：4つの局面と切替直後の落ち込み、推進の役割、関わりの深さの段階、パワーマップ（cells は 大・反対／大・賛成／小・反対／小・賛成 の順）と演習、関係者分析表、キーメッセージ、コミュニケーション計画、手段、抵抗の5つの型、見える化ボード、測り方（活動・受け入れと行動・成果の3層） |
| `delivery.json` | デリバリーの基本：提案から最終報告までの流れ、職位5つ、スキル16（手順・型・確認・落とし穴・例） |
| `tools.json` | Excel・PowerPoint の基本：関数、Excel・PowerPoint の操作、スライドの書き方、グラフの選び方、グラフ選択ドリル、ショートカット |
| `quiz.json` | 実務クイズ（`[{t, ref, q, o[4], a, x}]`。t は 業務改革・デリバリー・ツール・チェンジ）。無ければ0問で作り、画面は「準備中」を出す。差し込む前に `node .claude/skills/quiz-authoring/check-batch.mjs` を通す |
| `component.jsx` | 画面（4つのタブ） |
| `emit.py` | 形と件数（8段階・職位5・スキル16・選択肢4つ・正解の番号0〜3・判断の分岐2本・ドリルの正解と誤答の重なりなど）を検査して部品を書く |

- 中身は書き下ろし。題材の会社・数値はすべて架空。日本語だけ。
- 社外秘・社内限定の研修資料や他社の資料は、ここに写さない・言い換えて載せない（リポジトリは公開）。参考にしてよいのは「どの技能を扱うか」の洗い出しまでで、中身は一般に知られた考え方から書き下ろす。
- 実務クイズの記録は `consulting_practice_quiz_v1`（問題の添字で保存）、グラフ選択ドリルは `consulting_practice_drill_v1`。**問題は末尾に足すだけ**にし、途中に挿したり並べ替えたりしない（記録がずれる）。実務クイズの選択肢は保存した順のまま出す（長さの偏りの検査がその順を前提にしているため）。ドリルの選択肢だけ決まった順に並べ替える。
- 問題数はポータルの Mastery Track の行「実務の型（実務クイズ）」（`Q-CP`、Consulting の行の末尾）と目次タグに `MASTERY_COUNTS.practice` から入る。

## turning/ — 区分「事例に学ぶ」（`#consulting/turning`・`tpatterns`）
部品 `nova-app/src/parts/30-consulting/028-TURNING.jsx` は `data/consulting/turning/` から生成する。部品を手で直さず、ここを直して `python3 data/consulting/turning/emit.py` で作り直す（`--add <file.json>` を付けると、先に `{"cases":[...]}` を検査して `cases/` に写す）。

| ファイル | 中身 |
|---|---|
| `patterns.json` | 型5つ（逆転・再生／事業転換／破壊的変化への対応／しくじり・衰退／ヒット・新市場）、地域の一覧、共通パターン16（説明・見分けるサイン・典型の打ち手・顧客への問い。書き下ろし） |
| `cases/*.json` | 事例（`{"cases":[{id, company, company_en, country, region, industry, type, period, year, title, before, trigger, moves, after, numbers[{text, src}], lessons, questions, patterns, check, src, conflict}]}`）。調べ役ごとに1ファイル |
| `component.jsx` | 画面（事例集・演習「自分ならどうする」・パターンで見る） |
| `emit.py` | 型・地域・パターンが一覧の値か、出典の URL、id の重複、同じ会社・同じ年の重複、簡体字・キリル文字、「確認済み」の書き込みを検査して部品を書く |
| `verify.py`・`verify/*.json` | 数字を別の担当が確かめ直した結果（`{id, num, verdict, how, psrc, new_text, also, …}`）を `cases/` に当てる道具と、当てた結果の記録。数字ごとに `v`（`primary_page` 一次資料の本文で照合／`primary` 一次資料を検索結果の要約で照合／`secondary` 二次資料で照合／`unconfirmed` 再確認できず）・`psrc`・`vnote` を付ける。`fix` は数字と本文の同じ数字を直す |

- 事実と数字は出典に書かれている範囲だけ。`check` は `page`（出典の本文を開いて確かめた）か `search`（検索結果の要約で確かめた）。食い違いは `conflict` に両方書く。
- 教訓・顧客への問い・パターンの説明は、事例の事実から引き出した筆者の見立て（画面にもそう書く）。
- 手本にしたのは YouTube「へいるまん」のような企業のしくじり・逆転の紹介。動画の中身は使っていない（事例は各社の公式発表・報道・百科事典などの出典から集めた）。
- 数字を確かめ直したら、結果の JSON を `python3 data/consulting/turning/verify.py <resolve.json>` で当ててから `emit.py`。探し直して見つからなかった数字は消さず「再確認できず」と出す。印のない数字は確かめ直していない。
- 読んだ印は端末に保存する（`consulting_turning_read_v1`、事例の id がキー）。id を付け替えない。足すときは新しい id で足す。
