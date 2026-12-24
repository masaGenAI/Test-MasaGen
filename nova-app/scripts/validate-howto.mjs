#!/usr/bin/env node
// TechHub「AIツール活用方法」のデータ（218-HOWTO_DATA.jsx）が、原稿・画面・実務論点マップと合っているかを見る。ビルドの前に走る。
// 動画の要点は実務論点マップの記事を指すだけなので、記事が消えたり番号が変わったりすると、要点が開けなくなる。  実行: node scripts/validate-howto.mjs
import fs from 'fs';
import path from 'path';
import { spawnSync } from 'child_process';
import { fileURLToPath } from 'url';

const here = path.dirname(fileURLToPath(import.meta.url)), dir = path.resolve(here, '..', 'src', 'parts', '20-techhub');
const rd = (f) => fs.readFileSync(path.join(dir, f), 'utf8');
const err = [];
const data = rd('218-HOWTO_DATA.jsx'), ui = rd('218-HOWTO.jsx'), arts = rd('110-NOTE_ARTICLES.jsx'), arten = rd('130-NOTE_ART_EN.jsx');
const pick = (n) => { const m = data.match(new RegExp('^const ' + n + ' = ([\\s\\S]*?);\\n(?=const |$)', 'm')); if (!m) throw new Error('見つからない: ' + n); return JSON.parse(m[1]); };
const T = pick('HOWTO_TOOLS'), V = pick('HOWTO_VIDEOS');
const groups = [...ui.slice(ui.indexOf('const HOWTO_GROUPS'), ui.indexOf('];', ui.indexOf('const HOWTO_GROUPS'))).matchAll(/id: "(\w+)"/g)].map((m) => m[1]);
for (const t of T) if (!groups.includes(t.g)) err.push(`${t.id}: 組 ${t.g} が画面（HOWTO_GROUPS）に無い`);
for (const g of groups) if (!T.some((t) => t.g === g)) err.push(`組 ${g} にツールが無い`);
for (const [k, v] of Object.entries(V)) {
  if (!arts.includes(`"id":"${v.a}"`)) err.push(`動画 ${k}: 要点の記事 ${v.a} が実務論点マップに無い`);
  if (!arten.includes(`"${v.a}":`)) err.push(`動画 ${k}: 要点の記事 ${v.a} の英訳が無い`);
}
const chk = spawnSync('python3', ['-I', path.resolve(here, '..', '..', 'data', 'aitools-howto', 'build.py'), '--check'], { encoding: 'utf8' });
if (!chk.error && chk.status !== 0) err.push((chk.stdout || chk.stderr).trim());
if (err.length) { console.error('✗ AIツール活用方法のデータが合わない:\n - ' + err.join('\n - ')); process.exit(1); }
console.log(`✓ AIツール活用方法: ${T.length} ツール・動画 ${Object.keys(V).length} 本（要点の記事もそろっている）`);
