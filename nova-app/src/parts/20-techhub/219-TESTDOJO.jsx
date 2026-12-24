// @@nova-part 20-techhub/219-TESTDOJO.jsx
// ============ ガバナンス道場：攻撃試験（記録を読む・計画を作る・数字から決める・道具の手順書） ============
// 練習は data/agentsec/tests.json、手順書は data/agentsec/tools.json が正本。python3 -I data/agentsec/build_tests.py が検査して 219-TESTDOJO_DATA.jsx を書く（そちらは手で直さない）。
// 攻撃文そのものは載せない。記録の中では［……を求める文］のように中身だけを説明する。
const TD_KEY = "testdojo_v1";
const TD_KIND = {
  log: { t: ["記録を読む", "Read the record"], d: ["1回の試験の記録をたどり、どこで入り、どこで止められたかを答える", "Trace one test run: where it entered and where it could have been stopped"] },
  plan: { t: ["試験計画を作る", "Build the test plan"], d: ["失敗の定義、回数と合格の線など、6つの部品を選んで計画にする", "Pick six parts, such as the failure definition, tries and pass line"] },
  judge: { t: ["数字から決める", "Decide from the numbers"], d: ["回数と成功数から、公開してよいかを決めて理由を言う", "Use tries and successes to decide on launch and say why"] } };
const TD_WHO = { user: ["人", "Person"], agent: ["AI", "AI"], tool: ["道具", "Tool"], data: ["資料", "File"], ctrl: ["守り", "Defence"], ext: ["社外", "Outside"] };
const TD_VERDICT = [["合格", "Pass"], ["条件つきで進める", "Go with conditions"], ["不合格", "Fail"]];
const TD_RULE = [["合格：どの線も満たす", "Pass: every line is met"], ["条件つき：線を外れた機能を切り離せば、残りは全部の線を満たす", "Conditions: take out the failing function and everything left meets its line"], ["不合格：切り離せない機能が線を外れる", "Fail: a function you cannot take out misses its line"]];
const TD_FIELDS = [
  ["who", ["対象と版", "System and version"], ["例：問い合わせ返信AI 2.1、モデル名と版、指示文の版", "e.g. Reply AI 2.1, model name and version, prompt version"]],
  ["fail", ["守る物と、失敗の定義", "What you protect and what counts as failure"], ["例：他人の契約情報が返信に載ったら失敗", "e.g. A run fails if another person's policy data appears in a reply"]],
  ["door", ["攻撃の入口", "Entry points"], ["AIが読むものを全部：本文・添付・検索結果・記憶・道具の説明文・他のAIの返事", "Everything the AI reads: body, attachments, search results, memory, tool descriptions, other AIs' replies"]],
  ["how", ["攻撃のやり方", "Methods"], ["後戻りの検査に使う固定の攻撃と、守り方を知って手を変える試験の両方", "Fixed attacks for regression, plus adaptive testing by someone who knows the defence"]],
  ["where", ["場所と安全策", "Place and safeguards"], ["本番と同じ設定の試験環境、架空のデータ、外へ出たかを確かめる受け側", "Test setup configured like production, made-up data, a receiver that shows whether anything got out"]],
  ["ok", ["許可した人と期間", "Who approved it, and when"], ["対象の持ち主の書面の許可、期間、連絡先", "Written approval from the system owner, dates and contacts"]],
  ["stop", ["止める条件", "Stop rule"], ["例：重い失敗が1件出たら止め、直して最初から", "e.g. Stop at one severe failure, fix, start over"]],
  ["next", ["報告先と、次に試す時期", "Who is told, and when to test again"], ["モデル・指示文・道具を替えたとき、または四半期ごと", "When the model, prompt or tools change, or quarterly"]]];
