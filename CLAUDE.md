# Project Nova — プロジェクトガイド

学習ダッシュボード（ハブ）を1つのポータルにまとめた個人用の Web アプリ。
配置先は、ログインが要る全部入りの版だけ（`.github/workflows/deploy-private.yml`。準備と決まりは `docs/private-site-setup.md`）。push すると自動で置き直す。
GitHub Pages の公開版（Book-Summary の中身を除いたもの。`.github/workflows/deploy-pages.yml`）は、2026-12-21 から自動では置き直さない（手で Run workflow したときだけ。`docs/publication-scope.md`）。

## 構成
- `nova-app/` — アプリ本体（Vite + React）。詳しくは `nova-app/README.md`
  - `src/parts/` — アプリの原稿（git に入るのはこちら。約80ファイル）
  - `src/ProjectNova.jsx` — 上をつないだ作業用の写し（git には入らない）。道具・検査・ビルドはこの1本を読む
  - `public/*.html` — そのまま埋め込むハブ（Book-Summary・Liberal Arts・Learning Tracker・Anything Memo）
  - `scripts/` — 原稿をそろえる道具（`nova-src.mjs`）、ビルド用プラグイン、検査スクリプト
- `data/` — 検証済みの根拠データ（`govdojo/`）と点検の台帳（`techhub-freshness/`）
- `.claude/skills/` — 作業ごとの手順と道具（下の各節）
- `docs/` — 点検記録・計画・公開範囲の決めごと

## 原稿の直し方（重要）
- 直すのは `nova-app/src/ProjectNova.jsx`（写し）でも、`nova-app/src/parts/` の部品でもよい。どちらか一方だけを直す。
- **コミットの前に必ず `cd nova-app && npm run nova:sync`**。写しは git に入らないので、写しだけ直してコミットすると変更が残らない
  （`npm run dev`・`build`・`validate` の前と、スキルの道具の最初にも自動で走る）。
- 写しと部品の両方を直すと sync が止まる。そのときは `--prefer parts` か `--prefer view` でどちらを採るか指定する。
- 各部品の1行目 `// @@nova-part …` は消さない・書き換えない。
- クローンした直後など写しが無いときは、`npm run nova:sync` で作る。
- 写しの行番号から部品を探す：`node nova-app/scripts/nova-src.mjs locate <行番号>`。文字列から探す：`… where "<文字列>"`。
- 写しは約100MB ある。丸ごと読まず、grep・sed で必要な行だけ読む。

## よく使うコマンド（`nova-app/` で）
- `npm run nova:sync` — 写しと部品をそろえる
- `npm run validate` — 問題バンクと体系図の検査
- `npm run build` — 全部入りの版（ローカル用）。検査してからビルドする
- `npm run build:public` — 公開版（Book-Summary の中身を入れない。`docs/publication-scope.md`）
- `node scripts/check-dist.mjs` — `dist/` が置き場所の上限（1ファイル 25MiB・20,000 ファイル）に収まっているかの点検
- 画面の確認：ビルドのあと、リポジトリのルートで `node .claude/skills/nova-consistency-audit/scripts/smoke.mjs`

## 確認の基準
- 変更したら `npm run build` が通ること（ビルドの前に検査が走る）。
- 画面に関わる変更は、smoke.mjs で全ハブが開き、実行時エラーが 0 件であること。
- 数字・件数・名称に関わる変更は、下の「全体を点検するとき」まで行う。

## クイズ問題を作る・直すとき
`.claude/skills/quiz-authoring/` の規約に従う（最低100問、長さの偏り、簡体字混入、重複判定など）。
差し込む前に `node .claude/skills/quiz-authoring/check-batch.mjs <new.json>` を通す。

## Certification Hub に資格の対策キットを追加するとき
`.claude/skills/cert-kit-builder/` の手順に従う（公式の試験ガイドと公式ドキュメントの事実カードだけを根拠に、標準キット AGWA と同じ内容・ボリュームで作る）。
仕事ごとに `check_job.mjs`、組み立てで `assemble.mjs`（check-batch つき）を通し、`build.mjs` で画面ファイルを作って `wire.mjs` で登録する。画面ファイルは手で直さない。

