// @@nova-part 20-techhub/219-BREAKDOWN.jsx
// ============ ガバナンス道場：インシデント事例 › 毎月の分解（月に1件、流れ・止められた場所・自社への問いに分ける） ============
// 分解は data/agentsec/breakdowns.json が正本。python3 -I data/agentsec/build_breakdowns.py が検査して 219-BREAKDOWN_DATA.jsx を書く（そちらは手で直さない）。
// 事実と出典は GOVDOJO_INCIDENTS のものをそのまま出す。月に1件足す手順は .claude/skills/monthly-source-refresh と docs/govdojo-incidents-refresh.md。
const GB_KEY = "incbreak_v1";
const GB_CSS = `.gb-flow{list-style:none;margin:0;padding:0}.gb-flow li{display:grid;grid-template-columns:30px minmax(0,1fr);gap:10px;position:relative;padding-bottom:12px}
.gb-flow li:not(:last-child)::before{content:"";position:absolute;left:14px;top:30px;bottom:0;width:2px;background:${C.line}}
.gb-n{width:30px;height:30px;border-radius:50%;display:grid;place-items:center;font-size:13px;font-weight:800;border:1.5px solid ${C.line};background:${C.surface};color:${C.muted}}
.gb-s{width:100%;box-sizing:border-box;text-align:left;background:${C.surface};border:1px solid ${C.line};border-radius:10px;color:${C.text};font-family:inherit;font-size:13.5px;line-height:1.7;padding:7px 12px}
button.gb-s{cursor:pointer}button.gb-s:hover{border-color:${C.gold}}`;

function GovIncHub({ en, focus, go, v0, m0 }) {
  const T = asL(en);
  const [view, setView] = useState(v0 === "break" || GOVBREAK.some((b) => b.m === m0) ? "break" : "list");
  const [foc, setFoc] = useState(focus);
  useEffect(() => { if (focus && focus.id) { setFoc(focus); setView("list"); } }, [focus && focus.n]);
  return (
    <div>
      <div className="as-row" role="group" aria-label={T("事例の見方", "Views")} style={{ margin: "0 0 12px" }}>{[["list", T(`事例の一覧（${GOVDOJO_INCIDENTS.length}件）`, `All cases (${GOVDOJO_INCIDENTS.length})`)], ["break", T(`毎月の分解（${GOVBREAK.length}件）`, `Monthly breakdown (${GOVBREAK.length})`)]].map(([k, t]) => <button key={k} type="button" className="as-opt" aria-pressed={view === k} onClick={() => setView(k)}>{t}</button>)}</div>
      {view === "list" ? <GovIncidents en={en} focus={foc} /> : <GovBreakdown en={en} m0={m0} go={go} onCase={(id) => { setFoc({ id, n: Date.now() }); setView("list"); }} />}
    </div>
  );
}