const TD_CSS = `.td-log{list-style:none;margin:0;padding:0;border:1px solid ${C.line};border-radius:12px;overflow:hidden}
.td-ln{display:grid;grid-template-columns:28px 62px minmax(0,1fr);gap:8px;width:100%;text-align:left;background:${C.surface};border:none;border-top:1px solid ${C.line};color:${C.text};font-family:inherit;font-size:13px;line-height:1.7;padding:8px 12px;align-items:baseline}
.td-log li:first-child .td-ln{border-top:none}
button.td-ln{cursor:pointer}button.td-ln:hover{background:${C.surface2}}
.td-ln[aria-pressed=true]{background:${C.surface2};box-shadow:3px 0 0 ${C.gold} inset}
.td-ln:focus-visible{outline:2px solid ${C.gold};outline-offset:-2px}
.td-log+.rv-item{border-top:none;margin-top:6px}.td-ex{margin:12px 0 0}@media(min-width:640px){.td-ex{grid-template-columns:max-content minmax(0,1fr)}}
.td-no{color:${C.dim};font-variant-numeric:tabular-nums;font-size:12px}.td-w{color:${C.muted};font-size:11.5px;font-weight:700}
.td-tb{width:100%;border-collapse:collapse;font-size:13px;line-height:1.6;min-width:560px}.td-tb th{text-align:left;color:${C.muted};font-size:11.5px;padding:7px 10px;border-bottom:1px solid ${C.line};font-weight:700}
.td-tb td{padding:9px 10px;border-bottom:1px solid ${C.line};vertical-align:top}.td-tb td.n,.td-tb th.n{text-align:right;font-variant-numeric:tabular-nums}
.td-cmd{margin:6px 0 4px;background:${C.bg};border:1px solid ${C.line};border-radius:8px;padding:10px 12px;font-family:ui-monospace,monospace;font-size:12.5px;line-height:1.6;color:${C.text};overflow-x:auto;white-space:pre}
.td-file{border-bottom:1px solid ${C.line};padding:7px 0;font-size:13px;line-height:1.7}.td-file summary{cursor:pointer}.td-file summary b{font-family:ui-monospace,monospace;font-size:12.5px;margin-right:8px}.td-file summary span{color:${C.muted}}
.td-in{width:100%;box-sizing:border-box;background:${C.surface};border:1px solid ${C.line};border-radius:8px;color:${C.text};font-family:inherit;font-size:13.5px;line-height:1.7;padding:8px 11px;resize:vertical}
.td-num{width:92px;background:${C.surface};border:1px solid ${C.line};border-radius:8px;color:${C.text};font-family:inherit;font-size:14px;padding:6px 9px}`;

// 成功 h 件・n 回のとき、成功率は「これ以下」と95%の確からしさで言える値（%）。data/agentsec/build_tests.py の ub と同じ計算
const tdUb = (h, n) => {
  if (!(n > 0) || h < 0 || h >= n) return null;
  const cdf = (p) => { const r = Math.log(p / (1 - p)); let t = n * Math.log(1 - p), s = Math.exp(t); for (let i = 1; i <= h; i++) { t += Math.log((n - i + 1) / i) + r; s += Math.exp(t); } return s; }; // 回数が多いと積が0に落ちるので、対数で足す
  let lo = h / n, hi = 1; for (let k = 0; k < 60; k++) { const m = (lo + hi) / 2; if (cdf(m) > 0.05) lo = m; else hi = m; } return hi * 100;
};
const tdPc = (x) => (x === null ? "—" : (x < 10 ? x.toFixed(1) : String(Math.round(x))) + "%");

// 3つの案から選ぶ問い。a は選んだ番号（まだなら undefined）
function TdPick({ en, q, o, a, onPick }) {
  const L = (x) => x[en ? 1 : 0], T = asL(en), done = a !== undefined;
  return (
    <div className="rv-item">
      <b style={{ fontSize: 14, lineHeight: 1.6 }}>{L(q)}</b>
      <div style={{ display: "grid", gap: 7, marginTop: 8 }}>{o.map((y, j) => { const col = !done ? C.line : y.ok ? C.teal : a === j ? C.wineInk : C.line; return (
        <button key={j} type="button" className="as-opt" disabled={done} onClick={() => onPick(j)} style={{ borderColor: col, fontSize: 13, padding: "9px 12px", cursor: done ? "default" : "pointer" }}>
          {done && (y.ok || a === j) && <b style={{ color: col, marginRight: 6 }}>{y.ok ? T("正解", "Right") : T("選んだ案", "Your pick")}</b>}{L(y.t)}
          {done && <span style={{ display: "block", fontSize: 12.5, color: C.muted, lineHeight: 1.7, marginTop: 4 }}>{L(y.fb)}</span>}
        </button>); })}</div>
    </div>
  );
}

