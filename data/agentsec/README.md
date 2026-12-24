# ガバナンス道場：学習の順路とエージェント・セキュリティの原稿

画面は TechHub › セキュリティ・ガバナンス道場の「学習の順路」と「エージェント・セキュリティ」。

| ファイル | 中身 |
|---|---|
| `path.json` | 8つの能力・3つの段階・22の歩み（行き先の画面・できたと言える条件・判定演習の合格の線） |
| `principles.json` | 10の考え方（一言・守り方の変化・なぜ・決めること・よくある失敗・役員への30秒・事例・根拠の番号） |
| `facts.json` | 根拠の事実。**出典の本文で確かめ、別の担当が検算したものだけ**。`quote` は本文の逐語（画面には出さない） |
| `check_facts.py` | 事実カードの検査（形・数字が引用にあるか・`--text` を付けると引用が保存した本文にあるか） |
| `build.py` | 全体を検査し、`nova-app/src/parts/20-techhub/219-AGENTSEC_DATA.jsx` を書く（生成物は手で直さない） |

画面の部品は `nova-app/src/parts/20-techhub/219-SECPATH.jsx`（手で直す）。図の判定（任せる段・実行前の可否・試行回数の計算）はそこにあり、「この道場の目安」か計算式そのもので、出典のある事実とは分けて表示している。

## 直すとき
1. 事実を足す・直す：出典を `sh .claude/skills/govdojo-maintenance/scripts/fetch.sh` で取り、引用つきのカードにする → `check_facts.py --text` を PROBLEMS 0 → 別の担当が検算 → `facts.json`。
2. 本文を直す：`principles.json` の `why` の数字は、付けた事実（`f`）に無いと止まる。
3. `python3 -I data/agentsec/build.py` → `cd nova-app && npm run build`。
4. 判定演習（領域 D11、`pr` が考え方の番号）とシナリオ（`theme: "agent"`）は `190-GOVDOJO_BANK.jsx`・`200-GOVDOJO_SCENARIOS.jsx` が正本。D11 は末尾に足すだけにする（学習の記録が添字で残るため）。

## 取れなかった出典（2026-12-24）
Anthropic・OpenAI の一部の記事、NIST（csrc・nvlpubs・nist.gov）、CISA・NSA・ASD の共同指針の本文は、robots.txt の方針で取得していない。共同指針は CISA の告知と英国 NCSC の解説で確かめた範囲だけを書いている。NIST のエージェント向け統制集は本文を確かめられないので載せていない。
