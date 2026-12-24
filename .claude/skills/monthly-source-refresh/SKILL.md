---
name: monthly-source-refresh
description: Project Nova が入力に使っている外部ソース（YouTube 15チャンネル・note・Instagram・Web）の新着を、月に1度まとめて Book-Summary と TechHub「実務論点マップ」に足し、AIの事故を1件分解してガバナンス道場に足す手順と道具。「月次更新して」「今月の新着を足して」「Instagram・YouTube・note の新しい投稿を入れて」「ソースを最新にして」や、月次の定期実行では必ずこのスキルを使う。台帳（data/source-refresh/registry.json）で期限と取り込む期間を決め、集める→書く→検査→差し込み→全体確認→記録→反映まで決まった道具で行う。
---

# 月次ソース更新（Book-Summary・TechHub）

外部ソースの新着を、取り込み済みの続きから足す。対象と期間は台帳が決める。
書く品質は既存の項目の実測に合わせ、スクリプトが範囲外・重複・根拠にない数・簡体字を止める。

## どこに何が入るか（2026-12-25 時点、46ソース。うち th:aina は robots.txt の拒否により集めない（active: false））

| 台帳の key | ソース | 入る先 | 差し込みの道具 |
|---|---|---|---|
| `bs:yt/<channel>`（15） | YouTube | Book-Summary `YT_BOOKS` | youtube-summary-authoring の `apply_yt.py` |
| `bs:ig/<account>`（2） | Instagram | Book-Summary `IG_BOOKS` | youtube-summary-authoring の `apply_ig.py` |
| `bs:note/<account>`（8） | note | Book-Summary `NOTE_BOOKS` | **`scripts/notes_bs.py`** |
| `th:<corpus>`（21） | note・YouTube・Instagram（Gartner）・Web・X（xslide・xthink・xax・xdocs） | TechHub `NOTE_ARTICLES`・`NOTE_ART_EN`・`NOTE_CORPORA` | **`scripts/notes_th.py`** |

Book-Summary は公開版に入らない（`docs/publication-scope.md`）。足したものはログインが要るサイトとローカル版にだけ出る。

## 手順

作業フォルダは `/tmp/msr-<YYYYMM>/`（リポジトリの外）。コンテナの時計が実際の日付とずれていることがあるので、
今日の日付は current_time で確かめ、`registry.py` には `--today YYYY-MM-DD` で渡す。

1. **期限と期間を出す**
   `python3 -I .claude/skills/monthly-source-refresh/scripts/registry.py scan` → `… registry.py due --today <今日>`。
   出た各ソースの「取り込む期間（since〜今日）」が今月の範囲。`active: false` のソースは出ない。
   「利用者がファイルを送るもの」（`th:subs`）は自分では集めず、`references/user_file.md` に従う。

2. **集める**（ソースの種類ごとの方法は `references/collect.md`）
   - 期間内の新着の一覧（URL・日付・題名）を、ソースごとに `work/lists/<key>.json` に置く。0件ならそれも記録する。
   - 本文・字幕は `work/src/<id>.txt` に置く。数の照合に使う。
   - ログイン・有料・ボット判定・429 で読めないものは、回避しない。そのソースは持ち越す（手順 6 の `--carry`）。
   - 台帳の `url` が空のソースは、初回にチャンネル・アカウントの URL を確かめて registry.json に書く。

3. **書く**（新着が多いときは Sonnet のサブエージェントに分けて並行で書かせる。判断は自分に残す）
   - YouTube・Instagram（Book-Summary）：youtube-summary-authoring の手順と `references/agent_brief.md` のまま書く。
   - note（Book-Summary）・TechHub：`references/formats.md` の形と書き方に従う。根拠は本文だけ。水増ししない。である調。

4. **検査して差し込む**（合格しないものは直すか、外して持ち越す）
   - note → Book-Summary：`… notes_bs.py check work/bs_note.json --src-dir work/src --since <since>` → `apply`
   - TechHub：`… notes_th.py check work/th.json --src-dir work/src --since <since>` → `apply`
     （出力に「テーマの説明を読み直す」が出たら、そのテーマの who・c・e・a を新しい記事を含めて書き直す）
   - YouTube・Instagram → Book-Summary：youtube-summary-authoring の `check_yt.py` の不合格 0 → `apply_yt.py`／`apply_ig.py`
   - apply は同じ id を置き換えるので、やり直しても増えない。

   - **AIの事故を1件分解する**（ガバナンス道場「インシデント事例 › 毎月の分解」）：`python3 -I data/agentsec/build_breakdowns.py --due <今日>` で抜けた月を出し、
     `docs/govdojo-incidents-refresh.md` の「月に1件の分解」のとおりに、事例1件と分解1件を足す。出典の本文を開いて確かめ、書いた担当と別の担当が検算する。使える事故が無い月は作らず、報告に書く。
     Web の検索と公開ページだけで進められるので、Chrome が使えない月も行う。