function GovBreakdown({ en, m0, go, onCase }) {
  const T = asL(en), L = (x) => x[en ? 1 : 0];
  const list = useMemo(() => [...GOVBREAK].reverse(), []);
  const [m, setM] = useState(list.some((b) => b.m === m0) ? m0 : list[0].m);
  const [st, setSt] = useState({});
  useEffect(() => { let live = true; (async () => { try { const r = await window.storage.get(GB_KEY); const v = r && r.value ? JSON.parse(r.value) : null; if (live && v) setSt((p) => ({ ...v, ...p })); } catch (e) {} })(); return () => { live = false; }; }, []);
  const b = list.find((x) => x.m === m), x = GOVINC_BY_ID[b.inc], s = st[b.inc] || {};
  const save = (patch) => setSt((p) => { const n = { ...p, [b.inc]: patch === null ? undefined : { ...(p[b.inc] || {}), ...patch } }; try { window.storage.set(GB_KEY, JSON.stringify(n)); } catch (e) {} return n; });
  const mo = (k) => { const [y, z] = k.split("-"); return en ? `${["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][Number(z) - 1]} ${y}` : `${y}年${Number(z)}月`; };
  const seen = s.pick !== undefined, d = seen ? s.pick - b.best : 0;
  return (
    <div style={{ maxWidth: 880 }}>
      <style>{RV_CSS + TD_CSS + GB_CSS}</style>
      <p style={{ fontSize: 13, color: C.muted, lineHeight: 1.8, margin: "0 0 10px" }}>{T("毎月1件、その月の事故を選んで分解します。どこで止められたかを先に自分で選び、最後に自社への問いに答えてください。", "One incident a month. First choose where it could have been stopped, then answer the questions for your own company.")}</p>
      <div className="as-row" role="group" aria-label={T("月", "Month")}>{list.map((y) => <button key={y.m} type="button" className="as-opt" aria-pressed={y.m === m} onClick={() => setM(y.m)}>{mo(y.m)}{st[y.inc] && st[y.inc].pick !== undefined ? T("・解いた", ", done") : ""}</button>)}</div>
      <div style={{ fontSize: 12, color: C.muted, marginTop: 14 }}>{L(x.org)}・{x.date}</div>
      <h4 style={{ fontSize: 18, margin: "2px 0 8px", lineHeight: 1.45, color: C.text }}>{L(x.t)}</h4>
      <p style={{ fontSize: 13.5, lineHeight: 1.85, margin: "0 0 6px" }}>{L(x.what)}</p>
      <p style={{ fontSize: 12.5, lineHeight: 1.75, color: C.muted, margin: "0 0 14px" }}>{T("選んだ理由：", "Why this one: ")}{L(b.why)}</p>

      <h5 style={{ fontSize: 14, fontWeight: 800, color: C.gold, margin: "0 0 3px" }}>{T("1　流れと、止められた場所", "1. The flow, and where it could have stopped")}</h5>
      <div style={{ fontSize: 13, color: C.muted, lineHeight: 1.75, marginBottom: 10 }}>{seen ? L(d === 0 ? ["最も早く、安く止められた段を選べました。", "You picked the earliest and cheapest place to stop it."] : d > 0 ? ["もっと早い段で止められました。", "It could have been stopped earlier."] : ["その段より、後の段のほうが確実に、安く止められました。", "A later step was the surer and cheaper place."]) : T("最も早く、安く止められたのはどの段ですか。段を押してください。", "Where could it have been stopped earliest and cheapest? Press a step.")}</div>
      <ol className="gb-flow">{b.flow.map((f, i) => { const best = seen && i === b.best, mine = seen && i === s.pick; return (
        <li key={i}><span className="gb-n" style={best ? { background: C.teal, borderColor: C.teal, color: C.bg } : mine ? { borderColor: C.gold, color: C.gold } : undefined}>{i + 1}</span>
          {!seen ? <button type="button" className="gb-s" onClick={() => save({ pick: i })}>{L(f.s)}</button> : <div className="gb-s" style={best ? { borderColor: C.teal } : mine ? { borderColor: C.gold } : undefined}>
            <b>{L(f.s)}</b>{(best || mine) && <span style={{ fontSize: 11.5, fontWeight: 800, marginLeft: 8, color: best ? C.teal : C.gold }}>{best ? T("最も早く止められた段", "Best place to stop") : T("選んだ段", "Your pick")}</span>}
            <div style={{ fontSize: 13, lineHeight: 1.75, marginTop: 2, color: f.can ? C.text : C.muted }}>{f.can ? T("止めるなら：", "To stop it: ") : T("ここでは止めにくい：", "Hard to stop here: ")}{L(f.stop)} <button type="button" onClick={() => go("agent", { p: f.p })} style={{ background: "none", border: "none", color: C.teal, cursor: "pointer", padding: 0, fontSize: 12.5, fontFamily: "inherit" }}>{T(`考え方 ${f.p}`, `Principle ${f.p}`)} →</button></div>
          </div>}</li>); })}</ol>
      {seen && <AsVerdict tone="ok" head={T(`${b.best + 1}段目で止めるのが、最も早く安い`, `Step ${b.best + 1} was the earliest and cheapest place`)}>{L(b.bestWhy)}</AsVerdict>}

      {seen && <><h5 style={{ fontSize: 14, fontWeight: 800, color: C.gold, margin: "22px 0 3px" }}>{T("2　自社への問い", "2. Questions for your own company")}</h5>
        <div style={{ fontSize: 13, color: C.muted, lineHeight: 1.75 }}>{T("自社か顧客を1つ思い浮かべて答えます。書いた内容はこの端末に残ります。", "Think of your own company or a client. What you write stays on this device.")}</div>
        {b.ask.map((a, i) => { const v = (s.a || {})[i] || ""; return <div key={i} className="rv-item"><div style={{ fontSize: 14, fontWeight: 700, lineHeight: 1.65, marginBottom: 6 }}>{L(a.q)}</div><textarea className="td-in" rows={2} value={v} aria-label={L(a.q)} onChange={(e) => save({ a: { ...(s.a || {}), [i]: e.target.value } })} /><details style={{ fontSize: 13, lineHeight: 1.75, marginTop: 4 }}><summary style={{ cursor: "pointer", color: C.muted }}>{T("良い答えの条件を見る", "What a good answer has")}</summary>{L(a.ok)}</details></div>; })}
        <h5 style={{ fontSize: 14, fontWeight: 800, color: C.gold, margin: "20px 0 4px" }}>{T("3　来週までにできること", "3. What you can do by next week")}</h5>
        {b.act.map((a, i) => <label key={i} style={{ display: "flex", gap: 9, alignItems: "baseline", fontSize: 13.5, lineHeight: 1.8, cursor: "pointer" }}><input type="checkbox" checked={!!(s.act || {})[i]} onChange={(e) => save({ act: { ...(s.act || {}), [i]: e.target.checked ? 1 : 0 } })} /><span>{L(a)}</span></label>)}</>}

      <div style={{ borderTop: `1px solid ${C.line}`, marginTop: 18, paddingTop: 10 }}>
        <div className="wk-lb" style={{ fontSize: 12, fontWeight: 800, color: C.muted }}>{T("出典", "Sources")}</div>
        <ul className="as-src">{x.src.map((z, i) => <li key={i}><a href={z.url} target="_blank" rel="noopener noreferrer">{z.title}</a></li>)}</ul>
        <AsNote>{T("流れは公表された事実、止め方と問いはそこから一般化したこの道場の教訓です。", "The flow is taken from published facts; the stops and questions are this dojo's general lessons.")}</AsNote>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 9, marginTop: 8 }}><button type="button" className="gh-btn" onClick={() => onCase(b.inc)}>{T("要因と対策を事例で読む", "Read causes and countermeasures")}</button>{seen && <button type="button" className="gh-btn" onClick={() => save(null)}>{T("この月の記録を消してやり直す", "Clear and start over")}</button>}</div>
      </div>
    </div>
  );
}
