#!/usr/bin/env node
// TechHub の地図（219-THNAV.jsx）と TABS がそろっているかを見る。
// タブを足して地図に入れ忘れると、そのタブへ行く入口が消えるため、ビルドの前に止める。  実行: node scripts/validate-thnav.mjs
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
const tabs = pick('TABS', ']').map((x) => x.id);
const groups = pick('TH_GROUPS', ']').flatMap((g) => g.ids);
const rooms = pick('TH_ROOMS', ']');
const info = pick('TH_TAB', '}');
const err = [];
const cmp = (label, ids) => {
  tabs.filter((t) => !ids.includes(t)).forEach((t) => err.push(`${label} に無いタブ: ${t}`));
  ids.filter((t) => !tabs.includes(t)).forEach((t) => err.push(`${label} にあるが TABS に無い: ${t}`));
  ids.filter((t, i) => ids.indexOf(t) !== i).forEach((t) => err.push(`${label} に2回出てくる: ${t}`));
};
cmp('TH_GROUPS（一覧）', groups);
cmp('TH_ROOMS（図解）', rooms.flatMap((r) => r.tabs));
cmp('TH_TAB（説明）', Object.keys(info));
for (const [k, v] of Object.entries(info)) {
  if (!v.m.length || v.m.some((m) => !['read', 'quiz', 'write', 'talk', 'use'].includes(m))) err.push(`TH_TAB.${k}: やり方（m）が空か、決めた語でない`);
  if (v.d.length !== 2 || v.d.some((x) => !x)) err.push(`TH_TAB.${k}: 説明が日英そろっていない`);
}
for (const r of rooms) if (r.seg && r.seg.flatMap((x) => x[1]).join() !== r.tabs.join()) err.push(`TH_ROOMS ${r.id}: seg と tabs が違う`);
if (err.length) { console.error('✗ TechHub の地図とタブが食い違う:\n - ' + err.join('\n - ')); process.exit(1); }
console.log(`✓ TechHub の地図: ${tabs.length} タブ・${rooms.length} 部屋、もれと重なりなし`);
