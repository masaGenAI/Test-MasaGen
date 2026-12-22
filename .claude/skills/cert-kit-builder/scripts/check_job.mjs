// 問題作成係の成果物（W/out/<仕事名>.json）の検査。作成係が自分で回し、エラー 0 にしてから報告する。
//   node check_job.mjs <キットのフォルダ> <仕事名>
// 組み立て（assemble.mjs）の前にも全部の仕事に対して回す。
import fs from "node:fs";
import path from "node:path";

export const L = (s) => [...String(s ?? "")].length;
export const norm = (s) => String(s ?? "").replace(/\s+/g, "").replace(/[。、，．,.？?！!「」『』（）()【】\[\]]/g, "").toLowerCase();
const SIMPLIFIED = /[办类联备络赛长业误统这为对说样么个开无爱经济纪东车马鸟龙风飞书图华际]/;
const CYRILLIC = /[Ѐ-ԯ]/;
const PADDING = ["と考えられる。", "なお、", "とも言える。", "と思われる。", "と言い換えることもできる"];
const SELF_TAG = /（[^）]*(?:推奨されない|非推奨|アンチパターン|信頼性を下げる|望ましくない|誤り|不適切)[^）]*）/;
const LETTER_REF = /(?:選択肢|肢)\s*[A-DＡ-Ｄ1-4１-４]|[（(][A-D][)）]|\b[A-D]\s*(?:は|が|を|の)(?:正|誤|不)|正解は\s*[A-DＡ-Ｄ]/;
const ALL_OF = /上記の(?:すべて|全て|いずれ)|いずれも(?:正しい|誤り)|すべて正しい/;
const NEG_STEM = /(?:適切でない|正しくない|誤っている|当てはまらない|含まれない|該当しない)もの/;

