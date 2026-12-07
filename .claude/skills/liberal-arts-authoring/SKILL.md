---
name: liberal-arts-authoring
description: Liberal Arts Hub（nova-app/public/liberal-arts.html の LA_DATA）の人物・項目・入門・図解・雑学を追加・書き足し・検査するときと、名言コレクション（スポーツ選手・アニメの名言。nova-app/public/liberal-arts-quotes.js）を作り直すときの手順と道具。「リベラルアーツに人物を足して」「入門を書いて」「図解を増やして」「解説を厚く」「名言を集めて」などの依頼では必ずこのスキルを使う。
---

# Liberal Arts Hub の原稿の追加・書き足し

原稿は `nova-app/public/liberal-arts.html` の1行 `window.LA_DATA = {...};`（18領域の人物・項目・用語集・雑学・図解）。
手で JSON を書き換えず、作業フォルダに原稿を置いて `apply_la.py` で差し込む（何度流しても同じ結果・検査に通らなければ元に戻る）。

## 道具（scripts/）
| 道具 | 役目 |
|---|---|
| `la_data.py` | LA_DATA の読み書き（書き戻しは元の書式と1文字も違わない） |
| `check_la.py` | 全体の検査。入門・why・path・cmp・図解の形と長さ、id と名前の重複、雑学の形、簡体字・キリル文字・水増し表現。`--quotes` で名言コレクションも |
| `apply_la.py <作業フォルダ>` | `<領域id>/intro.json`・`patch.json`・`new.json` を差し込む（形はスクリプト冒頭） |
| `render_check.mjs` | すべての図解（figs・入門の maps・生涯の節目）が画面の描画関数で描けるかをブラウザで確かめる |

## 項目の意味（画面の見出し）
- 人物 `why`「なぜ重要か」90〜260字、`path`「生涯の節目」[{y, t(26字まで), n?}] 3〜7個（生没年の範囲内。画面で年表の図にもなる）
- 項目 `why`「背景と意義」、`cmp`「似たものとの違い」[{t, n}] 1〜3個、`figs` に説明の図（icon 以外）を足す
- 入門 `intro[領域id]`：lead（250〜650字）・stages 4〜6・maps 1〜3（説明の図）・keys 8〜12・start（その領域にある名前3〜6）
- 新しく足すキーに `born`・`people`・`f` を使わない（ポータルの件数はこれらの文字列を数えている：`vite.config.js` の hubStats）

## 事実の基準
概説書・百科事典に広く載っている定説だけを書く。年・数値・帰属は書き手と別の検算役が二重に確かめ、確かめられない細部は書かない。
真偽が定まらない逸話は「〜と伝わる」と書く（画面の注記どおり）。

## 名言コレクション（スポーツ選手・アニメ）
- 材料は Book-Summary に取り込み済みの YouTube・Instagram の要約（`booksummaryhub.html` の YT_BOOKS・IG_BOOKS）。言葉は要約にある文字列をそのまま使い、発言者が明記されたものだけ。出典ごとに照合してから入れる。
- `liberal-arts-quotes.js` は Book-Summary 由来なので**公開版に入れない**（`vite.config.js` の PUBLIC_DROP。`docs/publication-scope.md`）。ポータル側（`src/parts/75-liberal-arts.jsx`）が読み込み、無ければ名言の画面は出ない。
- 2026-12-07 時点：82件（スポーツ80・アニメ・漫画2）。フォロー中の出典にアニメの台詞はほとんど無い（作品名が例えに出るだけ）。

## 確認
`check_la.py --quotes` 問題0 → `render_check.mjs` 描けない0 → `npm run build`・`build:public` → smoke・stale_scan。
