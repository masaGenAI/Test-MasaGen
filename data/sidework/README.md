# data/sidework — Side Work Hub のデータを作る道具

Side Work Hub（`#sidework`）のデータ `SW_DATA` は、`nova-app/src/parts/70-sidework/010-head.jsx` に1行の JSON として入っている。
ここの道具は、原稿（JSON）を検査してから `SW_DATA` の該当する所だけを書き換える。部品の `SW_DATA` を手で直さない。画面は `020-CSS.jsx`。

| ファイル | 中身 |
|---|---|
| `swdata.py` | `SW_DATA` を読み書きする小さな道具（読んで書き直すと1文字も変わらないことを確かめてから書く） |
| `chronicles.json`・`chronicles.py` | 区分「事業構想」（`#sidework/vision`・`lines`・`roadmap`・`budget`・`platform`）。計画書「The Chronicles｜事業構想・媒体・ツール・ロードマップ」（2026-12-18）を画面用に写した原稿と、検査して `SW_DATA.chronicles` に入れる道具 |
| `muse.json`・`muse_facts.json`・`muse.py` | 「Museで回す」（`#sidework/muse`）。原稿・事実の根拠・検査して入れる道具 |
| `benchmark.py`・`benchmarks/*.json` | 参考アカウントのベンチマーク |

## chronicles（事業構想）
- 計画書を直したら `chronicles.json` を直し、`python3 data/sidework/chronicles.py`（`--dry-run` で書かずに検査だけ）。
- 検査：件数（柱3・シリーズ3・事業ライン5・レイヤー8・記事の構成7・製品5・月13・ゲート6）、足し算（契約額の合計、月商目標の合計＝年間目標、12月の配分の合計＝12月の月商目標）、画面への案内先、リンク、簡体字・キリル文字。
- 価格・予算・月商目標・開始時期は計画書の仮説。画面にも仮説と出す。公式の料金や市場は確かめていない（計画書の「要確認」）。
- 計画と既存の画面の対応（`hub_map`・`series[].hub`・`lines[].nova`）は、このハブでの見立て。画面にもそう出す。
- 端末に覚えるもの（`sw:tc:v1`）：月ごとの実績と完了の印、検証ゲートの状態、要確認の印、費用の切り替え、試作の記録。キーを変えない。
- 旧「発信プラン」（`SW_DATA.plan`。2026年10月作成・2026年11月公開開始の前提）は残してある。時期は新しいロードマップを優先する、と両方の画面に出している。
