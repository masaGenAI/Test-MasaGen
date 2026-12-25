#!/usr/bin/env node
// トップの Daily Plan：部品が data/plan/build.py の結果と同じか、飛び先と時間配分が合っているかを見る。ビルドの前に走る。
import path from 'path';
import { spawnSync } from 'child_process';
import { fileURLToPath } from 'url';
const here = path.dirname(fileURLToPath(import.meta.url));
const r = spawnSync('python3', ['-I', path.resolve(here, '..', '..', 'data', 'plan', 'build.py'), '--check'], { encoding: 'utf8' });
if (r.error) { console.log('（python3 が無いので学習プランの検査を飛ばした）'); process.exit(0); }
process.stdout.write(r.stdout); process.stderr.write(r.stderr);
if (r.status) process.exit(r.status);
// 計画に書いた「全◯問」の元になる問題数が、今の教材と同じか
const q = spawnSync(process.execPath, [path.resolve(here, '..', '..', 'data', 'plan', 'measure.mjs'), '--check'], { encoding: 'utf8' });
process.stdout.write(q.stdout); process.stderr.write(q.stderr); process.exit(q.status);
