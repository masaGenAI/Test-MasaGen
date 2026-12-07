// Liberal Arts Hub の図解（各人物・項目の figs、入門の maps）が、画面の描画関数で実際に描けるかを確かめる。
// usage（リポジトリのルートで）: NODE_PATH=/opt/node-tools/node_modules node .claude/skills/liberal-arts-authoring/scripts/render_check.mjs
// 描けない図（空の SVG になる）・実行時エラーがあれば一覧を出して終了コード1。
import { createRequire } from 'module'; import path from 'path'; import { fileURLToPath } from 'url';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../../..');
const req = createRequire(path.join(ROOT, 'nova-app/package.json'));
let chromium; try { ({ chromium } = req('playwright')); } catch (e) { ({ chromium } = req('playwright-core')); }
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
const p = await b.newPage(); const errs = []; p.on('pageerror', (e) => errs.push(e.message));
await p.goto('file://' + path.join(ROOT, 'nova-app/public/liberal-arts.html')); await p.waitForTimeout(1500);
const r = await p.evaluate(() => {
  const D = window.LA_DATA, out = { n: 0, bad: [] };
  const one = (where, f) => { out.n++; const s = window.__laFigSvg(f); if (!s || s.length < 60) out.bad.push(where + ' ' + (f.type || '?') + ' ' + (f.title || '')); };
  for (const [did, M] of Object.entries(D.data)) for (const e of [...(M.people || []), ...(M.items || [])]) {
    (e.figs || []).forEach((f) => one(did + '/' + e.id, f));
    if (e.path && e.path.length) one(did + '/' + e.id + ' path', { type: 'timeline', title: '生涯の節目', events: e.path.map((x) => ({ y: x.y, l: x.t })) });
  }
  for (const [did, I] of Object.entries(D.intro || {})) (I.maps || []).forEach((f) => one('intro/' + did, f));
  return out;
});
console.log(`図解 ${r.n}点を描画 / 描けない ${r.bad.length}点 / 実行時エラー ${errs.length}件`);
r.bad.slice(0, 50).forEach((x) => console.log('  描けない: ' + x)); errs.slice(0, 5).forEach((x) => console.log('  エラー: ' + x));
await b.close();
process.exit(r.bad.length || errs.length ? 1 : 0);