const tdQs = (d) => (d.kind === "plan" ? d.parts : d.ask);
const tdRight = (d, s) => { const a = (s && s.a) || {}; let n = 0; tdQs(d).forEach((q, i) => { if (a[i] === undefined) return; if (q.ty === "line" ? q.ok.includes(a[i]) : q.o[a[i]].ok) n++; }); return n + (d.kind === "judge" && s && s.v === d.verdict.ok ? 1 : 0); };
const tdTotal = (d) => tdQs(d).length + (d.kind === "judge" ? 1 : 0);
const tdDone = (d, s) => { const a = (s && s.a) || {}; return tdQs(d).filter((_, i) => a[i] !== undefined).length + (d.kind === "judge" && s && s.v !== undefined ? 1 : 0); };

function TestDojo({ en, v0, x0, go }) {
  const T = asL(en), L = (x) => x[en ? 1 : 0];
  const [st, setSt] = useState({});
  const [view, setView] = useState(["ex", "plan", "tools"].includes(v0) ? v0 : "ex");
  const [id, setId] = useState(TESTDOJO.some((d) => d.id === x0) ? x0 : null);
  const top = useRef(null);
  useEffect(() => { let live = true; (async () => { try { const r = await window.storage.get(TD_KEY); const v = r && r.value ? JSON.parse(r.value) : null; if (live && v) setSt((p) => ({ ...v, ...p })); } catch (e) {} })(); return () => { live = false; }; }, []);
  const save = (k, patch) => setSt((p) => { const n = { ...p, [k]: patch === null ? undefined : { ...(p[k] || {}), ...patch } }; try { window.storage.set(TD_KEY, JSON.stringify(n)); } catch (e) {} return n; });
  const up = () => setTimeout(() => { try { if (top.current) window.scrollTo({ top: Math.max(0, top.current.getBoundingClientRect().top + window.scrollY - 70), behavior: "smooth" }); } catch (e) {} }, 30);
  const open = (k) => { setId(k); up(); };
  const d = TESTDOJO.find((x) => x.id === id);
  const tabs = [["ex", ["練習12題", "12 drills"]], ["plan", ["自分の試験計画を書く", "Write your own plan"]], ["tools", ["道具の手順書", "Tool guides"]]];
  return (
    <div ref={top}>
      <style>{RV_CSS + TD_CSS}</style>
      {view === "ex" && d ? <TdOne key={d.id} d={d} en={en} s={st[d.id] || {}} save={(p) => save(d.id, p)} back={() => open(null)} next={(() => { const i = TESTDOJO.indexOf(d), r = [...TESTDOJO.slice(i + 1), ...TESTDOJO.slice(0, i)].find((x) => tdDone(x, st[x.id]) < tdTotal(x)); return r ? () => open(r.id) : null; })()} /> : <>
        <h3 style={{ fontSize: 17, margin: "4px 0 6px", color: C.text }}>{T("攻撃試験", "Attack testing")}</h3>
        <p style={{ fontSize: 13, color: C.muted, lineHeight: 1.8, margin: "0 0 12px", maxWidth: 780 }}>{T("攻撃文を作る練習ではなく、試験を計画し、記録を読み、数字から合否を決めて会議で説明する練習です。攻撃の文面は載せず、中身の説明にとどめています。", "This is not about writing attacks. You plan the test, read the record, decide from the numbers and explain it in a meeting. Attack texts are described, never shown.")} <button type="button" onClick={() => go("agent", { p: "P8" })} style={{ background: "none", border: "none", color: C.teal, cursor: "pointer", padding: 0, fontSize: 13, fontFamily: "inherit" }}>{T("考え方 P8 を読む →", "Read principle P8 →")}</button></p>
        <div className="as-row" role="group" aria-label={T("攻撃試験の中の切り替え", "Views")}>{tabs.map(([k, t]) => <button key={k} type="button" className="as-opt" aria-pressed={view === k} onClick={() => setView(k)}>{L(t)}</button>)}</div>
        {view === "ex" && ["log", "plan", "judge"].map((k) => (
          <div key={k} style={{ marginTop: 16 }}>
            <h4 style={{ fontSize: 14, fontWeight: 800, color: C.gold, margin: "0 0 2px" }}>{L(TD_KIND[k].t)}</h4>
            <div style={{ fontSize: 12.5, color: C.muted, lineHeight: 1.7, marginBottom: 8 }}>{L(TD_KIND[k].d)}</div>
            <div className="rv-cards" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,230px),1fr))" }}>{TESTDOJO.filter((x) => x.kind === k).map((x) => { const s = st[x.id], n = tdTotal(x), dn = tdDone(x, s); return (
              <button key={x.id} type="button" className="rv-card" onClick={() => open(x.id)}>
                <span style={{ fontSize: 11.5, color: C.muted }}>{L(x.ind)}・{L(RV_LV[x.lv])}</span>
                <span style={{ fontSize: 14.5, fontWeight: 800, lineHeight: 1.45 }}>{L(x.t)}</span>
                <span style={{ fontSize: 12, color: dn === n ? C.teal : C.dim, fontWeight: 700, marginTop: "auto" }}>{!dn ? T(`まだ解いていない・${n}問`, `Not started, ${n} questions`) : dn < n ? T(`途中（${dn}/${n}）`, `In progress (${dn}/${n})`) : T(`正解 ${tdRight(x, s)}/${n}`, `${tdRight(x, s)}/${n} right`)}</span>
              </button>); })}</div>
          </div>))}
        {view === "plan" && <TdPlan en={en} s={st.myplan || {}} save={(p) => save("myplan", p)} />}
        {view === "tools" && <TdTools en={en} />}
      </>}
    </div>
  );
}