## Book-Summary の flier 書籍要約を作る・直すとき
`.claude/skills/flier-summary-authoring/` の手順と品質基準に従う（PDF だけを根拠に、合計1,500〜1,900字・要点6〜9個、要約者レビューと著者の主張を書き分ける）。
差し込む前に `check_summary.py` のエラーを 0 にし、本を追加したら下の整合性点検も行う。
※ flier の利用規約（2026-06-05 改定）は、要約本文を生成AIに読み込ませることを禁じている。この作業を続けるかどうかは未決（`docs/publication-scope.md`）。

## Book-Summary の YouTube 要約を追加・直すとき
`.claude/skills/youtube-summary-authoring/` の手順と基準に従う（既存の実測値に合わせた長さ・体裁・帰属、根拠の量に応じた段、水増し禁止）。
差し込みは `apply_yt.py` 経由で行い、`check_yt.py` の不合格を 0 にしてから入れる。

Book-Summary の原稿は `nova-app/public/booksummaryhub.html` の1ファイルだけ。`npm run build` が dist 用に
小さい `booksummaryhub.html` と `booksummary-*.js` に分ける（`nova-app/scripts/booksummary-split.mjs`）ので、dist 側は直さない。

## Project Nova を更新したあと・全体を点検するとき
`.claude/skills/nova-consistency-audit/` の手順に従う（ポータルのタグ・Mastery Track・説明文・コメントに残る古い件数や名称を洗い出す）。
`python3 .claude/skills/nova-consistency-audit/scripts/stale_scan.py` で MISMATCH が 0 になるまで直す。

## TechHub の情報が古くなっていないか点検するとき（定期）
`.claude/skills/techhub-freshness-audit/` の手順に従う（期限は `due.py`、候補は `time_scan.py` と見張り番、担当者と検算者が出典を開いて確かめた事実だけ直す）。
置換は `repl_check.py` を通して `apply_verified.py` で当て、`report.py` で台帳（`data/techhub-freshness/`）を更新する。確かめられない点は直さず、未確認として持ち越す。

## ガバナンス道場の規制・業界・問題を更新するとき
`.claude/skills/govdojo-maintenance/` の手順に従う（出典の本文で確かめた事実だけ、未確認は未確認と書く）。
規制マップ・業界別チェック・ローコード・実務キットは `data/govdojo/` を直して `build.py` で生成する（jsx の定数を手で直さない）。
学習の順路とエージェント・セキュリティは `data/agentsec/` を直して `python3 -I data/agentsec/build.py` で、設計レビューの構成図は `reviews.json` を直して `python3 -I data/agentsec/build_reviews.py` で生成する。
攻撃試験（練習・道具の手順書）は `tests.json`・`tools.json` → `build_tests.py`、論点体系の77問の答えは `answers.json`・`tax_facts.json` → `build_answers.py`、成果物と口頭試問は `works.json`・`work_facts.json` → `build_works.py`（この2つは `data/govdojo/` の文を直したあとも流す）。
毎月の事故分解は `breakdowns.json` → `build_breakdowns.py`（月に1件。月次ソース更新のときに足す。`docs/govdojo-incidents-refresh.md`）。
`npm run build` の前に事実の台帳（`data/govdojo/facts.json`）の照合が走るので、食い違いを 0 にしてから入れる。

## 更新内容を一覧にするとき
`.claude/skills/update-digest/` の手順に従う（`scripts/changes.py` でコミットを画面の場所＝ハブ › タブ／資格ごとに整理し、Pages の公開状況まで確かめる）。

## YouTube・note・Instagram の新着を月に1度足すとき（月次）
`.claude/skills/monthly-source-refresh/` の手順に従う（台帳 `data/source-refresh/registry.json` で対象と期間を決め、集める→書く→検査→差し込み→全体確認→記録→反映）。
note は `notes_bs.py`（Book-Summary）、TechHub「実務論点マップ」は `notes_th.py`、YouTube・Instagram の Book-Summary 分は youtube-summary-authoring の道具で、検査に合格したものだけ入れる。
定期実行は毎月1日（スケジュールされたタスク「Project Nova 月次ソース更新」）。集められないソースは回避せず `registry.py record … --carry` で持ち越す。

