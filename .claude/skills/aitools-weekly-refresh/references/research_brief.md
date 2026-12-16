# AIモデル・ツール最新マップ（サンプル）調査の指示

今日の日付は依頼文に書いてある（無ければ current_time で確かめる）。あなたの学習知識は古い。**記憶で書かない**。必ず今ネットで確かめた事実だけを書く。

## 調べ方
- WebSearch は mode "extended" を基本に使う（最新の事柄なので）。
- WebFetch が使えるなら、公式の発表ページ（提供元のブログ・ドキュメント・リリースノート）を開いて本文で確かめる。使えないなら、検索結果の要約で確かめたものとして `"check":"search"` と書く（本文で確かめたものは `"check":"page"`）。
- 情報源の優先：①提供元の公式発表・ドキュメント・モデルカード ②大手メディア（Reuters, Bloomberg, The Verge, TechCrunch, CNBC 等）③独立評価（LMArena, Artificial Analysis, Epoch AI 等）。まとめサイト・SEO 記事だけを根拠にしない。
- 情報源どうしで日付や数字が食い違うときは、両方を書いて `"conflict"` に記す。決めつけない。
- ベンチマークの数字は「提供元の自己申告」か「独立評価」かを必ず区別する（`"by":"vendor"|"independent"`）。数字は出典のまま。丸めない。
- 「他より優れている点」は、出典が比較しているものだけを書く。自分で優劣を判断しない。
- 日本語は常体。簡体字・キリル文字を入れない。

## 出力（JSON、あなたの担当ファイル1つ）
```json
{
 "families": [   // LLM・モデル群（担当A）
  {"id":"openai-gpt","vendor":"OpenAI","name":"GPT","genre":"汎用LLM",
   "now":"最新の版名（調べた日時点）","summary":"このモデル群の位置づけ1〜2文",
   "versions":[   // 新しい順に、直近3つ前後
    {"name":"版名","date":"YYYY-MM-DD","check":"page|search",
     "changed":["何の機能がどう変わったか（1項目1文）"],
     "can_now":["何ができるようになったか"],
     "edge":[{"text":"他モデルより優れる点（出典が比較しているもの）","by":"vendor|independent","src":"URL"}],
     "limits":["弱み・制約・提供範囲（あれば）"],
     "price":"料金・提供プラン（出典にあれば。無ければ空）",
     "src":["URL", "..."],"conflict":"食い違いがあれば"}
   ]}
 ],
 "tools": [      // エージェント・アプリ・生成ツール（担当B・C）
  {"id":"openai-skydive","vendor":"OpenAI","name":"Skydive","genre":"AIエージェント（PC操作）",
   "date":"初出 YYYY-MM-DD","latest":"最新の更新と日付","check":"page|search",
   "what":"何をするものか1〜2文","can":["できること"],"edge":[{"text":"…","by":"vendor|independent","src":"URL"}],
   "limits":["制約・提供範囲・対応OS・料金"],"src":["URL"],"conflict":""}
 ],
 "unverified": ["確かめきれなかった点（何を・なぜ）"]
}
```
担当A は families だけ、B・C は tools だけを埋める（unverified は全員）。

## 確かめてから終える
- `python3 -I -c "import json;json.load(open('<file>'))"` で読める。
- すべての version・tool に src が1つ以上ある。
- 報告（日本語）：件数、check が page のものと search のものの数、食い違い、確かめきれなかった点。