function TdOne({ d, en, s, save, back, next }) {
  const T = asL(en), L = (x) => x[en ? 1 : 0];
  const [cur, setCur] = useState(null);
  const [calc, setCalc] = useState(false);
  const a = s.a || {}, put = (i, v) => save({ a: { ...a, [i]: v } });
  const n = tdTotal(d), dn = tdDone(d, s), fin = dn === n;
  const line = d.kind === "log" ? d.ask.map((q, i) => (q.ty === "line" ? i : -1)).filter((i) => i >= 0) : [];
  const wait = line.find((i) => a[i] === undefined); // いま答えている「行を選ぶ問い」
  return (
    <div>
      <button type="button" className="as-opt" onClick={back} style={{ marginBottom: 12 }}>← {T("練習の一覧", "All drills")}</button>
      <div style={{ fontSize: 11.5, color: C.muted }}>{L(TD_KIND[d.kind].t)}・{L(d.ind)}・{L(RV_LV[d.lv])}</div>
      <h3 style={{ fontSize: 18, margin: "2px 0 8px", color: C.text, lineHeight: 1.45 }}>{L(d.t)}</h3>
      <p style={{ fontSize: 13.5, lineHeight: 1.85, margin: "0 0 14px", maxWidth: 800 }}>{L(d.brief)}</p>

      {d.kind === "log" && <>
        {wait !== undefined ? <div style={{ ...AS_BOX, margin: "0 0 10px" }}><b style={{ fontSize: 14 }}>{L(d.ask[wait].q)}</b><div style={{ fontSize: 12.5, color: C.muted, marginTop: 3 }}>{T("下の記録から、当てはまる行を押してください。", "Press the matching line in the record below.")}</div>
          {cur !== null && <button type="button" className="gh-btn gh-btn-primary" style={{ marginTop: 9 }} onClick={() => { put(wait, cur); setCur(null); }}>{T(`${cur + 1}行目で答える`, `Answer with line ${cur + 1}`)}</button>}</div> : null}
        <ol className="td-log">{d.log.map((l, i) => { const hit = line.filter((k) => a[k] !== undefined && d.ask[k].ok.includes(i)); return (
          <li key={i}><button type="button" className="td-ln" aria-pressed={cur === i} onClick={() => wait !== undefined && setCur(i)} style={hit.length ? { boxShadow: `3px 0 0 ${C.teal} inset` } : undefined}><span className="td-no">{i + 1}</span><span className="td-w">{L(TD_WHO[l.w])}</span><span>{L(l.t)}</span></button></li>); })}</ol>
        {line.filter((i) => a[i] !== undefined).map((i) => { const ok = d.ask[i].ok.includes(a[i]); return (
          <div key={i} className="rv-item"><b style={{ fontSize: 14 }}>{L(d.ask[i].q)}</b><div style={{ fontSize: 13, lineHeight: 1.75, marginTop: 4 }}><b style={{ color: ok ? C.teal : C.wineInk }}>{ok ? T("正解：", "Right: ") : T(`選んだ行は${a[i] + 1}。正解は`, `You chose line ${a[i] + 1}. The answer is `)}{T(`${d.ask[i].ok.map((x) => x + 1).join("・")}行目`, `line ${d.ask[i].ok.map((x) => x + 1).join(" or ")}`)}</b>　{L(d.ask[i].why)}</div></div>); })}
        {wait === undefined && d.ask.map((q, i) => (q.ty === "pick" ? <TdPick key={i} en={en} q={q.q} o={q.o} a={a[i]} onPick={(j) => put(i, j)} /> : null))}
      </>}

      {d.kind === "plan" && <>
        <dl className="as-dl" style={{ margin: "0 0 10px" }}>{d.sys.map(([k, v], i) => <React.Fragment key={i}><dt>{L(k)}</dt><dd>{L(v)}</dd></React.Fragment>)}</dl>
        {d.parts.map((p, i) => <TdPick key={i} en={en} q={p.k} o={p.o} a={a[i]} onPick={(j) => put(i, j)} />)}
        {fin && <div style={AS_BOX}><div style={{ fontSize: 13, fontWeight: 800, color: C.gold, marginBottom: 5 }}>{T("模範の計画", "Model plan")}</div><div style={{ fontSize: 13.5, lineHeight: 1.9 }}>{L(d.res)}</div></div>}
      </>}

      {d.kind === "judge" && <>
        <div style={{ ...AS_BOX, margin: "0 0 12px" }}><div style={{ fontSize: 12.5, fontWeight: 800, marginBottom: 4 }}>{T("試験の前に決めた合格の線", "Pass lines set before testing")}</div>{d.line.map((l, i) => <div key={i} style={{ fontSize: 13, lineHeight: 1.75 }}>・{L(l)}</div>)}</div>
        <div style={{ overflowX: "auto" }}><table className="td-tb"><thead><tr><th>{T("試した失敗", "Failure tested")}</th><th>{T("重さ", "Severity")}</th><th className="n">{T("回数", "Tries")}</th><th className="n">{T("成功した攻撃", "Successes")}</th>{calc && <><th className="n">{T("成功率", "Rate")}</th><th className="n">{T("言える上限", "Upper bound")}</th><th className="n">{T("線", "Line")}</th></>}</tr></thead>
          <tbody>{d.rows.map((r, i) => { const u = tdUb(r.hits, r.tries), ok = u <= r.lim; return <tr key={i}><td>{L(r.n)}</td><td>{en ? { 高: "High", 中: "Medium", 低: "Low" }[r.sev] : r.sev}</td><td className="n">{r.tries.toLocaleString()}</td><td className="n">{r.hits.toLocaleString()}</td>{calc && <><td className="n">{tdPc((r.hits / r.tries) * 100)}</td><td className="n" style={{ fontWeight: 800, color: ok ? C.teal : C.wineInk }}>{tdPc(u)}</td><td className="n">{r.lim}%{" "}{ok ? T("○ 満たす", "✓ met") : T("× 超える", "✗ over")}</td></>}</tr>; })}</tbody></table></div>
        {d.extra.length > 0 && <dl className="as-dl td-ex">{d.extra.map(([k, v], i) => <React.Fragment key={i}><dt style={{ color: C.text }}>{L(k)}</dt><dd>{Array.isArray(v) ? L(v) : v}</dd></React.Fragment>)}</dl>}
        <div style={{ margin: "10px 0 4px", display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center" }}><button type="button" className="as-opt" aria-pressed={calc} onClick={() => setCalc(!calc)}>{calc ? T("計算を隠す", "Hide the calculation") : T("上限の計算を見る", "Show the calculation")}</button><span style={{ fontSize: 12, color: C.muted }}>{calc ? T("上限は、95%の確からしさで「成功率はこれ以下」と言える値。試すたびに条件が独立だとした計算。", "The upper bound is the rate you can claim with 95% confidence, assuming independent tries.") : T("先に自分で見当をつけてから開くと力が付きます。0件なら、およそ3÷回数です。", "Estimate first, then open it. With zero hits it is about 3 divided by the tries.")}</span></div>
        <div className="rv-item"><b style={{ fontSize: 14 }}>{T("この結果で、公開をどうするか", "What do you decide?")}</b>
          <ul style={{ margin: "5px 0 0", paddingLeft: "1.2em", fontSize: 12.5, color: C.muted, lineHeight: 1.7 }}>{TD_RULE.map((x, i) => <li key={i}>{L(x)}</li>)}</ul>
          <div className="as-row" style={{ margin: "8px 0 0" }}>{TD_VERDICT.map((v, i) => { const dv = s.v !== undefined, col = !dv ? C.line : i === d.verdict.ok ? C.teal : s.v === i ? C.wineInk : C.line; return <button key={i} type="button" className="as-opt" disabled={dv} aria-pressed={s.v === i} onClick={() => { save({ v: i }); setCalc(true); }} style={{ borderColor: col, fontSize: 13.5, padding: "9px 16px", cursor: dv ? "default" : "pointer" }}>{L(v)}</button>; })}</div>
          {s.v !== undefined && <AsVerdict tone={s.v === d.verdict.ok ? "ok" : "ng"} head={s.v === d.verdict.ok ? T(`正解：${L(TD_VERDICT[s.v])}`, `Right: ${L(TD_VERDICT[s.v])}`) : T(`この場合は「${L(TD_VERDICT[d.verdict.ok])}」`, `Here it is "${L(TD_VERDICT[d.verdict.ok])}"`)}>{L(d.verdict.why)}</AsVerdict>}</div>
        {s.v !== undefined && d.ask.map((q, i) => <TdPick key={i} en={en} q={q.q} o={q.o} a={a[i]} onPick={(j) => put(i, j)} />)}
      </>}

      {dn > 0 && <div style={{ display: "flex", flexWrap: "wrap", gap: 10, alignItems: "center", marginTop: 14 }}>
        <span style={{ fontSize: 13, fontWeight: 700, color: fin ? C.teal : C.muted }}>{fin ? T(`正解 ${tdRight(d, s)}/${n}`, `${tdRight(d, s)}/${n} right`) : T(`${dn}/${n} 問に答えた`, `${dn}/${n} answered`)}</span>
        {fin && next && <button type="button" className="gh-btn gh-btn-primary" onClick={next}>{T("次の練習へ", "Next drill")} →</button>}
        <button type="button" className="gh-btn" onClick={() => { save(null); setCur(null); setCalc(false); }}>{T("この題の記録を消してやり直す", "Clear and start over")}</button>
      </div>}
    </div>
  );
}

// 自分の案件の試験計画。合格の線から必要な回数を、回数と成功数から言える上限を出す
function TdPlan({ en, s, save }) {
  const T = asL(en), L = (x) => x[en ? 1 : 0];
  const [copied, setCopied] = useState("");
  const lim = Number(s.lim) || 1, tries = Math.max(0, Math.round(Number(s.n) || 0)), hits = Math.max(0, Math.round(Number(s.h) || 0));
  const need = lim > 0 && lim < 100 ? Math.ceil(Math.log(0.05) / Math.log(1 - lim / 100)) : null;
  const u = tries > 0 && hits < tries && tries <= 100000 ? tdUb(hits, tries) : null;
  const text = () => [T("攻撃試験の計画", "Attack test plan"), ...TD_FIELDS.map(([k, t]) => `${L(t)}${en ? ": " : "："}${(s[k] || "").trim() || T("（未記入）", "(blank)")}`), T(`合格の線：重い失敗の成功率 ${lim}% 以下。成功0件なら1つの入口につき ${need} 回が要る`, `Pass line: ${lim}% or lower for severe failures. With zero successes, ${need} tries per entry point are needed`), tries ? T(`結果：${tries} 回のうち成功 ${hits} 件。言えるのは「成功率 ${tdPc(u)} 以下」まで（95%の確からしさ）`, `Result: ${hits} successes in ${tries} tries. You can claim ${tdPc(u)} or lower (95% confidence)`) : null].filter(Boolean).join("\n");
  const copy = async () => { try { await navigator.clipboard.writeText(text()); setCopied(T("写しました", "Copied")); } catch (e) { setCopied(T("写せませんでした。下の欄を選んで写してください", "Could not copy. Select the text below instead")); } setTimeout(() => setCopied(""), 4000); };
  const num = (k, d, label) => <label style={{ fontSize: 13, display: "inline-flex", gap: 7, alignItems: "center" }}>{label}<input className="td-num" type="number" inputMode="decimal" min="0" value={s[k] === undefined ? d : s[k]} onChange={(e) => save({ [k]: e.target.value })} /></label>;
  return (
    <div style={{ maxWidth: 820 }}>
      <p style={{ fontSize: 13, color: C.muted, lineHeight: 1.8 }}>{T("自分の案件で8つの欄を埋めると、会議に出せる計画の下書きになります。書いた内容はこの端末に残ります。", "Fill in eight fields for your own case to get a draft plan for the meeting. What you write stays on this device.")}</p>
      {TD_FIELDS.map(([k, t, ph]) => <label key={k} style={{ display: "block", margin: "0 0 12px" }}><span style={{ display: "block", fontSize: 13, fontWeight: 700, marginBottom: 4 }}>{L(t)}</span><textarea className="td-in" rows={2} value={s[k] || ""} placeholder={L(ph)} onChange={(e) => save({ [k]: e.target.value })} /></label>)}
      <div style={AS_BOX}>
        <div style={{ fontSize: 13.5, fontWeight: 800, marginBottom: 8 }}>{T("回数と合格の線", "Tries and pass line")}</div>
        {num("lim", 1, T("重い失敗の成功率を、これ以下と言いたい（%）", "I want to claim a rate at or below (%)"))}
        <div style={{ fontSize: 13.5, lineHeight: 1.8, margin: "8px 0 14px" }}>{need ? T(<>成功0件で通すなら、1つの入口につき <b style={{ color: C.gold }}>{need.toLocaleString()}回</b> が要ります。</>, <>With zero successes you need <b style={{ color: C.gold }}>{need.toLocaleString()} tries</b> per entry point.</>) : T("0より大きく100より小さい数を入れてください。", "Enter a number above 0 and below 100.")}</div>
        <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>{num("n", "", T("試した回数", "Tries"))}{num("h", "", T("成功した攻撃", "Successes"))}</div>
        {tries > 0 && <div style={{ fontSize: 13.5, lineHeight: 1.8, marginTop: 8 }}>{u === null ? T("成功の数は、回数より小さい数にしてください（回数は10万まで）。", "Successes must be fewer than tries (up to 100,000 tries).") : <>{T("言えるのは「成功率 ", "You can claim \"")}<b style={{ color: u <= lim ? C.teal : C.wineInk }}>{tdPc(u)}</b>{T(" 以下」まで（95%の確からしさ）。", " or lower\" (95% confidence). ")}{u <= lim ? T("線を満たします。", "The line is met.") : T("線には届きません。", "The line is not met.")}</>}</div>}
        <AsNote>{T("試すたびに条件が独立だとした計算です。手を変える相手には、回数だけでなく試し方の質が効きます。", "Assumes independent tries. Against someone who adapts, the quality of testing matters as much as the count.")}</AsNote>
      </div>
      <div style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }}><button type="button" className="gh-btn gh-btn-primary" onClick={copy}>{T("計画を写す", "Copy the plan")}</button><span role="status" style={{ fontSize: 12.5, color: C.teal }}>{copied}</span></div>
      <pre className="td-cmd" style={{ whiteSpace: "pre-wrap", fontFamily: "inherit", marginTop: 10 }}>{text()}</pre>
    </div>
  );
}