5. **全体を確かめる**（どれも合格するまで直す）
   - `… registry.py scan` → `… registry.py check`（台帳と中身が一致）
   - `cd nova-app && npm run build`、`node scripts/check-dist.mjs`
   - `node .claude/skills/nova-consistency-audit/scripts/smoke.mjs`（全ハブが開き、実行時エラー 0）
   - `python3 .claude/skills/nova-consistency-audit/scripts/stale_scan.py`（MISMATCH 0。件数を手書きした箇所を直す）
   - 足した項目を3件以上、画面で開いて読む（Book-Summary はローカルの全部入り、TechHub は実務論点マップの記事エクスプローラ）。

6. **記録して反映する**
   - 取り込んだソース：`… registry.py record <key> --added <件数> --today <今日>`（0件でも記録する）
   - 集められなかったソース：`… registry.py record <key> --added 0 --carry --note "<理由>" --today <今日>`（来月も対象に残る）
   - `cd nova-app && npm run nova:sync` → コミット（本文に、ソースごとの追加件数・持ち越しと理由・確かめたこと）→ PR → マージ。
     公開サイト（Pages）とログインが要るサイト（Cloudflare）の配置が成功したことまで確かめる。
   - 利用者への報告：ソースごとの追加件数、今月の事故分解（どの事故か、選ばなかった候補）、持ち越したソースと理由、目を通すとよい項目、利用者のファイルがまだのソース（`references/user_file.md` の頼む文を、期間を入れて載せる）。update-digest スキルで「どこに入ったか」をまとめてもよい。

## 決まり

- 取り込み済みの続きだけを足す。過去の項目は書き換えない（直すのは別の作業として、利用者に断ってから）。
- 根拠は集めた本文・字幕だけ。根拠にない数・固有名詞・評価を書かない。読めなかった部分を推測で埋めない。
- 出典の利用条件を守る。ログイン・有料部分・会員限定は、本人が読める範囲で本人の Chrome を使うときだけ。回避・一括取得はしない。
  flier はこのスキルの対象外（利用規約の扱いが未決）。
- Gartner（`th:gartner`）は記事（NOTE_ARTICLES）だけ足す。投稿ごとの図（`gartner-figs/`）は月次では作らない（台帳の memo）。
- 1回の件数が多い月（目安 150 件超）は、新しい順に上限まで足し、残りは持ち越して報告する。
- 新しいチャンネル・アカウントを増やすのは、利用者が頼んだときだけ。そのときは SOURCES（と SOURCE_DIGEST）または NOTE_CORPORA に先に足してから、`registry.py scan` で台帳に入れる。

## 道具（scripts/）

| スクリプト | すること |
|---|---|
| `registry.py scan / due / record / check` | 台帳を今の中身から数え直す／今月の対象と期間を出す／実行を記録する（`--carry` で持ち越し）／台帳と中身の食い違いを見る |
| `notes_bs.py check / apply` | Book-Summary の note 要約を検査して差し込む。SOURCE_DIGEST の「期間・本数」も数え直す |
| `notes_th.py check / apply` | TechHub の記事・英訳を検査して差し込む。NOTE_CORPORA の期間・本数・テーマ別件数を数え直す |
| `take_in.py <zip> --out <フォルダ>` | 利用者が送ったファイルから、まだ入れていない動画だけを取り出し、記事番号を続きに振り直す（`references/user_file.md`） |
| `common.py` | 長さの範囲（既存の5〜95%点を少し広げる）、簡体字・キリル文字、数の照合、です・ます調の検出 |

検査で止めるもの：必須項目の欠け、id・URL の重複（既存とも batch 内とも。同じ id で別の記事なら、前の記事が消えるので止める）、長さが既存の範囲の外、
簡体字・キリル文字、です・ます調（既存がである調のソース）、根拠の本文に無い数、存在しないアカウント・コーパス・テーマ、英訳の欠けや日本語の残り。
