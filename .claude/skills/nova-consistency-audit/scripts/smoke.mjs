// Project Nova の画面を実際に開いて、表示される数字と実行時エラーを確かめる。
//
// 使い方（リポジトリのルートで。先に `cd nova-app && npm run build` で dist を作っておく）:
//   node .claude/skills/nova-consistency-audit/scripts/smoke.mjs [スクリーンショットの保存先ディレクトリ]
//
// playwright-core は nova-app/node_modules にあるので、そこから読み込む
// （スクリプトの置き場所から解決しようとすると見つからない）。
// Chromium は環境に用意済みのものを使う（playwright install はしない）。
import { createRequire } from 'module';
import path from 'path';
import fs from 'fs';

const ROOT = process.cwd();
const req = createRequire(path.join(ROOT, 'nova-app/package.json'));
const { chromium } = req('playwright-core');
const SHOTS = process.argv[2] || null;
const DIST = 'file://' + path.join(ROOT, 'nova-app/dist/index.html');
const BOOK = 'file://' + path.join(ROOT, 'nova-app/public/booksummaryhub.html');
if (!fs.existsSync(path.join(ROOT, 'nova-app/dist/index.html'))) {
  console.error('dist がありません。先に cd nova-app && npm run build を実行してください。');
  process.exit(1);
}

const exe = ['/opt/pw-browsers/chromium', process.env.CHROMIUM_PATH].find((p) => p && fs.existsSync(p));
const browser = await chromium.launch(exe ? { executablePath: exe } : {});
const errors = [];
const page = await browser.newPage({ viewport: { width: 1280, height: 1100 } });
page.on('pageerror', (e) => errors.push('[page] ' + e.message.slice(0, 200)));
const text = () => page.evaluate(() => document.body.innerText);
const shot = async (name) => { if (SHOTS) await page.screenshot({ path: path.join(SHOTS, name + '.png') }); };
const pick = (t, re) => (t.match(re) || ['(見つからない)'])[0];

// 1. ポータル：目次タグと Mastery Track の見出し
await page.goto(DIST); await page.waitForTimeout(3500);
let t = await text();
const idx = t.indexOf('INDEX');
console.log('■ ポータル目次');
console.log('  ' + t.slice(idx, idx + 600).split('\n').filter(Boolean).slice(1).join(' | '));
await shot('portal');
await page.getByText('Mastery Track', { exact: true }).first().click(); await page.waitForTimeout(600);
await page.getByText('学習量の試算', { exact: true }).first().click().catch(() => {}); await page.waitForTimeout(400);
t = await text();
console.log('■ Mastery Track');
console.log('  ' + pick(t, /TechHub — クイズ[\d,]+問＋実務コンテンツ\d+項目/));
console.log('  ' + pick(t, /Consulting Hub — 全バンク（[\d,]+問）/));
console.log('  ' + pick(t, /問題は合計[^。]+。/));
console.log('  ' + pick(t, /\d+\/\d+資格/));

// 2. 各ハブを開く（開けること・実行時エラーがないこと）
// ポータルの「Daily Others」にも TechHub・Consulting Hub・Finance Hub という名前の記録ボタンがあるので、そこは除いてハブの入口を押す
const hubLink = (h) => page.getByText(h, { exact: true }).and(page.locator(':not([data-nova-daily] *)')).first();
const hubs = ['Consulting Hub', 'TechHub', 'Finance Hub', 'Certification Hub', 'Language Hub', 'Linguistics Hub', 'Book-Summary', 'Learning Tracker', 'Anything Memo', 'Training Hub', 'Side Work Hub'];
console.log('■ ハブ');
for (const h of hubs) {
  await page.goto(DIST); await page.waitForTimeout(2200);
  const before = errors.length;
  await hubLink(h).click(); await page.waitForTimeout(2200);
  console.log(`  ${h}: ${errors.length === before ? 'OK' : 'エラーあり'}`);
}

