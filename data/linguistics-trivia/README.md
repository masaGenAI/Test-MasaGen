# Linguistics Hub「豆知識」の出典

各分野の「豆知識 & 実世界での応用」（TRIVIA_DATA の1件＋TRIVIA_MORE の4件、計215件）に付ける出典。

| ファイル | 中身 |
|---|---|
| `sources.json` | 項目（key・slot：m＝TRIVIA_DATA、x0〜x3＝TRIVIA_MORE の順番）ごとの出典・判定（verified／unverified）・出典本文の短い引用・メモ。確認日は `checked` |
| `build.py` | 検査して `nova-app/src/parts/80-linguistics/035-TRIVIA_SRC.jsx`（生成部品。手で直さない）を書く |

- 出典は、ページを実際に開いて豆知識の事実（年・人名・数）を本文で確かめたものだけ。robots.txt が拒否するページ、ログイン・有料・ボット確認のページは使わない。
- 本文と食い違った項目は、出典に合わせて豆知識の文（日英）を直してから verified にした（2026-12-22 に19件）。
- 確かめられなかった項目は unverified のまま出典を付けない（画面に出典が出ない）。
- 豆知識の文を書き換えたら、その項目を確かめ直して `sources.json` を直し、`python3 -I data/linguistics-trivia/build.py` → `cd nova-app && npm run build`。
- `build.py` は、今の豆知識に無い項目、verified なのに出典・引用が無いもの、https でない URL（https を出していないサイトは `http_only: true` のときだけ許す）で止まる。
