---
name: aitools-weekly-refresh
description: TechHub の AIツール・AIエージェント・関連の3タブ（「AIツールの地図」）と、ガバナンス道場の「AIツールの統制」（データは data/aitools-map/）を毎週1回最新にする手順と道具。LLM の新しい版（何が変わり・何ができるようになり・何が他より優れるか）、エージェント・生成ツール・周辺ツールの新登場と更新、使い方の例（note・YouTube・Instagram など）、セキュリティの事故・規制・ツールの統制を、出典で確かめたものだけ足す。「AIツールを更新して」「今週の新しいモデルを入れて」「AIエージェントのタブを最新に」「週次メンテナンス」や、週次の定期実行では必ずこのスキルを使う。
---

# AIツールの地図の週次更新

TechHub の4画面（`#megatech/aitools`・`aiagents`・`airelated`・`#megatech/govdojo/tools`）は、`data/aitools-map/` の JSON から
`emit.py` が `nova-app/src/parts/20-techhub/216-AITOOLS_DATA.jsx` を作って表示している。
画面の部品は `218-AITOOLS.jsx`（手書き）。**生成物を手で直さない。**

| ファイル | 中身 |
|---|---|
| `families.json` | LLM の系統（GPT・Claude・Gemini・Muse・Grok・DeepSeek・Qwen・Mistral）と版。版は新しい順。ChatGPT の公開（2022-11-30）からの版がある |
| `agents.json`・`media.json`・`ecosystem.json`・`adjacent.json` | ツール（エージェント／生成ツール／使いこなし／関連）。`history` に前の `latest` が残る |
| `usecases.json` | 使い方の例（id ごと） |
| `security.json` | セキュリティ・ガバナンス：`tool_sec`（ツール・系統ごとの学習・保持／企業向けの統制／認証・既知のリスク）、`incidents`（事故・脆弱性）、`rules`（規制・指針）、`practices`（安全に使う型）、`unverified` |
| `layout.json` | 図の置き方だけ（色・版の短い名前・列や層への割り当て・独立評価の棒・確認日 `asof`・横軸 `timeline`・期間の切り替え `periods`・起点の印 `origin`・関連タイルから系統への飛び先 `family_links`・統制の表の印 `sec_marks`） |
| `log.json` | 週次の実行の記録（merge.py が書く） |

## 手順

作業フォルダは `/tmp/aitools-<YYYYMMDD>/`（リポジトリの外）。今日の日付は current_time で確かめる。

1. **前回からの期間を出す**：`log.json` の最後の `d`（無ければ `layout.json` の `asof`）から今日まで。

2. **調べる**（低コストのサブエージェント `model: sonnet` に分けて並行。判断は自分に残す）
   - 依頼文は `references/research_brief.md`（版・ツール）と `references/usecase_brief.md`（使い方の例）をそのまま渡し、
     「対象期間は <前回>〜<今日>。この期間に出た・変わったものだけ」と担当範囲を足す。
   - 担当の目安：A＝LLM 8系統の新しい版／B＝エージェント／C＝生成ツール（文章・画像・動画・音声・音楽）／
     D＝使いこなし（Jarvis 系・LLM Wiki・GitHub・周辺ツール）／E＝関連（オープンウェイト・ブラウザ・デバイス・ノーコード・ローカル・情報源）／
     U＝使い方の例（新しく入ったものと、例の少ないもの）。
   - 既存の項目は `data/aitools-map/*.json` を読ませ、重複させない。新しい系統を LLM の行に足すのは利用者が頼んだときだけ（足し方は下の「新しい系統を足すとき」）。
   - S＝セキュリティ（担当がいれば）：期間に起きた AI ツールの事故・脆弱性（CVE・公式の事後報告）、規制・指針の節目、
     既存の `tool_sec` の変更（学習・保持の方針、管理機能、認証の取得）。形は `security.json` と同じ。確かめ方 `check` と `src` を全件に付ける。

3. **まとめて検査する**：各担当の結果を1つの `new.json` にまとめる（形は `scripts/merge.py` の冒頭）。
   版には図に出す短い名前 `short` を付ける。版の `date` は公式発表の日（YYYY-MM-DD）。月までしか確かめられないときは YYYY-MM のまま書く（日を埋めない。図では月初に置き、点線の輪と「月のみ」で出る）。
   セキュリティは `"security": {"tool_sec": {...}, "incidents": [...], "rules": [...], "practices": [...]}`（日付は YYYY-MM-DD か YYYY-MM）。
   `unverified` は `{"families"|"agents"|"media"|"ecosystem"|"adjacent"|"security": [...]}`。
   `python3 -I .claude/skills/aitools-weekly-refresh/scripts/merge.py check new.json --today <今日>` を不合格 0 にする。

4. **足す**：`… merge.py apply new.json --today <今日>`
   - 版は先頭に、ツールの更新は前の `latest` を `history` に残して置き換え、新しいツールはジャンルのファイルへ。
   - `layout.json` の `asof` と横軸の終わりは今日になる。
   - `python3 data/aitools-map/emit.py --check` を通す。止まったら理由に従って直す：
     - 「どの図にも置かれていない」→ `layout.json` の `agent_cols`・`stack`・`media_groups`・`related_groups` のどれかに id を足す。
     - 「短い名前がない」→ new.json の版に `short` を付け直す。
     - 独立評価の棒（`aa_index`）は、版の edge（`by: independent`）に書かれた値だけ。新しい版の値が出典にあれば足し、無ければ足さない。
     - 「sec_marks … の印がない」→ `tool_sec` に新しい id を足したら、`layout.json` の `sec_marks` に `[学習・保持, 企業向けの統制, 認証]` の印を
       `ok`（出典に記載あり）・`none`（無い：個人向け・OSS など）・`check`（確かめきれていない・食い違い）で足す。文を読んで決め、事実は書かない。
     - 新しいエージェントのジャンル（例「AIエージェント（ブラウザ）」）は `agent_cols` に列を足す。
   - 通ったら `python3 data/aitools-map/emit.py`（部品を書く）。