export function checkJob(dir, name, opts = {}) {
  const err = [], warn = [], stat = {};
  const E = (m) => err.push(m), W = (m) => warn.push(m);
  const rd = (f) => JSON.parse(fs.readFileSync(path.join(dir, f), "utf8"));
  let jobs, facts, guide, out;
  try { jobs = rd("jobs.json"); facts = rd("facts.json"); guide = rd("guide.json"); } catch (e) { return { err: ["jobs.json / facts.json / guide.json を読めない: " + e.message], warn, stat }; }
  const job = jobs.jobs.find((j) => j.name === name);
  if (!job) return { err: [`jobs.json に仕事「${name}」がない`], warn, stat };
  const file = path.join(dir, "out", name + ".json");
  try { out = JSON.parse(fs.readFileSync(file, "utf8")); } catch (e) { return { err: [`${path.relative(dir, file)} を JSON として読めない（${e.message.slice(0, 100)}）`], warn, stat }; }
  const factById = new Map(facts.map((f) => [f.id, f]));
  const domIds = guide.domains.map((d) => d.id);
  const textCheck = (at, s) => {
    if (SIMPLIFIED.test(s)) E(`${at}: 簡体字`);
    if (CYRILLIC.test(s)) E(`${at}: キリル文字`);
  };
  const len = (at, label, s, lo, hi) => { const n = L(s); if (!s || !String(s).trim()) E(`${at}: ${label}が空`); else if (n < lo * 0.8 || n > hi * 1.25) W(`${at}: ${label} ${n}字（目安 ${lo}〜${hi}）`); };
  const refs = (at, it) => {
    if (!Array.isArray(it.f) || !it.f.length || it.f.length > 3) return E(`${at}: f（根拠のカード id）は1〜3個`);
    const bad = it.f.filter((x) => !factById.has(x));
    if (bad.length) E(`${at}: f に無いカード ${bad.join(",")}`);
    else if (it.d && !it.f.some((x) => factById.get(x).d === it.d)) E(`${at}: f に分野 ${it.d} のカードが1つもない`);
  };
  // 平均の長さ：標準のキット（AGWA）の実測値の8割を下限にする（ボリュームを既存キットにそろえる）
  const AVG = { bank: { q: 68, o: 34, e: 70 }, hard: { q: 160, o: 47, e: 116 }, written: { q: 44, a: 46, e: 80 }, scen: { q: 108, a: 45, e: 118 } };
  // 長さを稼ぐための定型句を止める：同じ書き出し・同じ締めの繰り返し、出典への言及（AGWA は書き出し5%以下・締め2%以下）
  const FILLER = /公式資料|公式の記述|公式ドキュメントの記述|カードの記述|資料の記述|に沿った内容である|試験対策として|試験では[^。]{0,20}問われ|設問の条件を[^。]{0,20}照ら/;
  const templCheck = (kind, rows) => {
    const n = rows.length; if (n < 20) return;
    const top = (xs) => { const c = new Map(); for (const x of xs) c.set(x, (c.get(x) || 0) + 1); return [...c.entries()].sort((a, b) => b[1] - a[1])[0] || ["", 0]; };
    const [qp, qn] = top(rows.map((r) => String(r.q || "").slice(0, 8)));
    const [es, en] = top(rows.map((r) => String(r.e || "").slice(-10)));
    stat["top_q_start_" + kind] = Math.round((qn / n) * 100);
    stat["top_e_end_" + kind] = Math.round((en / n) * 100);
    if (kind !== "scen" && qn / n > 0.15) E(`${kind} の設問の ${Math.round((qn / n) * 100)}% が同じ書き出し「${qp}…」（15%以下にする。前置きの定型句で長さを稼がない）`);
    if (en / n > 0.08) E(`${kind} の解説の ${Math.round((en / n) * 100)}% が同じ締め「…${es}」（8%以下にする。締めの決まり文句で長さを稼がない）`);
    let k = 0;
    rows.forEach((r, i) => {
      for (const f of ["q", "a", "e"]) if (FILLER.test(String(r[f] || ""))) { if (k++ < 5) E(`${kind}[${i}].${f}: 長さを稼ぐ定型句・出典への言及がある（「${String(r[f]).match(FILLER)[0]}」）`); }
    });
    if (k > 5) E(`${kind}: ほかに定型句・出典への言及が ${k - 5} 件`);
    // 隣のカードの事実を「関連して、」でつないで長さを稼ぐのを止める
    const rel = rows.filter((r) => /関連して[、,]/.test(String(r.e || "") + String(r.a || ""))).length;
    if (rel > Math.max(3, n * 0.05)) E(`${kind}: 「関連して、」で別の事実をつないだ解説・答えが ${rel} 件（5%まで。解説はその問題の答えの理由と違いを書く）`);
    // 同じ文（12字以上。「…どれか。」などの問いの文は除く）が多くの設問・答え・解説に入っていないか（差し込んだ決まり文句）
    const sc = new Map();
    rows.forEach((r) => { for (const f of ["q", "a", "e"]) for (const t of new Set(String(r[f] || "").split(/(?<=[。？])/).map((x) => x.trim()).filter((x) => x.length >= 12 && !/か[。？]$/.test(x)))) sc.set(t, (sc.get(t) || 0) + 1); });
    const lim = Math.max(4, Math.ceil(n * 0.04));
    const reps = [...sc.entries()].filter(([, c]) => c > lim).sort((x, y) => y[1] - x[1]);
    for (const [t, c] of reps.slice(0, 3)) E(`${kind}: 同じ文が ${c} 件に入っている「${t.slice(0, 40)}」（${lim} 件まで。決まり文句で長さを稼がない）`);
  };
  const avgCheck = (kind, rows, get) => {
    for (const [f, base] of Object.entries(AVG[kind])) {
      const xs = rows.flatMap((r) => (f === "o" ? (r.o || []).map(L) : [L(get(r, f))]));
      if (!xs.length) continue;
      const m = Math.round(xs.reduce((a, b) => a + b, 0) / xs.length);
      stat["avg_" + kind + "_" + f] = m;
      if (m < Math.round(base * 0.8)) E(`${kind} の${{ q: "設問", o: "選択肢", a: "答え", e: "解説" }[f]}の平均が ${m}字（標準のキットは ${base}字。${Math.round(base * 0.8)}字以上にする）`);
    }
  };
  // 分野ごとの件数と小項目
  const partsCheck = (items) => {
    const want = Object.fromEntries(job.parts.map((p) => [p.d, p.n]));
    const tasks = Object.fromEntries(job.parts.map((p) => [p.d, p.tasks]));
    const got = {};
    items.forEach((it, i) => {
      got[it.d] = (got[it.d] || 0) + 1;
      if (!want[it.d]) E(`[${i}] 担当でない分野 ${it.d}`);
      else if (!tasks[it.d].includes(String(it.t))) E(`[${i}] 担当でない小項目 ${it.t}（${it.d} の担当は ${tasks[it.d].join(",")}）`);
    });
    for (const [d, n] of Object.entries(want)) if ((got[d] || 0) !== n) E(`分野 ${d} が ${got[d] || 0} 件（担当は ${n} 件）`);
    // 小項目のかたより
    for (const p of job.parts) {
      const c = {}; items.filter((x) => x.d === p.d).forEach((x) => (c[x.t] = (c[x.t] || 0) + 1));
      const floor = Math.floor((p.n / p.tasks.length) * 0.4);
      p.tasks.forEach((t) => { if ((c[t] || 0) < Math.max(1, floor)) W(`${p.d} の小項目 ${t} が ${c[t] || 0} 件（少なすぎる）`); });
    }
    stat.byDomain = got;
  };

  if (job.kind === "bank" || job.kind === "hard") {
    const items = out.items;
    if (!Array.isArray(items)) return { err: ["items が配列でない"], warn, stat };
    const hard = job.kind === "hard";
    let ties = 0, longest = 0, neg = 0; const seen = new Map(); const rk = [0, 0, 0, 0];
    items.forEach((it, i) => {
      const at = `[${i}]`;
      if (!Array.isArray(it.o) || it.o.length !== 4) return E(`${at}: 選択肢は4つ`);
      if (it.a !== 0) E(`${at}: 正解は先頭（a は 0）`);
      const t = it.o.map(String);
      if (t.some((x) => !x.trim())) E(`${at}: 空の選択肢`);
      if (new Set(t.map(norm)).size !== 4) E(`${at}: 同じ選択肢がある`);
      const l = t.map(L), others = l.slice(1), om = Math.max(...others);
      // 長さの手がかりは1問ずつではなく仕事全体の割合で見る（quiz-authoring 2：両方向とも潰す）
      if (l[0] > om) longest++;
      rk[l.filter((x) => x > l[0]).length]++; // 正解の長さの順位（0=最長 … 3=最短）
      if (l[0] === om) ties++;
      if (t.some((x) => SELF_TAG.test(x))) E(`${at}: 誤りだと自分で言う括弧書き`);
      if (t.some((x) => ALL_OF.test(x))) E(`${at}: 「上記のすべて」型の選択肢`);
      for (const p of PADDING) if (t.some((x) => x.includes(p))) { E(`${at}: 水増しの言い回し「${p}」`); break; }
      if (LETTER_REF.test(it.e || "")) E(`${at}: 解説が選択肢を記号・位置で指している`);
      if (NEG_STEM.test(it.q || "")) neg++;
      textCheck(at, [it.q, ...t, it.e].join(" "));
      if (hard) { len(at, "設問", it.q, 110, 260); len(at, "解説", it.e, 90, 180); t.forEach((x, k) => len(at, `選択肢${k + 1}`, x, 25, 90)); }
      else { len(at, "設問", it.q, 40, 110); len(at, "解説", it.e, 50, 110); t.forEach((x, k) => len(at, `選択肢${k + 1}`, x, 15, 60)); }
      refs(at, it);
      const k = norm(it.q);
      if (seen.has(k)) E(`${at}: 設問が [${seen.get(k)}] と同じ`); else seen.set(k, i);
    });
    partsCheck(items);
    avgCheck(job.kind, items, (r, f) => r[f]);
    templCheck(job.kind, items);
    const rate = items.length ? ties / items.length : 0;
    stat.tieRate = Math.round(rate * 100) + "%";
    const lrate = items.length ? longest / items.length : 0;
    stat.longestRate = Math.round(lrate * 100) + "%";
    // 正解が単独最長の割合は 1/4 の近く（0% も 70% も同じく悪い）。同じ字数の問題は多すぎないこと
    if (items.length >= 20 && (lrate < 0.15 || lrate > 0.35)) E(`正解が単独で最長の問題が ${stat.longestRate}（15〜35% にする。0% だと「最長を消す」で1択減らせる）`);
    stat.rank = rk.map((x) => Math.round((x / Math.max(1, items.length)) * 100) + "%").join("/");
    if (items.length >= 20 && rk.some((x) => x / items.length > 0.4)) W(`正解の長さの順位が偏っている（最長→最短 ${stat.rank}。どれも40%まで）`);
    if (items.length >= 20 && rk.slice(1, 3).some((x) => x / items.length < 0.12)) W(`正解が2番目・3番目の長さになる問題が少ない（最長→最短 ${stat.rank}。12%以上）`);
    if (items.length >= 20 && rate > 0.4) E(`正解と最長の誤りが同じ文字数の問題が ${stat.tieRate}（40% まで）`);
    if (neg > items.length * 0.12) W(`否定形の設問が ${neg} 件（1割まで）`);
    if (items.length < 100) E(`${items.length} 件（選択式は1回100問以上）`);
  } else if (job.kind === "written") {
    const items = out.items; if (!Array.isArray(items)) return { err: ["items が配列でない"], warn, stat };
    const seen = new Map();
    items.forEach((it, i) => {
      const at = `[${i}]`;
      len(at, "設問", it.q, 25, 70); len(at, "答え", it.a, 15, 80); len(at, "解説", it.e, 50, 120);
      textCheck(at, [it.q, it.a, it.e].join(" ")); refs(at, it);
      const k = norm(it.q); if (seen.has(k)) E(`${at}: 設問が [${seen.get(k)}] と同じ`); else seen.set(k, i);
    });
    partsCheck(items);
    avgCheck("written", items, (r, f) => r[f]);
    templCheck("written", items);
  } else if (job.kind === "misc") {
    const sc = out.scen || [], cf = out.confuse || [], cp = out.compare || [];
    const wantS = job.scen, gotS = {};
    sc.forEach((it, i) => {
      const at = `scen[${i}]`; gotS[it.d] = (gotS[it.d] || 0) + 1;
      if (!domIds.includes(it.d)) E(`${at}: 分野 ${it.d}`);
      if (!String(it.q || "").startsWith("【シナリオ】")) E(`${at}: 設問は「【シナリオ】」で始める`);
      len(at, "設問", it.q, 80, 170); len(at, "答え", it.a, 25, 80); len(at, "解説", it.e, 80, 170);
      textCheck(at, [it.q, it.a, it.e].join(" ")); refs(at, it);
    });
    for (const d of domIds) if ((gotS[d] || 0) !== (wantS[d] || 0)) E(`scen の分野 ${d} が ${gotS[d] || 0} 件（${wantS[d] || 0} 件）`);
    avgCheck("scen", sc, (r, f) => r[f]);
    templCheck("scen", sc);
    if (cf.length !== job.confuse) E(`confuse が ${cf.length} 件（${job.confuse} 件）`);
    const seenP = new Set();
    cf.forEach((it, i) => {
      const at = `confuse[${i}]`;
      if (!/ \/ /.test(it.pair || "")) E(`${at}: pair は「A / B」の形`);
      len(at, "diff", it.diff, 40, 110); len(at, "axis", it.axis, 8, 30); textCheck(at, [it.pair, it.diff, it.axis].join(" "));
      const k = norm(it.pair); if (seenP.has(k)) E(`${at}: 同じ組`); seenP.add(k);
    });
    if (cp.length !== job.compare) E(`compare が ${cp.length} 件（${job.compare} 件）`);
    cp.forEach((it, i) => {
      const at = `compare[${i}]`;
      if (!it.title || !Array.isArray(it.cols) || it.cols.length < 2 || it.cols.length > 4) return E(`${at}: title と cols（2〜4個）`);
      if (!Array.isArray(it.rows) || it.rows.length < 4 || it.rows.length > 7) E(`${at}: rows は4〜6行`);
      (it.rows || []).forEach((r, k) => { if (!Array.isArray(r) || r.length !== it.cols.length + 1) E(`${at}: rows[${k}] の値の数が列の数と合わない`); });
      const last = (it.rows || []).slice(-1)[0];
      if (!last || last[0] !== "一言") W(`${at}: 最後の行の見出しは「一言」`);
      textCheck(at, JSON.stringify(it));
    });
    if (!out.desc || !out.desc.ja || !out.desc.en) E("desc（ja・en）がない");
    else { if (L(out.desc.ja) > 50) W(`desc.ja が ${L(out.desc.ja)}字（45字以内）`); if (out.desc.en.length > 100) W(`desc.en が ${out.desc.en.length}字（90字以内）`); }
    stat.n = { scen: sc.length, confuse: cf.length, compare: cp.length };
  } else if (job.kind === "glossary") {
    const gl = out.glossary || [], tr = out.trees || [];
    const got = {}, seen = new Set();
    gl.forEach((it, i) => {
      const at = `glossary[${i}]`; got[it.d] = (got[it.d] || 0) + 1;
      if (!domIds.includes(it.d)) E(`${at}: 分野 ${it.d}`);
      if (!it.term) E(`${at}: term がない`);
      len(at, "short", it.short, 8, 22); textCheck(at, [it.term, it.short].join(" "));
      const k = norm(it.term);
      if (seen.has(it.d + "|" + k)) E(`${at}: 用語「${it.term}」が同じ分野で重複`);
      else if (seen.has(k)) W(`${at}: 用語「${it.term}」が別の分野にもある`);
      seen.add(k); seen.add(it.d + "|" + k);
    });
    for (const d of domIds) if ((got[d] || 0) !== (job.glossary[d] || 0)) E(`glossary の分野 ${d} が ${got[d] || 0} 件（${job.glossary[d] || 0} 件）`);
    const gotT = {};
    const walk = (n, depth, at, c) => {
      if (!n || !n.label) { E(`${at}: label のないノード`); return; }
      c.n++; c.depth = Math.max(c.depth, depth);
      if (n.note && L(n.note) > 24) W(`${at}: note が ${L(n.note)}字（20字以内）`);
      (n.children || []).forEach((ch, k) => walk(ch, depth + 1, at, c));
    };
    tr.forEach((it, i) => {
      const at = `trees[${i}]`; gotT[it.d] = (gotT[it.d] || 0) + 1;
      if (!it.title || !it.tree) return E(`${at}: title と tree`);
      const c = { n: 0, depth: 0 }; walk(it.tree, 0, at, c);
      if (c.n < 8 || c.n > 26) W(`${at}: ノード ${c.n} 個（10〜20）`);
      if (c.depth < 2) W(`${at}: 2階層以上に`);
      textCheck(at, JSON.stringify(it));
    });
    for (const d of domIds) if ((gotT[d] || 0) !== (job.trees[d] || 0)) E(`trees の分野 ${d} が ${gotT[d] || 0} 件（${job.trees[d] || 0} 件）`);
    stat.n = { glossary: gl.length, trees: tr.length };
  } else if (job.kind === "figs") {
    const fg = out.figs || [], cs = out.cases || [];
    if (fg.length !== job.figs) E(`figs が ${fg.length} 件（${job.figs} 件）`);
    fg.forEach((it, i) => {
      const at = `figs[${i}]`;
      if (!["flow", "layers"].includes(it.kind)) E(`${at}: kind は flow か layers`);
      if (!it.titleJa) E(`${at}: titleJa`);
      const ns = it.nodes || [];
      if (ns.length < 4 || ns.length > 6) E(`${at}: ノードは4〜6個`);
      const ids = new Set(ns.map((n) => n.id));
      if (ids.size !== ns.length) E(`${at}: ノードの id が重複`);
      ns.forEach((n, k) => { if (!n.id || !n.labelJa || !n.detailJa) E(`${at}.nodes[${k}]: id・labelJa・detailJa`); if (L(n.labelJa) > 16) W(`${at}.nodes[${k}]: labelJa が ${L(n.labelJa)}字`); len(`${at}.nodes[${k}]`, "detailJa", n.detailJa, 40, 90); });
      if (it.kind === "flow") { if (!Array.isArray(it.edges) || !it.edges.length) E(`${at}: flow には edges`); (it.edges || []).forEach((e) => { if (!ids.has(e[0]) || !ids.has(e[1])) E(`${at}: edges が無いノードを指す ${JSON.stringify(e)}`); }); }
      if (it.kind === "layers" && it.edges && it.edges.length) W(`${at}: layers に edges は不要`);
      textCheck(at, JSON.stringify(it));
    });
    if (cs.length !== job.cases) E(`cases が ${cs.length} 件（${job.cases} 件）`);
    cs.forEach((c, i) => {
      const at = `cases[${i}]`;
      if (!c.id || !c.title || !c.title.ja || !String(c.title.ja).startsWith("ケース：")) E(`${at}: id と title.ja（「ケース：」で始める）`);
      const body = (c.body && c.body.ja) || [];
      if (body.length < 4 || body.length > 6) E(`${at}: 本文は4〜6段落`);
      const bl = body.reduce((a, p) => a + L(p), 0); if (bl < 550 || bl > 1050) W(`${at}: 本文 ${bl}字（650〜900）`);
      (c.tables || []).forEach((tb, k) => {
        const hs = tb.headers && tb.headers.ja, rs = tb.rows && tb.rows.ja;
        if (!tb.title || !tb.title.ja || !Array.isArray(hs) || !Array.isArray(rs)) return E(`${at}.tables[${k}]: title.ja・headers.ja・rows.ja`);
        rs.forEach((r, m) => { if (r.length !== hs.length) E(`${at}.tables[${k}].rows[${m}]: 列の数が見出しと合わない`); });
      });
      if (!(c.tables || []).length || c.tables.length > 2) E(`${at}: 表は1〜2個`);
      const qs = c.questions || [];
      if (qs.length !== 4) E(`${at}: 設問は4問`);
      qs.forEach((q, k) => {
        const o = q.options || [];
        if (!q.q || !q.q.ja || o.length !== 4) return E(`${at}.questions[${k}]: q.ja と選択肢4つ`);
        if (o.filter((x) => x.ok === true).length !== 1) E(`${at}.questions[${k}]: ok:true はちょうど1つ`);
        o.forEach((x, m) => { if (!x.label || !x.label.ja || !x.exp || !x.exp.ja) E(`${at}.questions[${k}].options[${m}]: label.ja と exp.ja`); });
        const l = o.map((x) => L(x.label && x.label.ja)), okI = o.findIndex((x) => x.ok === true);
        if (okI >= 0 && l[okI] > Math.max(...l.filter((_, m) => m !== okI))) W(`${at}.questions[${k}]: 正解が単独で最長`);
        if (LETTER_REF.test(o.map((x) => x.exp && x.exp.ja).join(" "))) E(`${at}.questions[${k}]: 解説が選択肢を記号で指している`);
      });
      textCheck(at, JSON.stringify(c));
    });
    stat.n = { figs: fg.length, cases: cs.length };
  } else E("知らない仕事の種類: " + job.kind);
  return { err, warn, stat };
}

if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(new URL(import.meta.url).pathname)) {
  const [dir, name] = process.argv.slice(2);
  if (!dir || !name) { console.error("usage: check_job.mjs <kitdir> <job>"); process.exit(2); }
  const { err, warn, stat } = checkJob(dir, name);
  if (Object.keys(stat).length) console.log(JSON.stringify(stat));
  warn.slice(0, 25).forEach((w) => console.log("WARN  " + w)); if (warn.length > 25) console.log(`WARN  …ほか ${warn.length - 25} 件`);
  err.slice(0, 40).forEach((e) => console.log("ERROR " + e)); if (err.length > 40) console.log(`ERROR …ほか ${err.length - 40} 件`);
  console.log(err.length ? `NG: エラー ${err.length} 件・警告 ${warn.length} 件` : `OK: エラー 0 件・警告 ${warn.length} 件`);
  process.exit(err.length ? 1 : 0);
}
