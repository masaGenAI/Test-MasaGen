import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { viteSingleFile } from "vite-plugin-singlefile";
import fs from "node:fs";
import path from "node:path";
import { novaSync } from "./scripts/nova-src.mjs";
import { novaLazyHubs } from "./scripts/lazy-hubs.mjs";
import { novaBookSummarySplit } from "./scripts/booksummary-split.mjs";

// ProjectNova.jsx は 24 万行超の巨大な単一コンポーネント。git には src/parts/ 以下に分けて入れてあり、
// src/ProjectNova.jsx はそれをつないだ作業用の写し（novaSync がビルド・開発サーバーの最初にそろえる。scripts/nova-src.mjs）。
// esbuild の変換上限に触れないよう、また .jsx を JSX として扱えるよう明示設定する。
// viteSingleFile: アプリ本体を 1 つの index.html に埋め込む。
//
// Book-Summary（約40MB）とリベラルアーツ（約5MB）の HTML は本体に埋め込まず、
// public/ から dist/ に置かれる別ファイルを、ハブを開いたときに読み込む（本体の読み込みを軽くするため）。
// ポータルの目次に出す件数だけは、ビルド時にその2ファイルから数えて埋め込む。
// Book-Summary は dist ではさらに分ける（novaBookSummarySplit・scripts/booksummary-split.mjs）：dist/booksummaryhub.html は
// 最初の画面に要る分（書架の木と各本の書名などの索引）だけの約2MB にし、要約の本文・クイズ・出典の総括は
// dist/booksummary-*.js に分けて、本や出典を開いたとき（と手すきの時間）に <script> で読み込む。原稿は public/ の1ファイルのまま。
//
// 大きい React のハブ（下の hubs：TechHub・Certification Hub・Finance Hub・Consulting Hub・Linguistics Hub・Side Work Hub。
// 合わせて ProjectNova.jsx の 98% ほど）も本体に埋め込まない。
// 読むのは1本につないだ ProjectNova.jsx のまま（検査スクリプトやスキルが直接読むため）で、ビルドのときにだけ novaLazyHubs が
// 各ハブを別ファイル dist/nova-hub-<key>-<hash>.js に切り出し、ハブを開いたときに <script> で読み込む（scripts/lazy-hubs.mjs）。
// ポータルが最初の描画で使う値（下の values / byLang）は、ビルド時に計算して本体に埋め込む。
function hubStats() {
  const read = (p) => { try { return fs.readFileSync(new URL(p, import.meta.url), "utf8"); } catch (e) { return ""; } };
  const h = read("./public/booksummaryhub.html");
  const la = read("./public/liberal-arts.html");
  const cnt = (s, needle) => { let n = 0, i = s.indexOf(needle); while (i >= 0) { n++; i = s.indexOf(needle, i + needle.length); } return n; };
  const flierPart = h.slice(h.indexOf("const DATA = ["), h.indexOf("const THEME_SYNTHESIS"));
  const kStart = h.indexOf("const KINDLE_BOOKS = [");
  const kindlePart = kStart < 0 ? "" : h.slice(kStart, h.indexOf("\n];", kStart));
  return {
    books: cnt(h, '"oneLiner":'), yt: cnt(h, '{"id":"yt_'), note: cnt(h, '{"id":"note_'),
    ig: (h.match(/\{"id": ?"ig_/g) || []).length, // IG_BOOKS は「"id": "ig_…」と空白入りで書かれている
    flier: (flierPart.match(/"oneLiner":/g) || []).length, listOnly: cnt(h, '"listOnly":true'),
    // Kindle：要約のある本（Kindle for Web）。Kindle for apps の本は一覧だけ（listOnly）なので数えない
    kindle: (kindlePart.match(/"oneLiner":/g) || []).length,
    la: { people: (la.match(/"born":\d+/g) || []).length, inst: (la.match(/"people":\[/g) || []).length, trivia: (la.match(/"f":"/g) || []).length, domains: (la.match(/"ready":(true|false)/g) || []).length,
      // Mastery Track の自由選択トラック（OPT-LA）用：領域 [id, ja, en, group] とグループ [id, ja]
      doms: [...la.matchAll(/\{"id":"([a-z_]+)","ja":"([^"]+)","en":"([^"]+)","group":"([a-z]+)","ready":(?:true|false)/g)].map((m) => [m[1], m[2], m[3], m[4]]),
      groups: [...la.matchAll(/\{"id":"([a-z]+)","ja":"([^"]+)","note":"/g)].map((m) => [m[1], m[2]]) },
  };
}

// ポータルの横断検索用：Book-Summary の書名・著者の索引 [[id, title, author, kind], ...]（要約があるものだけ）
function bookIndex() {
  let h = "";
  try { h = fs.readFileSync(new URL("./public/booksummaryhub.html", import.meta.url), "utf8"); } catch (e) { return []; }
  const out = [];
  const re = /\{"id":"([^"]+)","title":"((?:[^"\\]|\\.)*)"(?:,"author":"((?:[^"\\]|\\.)*)")?/g;
  const un = (x) => { try { return JSON.parse('"' + (x || "") + '"'); } catch (e) { return x || ""; } };
  let m;
  while ((m = re.exec(h))) {
    const tail = h.slice(m.index, m.index + 4000);
    const next = tail.indexOf('{"id":"', 7);
    const rec = next > 0 ? tail.slice(0, next) : tail;
    if (!rec.includes('"oneLiner":') || rec.includes('"listOnly":true')) continue;
    const id = m[1];
    const kind = id.startsWith("yt_") ? "YouTube" : id.startsWith("note_") ? "note" : id.startsWith("ig_") ? "Instagram" : "";
    out.push([id, un(m[2]), un(m[3]), kind]);
  }
  return out;
}

// 公開版（npm run build:public＝vite build --mode public。GitHub Pages に出すビルド）には、Book-Summary の中身を入れない：
//   - dist から booksummaryhub.html・booksummary-*.js・kindle-figs/・liberal-arts-quotes.js を外す
//   - ポータルの横断検索に出す書名の索引（__NOVA_BOOK_INDEX__）を空にする
//   - アプリ側は __NOVA_PUBLIC__ を見て、Book-Summary を開いたときに「ローカル版のみ」の案内を出す
// 理由と、全部入りの版（npm run build）の使い方は docs/publication-scope.md。
// liberal-arts-quotes.js：Book-Summary に取り込んだ YouTube・Instagram の要約から抜き出した名言（リベラルアーツの「スポーツ・アニメの名言」）
const PUBLIC_DROP = ["booksummaryhub.html", "kindle-figs", "liberal-arts-quotes.js"];
function novaPublicStrip() {
  let outDir = "dist", logger = null;
  return {
    name: "nova-public-strip",
    apply: "build",
    configResolved(config) { outDir = path.resolve(config.root, config.build.outDir); logger = config.logger; },
    closeBundle() {
      const gone = [];
      for (const name of fs.readdirSync(outDir)) {
        if (PUBLIC_DROP.includes(name) || /^booksummary-.*\.js$/.test(name)) { fs.rmSync(path.join(outDir, name), { recursive: true, force: true }); gone.push(name); }
      }
      logger?.info(`[nova-public-strip] 公開版：Book-Summary の中身を dist から外しました（${gone.length} 件）`);
    },
  };
}

export default defineConfig(({ mode }) => {
  const PUBLIC = mode === "public";
  return {
  plugins: [
    // 原稿の部品（src/parts）と作業用の写し（src/ProjectNova.jsx）をそろえる。ほかのプラグインより先に
    novaSync(),
    novaLazyHubs({
      entry: "src/ProjectNova.jsx",
      hubs: [
        // values: ポータルが読む静的プロパティ（そのまま埋め込む）／byLang: (en) => 値 の関数（日英の結果を埋め込む）
        // key はハブの id（URL の #<id>）にそろえる。name は読み込み中・失敗時の案内に出す名前（ポータルの表示名）
        { decl: "MegaTechHubModule", key: "megatech", name: "TechHub", values: ["TAB_COUNT", "MASTERY_COUNTS"], byLang: ["PORTAL_INDEX"] },
        { decl: "CertHubModule", key: "certification", name: "Certification Hub", values: [], byLang: ["PORTAL_INDEX"],
          // 資格ごとのキット（Station_*）も別ファイルにし、開いた資格のものだけ読み込む。CLF・SAA はハブの一覧・ポータルが中身
          // （WEAK_TABLE・GLOSSARY）を読むので切り出さない
          nested: { match: "^Station_", skip: ["Station_CLF", "Station_SAA"], minBytes: 100 * 1024, keyPrefix: "cert-" } },
        // WEAK_KEYS：弱点レーダーが読む保存キーと見出し／MQ_SECTIONS：Mastery Track の自由選択トラックと目次タグ（セクション・分野の名前だけ）
        { decl: "FinanceHubModule", key: "finance", name: "Finance Hub", values: ["WEAK_KEYS", "MQ_SECTIONS"], byLang: ["PORTAL_INDEX"] },
        // MASTERY_COUNTS：Mastery Track の Consulting の行と目次タグの問題数（件数だけ）
        { decl: "ConsultingHubModule", key: "consulting", name: "Consulting Hub", values: ["MASTERY_COUNTS"], byLang: ["PORTAL_INDEX"] },
        // FIELD_STATS：目次タグの分類数・分野数／MQ_FIELDS：Mastery Track の自由選択トラック（分類・分野の名前だけ）
        // （弱点レーダーの WEAK_TABLE は関数なので、記録があるときだけ novaHubReady で読み込んで使う）
        { decl: "LinguisticsHubModule", key: "linguisticshub", name: "Linguistics Hub", values: ["FIELD_STATS", "MQ_FIELDS"], byLang: ["PORTAL_INDEX"] },
        { decl: "SideWorkHubModule", key: "sidework", name: "Side Work Hub", values: [], byLang: [] },
      ],
    }),
    // public/booksummaryhub.html（原稿）を、dist では小さい HTML と booksummary-*.js に分けて置き換える
    // 公開版では分けずに、あとで dist から外す
    PUBLIC ? novaPublicStrip() : novaBookSummarySplit({ src: "public/booksummaryhub.html", file: "booksummaryhub.html" }),
    react(),
    viteSingleFile(),
  ],
  define: {
    __NOVA_HUB_STATS__: JSON.stringify(hubStats()),
    __NOVA_BOOK_INDEX__: JSON.stringify(PUBLIC ? [] : bookIndex()),
    __NOVA_PUBLIC__: JSON.stringify(PUBLIC),
  },
  esbuild: {
    legalComments: "none",
  },
  server: {
    host: true,
    port: 5173,
  },
  };
});
