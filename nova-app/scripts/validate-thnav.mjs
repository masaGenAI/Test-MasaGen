#!/usr/bin/env node
// TechHub のタブ一覧（219-THNAV.jsx）と TABS がそろっているかを見る。
// タブを足して一覧に入れ忘れると、そのタブへ行く入口が消えるため、ビルドの前に止める。  実行: node scripts/validate-thnav.mjs
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const dir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'src', 'parts', '20-techhub');
const all = fs.readdirSync(dir).filter((f) => f.endsWith('.jsx')).map((f) => fs.readFileSync(path.join(dir, f), 'utf8'));
const pick = (name, close) => {
  const s = all.find((x) => new RegExp('^const ' + name + ' = ', 'm').test(x));
  if (!s) throw new Error('見つからない: ' + name);
  const i = s.search(new RegExp('^const ' + name + ' = ', 'm')) + ('const ' + name + ' = ').length;
  const j = s.indexOf('\n' + close + ';', i);
  return new Function('C', 'return ' + s.slice(i, j + 2))(new Proxy({}, { get: () => '' }));
};
const screens = pick('TABS', ']');
// 道場の中へ移したタブ（TH_MOVED）は、画面は TABS に無いが、一覧には名前を残す
const moved = all.join('\n').match(/^const TH_MOVED = "(\w+)"/m)[1];
const tabs = [...screens.map((x) => x.id), moved];
const text = all.join('\n');
const rooms = pick('TH_ROOMS', ']');
const info = pick('TH_TAB', '}');
const err = [];
const cmp = (label, ids) => {
  tabs.filter((t) => !ids.includes(t)).forEach((t) => err.push(`${label} に無いタブ: ${t}`));
  ids.filter((t) => !tabs.includes(t)).forEach((t) => err.push(`${label} にあるが TABS に無い: ${t}`));
  ids.filter((t, i) => ids.indexOf(t) !== i).forEach((t) => err.push(`${label} に2回出てくる: ${t}`));
};
cmp('TH_ROOMS（目的ごとの行）', rooms.flatMap((r) => r.tabs.flat()));
for (const r of rooms) for (const x of r.tabs) if (x.length > 4) err.push(`TH_ROOMS ${r.id}: 1段に5つ以上ある（一覧の列がくずれる）: ${x.join('・')}`);
cmp('TH_TAB（説明）', Object.keys(info));
for (const [k, v] of Object.entries(info)) {
  if (!v.m.length || v.m.some((m) => !['read', 'quiz', 'write', 'talk', 'use'].includes(m))) err.push(`TH_TAB.${k}: やり方（m）が空か、決めた語でない`);
  if (v.d.length !== 2 || v.d.some((x) => !x)) err.push(`TH_TAB.${k}: 説明が日英そろっていない`);
}
// 名前の付け忘れ、画面を出す分岐の書き忘れ、読み替え先の間違い
for (const id of tabs) if (!new RegExp('^\\s*tab_' + id + ': \\["[^"]+", "[^"]+"\\]', 'm').test(text)) err.push(`名前（tab_${id}）が無い`);
const fs2 = [...((text.match(/const FS_VIEWS = \{([^}]*)\}/) || [])[1] || '').matchAll(/(\w+):/g)].map((m) => m[1]);
for (const id of tabs) if (id !== moved && !text.includes(`{tab === "${id}" && `) && !fs2.includes(id)) err.push(`画面を出す行（tab === "${id}"）が無い`);
for (const [a, b] of Object.entries(pick('TH_ALIAS', '}'))) if (tabs.includes(a) || !tabs.includes(b)) err.push(`TH_ALIAS（古い番地の読み替え）が正しくない: ${a} → ${b}`);
// 画面の中の切り替え（4行の型）：並べた画面と、画面を出す行が合っているか。どちらかにしか無い画面は、入口が消えるか空の画面になる
const rows = (name) => { const m = text.match(new RegExp('^const ' + name + ' = (\\[[\\s\\S]*?\\n\\]);', 'm')); if (!m) throw new Error('見つからない: ' + name); return [...m[1].matchAll(/\[MODE_ROW\.\w+, \[([^\]]*)\]\]/g)].flatMap((x) => x[1].match(/\w+/g) || []); };
const body = (fn) => { const i = text.search(new RegExp('^function ' + fn + '\\(', 'm')); return text.slice(i, text.indexOf('\n}\n', i)); };
const shown = (src, v) => [...new Set([...src.matchAll(new RegExp('\\{' + v + ' === "(\\w+)" &&', 'g'))].map((m) => m[1]))];
const same = (label, ids, out) => { ids.filter((x) => !out.includes(x)).forEach((x) => err.push(`${label}: 切り替えにあるが画面が無い: ${x}`)); out.filter((x) => !ids.includes(x)).forEach((x) => err.push(`${label}: 画面はあるが切り替えに無い: ${x}`)); };
same('技術道場', rows('DOJO_ROWS'), shown(body('TabDojo'), 'view'));
same('ITセキュリティ基盤', rows('ITSEC_ROWS'), shown(body('TabItSec'), 'mode'));
const gov = rows('GOV_NAV_GROUPS');
same('ガバナンス道場', gov, shown(body('GovDojo'), 'mode'));
same('ガバナンス道場（番地 GOV_MODES）', gov, (text.match(/^const GOV_MODES = \[([^\]]*)\]/m)[1].match(/\w+/g) || []));
same('育成プログラム', text.match(/^const SG_VIEWS = \[([^\]]*)\]/m)[1].match(/\w+/g), shown(body('SgProgram'), 'v'));
// Mastery Track（90-portal.jsx の MQ_TAB_ROWS）：どのタブにも行があり、どの行も1つのタブだけに入っていること。
// 2026-12-25 まで「基礎」の行に4タブ、「商談実戦」に4タブが入り、価値ドライバーは TechHub と別の分類にあり、用語辞典は行が無かった。
const portal = fs.readFileSync(path.join(dir, '..', '90-portal.jsx'), 'utf8');
const tr = portal.match(/^const MQ_TAB_ROWS = (\{[\s\S]*?\n\});/m);
if (!tr) err.push('Mastery Track の MQ_TAB_ROWS が見つからない');
else {
  const T = new Function('return ' + tr[1])(), ids = Object.values(T).flat();
  const quest = portal.slice(portal.indexOf('const BOOTCAMP_QUEST = {'), portal.indexOf('const MQ_TAB_ROWS'));
  const rowsAll = [...quest.matchAll(/\{ ?"?id"?: "(Q-(?:M\w+|P\d+))"/g)].map((m) => m[1]);
  tabs.filter((x) => !(T[x] || []).length).forEach((x) => err.push(`Mastery Track に行が無いタブ: ${x}`));
  Object.keys(T).filter((x) => !tabs.includes(x)).forEach((x) => err.push(`MQ_TAB_ROWS にあるが、TechHub に無いタブ: ${x}`));
  ids.filter((x, i) => ids.indexOf(x) !== i).forEach((x) => err.push(`Mastery Track の行が2つのタブに入っている: ${x}`));
  ids.filter((x) => !rowsAll.includes(x)).forEach((x) => err.push(`MQ_TAB_ROWS にあるが、行が無い: ${x}`));
  rowsAll.filter((x) => !ids.includes(x) && x !== 'Q-P21').forEach((x) => err.push(`Mastery Track の行が、どのタブにも入っていない: ${x}`));
  rowsAll.filter((x, i) => rowsAll.indexOf(x) !== i).forEach((x) => err.push(`Mastery Track の行の番号が重なっている: ${x}`));
}
if (err.length) { console.error('✗ TechHub の一覧とタブが食い違う:\n - ' + err.join('\n - ')); process.exit(1); }
console.log(`✓ TechHub の一覧: ${tabs.length} タブ・${rooms.length} 行、もれと重なりなし（Mastery Track も同じ並び）`);