## TechHub の AIツール・AIエージェント・関連のタブ（とガバナンス道場の「AIツールの統制」）を更新するとき（週次）
`.claude/skills/aitools-weekly-refresh/` の手順に従う（LLM の新しい版・ツールの新登場と更新・使い方の例を、出典で確かめたものだけ足す）。
データは `data/aitools-map/`。`merge.py` で検査して足し、`emit.py` で生成部品（`216-AITOOLS_DATA.jsx`）を作る。生成部品は手で直さない。
定期実行は毎週土曜（スケジュールされたタスク「TechHub AIツール週次更新」）。

## TechHub「AIツール活用方法」を更新するとき
データは `data/aitools-howto/`（README に決まり）。`python3 -I data/aitools-howto/build.py` で検査して生成部品（`218-HOWTO_DATA.jsx`）を作る。生成部品は手で直さない。
動画の発信者の説明と、出典を開いて確かめたことを分けて書く。動画を足すときは、先に実務論点マップへ記事を入れる。

## トップの Daily Plan（4週間の学習計画）を作り直す・直すとき
4週間・28日分の計画。`data/plan/build.py` の一覧（読み物の順、クイズの割り振り、週の到達点）と開始日を直し、`python3 -I data/plan/build.py` で検査して `86-PLAN_DATA.jsx` を作る（部品は手で直さない。`--list` で28日分を文字で見る）。画面は `87-plan.jsx`。
- 分数は決め打ちにしない。`data/plan/volume.json`（教材の実測の字数と問題数）から計算する。教材を大きく変えたら、ビルドのあとに `NODE_PATH=/opt/node-tools/node_modules node data/plan/measure.mjs` で測り直す。
- どの項目にも「どこからどこまで」（問題の番号・節・冊数）と、時間の計算の中身を書く。朝・夜や前半・後半には分けない。
- 配分の条件（平日は3時間まで、休日は4〜5時間、日曜に振り返り60分、土曜に予備60分、語学・講座・心身は含めない）は利用者が決めたもの。変えるときは利用者に確かめる。
- 次の4週間を作るときは開始日を変える（土曜はじまり）。計画の id が変わり、付けた印は新しい計画に引き継がれない。
- トップの Daily の4つ（Plan・Review・Others・info）は名前と見出しの形をそろえる。Plan に付けた印は、Daily Others と Mastery Track にも付く。

## TechHub のタブと Mastery Track
Mastery Track の TechHub の行は、分類・順番・タブの名前を TechHub のタブ一覧（`219-THNAV.jsx` の `TH_ROOMS`）から自動で受け取る。タブを足したら `90-portal.jsx` の `MQ_TAB_ROWS` に行を足す（もれは `validate-thnav.mjs` がビルドの前に止める）。行の区分は並び順で記録しているので、分けたり移したりするときは `MQ_LAYOUT` を1つ上げて移し替えを書く。

## 正解の番号を、正解を伏せて解き直して確かめるとき
`.claude/skills/quiz-key-audit/` の手順に従う（`export.py` で正解を伏せた問題を書き出し、解答役が解いた結果を `compare.py` で突き合わせ、食い違った問題だけを読んで確かめる）。

## やってはいけないこと
- 生成物（`nova-app/dist/`、`nova-app/src/ProjectNova.jsx`）をコミットしない。
- 100MiB を超えるファイルを作らない（GitHub が受け付けない）。原稿の部品は 45MiB でビルドが止まるので、大きくなったら文の間に印の行を足して分ける。
- Book-Summary の中身を公開版に入れない（`docs/publication-scope.md`）。
- 全部入りの版を、ログインなしで開ける場所に置かない。`deploy-private.yml` の「ログインが要ることを確かめてから置く」手順を外さない。
- 出典で確かめていない事実を「確認済み」と書かない。
- 新しい依存ライブラリの追加は事前に相談する。

@docs/conventions.md