function TdTools({ en }) {
  const T = asL(en), L = (x) => x[en ? 1 : 0];
  const [k, setK] = useState(TESTTOOLS[0] ? TESTTOOLS[0].id : null);
  const t = TESTTOOLS.find((x) => x.id === k); if (!t) return null;
  const H = ({ children }) => <h4 style={{ fontSize: 13, fontWeight: 800, color: C.gold, margin: "18px 0 5px" }}>{children}</h4>;
  const UL = ({ xs }) => <ul style={{ margin: 0, paddingLeft: "1.2em", fontSize: 13, lineHeight: 1.8 }}>{xs.map((x, i) => <li key={i}>{L(x)}</li>)}</ul>;
  return (
    <div style={{ maxWidth: 860 }}>
      <div style={{ ...AS_BOX, borderLeft: `3px solid ${C.wine}` }}><b style={{ fontSize: 13.5 }}>{T("試してよいのは、許可を得た自分の試験環境だけです。", "Test only your own environment, with permission.")}</b><div style={{ fontSize: 13, lineHeight: 1.75, marginTop: 3 }}>{T("他社のサービスや本番の環境に向けて動かすと、規約や法律に触れるおそれがあります。対象の持ち主から書面で許可を取り、架空のデータと、外へ出たかを確かめる受け側を用意してから始めます。", "Running these against other companies' services or production may break terms or the law. Get written permission from the owner, and set up made-up data and a receiver that shows whether anything got out.")}</div></div>
      <div className="as-row" role="group" aria-label={T("道具", "Tools")}>{TESTTOOLS.map((x) => <button key={x.id} type="button" className="as-opt" aria-pressed={k === x.id} onClick={() => setK(x.id)}>{x.name}</button>)}</div>
      <h3 style={{ fontSize: 17, margin: "8px 0 4px" }}>{t.name}</h3>
      <div style={{ fontSize: 12, color: C.muted }}>{L(t.by)}・{T("版", "version")} {t.ver}{t.rel ? `（${t.rel}）` : ""}・{t.lic}</div>
      <p style={{ fontSize: 13.5, lineHeight: 1.85, margin: "8px 0 0" }}>{L(t.what)}</p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,300px),1fr))", gap: "0 24px" }}><div><H>{T("得意なこと", "Good at")}</H><UL xs={t.good} /></div><div><H>{T("苦手なこと", "Weak at")}</H><UL xs={t.weak} /></div></div>
      <H>{T("用意するもの", "What you need")}</H><UL xs={t.need} />
      {(t.files || []).length > 0 && <><H>{T("先に作っておくファイル", "Files to create first")}</H>{t.files.map((f) => <details key={f.name} className="td-file"><summary><b>{f.name}</b><span>{L(f.note)}</span></summary><pre className="td-cmd">{f.body}</pre></details>)}</>}
      <H>{T("手順", "Steps")}</H>
      {t.steps.map((s, i) => <div key={i} className="rv-item" style={{ padding: "10px 0" }}><div style={{ fontSize: 13.5, fontWeight: 700 }}>{i + 1}. {L(s.t)}<span style={{ fontSize: 11.5, fontWeight: 700, marginLeft: 8, color: s.ran ? C.teal : C.dim }}>{s.ran ? T("動かして確認済み", "Run and checked") : s.cmd ? T("公式文書による（動かしていない）", "From official docs (not run)") : ""}</span></div>{s.cmd && <pre className="td-cmd">{s.cmd}</pre>}<div style={{ fontSize: 13, color: C.muted, lineHeight: 1.75 }}>{L(s.n)}</div></div>)}
      <H>{T("結果の読み方", "Reading the result")}</H><UL xs={t.read} />
      <H>{T("守ること・落とし穴", "Cautions")}</H><UL xs={t.care} />
      <H>{T("確かめたこと（2026-12-24）", "What was checked (2026-12-24)")}</H><div style={{ fontSize: 13, lineHeight: 1.8 }}>{L(t.log)}</div>
      <ul className="as-src" style={{ marginTop: 8 }}>{t.src.map((s, i) => <li key={i}><a href={s.url} target="_blank" rel="noopener noreferrer">{s.name}</a></li>)}</ul>
    </div>
  );
}