// 3. TechHub の全タブを順に開く。タブ名は ProjectNova.jsx の TABS（{ id, k }）とラベル辞書（tab_xxx: ["日本語", ...]）から読む。
// 原稿の部品（nova-app/src/parts）と写し（ProjectNova.jsx）をそろえてから読む
const { syncNova } = await import(path.join(ROOT, 'nova-app/scripts/nova-src.mjs'));
syncNova({ quiet: true });
const src = fs.readFileSync(path.join(ROOT, 'nova-app/src/ProjectNova.jsx'), 'utf8');
const mt = src.slice(src.indexOf('const MegaTechHubModule'), src.indexOf('\n// ================= ', src.indexOf('const MegaTechHubModule')));
const tabs = [...mt.matchAll(/\{ id: "([a-z0-9_]+)", k: "(tab_[a-z0-9_]+)"(?:, views: \[([^\]]*)\])? \}/g)].map((m) => ({ id: m[1], k: m[2], views: (m[3] || '').match(/\w+/g) || [] }));
const label = (k) => { const m = mt.match(new RegExp(k + ': \\["([^"]+)"')); return m ? m[1] : k; };
await page.goto(DIST); await page.waitForTimeout(2500);
await hubLink('TechHub').click(); await page.waitForTimeout(1500);
const before = errors.length;
const missing = [];
// 図解と一覧にもれが無いことは validate-thnav.mjs がビルドの前に見る。ここでは各タブを開き、帯のタブ名が変わるかとエラーを見る
for (const { id, k, views } of tabs) {
  await page.evaluate((h) => { window.location.hash = h; }, '#megatech/' + id); await page.waitForTimeout(350);
  const shown = await page.locator('.thn-bar').innerText().catch(() => '');
  if (!shown.split('\n').includes(label(k))) missing.push(label(k));
  // まとめた画面：中の画面を番地で開き、切り替えの印が付くかを見る
  for (const v of views) {
    await page.evaluate((h) => { window.location.hash = h; }, '#megatech/' + v); await page.waitForTimeout(350);
    const on = await page.locator('.thn-view [aria-pressed=true]').innerText().catch(() => '');
    if (on !== label('tab_' + v)) missing.push(label('tab_' + v));
  }
}
const inner = tabs.reduce((a, x) => a + x.views.length, 0);
console.log(`■ TechHub タブ巡回: ${tabs.length} 画面＋中の画面 ${inner}, 開けない ${missing.length} 件, 新しいエラー ${errors.length - before} 件` + (missing.length ? `, 開けないタブ: ${missing.join('・')}` : ''));
// 図解：部屋を順に押し、中のタブの数が点の数と合うか
await page.evaluate(() => { window.location.hash = '#megatech/itsec'; }); await page.waitForTimeout(500);
await page.locator('[aria-controls=techhub-tabs]').click(); await page.waitForTimeout(300);
let mapNg = 0; const rooms = await page.locator('.thn-r:not(.thn-home)').count();
for (let i = 0; i < rooms; i++) {
  const b = page.locator('.thn-r:not(.thn-home)').nth(i);
  if ((await b.getAttribute('aria-pressed')) !== 'true') { await b.click(); await page.waitForTimeout(120); }
  if ((await b.locator('.thn-dots i').count()) !== (await page.locator('.thn-panel .thn-t').count())) mapNg++;
}
console.log(`■ TechHub の図解: ${rooms} 部屋, 点とタブの数が違う部屋 ${mapNg} 件`);
// 画面の中の切り替え（4行の型）を順に押す：道場2つ・ITセキュリティ基盤・育成プログラム
const beforeIn = errors.length; const inn = [];
for (const h of ['dojo', 'itsec', 'govdojo', 'govdojo/program']) {
  await page.evaluate((x) => { window.location.hash = x; }, '#megatech/' + h); await page.waitForTimeout(700);
  const nav = page.locator('.gov-nav').last(); const n = await nav.locator('button[aria-pressed]').count(); let bad = 0;
  for (let i = 0; i < n; i++) {
    const nv = page.locator('.gov-nav').nth(h === 'govdojo/program' ? 1 : 0); const b = nv.locator('button[aria-pressed]').nth(i);
    await b.click().catch(() => { bad++; }); await page.waitForTimeout(250);
    if ((await b.getAttribute('aria-pressed').catch(() => null)) !== 'true' || /このセクションでエラーが発生しました/.test(await text())) bad++;
  }
  inn.push(`${h} ${n}画面${bad ? `（NG ${bad}）` : ''}`);
}
console.log(`■ TechHub の中の切り替え: ${inn.join('・')}, 新しいエラー ${errors.length - beforeIn} 件`);
await shot('techhub');

// 4. Book-Summary ハブ：出典ごとの件数と単位
const bp = await browser.newPage({ viewport: { width: 1200, height: 1000 } });
bp.on('pageerror', (e) => errors.push('[book] ' + e.message.slice(0, 200)));
await bp.goto(BOOK); await bp.waitForTimeout(2000);
const bt = await bp.evaluate(() => document.body.innerText);
const bi = bt.indexOf('SOURCES');
console.log('■ Book-Summary 出典');
console.log('  ' + bt.slice(bi, bi + 400).split('\n').filter(Boolean).join(' | '));

console.log('■ 実行時エラー: ' + errors.length + ' 件');
errors.slice(0, 10).forEach((e) => console.log('  ' + e));
await browser.close();
process.exit(errors.length ? 2 : 0);
