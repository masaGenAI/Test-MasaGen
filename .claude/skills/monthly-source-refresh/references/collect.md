# 集め方（ソースの種類ごと）

共通：期間（台帳の since〜今日）に公開されたものだけを集める。一覧は `work/lists/<key>.json` に
`[{"url","date","title"}]` で置き、本文・字幕は `work/src/<id>.txt` に置く（id は差し込むときの id）。
このコンテナからの curl・wget は通らない。公開ページは WebFetch、ログインが要るページは利用者の Chrome（Claude in Chrome）で読む。
読めない・止められたときは回避せず、そのソースを持ち越す（`registry.py record <key> --added 0 --carry --note "<理由>"`）。

## YouTube（bs:yt/*・th:stabiji・th:bpr・th:hayatasu）

- 一覧：チャンネルの「動画」タブ（`https://www.youtube.com/@<handle>/videos`）を Chrome で開き、新しい順に期間内の動画を拾う。
  ショートは「ショート」タブ。台帳に url が無いチャンネルは、台帳の `sample_url` の動画ページからチャンネルを開いて url を書く。
- 字幕：youtube-summary-authoring の手順（`make_fetch_list.py` → 利用者が字幕ファイルを渡す、または Chrome で読める範囲 → `vtt_to_subs.py`）。
  字幕が無い動画は概要欄の段（desc・short）で書く。段の決め方は youtube-summary-authoring に従う。
- Book-Summary はチャンネルの下の分類（再生リスト・まとめ回など）に合わせて srcPaths を付ける（既存の同じチャンネルの項目を見る）。

## Instagram（bs:ig/*・th:gartner）

- sns-channel-digest スキルで、対象アカウントの期間内の投稿・リールを集める（利用者のログインした Chrome）。
  1回の取得が多いと 429 で止まる。待ってやり直すか、残りを持ち越す（strongotoko は過去に 49 件中 36 件で止まった）。
- Book-Summary の 2 アカウントは youtube-summary-authoring の Instagram の手順（`apply_ig.py`）で足す。
- Gartner（th:gartner）は TechHub の記事として足す（`notes_th.py`、k=`gartner`、u は投稿の URL）。図は作らない。

## note（bs:note/*・th:arch・th:future・th:audit・th:sec・th:talent・th:follow）

- 一覧：アカウントのページ（台帳の url）を新しい順に見る。th:sec・th:talent は台帳の url（人気順の検索）で、
  期間内に公開された記事のうち上位のものを拾う（コーパスは「人気記事100本」の抜粋なので、全部は入れない）。
  th:follow は利用者の note のフォロー一覧（ログインした Chrome）から、AI に関する新着だけ。
- 本文：公開記事は WebFetch か Chrome で読む。有料・メンバーシップ・会員限定マガジン（th:audit、bs:note/midcon）は、
  利用者がログインして読める範囲だけ。読めない部分は書かない。source-digest-report スキルで期間指定の一覧と要点をまとめてもよい。

## Web（th:studymeter）

- 同じサイトの新着記事を WebFetch で読む（公開ページだけ）。
