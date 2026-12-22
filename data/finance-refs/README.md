# Finance Hub の参照先（出典）

Finance Hub のクイズ・模試・仕訳・計算演習の解説の下に「参照先」を出すためのデータと道具。
解説（と問題文・セクション名）が名前を挙げた法令・会計基準・公式ガイドライン・公式の料金ページの**原文へのリンク**を出す。
解説の一文ごとの裏付けを確かめたものではない（画面にも「解説が挙げた法令・基準・公式ページの原文」と書いている）。

| ファイル | 中身 |
|---|---|
| `refs.json` | 参照先の一覧（id・種類・日英の名前・URL・どの言葉で付けるかの正規表現 `re`。法令は e-Gov の正式名 `law_title`） |
| `checked.json` | `verify.py` で各 URL を開いた結果（HTTP 状態・最終 URL・題名・確認日。法令は e-Gov 公式 API で照合した法令名） |
| `unverified.json` | 入れたかったが確かめられなかった参照先と理由（ボット確認・403・接続できない等。回避しない） |
| `verify.py` | URL を開いて確かめる（robots.txt が拒否するページは開かない。ブラウザのふりはしない） |
| `build.py` | 検査して `nova-app/src/parts/10-finance/065-FIN_REFS.jsx` を書く（生成部品。手で直さない） |

手順（リポジトリのルートで）：`python3 -I data/finance-refs/verify.py --today YYYY-MM-DD` → `python3 -I data/finance-refs/build.py` → `cd nova-app && npm run build`。
`build.py` は、確かめていない・開けなかった URL、正規表現の誤り、Finance の本文に一度も出てこない参照先があると止まる。
料金ページは改定されるので、画面では「解説の額は記載時点のもの」と添えている。
