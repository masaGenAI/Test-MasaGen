# data/aistack — TechHub「AIスタック」タブの原稿と出典台帳

TechHub › 基礎 › **AIスタック**（`#megatech/aistack`）の部品 `nova-app/src/parts/20-techhub/215-AISTACK.jsx` は、ここのファイルから生成する。
部品を手で直さず、ここを直して作り直す。

| ファイル | 中身 |
|---|---|
| `sources.py` | 出典台帳（29件。`EXTRA_FACTS` は300問化で一次資料の本文から追加で確かめた事実）。各事実を本文で確認した日・URL・状態（verified / verified-secondary / unfetched） |
| `data_src.py` | 図解のデータ（最上段のユーザー・0〜5層・横串3本・視点・フレームワーク比較・責任分界・お金の流れ・誤解・対立点） |
| `quiz_src.py` | クイズ原稿（300問・8テーマ。105問目以降は2026-12-02の追加で、末尾に足している）。正解＝A、誤答＝W。並びと正解位置は `build_bank.py` が決める |
| `component.jsx` | 画面（TabAiStack ほか） |
| `evidence.json` | 問題ごとの根拠（出典キーと原文の一文）。build_bank.py が検査する |
| `quotes.json` | 根拠の引用のうち、出典の本文で確かめたもの（facts に無いもの）の台帳。`record_quotes.py` が書く（手で足さない） |
| `record_quotes.py` | evidence.json の引用を出典の本文（`<出典キー>.txt` を置いたフォルダ）と照らし、quotes.json に記録する |
| `sources.json` | 台帳を JSON にしたもの（`emit_part.py` が書き出す） |

## 作り直す手順（リポジトリのルートで）

```bash
python3 data/aistack/build_bank.py      # 並べ替え＋「正解が単独で最長」の検出＋画面とクイズの食い違いの検出（下の決まりごと）
node .claude/skills/quiz-authoring/check-batch.mjs data/aistack/out/aistack-bank.json
# 新しい問題だけを別の JSON にして足すときは --bank AISTACK_BANK を付け、既存との重複も見る
python3 data/aistack/emit_part.py       # 部品と sources.json を書き出す
cd nova-app && npm run build            # 検査（validate-quiz ほか）→ ビルド
```

## 決まりごと
- 数値は台帳で出典の本文を確認したものだけ。図・解説には出典と時点（年月）を必ず書く。
- 1つのグラフ＝1つの出典・1つの定義・1つの期間（Gartner と Menlo を同じ軸に並べない）。
- クイズは端末の記録（`aistack_*_v1`）を添字で持つ。問題の削除・並べ替えをするときは CheckEngine の `removedIdx` で詰め直す。
- 次回の鮮度点検の目安：Menlo 次年版（2027年11月頃）、Gartner AI 支出予測の更新、NVIDIA 四半期決算、IEA の更新。
- Gartner の本家ページ（gartner.com）は自動取得をボット確認で拒むため、報道（THE Journal）で確認した状態（verified-secondary）のまま（2026-12-01）。
- 粗利率のカードは同じ時期（2025年）の数字だけを並べる（1層＝NVIDIA の決算、3層＝Epoch AI の推計、5層＝ICONIQ の調査。定義の違いをカードに注記）。
- 画面とクイズを合わせる：「本タブの要点・結論」「誤解の訂正」を問う問題は、正解の数字が画面の結論（LEAD）・誤解（MYTHS）の文にあること。画面から外した言い方は build_bank.py の RETIRED に足し、クイズに残っていたら止める。
- 「直接は決めない／直接買わない」は、オンプレでは当てはまらないので「クラウドの場合」と限定して書く（build_bank.py が画面とクイズの両方を検査する）。
- 一次資料で確かめていない出典（verified-secondary・unfetched）を使う問題には、build_bank.py が解説に「報道で確認」「規格番号のみ確認」を自動で書き添える。
- 問題ごとの根拠は `evidence.json`（出典キーと原文の一文。ページの全文は置かない）。**全問に必須**で、build_bank.py が問題文との一致と、画面の原稿（tab）を引いた根拠がまだ data_src.py にあることを検査する。問題を足す・書き換えるときは evidence.json も直す。
- 出典を引いた根拠の引用は、台帳の facts か `quotes.json` にそのままあること（build_bank.py が止める）。facts に無い引用は、出典の本文を `<出典キー>.txt` にしてフォルダに置き、`python3 -I data/aistack/record_quotes.py <フォルダ> --date <確かめた日>` で記録する（本文に無い引用は記録されない）。作業中に読んだ本文はリポジトリに残らないので、後から同じ引用を出典のページで探して確かめ直せるようにするため（2026-12-02 のレッドチーム）。
- 数字を書いた解説には時点（年）を書く。日本語・英語とも build_bank.py が止める。
- 見ただけで消せる誤答を作らない：言い切り・極端な語（不要・省く・必ず・すべて・一切・常に・関係ない・なくなる など）は誤答にばかり出て手がかりになるので、1問に2つ以上の誤答に入れない（build_bank.py が止める）。誤答は別の層・別の主体・逆の因果・時期違いなど、材料から誤りと言えるもっともらしい内容にする。問題を書いたら、問題文を隠して選択肢だけで解かせ、当たりすぎないかを確かめる（2026-12-02：選択肢だけで87%当たった）。
- 誤答を「正解の一部だけを変えた形」で作らない。正解がほかの選択肢と最も似た「真ん中」になり、それだけで当たる（2026-12-02：書き直した60問で47%）。誤答どうしで誤った要素や言い回しを共有させる。build_bank.py が、最も似た選択肢（2文字の重なり）を選ぶと当たる割合が全体で30%を超えたら止める。
- 言い換えた重複を止める：build_bank.py が、正解の文がほぼ同じ組（類似度0.8以上・10字以上）と、問題文が近く同じ数字を2つ以上共有する組を止める。