5. **全体を確かめる**（どれも合格するまで直す）
   - `cd nova-app && npm run build && npm run build:public && node scripts/check-dist.mjs`
   - `python3 .claude/skills/nova-consistency-audit/scripts/stale_scan.py`（MISMATCH 0）
   - `NODE_PATH=/opt/node-tools/node_modules node .claude/skills/nova-consistency-audit/scripts/smoke.mjs`（実行時エラー 0）
   - 4画面を Playwright で開き、足した版・ツールが図と時系列に出て、押すと詳細が出ることを確かめる（1280px と 390px、コンソールエラー 0、横のはみ出しなし。
     期間の切り替え（全期間／2025年〜／直近12か月）で点の数が変わること、セキュリティの表とタイムラインの点を押すと詳細が出ること）。

6. **反映する**：`cd nova-app && npm run nova:sync` → コミット（本文に、足した版・ツール・使い方の例の件数、未確認の件数、確かめたこと）→ 決められたブランチへ push。
   ログインが要るサイトの配置（deploy-private.yml）が成功したことまで確かめる（GitHub Pages は 2026-12-21 から自動では置き直さない）。

7. **報告**：今週の新しい版（何が変わったかを1行ずつ）、新しく入ったツール、更新したツール、使い方の例の追加数、確かめきれなかった点と理由。
   動きが無かった週は、`log.json` に件数0で記録して（`new.json` を空の形で apply してよい）「動きなし」と報告する。

## 新しい系統を足すとき（利用者が頼んだときだけ）

`merge.py` は既存の系統にしか版を足さない。新しい系統は人が足す。

1. `families.json` の `families` に `{id, vendor, name, genre, now, summary, versions[]}` を足す（版の形は既存と同じ。新しい順）。
   版に1行の要約を付けるときは `one`（図の短い名前の `short` とは別。`short` は版に書かない）。
2. `layout.json` の `families.<id>` に `col`（`C` の色か、`218-AITOOLS.jsx` の `AIT_PAL` の色：sky・lav・rose。既存の系統と重ねない）と、版ごとの `short` を足す。
3. 同じモデルのタイルが「関連」（adjacent.json）にあれば、`family_links` に `"<tool id>": "<family id>"` を足すと、詳細から系統のタイムラインへ飛べる。
4. `unverified_groups` の families の見出し（「LLM（8系統）」）の数を直す。`emit.py --check` → `emit.py` → 下の5の確認。

## セキュリティ・ガバナンス（`security.json`）を直すとき

- 週次の `new.json` の `security` を `merge.py apply` で足す（`tool_sec` は id ごとに置き換え、`incidents`・`rules` は d と t が同じものを足さない、`practices` は t が同じものを足さない）。
- 事故・規制の日付は発生・公表・施行の日。月までしか分からないものは YYYY-MM。全件に `src` と `check`（page|search）。
- `tool_sec` の id は tools か families の id（知らない id は emit が警告する）。表の印は上の `sec_marks`。
- 画面：`#megatech/govdojo/tools`（統制の比較表・事故と規制の時系列・実務の型・確かめきれなかった点）。ツールの詳細パネルと版の詳細にも「セキュリティ・統制」が出る。
  AIツールのタイムラインの「規制の節目を重ねる」は `rules` を使う。

## 決まり

- 書くのは、今ネットで確かめた事実だけ。学習した記憶で書かない。数字は出典のまま、丸めない。
- 確かめ方を必ず付ける：本文を開いた＝`check: page`、検索結果の要約だけ＝`check: search`。ベンチマークは `by: vendor`（自社発表）と `by: independent`（第三者）を分ける。「他より優れる」は出典が比較しているものだけ。
- 情報源が食い違うときは両方を `conflict` に書き、決めつけない。確かめきれない点は `unverified` に残す（消すのは、確かめられたときだけ）。
- ログイン・有料・ボット確認は回避しない。Instagram など読めないものは入れない。
- ネットワークの許可の外で開けないホストは、報告に名前を書く（許可を足すかは利用者が決める）。
- 過去の版・ツールの記述は書き換えない。直すべき誤りを見つけたら、出典を添えて利用者に報告してから直す。

## 道具

| スクリプト | すること |
|---|---|
| `scripts/merge.py check / apply` | 週次の調査結果を検査し、版・ツール・使い方の例・セキュリティ・未確認を足す。前の版を history に残し、layout の日付を今日にし、log.json に記録する。`AITOOLS_DIR` で別のフォルダを対象にできる（試すとき） |
| `data/aitools-map/emit.py [--check] [--src DIR]` | データと置き方を検査し、生成部品を書く（壊れた入力では何も書かずに止まる） |
| `references/research_brief.md`・`usecase_brief.md` | 調べ役への依頼文の元 |
