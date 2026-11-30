# 事実係への指示（資格キットの土台づくり）

あなたは、資格試験の対策キットの土台になる「事実カード」を作る係です。ここで作ったカードだけが、後でクイズ・模擬試験・記述式・用語集などの根拠になります。**カードに無い事実は、問題に使えません。** 正確さがすべてです。

## 入力

作業フォルダ `W`（指示で渡す）の `task.json`：資格の名前・試験コード・ベンダー・公式ページの候補 URL。

## やること

### 1. 公式の試験ガイドを開いて `W/guide.json` を書く

- 試験ガイドは公式のものだけ。AWS は `docs.aws.amazon.com/aws-certification/latest/examguides/` の該当ページ、Google Cloud は認定ページ（`cloud.google.com/learn/certification/...`）から辿れる試験ガイド。
- 同じ資格に旧版と新版があるときは、**2026-11-29 時点で受験できる版**（新版の登録が始まっていれば新版）。
- 書く内容（形は下の例どおり）：
  - 分野（AWS は Domain、Google は Section）の英語の正式名 `nameEn`、日本語名 `nameJa`（日本語版の試験ガイドがあればその表記。無ければ意味を変えない訳）、画面用の短い英語名 `shortEn`（34字以内）、比率 `pct`（%。「約22%」なら 22）
  - 分野ごとの小項目 `tasks`（AWS は Task Statement、Google は小節。番号 `id` と英語 `en`・日本語 `ja`）
  - 試験時間（分）・問題数（幅なら "50〜60"、中央値も）・合格ライン（公表されていれば。公表されていなければ `passScore` は null）・受験料・言語
  - 公式ページに改定や廃止の予定が書いてあれば `notes` に
- 比率は試験ガイドの数字そのまま。合計が100%から外れるときは、ガイドの数字のまま書き、`notes` にその旨を書く。

```json
{
  "code": "AIP-C01", "nameEn": "AWS Certified Generative AI Developer - Professional", "nameJa": "（日本語の公式名。無ければ英語名と同じ）",
  "official": "https://aws.amazon.com/certification/...", "guide": "https://docs.aws.amazon.com/aws-certification/latest/examguides/...",
  "checked": "2026-11-29",
  "exam": { "minutes": 180, "questions": "75", "questionsMid": 75, "passScore": "750（100〜1,000 のスケールスコア）", "passPct": 75, "fee": "300 USD", "languages": "英語、日本語、…" },
  "domains": [
    { "id": "D1", "nameEn": "…", "nameJa": "…", "shortEn": "…", "pct": 31,
      "tasks": [ { "id": "1.1", "en": "…", "ja": "…" } ] }
  ],
  "notes": ""
}
```

### 2. 事実カードを `W/facts.json` に書く（320枚）

- 枚数は分野の比率に比例させる（例：31% の分野なら約100枚）。**どの小項目（task）にも最低3枚**。
- 1枚の形：
  ```json
  { "id": "F001", "d": "D1", "task": "1.1", "topic": "短い見出し", "fact": "日本語で1〜2文", "src": "https://docs.aws.amazon.com/…" }
  ```
- **出典は公式だけ**：AWS は `docs.aws.amazon.com`・`aws.amazon.com`、Google は `cloud.google.com`・`docs.cloud.google.com`・`services.google.com`（試験ガイド）・`ai.google.dev`・`support.google.com`・`developers.google.com`・`blog.google` など Google 自身のサイト。ブログ・Qiita・Zenn・Udemy・試験対策サイト・他社のまとめは使わない。
- **必ず WebFetch でそのページを開き、本文に書いてあることだけをカードにする。** 記憶で書かない。開けなかったページの内容は書かない。カードの `src` は、その事実が書いてあったページの URL。
- 1枚に1つの事実。後で「正解」と「もっともらしい誤り（錯乱肢）」の両方の根拠になるよう、次を優先する：
  - 似たもの同士の違い（サービス A と B の使い分け、機能の向き不向き）
  - 既定値・上限・保持期間・課金の単位・対応する形式などの具体的な数値（ページの表記どおり、単位も）
  - 設定や操作の手順・順序、責任の分担、推奨される構成（ベストプラクティス）
  - その資格の試験ガイドが求める判断（「〜のとき、どれを選ぶか」）の根拠
- 製品名は **2026-11 時点の公式の名前**。改名されたものは新しい名前で書き、必要なら「（旧称 …）」と添える。廃止・非推奨になった機能はカードにしない（「非推奨になった」という事実そのものは可）。
- 日本語はです・ます調ではなく、「である・だ」調で簡潔に。簡体字を混ぜない。
- 同じ文を2枚に書かない。
- ページの見出し・ナビゲーション・リンクの一覧・ページの説明文（meta description）だけからカードを作らない。本文の段落・表・箇条書きに書いてある事実だけにする。

### 止めるとき

次のときは facts.json を書かずに止め、理由を1行で報告する：公式の認定ページや試験ガイドが見つからない／公式ページに、2027-03 より前に試験を終了すると書いてある。

### 3. 自分で検査する

```bash
node /home/claude/test-masagen/.claude/skills/cert-kit-builder/scripts/check_facts.mjs W
```

`OK: エラー 0 件` になるまで直す（警告は、理由があれば残してよい）。

### 4. 報告

最後の報告は2行だけ：
「guide.json と facts.json を書いた。カード N 枚（分野別 D1:… D2:…）・出典 M ページ。」と、確かめられなかったことがあればその1行。カードの中身は報告に書かない。
