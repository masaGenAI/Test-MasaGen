// ============ コンサルタントの地図・スキル体系・自己診断（2026-12 取り込み） ============
// 原稿：data/consulting/taxonomy.json（コンサルタント分類とスキル体系）。部品は data/consulting/emit.py で作る。部品を手で直さない。
// 中身は日本語だけ（英語の表示では見出しだけ英語にする）。企業・数値の例はすべて架空。

const CC_SKILL_QUIZ = { T01: 0, T05: 1, T11: 2, T02: 4, T03: 7, T04: 8, X04: 6, X05: 6 }; // スキル → 応用クイズの分野
const CC_KEY = "consulting_career_v1";
const ccTypeIdx = (id) => CC.types.findIndex((t) => t[0] === id);
const ccSkill = (id) => CC.skills.find((s) => s.id === id);
const ccGroupCol = { A: C.blue, B: C.teal, C: C.violet, D: C.amber, E: C.gold, F: C.green, G: C.crimson };
const ccAiCol = { UP: C.green, CO: C.blue, RE: C.crimson, NO: C.sub };

function CcEnNote({ lang }) {
  if (lang !== "en") return null;
  return <div style={{ fontSize: 12, color: C.sub, background: "#fff", border: `1px dashed ${C.line}`, borderRadius: 8, padding: "6px 10px", marginBottom: 12 }}>The content of this section is in Japanese only.</div>;
}
const ccH = (t) => <div style={{ fontSize: 12, fontWeight: 800, color: C.sub, letterSpacing: 0.5, margin: "14px 0 6px" }}>{t}</div>;
const ccPill = (txt, col) => <span style={{ display: "inline-block", fontSize: 11, fontWeight: 700, color: col || C.sub, border: `1px solid ${col || C.line}`, borderRadius: 10, padding: "1px 8px", marginRight: 5, marginBottom: 3 }}>{txt}</span>;

// ---------- 手本の文書を描く（表・流れ・ツリー・会話・メール・数式・棒・スライド） ----------
function CcBlocks({ blocks }) {
  return <div>{(blocks || []).map((b, i) => <CcBlock key={i} b={b} />)}</div>;
}
function CcBlock({ b }) {
  const k = b[0], v = b[1];
  const pre = { whiteSpace: "pre-wrap", fontSize: 12.5, lineHeight: 1.7, margin: "6px 0" };
  if (k === "p") return <p style={{ fontSize: 13, lineHeight: 1.75, margin: "6px 0" }}>{v}</p>;
  if (k === "note") return <div style={{ fontSize: 12.5, lineHeight: 1.7, background: "#FFF8E6", borderLeft: `3px solid ${C.gold}`, padding: "6px 10px", margin: "6px 0" }}>{v}</div>;
  if (k === "list") return <ul style={{ margin: "6px 0", paddingLeft: 20 }}>{v.map((x, i) => <li key={i} style={{ fontSize: 13, lineHeight: 1.7 }}>{x}</li>)}</ul>;
  if (k === "flow") return <div style={{ display: "flex", flexWrap: "wrap", gap: 4, alignItems: "center", margin: "6px 0" }}>{v.map((x, i) => <React.Fragment key={i}>{i ? <span style={{ color: C.sub }}>→</span> : null}<span style={{ fontSize: 12, background: "#EEF2FF", borderRadius: 6, padding: "3px 8px" }}>{x}</span></React.Fragment>)}</div>;
  if (k === "tree" || k === "mail") return <div style={{ ...pre, background: k === "mail" ? "#F8FAFC" : "#fff", border: `1px solid ${C.line}`, borderRadius: 8, padding: "8px 11px" }}>{v}</div>;
  if (k === "code") return <pre style={{ ...pre, fontFamily: "ui-monospace, Menlo, Consolas, monospace", fontSize: 11.5, background: "#0F1B2D", color: "#E3E7EE", borderRadius: 8, padding: "9px 11px", overflowX: "auto" }}>{v}</pre>;
  if (k === "talk") return <div style={{ margin: "6px 0" }}>{v.map(([who, s], i) => <div key={i} style={{ fontSize: 12.5, lineHeight: 1.65, marginBottom: 3 }}><b style={{ color: C.inkSoft }}>{who}：</b>{s}</div>)}</div>;
  if (k === "table") return (
    <div style={{ overflowX: "auto", margin: "6px 0" }}>
      <table style={{ borderCollapse: "collapse", fontSize: 12, width: "100%", minWidth: 420 }}>
        <thead><tr>{v[0].map((h, i) => <th key={i} style={{ textAlign: "left", background: "#F1F4F9", border: `1px solid ${C.line}`, padding: "5px 7px", fontWeight: 700 }}>{h}</th>)}</tr></thead>
        <tbody>{v.slice(1).map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j} style={{ border: `1px solid ${C.line}`, padding: "5px 7px", verticalAlign: "top", lineHeight: 1.6 }}>{c}</td>)}</tr>)}</tbody>
      </table>
    </div>
  );
  if (k === "bars") {
    const mx = Math.max(...v.map((r) => Number(r[1]) || 0), 1);
    return <div style={{ margin: "6px 0" }}>{v.map(([l, n, note], i) => (
      <div key={i} style={{ display: "grid", gridTemplateColumns: "minmax(0,150px) minmax(0,1fr) minmax(0,120px)", gap: 8, alignItems: "center", fontSize: 12, marginBottom: 3 }}>
        <span>{l}</span><span style={{ background: "#EEF2F7", borderRadius: 4, height: 10 }}><span style={{ display: "block", height: 10, width: `${(Number(n) || 0) / mx * 100}%`, background: C.blue, borderRadius: 4 }} /></span><span style={{ color: C.sub }}>{Number(n).toLocaleString()}{b[2] || ""}　{note}</span>
      </div>))}</div>;
  }
  if (k === "slide") return (
    <div style={{ border: `1px solid ${C.line}`, borderTop: `4px solid ${C.ink}`, borderRadius: 8, padding: "10px 12px", margin: "8px 0", background: "#fff" }}>
      <div style={{ fontFamily: serif, fontSize: 14.5, fontWeight: 700, marginBottom: 6 }}>{v}</div>
      <CcBlocks blocks={b[2]} />
      {b[3] ? <div style={{ fontSize: 11, color: C.sub, marginTop: 6 }}>{b[3]}</div> : null}
    </div>
  );
  if (k === "kpi") return <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,170px),1fr))", gap: 8, margin: "6px 0" }}>{v.map((x, i) => <div key={i} style={{ background: "#F6F8FC", borderRadius: 8, padding: "8px 10px" }}><div style={{ fontSize: 17, fontWeight: 800, color: C.ink }}>{x[0]}</div><div style={{ fontSize: 11.5, color: C.sub }}>{x[1]}</div>{x[2] ? <div style={{ fontSize: 11.5, marginTop: 2 }}>{x[2]}</div> : null}</div>)}</div>;
  if (k === "column" || k === "waterfall") return <CcBarChart items={v} unit={b[2] || ""} hl={k === "column" ? b[3] : -1} wf={k === "waterfall"} />;
  if (k === "matrix") {
    const cells = b[3] || [], hl = b[4];
    const cell = (i) => cells[i] ? <div style={{ background: i === hl ? "#FFF4D6" : "#F6F8FC", border: `1px solid ${i === hl ? C.gold : C.line}`, borderRadius: 8, padding: "7px 9px", fontSize: 12, lineHeight: 1.6 }}><b style={{ display: "block", marginBottom: 2 }}>{cells[i][0]}</b>{cells[i][1]}</div> : <div />;
    return (
      <div style={{ margin: "8px 0" }}>
        <div style={{ fontSize: 11.5, color: C.sub, marginBottom: 4 }}>↑ 縦：{b[2][0]}（上段＝{b[2][2]}、下段＝{b[2][1]}）</div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(2,minmax(0,1fr))", gap: 6 }}>{cell(0)}{cell(1)}{cell(2)}{cell(3)}</div>
        <div style={{ fontSize: 11.5, color: C.sub, marginTop: 4, textAlign: "right" }}>横：{b[1][0]}（左＝{b[1][1]}、右＝{b[1][2]}） →</div>
      </div>
    );
  }
  if (k === "gantt") {
    const n = b[2] || 12, ms = b[4] || [];
    const grid = { display: "grid", gridTemplateColumns: `minmax(130px,210px) repeat(${n},minmax(14px,1fr))`, alignItems: "center", columnGap: 1 };
    return (
      <div style={{ overflowX: "auto", margin: "8px 0" }}>
        <div style={{ minWidth: 380 }}>
          <div style={{ ...grid, fontSize: 10.5, color: C.sub, marginBottom: 3 }}><span style={{ textAlign: "right", paddingRight: 8 }}>{b[3]}</span>{Array.from({ length: n }, (_, i) => <span key={i} style={{ textAlign: "center" }}>{i + 1}</span>)}</div>
          {v.map(([t, s, e, o], i) => (
            <div key={i} style={{ ...grid, borderTop: `1px solid ${C.line}`, padding: "3px 0" }}>
              <span style={{ fontSize: 11.5, lineHeight: 1.45, paddingRight: 8 }}>{t}<span style={{ display: "block", fontSize: 10.5, color: C.sub }}>{o}</span></span>
              <span style={{ gridColumn: `${s + 1} / ${e + 2}`, height: 12, background: C.blue, borderRadius: 3, opacity: 0.85 }} />
            </div>
          ))}
          {ms.length ? <div style={{ borderTop: `1px solid ${C.line}`, paddingTop: 5, fontSize: 11.5, lineHeight: 1.6 }}><b>節目：</b>{ms.slice().sort((x, y) => x[0] - y[0]).map((m, i) => <span key={i} style={{ marginRight: 10 }}>◆{m[0]}　{m[1]}</span>)}</div> : null}
        </div>
      </div>
    );
  }
  return <div style={{ ...pre, color: C.sub }}>{typeof v === "string" ? v : JSON.stringify(v)}</div>;
}

// 縦棒と滝グラフを横棒で描く（狭い画面でも読める）。滝グラフ：start/end は0からの棒、up/down は前の累計から浮かせた棒
function CcBarChart({ items, unit, hl, wf }) {
  let run = 0;
  const rows = items.map(([l, val, t]) => {
    const n = Number(val) || 0;
    if (!wf) return { l, n, a: Math.min(0, n), z: Math.max(0, n), note: t, col: C.blue };
    if (t === "start" || t === "end") { run = n; return { l, n, a: Math.min(0, n), z: Math.max(0, n), col: C.ink }; }
    const a0 = run; run = t === "down" ? run - n : run + n;
    return { l, n: t === "down" ? -n : n, a: Math.min(a0, run), z: Math.max(a0, run), col: t === "down" ? C.crimson : C.green };
  });
  const lo = Math.min(0, ...rows.map((r) => r.a)), hi = Math.max(...rows.map((r) => r.z), 1), span = hi - lo || 1;
  const fmt = (x) => Number(x).toLocaleString("ja-JP", { maximumFractionDigits: 2 });
  return (
    <div style={{ margin: "8px 0" }}>
      {rows.map((r, i) => (
        <div key={i} style={{ display: "grid", gridTemplateColumns: "minmax(0,38%) minmax(0,1fr) auto", gap: 8, alignItems: "center", fontSize: 12, marginBottom: 4 }}>
          <span style={{ lineHeight: 1.4, fontWeight: i === hl ? 800 : 400 }}>{r.l}</span>
          <span style={{ position: "relative", height: 12, background: "#EEF2F7", borderRadius: 3 }}>
            <span style={{ position: "absolute", top: 0, bottom: 0, left: `${(r.a - lo) / span * 100}%`, width: `${Math.max(0.8, (r.z - r.a) / span * 100)}%`, background: i === hl ? C.gold : r.col, borderRadius: 3 }} />
          </span>
          <span style={{ whiteSpace: "nowrap", color: C.inkSoft }}><b>{wf && r.col !== C.ink && r.n > 0 ? "+" : ""}{fmt(r.n)}</b>{unit}{r.note ? <span style={{ color: C.sub }}>（{r.note}）</span> : null}</span>
        </div>
      ))}
    </div>
  );
}

// 弱い例 → 筋の良い例（考えた順序・見直しの観点・違い）
function CcSample({ s, lang }) {
  const [open, setOpen] = useState(false);
  if (!s) return null;
  return (
    <div>
      <div style={{ fontSize: 12, color: C.crimson, fontWeight: 800, marginBottom: 3 }}>弱い例</div>
      <div style={{ fontSize: 13, lineHeight: 1.7, background: "#FDF2F2", borderRadius: 8, padding: "8px 11px", marginBottom: 8 }}>{s.weak}</div>
      <button onClick={() => setOpen(!open)} style={{ fontSize: 12.5, fontWeight: 700, color: C.ink, background: "#fff", border: `1.5px solid ${C.ink}`, borderRadius: 8, padding: "6px 12px", cursor: "pointer" }}>
        {open ? "▲ 筋の良い例を閉じる" : "▼ 筋の良い例を見る（先に自分で直してみる）"}
      </button>
      {open ? (
        <div style={{ marginTop: 8 }}>
          <div style={{ fontSize: 12, color: C.green, fontWeight: 800, marginBottom: 3 }}>筋の良い例</div>
          <div style={{ border: `1px solid ${C.line}`, borderRadius: 8, padding: "6px 12px", background: "#fff" }}><CcBlocks blocks={s.top} /></div>
          {s.think && s.think.length ? <>{ccH("考えた順序")}<ol style={{ margin: 0, paddingLeft: 20 }}>{s.think.map((x, i) => <li key={i} style={{ fontSize: 12.5, lineHeight: 1.7 }}>{x}</li>)}</ol></> : null}
          {s.review && s.review.length ? <>{ccH("見直しの観点")}<ul style={{ margin: 0, paddingLeft: 20 }}>{s.review.map((x, i) => <li key={i} style={{ fontSize: 12.5, lineHeight: 1.7 }}>{x}</li>)}</ul></> : null}
          {s.diff ? <>{ccH("何が違うか")}<div style={{ fontSize: 12.5, lineHeight: 1.7 }}>{s.diff}</div></> : null}
        </div>
      ) : null}
    </div>
  );
}


// ---------- 見た目の共通部品（見出し・数字・手順・系統の見出し・カードの反応） ----------
const CC_CSS = `.cc-card{transition:box-shadow .15s ease,transform .15s ease,border-color .15s ease}
.cc-card:hover{box-shadow:0 6px 18px rgba(15,27,45,.10);transform:translateY(-1px)}
.cc-card:focus-visible,.cc-btn:focus-visible{outline:2px solid #2E5BFF;outline-offset:2px}
.cc-btn{transition:background .15s ease,color .15s ease,border-color .15s ease}`;
function CcStyle() { return <style>{CC_CSS}</style>; }
function CcHead({ eyebrow, title, lead, stats, children }) {
  return (
    <div style={{ marginBottom: 18 }}>
      <CcStyle />
      {eyebrow ? <div style={{ fontSize: 11.5, fontWeight: 800, letterSpacing: 1.2, color: C.gold, marginBottom: 4 }}>{eyebrow}</div> : null}
      <h2 style={{ fontFamily: serif, fontSize: 26, lineHeight: 1.35, margin: "0 0 8px", color: C.ink }}>{title}</h2>
      {lead ? <p style={{ fontSize: 14, color: C.sub, lineHeight: 1.85, margin: 0, maxWidth: 760 }}>{lead}</p> : null}
      {stats && stats.length ? (
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 12 }}>
          {stats.map(([n, l], i) => <div key={i} style={{ background: "#fff", border: `1px solid ${C.line}`, borderRadius: 10, padding: "7px 12px", minWidth: 92 }}><div style={{ fontFamily: serif, fontSize: 19, fontWeight: 700, color: C.ink, lineHeight: 1.2 }}>{n}</div><div style={{ fontSize: 11, color: C.sub }}>{l}</div></div>)}
        </div>
      ) : null}
      {children}
    </div>
  );
}
function CcSteps({ steps }) {
  return (
    <ol style={{ listStyle: "none", padding: 0, margin: "12px 0 0", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,180px),1fr))", gap: 8 }}>
      {steps.map((x, i) => <li key={i} style={{ display: "flex", gap: 8, alignItems: "flex-start", background: "#fff", border: `1px solid ${C.line}`, borderRadius: 10, padding: "8px 10px", fontSize: 12.5, lineHeight: 1.6 }}><span style={{ flex: "0 0 auto", width: 20, height: 20, borderRadius: 10, background: C.ink, color: "#fff", fontSize: 11, fontWeight: 800, display: "inline-flex", alignItems: "center", justifyContent: "center" }}>{i + 1}</span><span>{x}</span></li>)}
    </ol>
  );
}
function CcGroupHead({ g, n }) {
  const col = ccGroupCol[g[0]];
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "2px 10px", alignItems: "center", margin: "22px 0 10px", paddingBottom: 6, borderBottom: `1px solid ${C.line}` }}>
      <span style={{ width: 26, height: 26, borderRadius: 7, background: col, color: "#fff", fontWeight: 800, fontSize: 13, display: "inline-flex", alignItems: "center", justifyContent: "center" }}>{g[0]}</span>
      <span style={{ fontSize: 16, fontWeight: 800, color: C.ink }}>{g[1]}</span>
      {n != null ? <span style={{ fontSize: 11.5, color: C.sub, fontWeight: 700 }}>{n}種類</span> : null}
      <span style={{ fontSize: 12.5, color: C.sub, flexBasis: "100%", paddingLeft: 36 }}>{g[2]}</span>
    </div>
  );
}


// ---------- 開閉（折りたたみ）：TechHub と同じ決まり ----------
// ・主な中身は開いたまま、補助の中身は畳む。畳んだときも中身の要約（件数・名前・進み具合）を見出しに出す
// ・開け閉めした状態は端末に覚える（consulting_fold_v1。キーは 画面:節）
// ・畳める節が2つ以上ある画面には「すべて開く／すべて閉じる」を出す（CcFoldBar を置いた所）
const CC_FOLD_KEY = "consulting_fold_v1";
const ccFoldLoad = () => { try { return JSON.parse(localStorage.getItem(CC_FOLD_KEY) || "{}") || {}; } catch (e) { return {}; } };
const ccFoldSave = (k, v) => { try { const m = ccFoldLoad(); m[k] = v; localStorage.setItem(CC_FOLD_KEY, JSON.stringify(m)); } catch (e) { /* 保存できなくても開閉はできる */ } };
const CcFoldCtx = React.createContext(null);
function CcFoldScope({ scope, children }) {
  const [cmd, setCmd] = useState({ n: 0, open: false });
  const [count, setCount] = useState(0);
  const reg = React.useCallback((d) => setCount((c) => c + d), []);
  const ctx = React.useMemo(() => ({ scope, cmd, setCmd, reg, count }), [scope, cmd, reg, count]);
  return <CcFoldCtx.Provider value={ctx}>{children}</CcFoldCtx.Provider>;
}
function CcFoldBar() {
  const ctx = React.useContext(CcFoldCtx);
  if (!ctx || ctx.count < 2) return null;
  const b = { fontSize: 11.5, fontWeight: 700, color: C.inkSoft, background: "#fff", border: `1px solid ${C.line}`, borderRadius: 999, padding: "4px 12px", cursor: "pointer", fontFamily: sans };
  return (
    <div style={{ display: "flex", justifyContent: "flex-end", alignItems: "center", gap: 6, flexWrap: "wrap", margin: "0 0 10px" }}>
      <span style={{ fontSize: 11, color: C.sub }}>折りたたみ {ctx.count}件</span>
      <button type="button" className="cc-btn" style={b} onClick={() => ctx.setCmd((c) => ({ n: c.n + 1, open: true }))}>▾ すべて開く</button>
      <button type="button" className="cc-btn" style={b} onClick={() => ctx.setCmd((c) => ({ n: c.n + 1, open: false }))}>▴ すべて閉じる</button>
    </div>
  );
}
function useCcFold(name, defaultOpen) {
  const ctx = React.useContext(CcFoldCtx);
  const key = ctx && name ? ctx.scope + ":" + name : null;
  const [open, setOpen] = useState(() => { if (key) { const m = ccFoldLoad(); if (Object.prototype.hasOwnProperty.call(m, key)) return !!m[key]; } return !!defaultOpen; });
  const seen = useRef(ctx ? ctx.cmd.n : 0);
  const reg = ctx ? ctx.reg : null;
  useEffect(() => { if (!reg) return undefined; reg(1); return () => reg(-1); }, [reg]);
  const cmdN = ctx ? ctx.cmd.n : 0;
  useEffect(() => { if (!ctx || cmdN === seen.current) return; seen.current = cmdN; setOpen(ctx.cmd.open); if (key) ccFoldSave(key, ctx.cmd.open); }, [cmdN]); // eslint-disable-line react-hooks/exhaustive-deps
  const toggle = () => { const v = !open; setOpen(v); if (key) ccFoldSave(key, v); };
  return [open, toggle];
}
// 畳める節。title＝見出し、meta＝畳んでも見える要約、peek＝畳んだときだけ出す一覧（名前のチップなど）
// badge＝系統の頭文字（[文字, 色]）。card=false で枠なし（系統の見出しの下にカードを並べるとき）
function CcFold({ id, title, meta, defaultOpen, badge, peek, card = true, accent, children }) {
  const [open, toggle] = useCcFold(id, defaultOpen);
  const head = (
    <div role="button" tabIndex={0} aria-expanded={open} onClick={toggle}
      onKeyDown={(e) => { if (e.target !== e.currentTarget) return; if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(); } }}
      style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer", padding: card ? "13px 16px" : "6px 0", userSelect: "none" }}>
      {badge ? <span style={{ flex: "0 0 auto", width: 26, height: 26, borderRadius: 7, background: badge[1], color: "#fff", fontWeight: 800, fontSize: 13, display: "inline-flex", alignItems: "center", justifyContent: "center" }}>{badge[0]}</span> : null}
      <span style={{ minWidth: 0, flex: "1 1 auto" }}>
        <span style={{ display: "block", fontSize: card ? 14.5 : 16, fontWeight: 800, color: C.ink, lineHeight: 1.45 }}>{title}</span>
        {meta ? <span style={{ display: "block", fontSize: 12, color: C.sub, lineHeight: 1.55, marginTop: 1 }}>{meta}</span> : null}
      </span>
      <span aria-hidden="true" style={{ flex: "0 0 auto", width: 24, height: 24, borderRadius: 12, background: open ? C.ink : C.paper, color: open ? "#fff" : C.sub, fontSize: 11, display: "inline-flex", alignItems: "center", justifyContent: "center", transition: "transform .16s ease, background .16s ease", transform: open ? "rotate(90deg)" : "none" }}>▶</span>
    </div>
  );
  if (!card) return (
    <div style={{ margin: "14px 0 6px" }}>
      <div style={{ borderBottom: `1px solid ${C.line}`, marginBottom: 10 }}>{head}</div>
      {open ? children : peek || null}
    </div>
  );
  return (
    <div style={{ background: "#fff", border: `1px solid ${C.line}`, borderLeft: accent ? `4px solid ${accent}` : `1px solid ${C.line}`, borderRadius: 12, marginBottom: 12 }}>
      {head}
      {open ? <div style={{ padding: "0 16px 16px" }}>{children}</div> : peek ? <div style={{ padding: "0 16px 14px" }}>{peek}</div> : null}
    </div>
  );
}
// 名前のチップ（畳んだ系統の中身を一行で見せ、押せばその画面へ）
function CcChips({ items, onPick }) {
  return <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>{items.map(([id, label, col]) => <button key={id} type="button" className="cc-btn" onClick={() => onPick(id)} style={{ fontSize: 12, fontFamily: sans, color: C.txt, background: "#fff", border: `1px solid ${C.line}`, borderLeft: col ? `3px solid ${col}` : `1px solid ${C.line}`, borderRadius: 8, padding: "4px 10px", cursor: "pointer" }}><span style={{ color: C.sub, marginRight: 4 }}>{id}</span>{label}</button>)}</div>;
}

// ---------- 1. コンサルタントの地図（7系統30種類） ----------
function CareerMapTab({ lang, goSkill }) {
  const [sel, setSel] = useState(null);
  const [venn, setVenn] = useState(0);
  const typ = sel ? CC.types[ccTypeIdx(sel)] : null;
  if (typ) {
    const ti = ccTypeIdx(sel), tsk = CC.tsk[sel] || {};
    const must = CC.skills.filter((s) => s.imp[ti] === 3);
    return (
      <CcFoldScope scope="cmap-type"><div>
        <CcEnNote lang={lang} />
        <CcStyle />
        <button onClick={() => setSel(null)} style={{ fontSize: 12.5, background: "#fff", border: `1px solid ${C.line}`, borderRadius: 8, padding: "6px 12px", cursor: "pointer", marginBottom: 12 }}>← 30種類の一覧</button>
        <Card style={{ marginBottom: 14, borderTop: `4px solid ${ccGroupCol[typ[0][0]]}` }}>
          <div style={{ fontSize: 11.5, fontWeight: 800, color: ccGroupCol[typ[0][0]] }}>{typ[0]}・{(CC.groups.find((g) => g[0] === typ[0][0]) || [])[1]}</div>
          <h2 style={{ fontFamily: serif, fontSize: 21, margin: "4px 0 6px" }}>{typ[1]}</h2>
          <div style={{ fontSize: 13.5, lineHeight: 1.75 }}>{typ[2]}</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,240px),1fr))", gap: 10, marginTop: 10 }}>
            {[["主なテーマ", typ[3]], ["向き合う相手", typ[4]], ["代表的な成果物", typ[5]]].map(([h, v]) => <div key={h} style={{ background: C.paper, borderRadius: 8, padding: "8px 10px" }}><div style={{ fontSize: 11, color: C.sub, fontWeight: 700 }}>{h}</div><div style={{ fontSize: 12.5, lineHeight: 1.65 }}>{v}</div></div>)}
          </div>
        </Card>
        <CcFoldBar />
        <CcFold id="must" defaultOpen title="この種類で必須（◎）の横断スキル" meta={`${must.length}項目・押すとスキルの詳細へ`}>
          <div>{must.map((s) => <button key={s.id} className="cc-card" onClick={() => goSkill(s.id)} style={{ fontSize: 12, border: `1px solid ${C.line}`, background: "#fff", borderRadius: 14, padding: "3px 10px", margin: "0 5px 5px 0", cursor: "pointer" }}>{s.name}</button>)}</div>
        </CcFold>
        {tsk.skills ? (
          <CcFold id="spec" title="この種類の専門スキル" meta={`${tsk.skills.length}項目・それぞれの成果物と関連する横断スキル`}>
            {tsk.skills.map((s, i) => (
              <div key={i} style={{ borderTop: i ? `1px solid ${C.line}` : "none", padding: "8px 0" }}>
                <div style={{ fontSize: 13.5, fontWeight: 700 }}>{i + 1}. {s.name}</div>
                <div style={{ fontSize: 12.5, lineHeight: 1.7 }}>{s.defn}</div>
                <div style={{ fontSize: 12, color: C.sub, marginTop: 2 }}>成果物：{s.output}{(s.related || []).length ? "　関連する横断スキル：" : ""}{(s.related || []).map((r) => { const k = ccSkill(r); return k ? <button key={r} onClick={() => goSkill(r)} style={{ fontSize: 11.5, border: "none", background: "transparent", color: C.blue, cursor: "pointer", padding: "0 4px", textDecoration: "underline" }}>{k.name}</button> : null; })}</div>
              </div>
            ))}
          </CcFold>
        ) : null}
        {tsk.deliverable && tsk.deliverable.top ? (
          <CcFold id="sample" title={`成果物の手本：${tsk.deliverable.title}`} meta={`題材（架空）：${tsk.deliverable.setting}`}>
            <CcSample s={tsk.deliverable} lang={lang} />
          </CcFold>
        ) : <div style={{ fontSize: 12.5, color: C.sub, marginBottom: 14 }}>この種類の成果物の見本は「アウトプット集」にある。</div>}
      </div></CcFoldScope>
    );
  }
  const vv = CC.vennTypes[venn];
  const openType = (id) => { setSel(id); if (typeof window !== "undefined") window.scrollTo({ top: 0 }); };
  return (
    <CcFoldScope scope="cmap"><div>
      <CcEnNote lang={lang} />
      <CcHead eyebrow="CAREER · MAP" title="コンサルタントの地図" lead="分類の軸は「提供する機能」。金融・製造などの業界は別の軸で、どの種類とも組み合わさる。カードを押すと、その種類で必須の横断スキル・専門スキル・成果物の手本が開く。" stats={[["7", "系統"], ["30", "種類"], ["71", "横断スキル"], [String(CC.nspec), "専門スキル"]]} />
      <CcFoldBar />
      {CC.groups.map((g) => {
        const ts = CC.types.filter((t) => t[0][0] === g[0]);
        return (
          <CcFold key={g[0]} id={"g" + g[0]} defaultOpen card={false} badge={[g[0], ccGroupCol[g[0]]]} title={g[1]} meta={`${ts.length}種類　${g[2]}`}
            peek={<CcChips items={ts.map((t) => [t[0], t[1], ccGroupCol[g[0]]])} onPick={openType} />}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,260px),1fr))", gap: 8 }}>
              {ts.map((t) => (
                <button key={t[0]} className="cc-card" onClick={() => openType(t[0])} style={{ textAlign: "left", background: "#fff", border: `1px solid ${C.line}`, borderLeft: `4px solid ${ccGroupCol[g[0]]}`, borderRadius: 10, padding: "9px 11px", cursor: "pointer", fontFamily: sans }}>
                  <div style={{ fontSize: 11, color: C.sub, fontWeight: 700 }}>{t[0]}</div>
                  <div style={{ fontSize: 13.5, fontWeight: 800, color: C.txt }}>{t[1]}</div>
                  <div style={{ fontSize: 12, color: C.sub, lineHeight: 1.55, marginTop: 2 }}>{t[2]}</div>
                </button>
              ))}
            </div>
          </CcFold>
        );
      })}
      <div style={{ height: 10 }} />
      <CcFold id="venn" title="紛らわしい種類の重なり（ベン図）" meta={`${CC.vennTypes.length}組・どちらの仕事かの見分け方`}>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 5, marginBottom: 10 }}>{CC.vennTypes.map((x, i) => <button key={i} onClick={() => setVenn(i)} style={{ fontSize: 12, borderRadius: 14, padding: "4px 10px", cursor: "pointer", border: `1px solid ${venn === i ? C.ink : C.line}`, background: venn === i ? C.ink : "#fff", color: venn === i ? "#fff" : C.txt }}>{x.title}</button>)}</div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,300px),1fr))", gap: 12, alignItems: "start" }}>
          <div style={{ maxWidth: 420 }} dangerouslySetInnerHTML={{ __html: vv.svg }} />
          <div>
            {vv.rows.map((r, i) => <div key={i} style={{ fontSize: 12.5, lineHeight: 1.6, marginBottom: 5 }}><b>{r[0]} {r[1]}</b><div style={{ color: C.sub }}>{r[2]}</div></div>)}
            <div style={{ fontSize: 12.5, background: "#FFF8E6", borderRadius: 8, padding: "7px 10px", marginTop: 6 }}>見分け方：{vv.tip}</div>
          </div>
        </div>
      </CcFold>
    </div></CcFoldScope>
  );
}

// ---------- 2. スキル体系（8カテゴリ71項目・職位別の到達基準・AIの影響） ----------
function CareerSkillsTab({ lang, focus, goQuiz }) {
  const [cat, setCat] = useState("all");
  const [ai, setAi] = useState("all");
  const [sel, setSel] = useState(focus || null);
  const [venn, setVenn] = useState(0);
  useEffect(() => { if (focus) setSel(focus); }, [focus]);
  const sk = sel ? ccSkill(sel) : null;
  if (sk) {
    const groups = CC.groups.map((g) => { const ids = CC.types.map((t, i) => [t, i]).filter(([t]) => t[0][0] === g[0]); return [g, ids.filter(([, i]) => sk.imp[i] === 3).length, ids.length]; });
    const sample = CC.samples[sk.id];
    return (
      <CcFoldScope scope="cskills-skill"><div>
        <CcEnNote lang={lang} />
        <CcStyle />
        <button onClick={() => setSel(null)} style={{ fontSize: 12.5, background: "#fff", border: `1px solid ${C.line}`, borderRadius: 8, padding: "6px 12px", cursor: "pointer", marginBottom: 12 }}>← 71項目の一覧</button>
        <Card style={{ marginBottom: 14 }}>
          <div style={{ fontSize: 11.5, color: C.sub, fontWeight: 700 }}>{sk.id}・{(CC.cats.find((c) => c[0] === sk.cat) || [])[1]}{sk.common ? "・全30種類で必須（共通）" : ""}</div>
          <h2 style={{ fontFamily: serif, fontSize: 21, margin: "4px 0 6px" }}>{sk.name}</h2>
          <div style={{ fontSize: 13.5, lineHeight: 1.75 }}>{sk.defn}</div>
          {ccH("できている人の行動")}<div style={{ fontSize: 13, lineHeight: 1.7 }}>{sk.act}</div>
          {ccH("鍛え方")}<div style={{ fontSize: 13, lineHeight: 1.7 }}>{sk.train}</div>
          {ccH("AI時代の変化")}<div style={{ fontSize: 13, lineHeight: 1.7 }}>{ccPill(CC.ai[sk.ai][0], ccAiCol[sk.ai])}{sk.aic}</div>
          {CC_SKILL_QUIZ[sk.id] != null ? <button onClick={() => goQuiz(CC_SKILL_QUIZ[sk.id])} style={{ marginTop: 10, fontSize: 12.5, fontWeight: 700, background: C.ink, color: "#fff", border: "none", borderRadius: 8, padding: "7px 13px", cursor: "pointer" }}>応用クイズで鍛える：{DOMAINS[CC_SKILL_QUIZ[sk.id]].ja} →</button> : null}
        </Card>
        <CcFoldBar />
        <CcFold id="rank" defaultOpen title="職位ごとに求められるレベル" meta={`${CC.ranks.map((r, i) => `${r} ${sk.lv[i]}`).join("・")}　必須の種類 ${sk.imp.filter((v) => v === 3).length}/30`}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(5,minmax(0,1fr))", gap: 6 }}>
            {CC.ranks.map((r, i) => <div key={r} style={{ textAlign: "center", background: C.paper, borderRadius: 8, padding: "6px 4px" }}><div style={{ fontSize: 11, color: C.sub }}>{r}</div><div style={{ fontSize: 18, fontWeight: 800, color: C.ink }}>{sk.lv[i]}</div><div style={{ fontSize: 10.5, color: C.sub, lineHeight: 1.4 }}>{CC.levels[String(sk.lv[i])]}</div></div>)}
          </div>
          <div style={{ fontSize: 11.5, color: C.sub, marginTop: 6 }}>上の職位で数値が下がる項目は、自ら手を動かす必要が減ることを示す（能力が不要になるという意味ではない）。</div>
          {ccH("必須（◎）とする種類")}
          <div style={{ fontSize: 12.5, lineHeight: 1.7 }}>{sk.needlist || "必須とする種類はない（どの種類でも重要度は○以下）"}</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 6 }}>{groups.map(([g, n, all]) => <span key={g[0]} style={{ fontSize: 11.5, color: n ? ccGroupCol[g[0]] : C.sub }}>{g[1]} {n}/{all}</span>)}</div>
        </CcFold>
        {sample ? (
          <CcFold id="sample" title="弱い例と筋の良い例" meta={sample.topic && sample.topic !== "共通" ? `題材：${sample.topic}` : `題材：${CC.caseName}`}>
            <CcSample s={sample} lang={lang} />
          </CcFold>
        ) : null}
      </div></CcFoldScope>
    );
  }
  const list = CC.skills.filter((s) => (cat === "all" || s.cat === cat) && (ai === "all" || s.ai === ai));
  const vv = CC.vennSkills[venn];
  return (
    <CcFoldScope scope="cskills"><div>
      <CcEnNote lang={lang} />
      <CcHead eyebrow="CAREER · SKILLS" title="スキル体系" lead={(CC.w5h[1] || [])[1] ? `${CC.w5h[1][1]}。` : ""} stats={[["8", "カテゴリ"], [String(CC.skills.length), "横断スキル"], [String(CC.skills.filter((x) => x.common).length), "全種類で必須（共通）"], ["5", "職位"]]}><CcSteps steps={String((CC.w5h[3] || [])[1] || "").split("→").map((x) => x.replace(/^[\s①②③④⑤]+/, "").trim()).filter(Boolean)} /></CcHead>
      <CcFoldBar />
      <CcFold id="insights" title="この体系から言えること" meta={`${CC.insights.length}点　${CC.insights[0][0]} ほか`}>
        {CC.insights.map((x, i) => <div key={i} style={{ borderTop: i ? `1px solid ${C.line}` : "none", padding: "8px 0" }}><div style={{ fontSize: 13.5, fontWeight: 800, lineHeight: 1.6 }}>{x[0]}</div><div style={{ fontSize: 12.5, lineHeight: 1.75, color: C.sub, marginTop: 2 }}>{x[1]}</div></div>)}
      </CcFold>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 5, marginBottom: 8 }}>
        {[["all", "すべて"], ...CC.cats.map((c) => [c[0], c[1]])].map(([id, n]) => <button key={id} onClick={() => setCat(id)} style={{ fontSize: 12, borderRadius: 14, padding: "4px 10px", cursor: "pointer", border: `1px solid ${cat === id ? C.ink : C.line}`, background: cat === id ? C.ink : "#fff", color: cat === id ? "#fff" : C.txt }}>{n}</button>)}
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 5, marginBottom: 12 }}>
        {[["all", "AIの影響：すべて"], ...Object.entries(CC.ai).map(([k, v]) => [k, v[0]])].map(([id, n]) => <button key={id} onClick={() => setAi(id)} style={{ fontSize: 11.5, borderRadius: 14, padding: "3px 9px", cursor: "pointer", border: `1px solid ${ai === id ? (ccAiCol[id] || C.ink) : C.line}`, background: ai === id ? (ccAiCol[id] || C.ink) : "#fff", color: ai === id ? "#fff" : C.txt }}>{n}</button>)}
      </div>
      <div style={{ fontSize: 12, color: C.sub, marginBottom: 6 }}>{list.length}項目</div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,280px),1fr))", gap: 8 }}>
        {list.map((s) => (
          <button key={s.id} className="cc-card" onClick={() => { setSel(s.id); if (typeof window !== "undefined") window.scrollTo({ top: 0 }); }} style={{ textAlign: "left", background: "#fff", border: `1px solid ${C.line}`, borderRadius: 10, padding: "9px 11px", cursor: "pointer", fontFamily: sans }}>
            <div style={{ display: "flex", justifyContent: "space-between", gap: 6 }}><span style={{ fontSize: 11, color: C.sub }}>{s.id}{s.common ? "・共通" : ""}</span><span style={{ fontSize: 10.5, fontWeight: 700, color: ccAiCol[s.ai] }}>{CC.ai[s.ai][0]}</span></div>
            <div style={{ fontSize: 13.5, fontWeight: 800, color: C.txt }}>{s.name}</div>
            <div style={{ fontSize: 12, color: C.sub, lineHeight: 1.55, marginTop: 2 }}>{s.defn}</div>
          </button>
        ))}
      </div>
      <div style={{ height: 16 }} />
      <CcFold id="venn" title="紛らわしいスキルの重なり（ベン図）" meta={`${CC.vennSkills.length}組・見分け方つき`}>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 5, marginBottom: 10 }}>{CC.vennSkills.map((x, i) => <button key={i} onClick={() => setVenn(i)} style={{ fontSize: 12, borderRadius: 14, padding: "4px 10px", cursor: "pointer", border: `1px solid ${venn === i ? C.ink : C.line}`, background: venn === i ? C.ink : "#fff", color: venn === i ? "#fff" : C.txt }}>{x.title}</button>)}</div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,300px),1fr))", gap: 12, alignItems: "start" }}>
          <div style={{ maxWidth: 420 }} dangerouslySetInnerHTML={{ __html: vv.svg }} />
          <div>
            {vv.rows.map((r, i) => <div key={i} style={{ fontSize: 12.5, lineHeight: 1.6, marginBottom: 5 }}><b>{r[0]} {r[1]}</b><div style={{ color: C.sub }}>{r[2]}</div></div>)}
            <div style={{ fontSize: 12.5, background: "#FFF8E6", borderRadius: 8, padding: "7px 10px", marginTop: 6 }}>見分け方：{vv.tip}</div>
          </div>
        </div>
      </CcFold>
      <CcFold id="notes" title="この体系の前提と注意" meta={`${CC.notes.length}点（重要度・職位別レベルは筆者の見立て など）`}>
        <div style={{ fontSize: 12.5, color: C.sub, lineHeight: 1.75 }}>{CC.notes.map((n, i) => <div key={i}>※ {n}</div>)}</div>
      </CcFold>
    </div></CcFoldScope>
  );
}

// ---------- 3. 自己診断（目指す種類と職位を選び、差×重要度で鍛える順を出す） ----------
function CareerDiagTab({ lang, goSkill }) {
  const [st, setSt] = useState({ type: "D1", rank: 1, self: {} });
  const [ready, setReady] = useState(false);
  useEffect(() => { (async () => { try { const r = await window.storage.get(CC_KEY); if (r && r.value) setSt({ type: "D1", rank: 1, self: {}, ...JSON.parse(r.value) }); } catch (e) { /* 初回 */ } setReady(true); })(); }, []);
  const save = (n) => { setSt(n); try { window.storage.set(CC_KEY, JSON.stringify(n)); } catch (e) { /* 何もしない */ } };
  const ti = ccTypeIdx(st.type);
  const rows = CC.skills.map((s) => { const need = s.lv[st.rank], self = st.self[s.id], imp = s.imp[ti]; const gap = self == null ? null : Math.max(0, need - self); return { s, need, self, imp, gap, pri: gap == null ? null : gap * imp }; });
  const rated = rows.filter((r) => r.self != null).length;
  const firstTodo = (CC.cats.find((c) => rows.some((r) => r.s.cat === c[0] && r.self == null)) || [])[0]; // まだ付けていない最初のカテゴリだけ、初めは開いておく
  const top = rows.filter((r) => r.pri > 0).sort((a, b) => b.pri - a.pri || b.imp - a.imp).slice(0, 10);
  const sel = { fontSize: 13, padding: "6px 8px", borderRadius: 8, border: `1px solid ${C.line}`, background: "#fff", fontFamily: sans, maxWidth: "100%", minWidth: 0, flex: "1 1 200px" };
  const lab = { fontSize: 12.5, display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap", maxWidth: "100%", minWidth: 0 };
  if (!ready) return null;
  return (
    <CcFoldScope scope="cdiag"><div>
      <CcEnNote lang={lang} />
      <CcHead eyebrow="REVIEW · SELF-CHECK" title="自己診断 — 目指す種類と職位までの差" lead="目指す種類と職位を選び、71項目を今の自分のレベル（0〜4）で付ける。差（求められるレベル − 自分）×重要度（◎3・○2・△1）の大きい順に、鍛える項目を出す。入力はこの端末に保存する。" />
      <Card style={{ marginBottom: 14 }}>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10, alignItems: "center" }}>
          <label style={lab}>目指す種類<select style={sel} value={st.type} onChange={(e) => save({ ...st, type: e.target.value })}>{CC.groups.map((g) => <optgroup key={g[0]} label={g[1]}>{CC.types.filter((t) => t[0][0] === g[0]).map((t) => <option key={t[0]} value={t[0]}>{t[0]} {t[1]}</option>)}</optgroup>)}</select></label>
          <label style={lab}>目指す職位<select style={sel} value={st.rank} onChange={(e) => save({ ...st, rank: Number(e.target.value) })}>{CC.ranks.map((r, i) => <option key={r} value={i}>{r}</option>)}</select></label>
          <span style={{ fontSize: 12.5, color: C.sub }}>付けた項目 {rated} / {CC.skills.length}</span>
        </div>
        <div style={{ fontSize: 11.5, color: C.sub, marginTop: 8 }}>レベル：{Object.entries(CC.levels).map(([k, v]) => `${k} ${v}`).join("　")}　0 まだできない</div>
      </Card>
      {top.length ? (
        <Card style={{ marginBottom: 14, borderTop: `4px solid ${C.crimson}` }}>
          <div style={{ fontSize: 14, fontWeight: 800, marginBottom: 6 }}>先に鍛える10項目（差×重要度の大きい順）</div>
          {top.map(({ s, need, self, imp, pri }, i) => (
            <div key={s.id} style={{ display: "grid", gridTemplateColumns: "24px minmax(0,1fr) auto", gap: 8, alignItems: "baseline", padding: "6px 0", borderTop: i ? `1px solid ${C.line}` : "none" }}>
              <span style={{ fontWeight: 800, color: C.crimson }}>{i + 1}</span>
              <span><button onClick={() => goSkill(s.id)} style={{ fontSize: 13, fontWeight: 700, border: "none", background: "transparent", padding: 0, cursor: "pointer", color: C.blue, textDecoration: "underline", fontFamily: sans }}>{s.name}</button><div style={{ fontSize: 12, color: C.sub, lineHeight: 1.6 }}>鍛え方：{s.train}</div></span>
              <span style={{ fontSize: 12, color: C.sub, whiteSpace: "nowrap" }}>自分{self}→必要{need}・{CC.imp[String(imp)][0]}・{pri}点</span>
            </div>
          ))}
        </Card>
      ) : <div style={{ fontSize: 12.5, color: C.sub, marginBottom: 14 }}>{rated ? "付けた項目の中には、目指す職位との差が無い。残りの項目も付けると精度が上がる。" : "下の項目に今のレベルを付けると、鍛える順がここに出る。"}</div>}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", flexWrap: "wrap", gap: 6, margin: "6px 0 0" }}><div style={{ fontSize: 14, fontWeight: 800 }}>カテゴリごとに付ける</div><div style={{ fontSize: 11.5, color: C.sub }}>畳んだままでも、付けた数と「必要に届いていない」数が見える</div></div>
      <CcFoldBar />
      {CC.cats.map((c, ci) => { const cr = rows.filter((r) => r.s.cat === c[0]); const done = cr.filter((r) => r.self != null).length; const short = cr.filter((r) => r.self != null && r.self < r.need).length; return (
        <CcFold key={c[0]} id={"cat" + c[0]} defaultOpen={c[0] === firstTodo} title={c[1]} accent={done === cr.length ? C.green : done ? C.amber : undefined} meta={`${c[2]}　付けた ${done}/${cr.length}${done ? `・必要に届いていない ${short}` : ""}`}>
          {cr.map(({ s, need, self, imp }) => (
            <div key={s.id} style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) auto", gap: 8, alignItems: "center", padding: "4px 0", borderTop: `1px solid ${C.line}` }}>
              <span style={{ fontSize: 12.5 }}><b style={{ color: imp === 3 ? C.crimson : C.sub }}>{CC.imp[String(imp)][0]}</b> {s.name} <span style={{ color: C.sub, fontSize: 11.5 }}>（必要 {need}）</span></span>
              <span style={{ display: "flex", gap: 3 }}>{[0, 1, 2, 3, 4].map((v) => <button key={v} aria-pressed={self === v} onClick={() => save({ ...st, self: { ...st.self, [s.id]: v } })} style={{ width: 28, height: 26, fontSize: 12, borderRadius: 6, cursor: "pointer", border: `1px solid ${self === v ? C.ink : C.line}`, background: self === v ? C.ink : (v < need ? "#fff" : "#F3F6FB"), color: self === v ? "#fff" : C.txt }}>{v}</button>)}</span>
            </div>
          ))}
        </CcFold>
      ); })}
    </div></CcFoldScope>
  );
}

// ---------- 4. アウトプット集（報告書の骨子27件・現物の束12個・形式の選び方） ----------
const CCO_KIND = { summary: "エグゼクティブサマリー", issue: "背景と解くべき問い", analysis: "現状分析と原因の特定", options: "選択肢の比較と推奨", core: "推奨案の中身", impact: "効果と投資", plan: "実行計画", risk: "リスクと対応", decision: "ご判断いただきたいこと" };
const ccoUrl = (p) => "consulting-outputs/" + p.replace(/^files\//, "").split("/").map(encodeURIComponent).join("/");
const ccoStatus = (id) => {
  const pend = CCO.pending.filter((r) => r[1] === id);
  if (CCO.pkgs[id]) return pend.length ? ["束あり（一部は未作成）", C.amber] : ["束あり", C.green];
  if (CCO.decks[id]) return ["報告書の骨子のみ（束は未作成）", C.blue];
  return ["未作成", C.sub];
};
function CcoTable({ head, rows, widths }) {
  return (
    <div style={{ overflowX: "auto", margin: "6px 0" }}>
      <table style={{ borderCollapse: "collapse", fontSize: 12, width: "100%", minWidth: 460 }}>
        <thead><tr>{head.map((h, i) => <th key={i} style={{ textAlign: "left", background: "#F1F4F9", border: `1px solid ${C.line}`, padding: "5px 7px", width: widths ? widths[i] : undefined }}>{h}</th>)}</tr></thead>
        <tbody>{rows.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j} style={{ border: `1px solid ${C.line}`, padding: "5px 7px", verticalAlign: "top", lineHeight: 1.65, fontWeight: j === 0 && head.length > 2 ? 700 : 400 }}>{c}</td>)}</tr>)}</tbody>
      </table>
    </div>
  );
}
function CcoDeck({ d, goSkill }) {
  const [pg, setPg] = useState(0);
  const p = d.pages[pg];
  const btn = (on) => ({ fontSize: 12, minWidth: 30, padding: "4px 7px", borderRadius: 6, cursor: "pointer", border: `1px solid ${on ? C.ink : C.line}`, background: on ? C.ink : "#fff", color: on ? "#fff" : C.txt });
  return (
    <div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 4, margin: "8px 0" }}>{d.pages.map((x, i) => <button key={i} data-pg={i} title={CCO_KIND[x.kind] || x.kind} onClick={() => setPg(i)} style={btn(i === pg)}>{i + 1}</button>)}</div>
      <div style={{ border: `1px solid ${C.line}`, borderTop: `4px solid ${C.ink}`, borderRadius: 8, padding: "12px 14px", background: "#fff" }}>
        <div style={{ fontSize: 11.5, color: C.sub, fontWeight: 700 }}>{pg + 1} / {d.pages.length}　{CCO_KIND[p.kind] || p.kind}</div>
        <div style={{ fontFamily: serif, fontSize: 16, fontWeight: 700, lineHeight: 1.5, margin: "4px 0 8px" }}>{p.title}</div>
        <CcBlocks blocks={p.body} />
        {p.sowhat ? <div style={{ fontSize: 12.5, lineHeight: 1.7, background: "#EEF4FF", borderLeft: `3px solid ${C.blue}`, padding: "7px 10px", marginTop: 8 }}><b>このページで言いたいこと：</b>{p.sowhat}</div> : null}
        {p.source ? <div style={{ fontSize: 11, color: C.sub, marginTop: 6 }}>出所：{p.source}</div> : null}
        {p.skills && p.skills.length ? <div style={{ marginTop: 8, fontSize: 11.5, color: C.sub }}>使っているスキル：{p.skills.map((id) => { const s = ccSkill(id); return s ? <button key={id} onClick={() => goSkill(id)} style={{ fontSize: 11.5, border: `1px solid ${C.line}`, background: "#fff", borderRadius: 10, padding: "1px 8px", marginRight: 4, marginBottom: 3, cursor: "pointer", color: C.blue }}>{s.name}</button> : <span key={id} style={{ marginRight: 4 }}>{id}</span>; })}</div> : null}
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8 }}>
        <button disabled={pg === 0} onClick={() => setPg(pg - 1)} style={{ ...btn(false), opacity: pg === 0 ? 0.4 : 1 }}>← 前のページ</button>
        <button disabled={pg === d.pages.length - 1} onClick={() => setPg(pg + 1)} style={{ ...btn(false), opacity: pg === d.pages.length - 1 ? 0.4 : 1 }}>次のページ →</button>
      </div>
    </div>
  );
}
function CcoMemo({ m }) {
  if (!m) return null;
  return (
    <CcFold id="memo" title="舞台裏 — 資料には書かれないが、作る過程で起きたこと" meta={`反対意見 ${(m.objections || []).length}・制約 ${(m.constraints || []).length}・初稿の赤ペン ${(m.redlines || []).length}・判断が分かれた点 ${(m.forks || []).length}`}>
      {ccH("想定される反対意見と応答")}<CcoTable head={["反対意見", "応答"]} widths={["42%"]} rows={m.objections || []} />
      {ccH("案件上の制約と、どう折り合ったか")}<CcoTable head={["制約", "折り合い方"]} widths={["42%"]} rows={m.constraints || []} />
      {ccH("上位者（パートナー）が初稿をどう直したか")}<CcoTable head={["初稿の記述", "指摘", "修正後の記述"]} rows={m.redlines || []} />
      {ccH("判断が分かれた点")}<ul style={{ margin: 0, paddingLeft: 20 }}>{(m.forks || []).map((x, i) => <li key={i} style={{ fontSize: 12.5, lineHeight: 1.7 }}>{x}</li>)}</ul>
    </CcFold>
  );
}
function CcoPkg({ k }) {
  const p = CCO.pkgs[k];
  const nf = p.files.reduce((a, f) => a + f.dl.length, 0);
  return (
    <CcFold id="pkg" defaultOpen accent={C.teal} title={`現物の束：${p.title}`} meta={`ファイル ${nf}点（${[...new Set(p.files.map((f) => f.fmt.split("｜")[0].split("（")[0]))].join("・")}）をダウンロードできる`}>
      {p.dl.map(([h, t], i) => <div key={i} style={{ fontSize: 12.5, lineHeight: 1.7, marginBottom: 4 }}><b>{h}：</b>{t}</div>)}
      {p.why ? <>{ccH(p.why[0])}<div style={{ fontSize: 12.5, lineHeight: 1.75 }}>{p.why[1]}</div></> : null}
      {ccH(`入っているファイル（${p.files.length}点）`)}
      {p.files.map((f) => (
        <div key={f.id} style={{ border: `1px solid ${C.line}`, borderRadius: 8, padding: "9px 11px", marginBottom: 8, background: "#FBFCFE" }}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6, alignItems: "baseline" }}>
            {f.role ? ccPill(f.role, f.role === "主役" ? C.crimson : C.sub) : null}
            <b style={{ fontSize: 13.5 }}>{f.title}</b><span style={{ fontSize: 11.5, color: C.sub }}>{f.fmt}</span>
          </div>
          {f.fu.map(([h, t], i) => <div key={i} style={{ fontSize: 12, lineHeight: 1.65, marginTop: 3 }}><b>{h}：</b>{t}</div>)}
          {f.hl && f.hl.length ? <ul style={{ margin: "5px 0 0", paddingLeft: 18 }}>{f.hl.map((x, i) => <li key={i} style={{ fontSize: 12, lineHeight: 1.65 }}>{x}</li>)}</ul> : null}
          <div style={{ marginTop: 6, display: "flex", flexWrap: "wrap", gap: 6 }}>{f.dl.map((u) => <a key={u} href={ccoUrl(u)} download target="_blank" rel="noopener" style={{ fontSize: 12, fontWeight: 700, color: "#fff", background: C.ink, borderRadius: 6, padding: "4px 10px", textDecoration: "none" }}>↓ {u.split("/").pop()}</a>)}</div>
        </div>
      ))}
      {p.rel ? <div style={{ fontSize: 12, lineHeight: 1.7, color: C.inkSoft, background: "#F6F8FC", borderRadius: 8, padding: "7px 10px" }}>{p.rel}</div> : null}
    </CcFold>
  );
}
function CareerOutputsTab({ lang, goSkill }) {
  const [sel, setSel] = useState(null);
  const top = useRef(null);
  const open = (k) => { setSel(k); setTimeout(() => { try { top.current && top.current.scrollIntoView({ block: "start" }); } catch (e) { /* 何もしない */ } }, 0); };
  const nDeck = Object.keys(CCO.decks).length, nPkg = Object.keys(CCO.pkgs).length;
  if (sel) {
    const t = CC.types[ccTypeIdx(sel)], f = CCO.fmap[sel], d = CCO.decks[sel], st = ccoStatus(sel);
    const pend = CCO.pending.filter((r) => r[1] === sel);
    return (
      <CcFoldScope scope="couts-type"><div ref={top}>
        <CcEnNote lang={lang} />
        <CcStyle />
        <button onClick={() => setSel(null)} style={{ fontSize: 12.5, background: "#fff", border: `1px solid ${C.line}`, borderRadius: 8, padding: "6px 12px", cursor: "pointer", marginBottom: 12 }}>← アウトプット集の一覧</button>
        <Card style={{ marginBottom: 14, borderTop: `4px solid ${ccGroupCol[sel[0]]}` }}>
          <div style={{ fontSize: 11.5, fontWeight: 800, color: ccGroupCol[sel[0]] }}>{sel}・{(CC.groups.find((g) => g[0] === sel[0]) || [])[1]}</div>
          <h2 style={{ fontFamily: serif, fontSize: 20, margin: "4px 0 8px" }}>{t[1]}</h2>
          <div style={{ fontSize: 13, lineHeight: 1.75 }}><b>主役の形式：</b>{f[0]}（{f[1]}）<br /><b>束に入るもの：</b>{f[2]}</div>
          <div style={{ marginTop: 8 }}>{ccPill(st[0], st[1])}</div>
          {pend.length ? <div style={{ fontSize: 12.5, lineHeight: 1.7, background: "#F6F7F9", borderRadius: 8, padding: "7px 10px", marginTop: 8 }}><b>未作成：</b>{pend.map((r) => r[2]).join("／")}</div> : null}
        </Card>
        {d ? (
          <>
            <Card style={{ marginBottom: 14 }}>
              <div style={{ fontSize: 11.5, fontWeight: 800, color: C.blue }}>経営への報告書（全{d.pages.length}ページの骨子）</div>
              <div style={{ fontFamily: serif, fontSize: 16, fontWeight: 700, lineHeight: 1.5, margin: "4px 0 6px" }}>{d.title}</div>
              <div style={{ fontSize: 12.5, lineHeight: 1.75 }}><b>題材：</b>{d.client}<br /><b>状況：</b>{d.context}<br /><b>読み手：</b>{d.audience}</div>
              <CcoDeck key={sel} d={d} goSkill={goSkill} />
            </Card>
            <CcFoldBar />
            <CcoMemo m={d.memo} />
          </>
        ) : null}
        {CCO.pkgs[sel] ? <CcoPkg k={sel} /> : null}
        <div style={{ fontSize: 11.5, color: C.sub, lineHeight: 1.7 }}>※ 企業・数値はすべて架空。ダウンロードするファイルは受け取った成果物そのもの（Word・Excel・PowerPoint・図・コード）。</div>
      </div></CcFoldScope>
    );
  }
  return (
    <CcFoldScope scope="couts"><div ref={top}>
      <CcEnNote lang={lang} />
      <CcHead eyebrow="CAREER · DELIVERABLES" title="アウトプット集 — 何を作るかの見本" lead="30種類それぞれの主役の成果物と形式。経営への報告書の骨子はこの画面でページをめくって読め、現物の束（Word・Excel・PowerPoint・図・コード）はダウンロードできる。題材の企業・数値はすべて架空。" stats={[[String(nDeck), "報告書の骨子（各11ページ）"], [String(nPkg), "現物の束"], [String(Object.values(CCO.pkgs).reduce((a, p) => a + p.files.reduce((b, f) => b + f.dl.length, 0), 0)), "ダウンロードできるファイル"]]} />
      <CcFoldBar />
      <CcFold id="principle" title="形式は「受け取った人が何をするか」で選ぶ" meta={CCO.principle.map((r) => `${r[0]}→${r[1].split("（")[0]}`).join("・")}>
        <CcoTable head={["受け取った人がすること", "形式", "例"]} widths={["24%", "30%"]} rows={CCO.principle} />
      </CcFold>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "4px 16px", fontSize: 12, color: C.sub, margin: "-4px 0 4px" }}>
        <span>カード左の色：</span>
        {[["束あり", C.green], ["束あり（一部は未作成）", C.amber], ["報告書の骨子のみ", C.blue]].map(([l, c]) => <span key={l} style={{ display: "inline-flex", alignItems: "center", gap: 5 }}><span style={{ width: 10, height: 10, borderRadius: 2, background: c }} />{l}</span>)}
      </div>
      {CC.groups.map((g) => {
        const ts = CC.types.filter((t) => t[0][0] === g[0]);
        return (
          <CcFold key={g[0]} id={"g" + g[0]} defaultOpen card={false} badge={[g[0], ccGroupCol[g[0]]]} title={g[1]}
            meta={`${ts.length}種類　束あり ${ts.filter((t) => CCO.pkgs[t[0]]).length}・報告書の骨子 ${ts.filter((t) => CCO.decks[t[0]]).length}`}
            peek={<CcChips items={ts.map((t) => [t[0], t[1], ccoStatus(t[0])[1]])} onPick={open} />}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(min(100%,250px),1fr))", gap: 8 }}>
            {CC.types.filter((t) => t[0][0] === g[0]).map((t) => {
                const st = ccoStatus(t[0]), f = CCO.fmap[t[0]];
                return (
                  <button key={t[0]} className="cc-card" onClick={() => open(t[0])} style={{ textAlign: "left", cursor: "pointer", background: "#fff", border: `1px solid ${C.line}`, borderLeft: `4px solid ${st[1]}`, borderRadius: 8, padding: "9px 11px", fontFamily: sans }}>
                    <div style={{ fontSize: 11, color: C.sub }}>{t[0]}</div>
                    <div style={{ fontSize: 13, fontWeight: 700, lineHeight: 1.45, color: C.txt }}>{t[1]}</div>
                    <div style={{ fontSize: 11.5, color: C.sub, marginTop: 3, lineHeight: 1.5 }}>主役：{f[0]}｜{f[1]}</div>
                    <div style={{ fontSize: 11, fontWeight: 700, color: st[1], marginTop: 4 }}>{st[0]}</div>
                  </button>
                );
              })}
            </div>
          </CcFold>
        );
      })}
    </div></CcFoldScope>
  );
}

// ---------- 5. AI・データ系の詳細（9種類・3階層のスキル・境界・8レンズの点検・動向と出典） ----------
const ccxName = (k) => (CC.types[ccTypeIdx(k)] || [k, k])[1];
function CcxSrcChip({ code }) {
  const s = CC.x.src[code], chk = (CC.srcCheck || {})[code];
  return <span title={s ? s[0] : code} style={{ display: "inline-block", fontSize: 10.5, fontWeight: 700, border: `1px solid ${chk ? (chk.ok ? C.green : C.amber) : C.line}`, color: chk ? (chk.ok ? C.green : C.amber) : C.sub, borderRadius: 8, padding: "0 6px", marginRight: 3, marginBottom: 2 }}>{code}</span>;
}
function CcxSkill({ s }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ borderTop: `1px solid ${C.line}`, padding: "7px 0" }}>
      <button onClick={() => setOpen(!open)} aria-expanded={open} style={{ width: "100%", textAlign: "left", border: "none", background: "transparent", padding: 0, cursor: "pointer", fontFamily: sans, color: C.txt }}>
        <span aria-hidden="true" style={{ display: "inline-block", width: 14, fontSize: 10, color: C.sub, transition: "transform .16s ease", transform: open ? "rotate(90deg)" : "none" }}>▶</span><span style={{ fontSize: 11, color: C.sub, marginRight: 6 }}>{s.id}</span>{s.new ? <b style={{ color: C.amber }}>★</b> : null}<b style={{ fontSize: 13.5 }}>{s.name}</b>
        <span style={{ display: "block", fontSize: 12, color: C.sub, lineHeight: 1.6 }}>{s.defn}</span>
      </button>
      {open ? (
        <div style={{ marginTop: 6 }}>
          <CcoTable head={["要素スキル", "内容（手法・成果物）", "根拠"]} widths={["28%", "", "18%"]} rows={s.el.map((e) => [<span key="n">{e.new ? <b style={{ color: C.amber }}>★</b> : null}{e.name}</span>, e.desc, <span key="s">{e.src.map((c) => <CcxSrcChip key={c} code={c} />)}</span>])} />
          {ccH("職位ごとの到達基準")}
          {s.rank.map((r, j) => <div key={j} style={{ display: "grid", gridTemplateColumns: "minmax(0,140px) minmax(0,1fr)", gap: 8, fontSize: 12, lineHeight: 1.6, padding: "3px 0" }}><b>{CC.ranks[j]}</b><span>{r}</span></div>)}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,240px),1fr))", gap: 8, marginTop: 8 }}>
            <div style={{ fontSize: 12, lineHeight: 1.65, background: "#EEF8F1", borderRadius: 8, padding: "7px 10px" }}><b>到達を示す証拠（マネージャー水準）</b><br />{s.proof}</div>
            <div style={{ fontSize: 12, lineHeight: 1.65, background: "#FDF2F2", borderRadius: 8, padding: "7px 10px" }}><b>よくあるつまずき</b><br />{s.trap}</div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
function CareerAiTab({ lang }) {
  const X = CC.x;
  const [sub, setSub] = useState("types");
  const [ty, setTy] = useState(X.order[0]);
  const [star, setStar] = useState(false);
  const [bf, setBf] = useState("");
  const subs = [["types", "9種類と位置づけ"], ["skills", "3階層のスキル"], ["bound", "境界の判定ルール"], ["lens", "8つの視点で点検"], ["news", "最新動向と出典"]];
  const tbtn = (on) => ({ fontSize: 12.5, fontWeight: 700, padding: "7px 14px", borderRadius: 999, cursor: "pointer", border: `1px solid ${on ? C.ink : C.line}`, background: on ? C.ink : "#fff", color: on ? "#fff" : C.inkSoft, fontFamily: sans });
  const nStar = X.order.reduce((a, k) => a + X.tree[k].reduce((b, d) => b + d.skills.filter((s) => s.new).length, 0), 0);
  return (
    <div>
      <CcEnNote lang={lang} />
      <CcHead eyebrow="CAREER · AI & DATA" title="AI・データ系の詳細" lead="AI・データ系（D）だけを、領域 → スキル → 要素スキルの3階層まで分けたもの。各スキルに5職位の到達基準、到達を示す証拠、よくあるつまずきを付けている。★は2025〜2026年の動向で新しく求められるようになったもの。" stats={[["9", "種類"], [String(X.nsk), "スキル"], [String(X.nel), "要素スキル"], [String(nStar), "★のスキル"]]} />
      <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 14 }}>{subs.map(([k, n]) => <button key={k} className="cc-btn" aria-pressed={sub === k} onClick={() => setSub(k)} style={tbtn(sub === k)}>{n}</button>)}</div>
      <CcFoldScope key={sub} scope={"cai-" + sub}>
      <CcFoldBar />
      {sub === "types" ? (
        <>
          <Card style={{ marginBottom: 12, borderTop: `4px solid ${C.amber}` }}>
            <div style={{ fontSize: 14, fontWeight: 800, marginBottom: 6 }}>要点（3行）</div>
            <ol style={{ margin: 0, paddingLeft: 20 }}>{X.exec.map((x, i) => <li key={i} style={{ fontSize: 13, lineHeight: 1.75 }}>{x}</li>)}</ol>
          </Card>
          <CcFold id="table" defaultOpen title="9種類の位置づけ" meta={X.order.map((k) => X.short[k]).join("・")}>
            <CcoTable head={["種類", "提供価値（成果物）", "位置づけ", "旧分類との関係と変更理由", "AI基本計画の人材像", "DSS ver.2.0の近い類型", "領域／スキル／要素", "★の比率"]}
              rows={X.order.map((k) => { const m = X.meta[k], c = X.cnt[k]; return [<span key="t"><span style={{ color: C.sub }}>{k}</span><br />{ccxName(k)}</span>, m[0], m[1], <span key="r"><b>{m[2]}</b><br /><span style={{ color: C.sub }}>{m[3]}</span></span>, m[4], m[5], `${c[0]}／${c[1]}／${c[2]}`, `${Math.round(c[3] * 100)}%`]; })} />
          </CcFold>
          <CcFold id="insights" title="分かったこと" meta={`${X.insights.length}点　${X.insights[0][0].slice(0, 34)}… ほか`}>
            {X.insights.map(([h, t], i) => <div key={i} style={{ borderTop: i ? `1px solid ${C.line}` : "none", padding: "9px 0" }}><div style={{ fontSize: 13.5, fontWeight: 800, lineHeight: 1.55, marginBottom: 3 }}>{h}</div><div style={{ fontSize: 12.5, lineHeight: 1.75, color: C.inkSoft }}>{t}</div></div>)}
          </CcFold>
        </>
      ) : null}
      {sub === "skills" ? (
        <>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6, alignItems: "center", marginBottom: 10 }}>
            <select value={ty} onChange={(e) => setTy(e.target.value)} style={{ fontSize: 13, padding: "6px 8px", borderRadius: 8, border: `1px solid ${C.line}`, background: "#fff", fontFamily: sans }}>{X.order.map((k) => <option key={k} value={k}>{k} {ccxName(k)}</option>)}</select>
            <label style={{ fontSize: 12.5 }}><input type="checkbox" checked={star} onChange={(e) => setStar(e.target.checked)} /> ★（新しく求められるもの）を含むスキルだけ　<span style={{ color: C.sub }}>全体で★のスキル {nStar}</span></label>
          </div>
          <div style={{ fontSize: 12.5, lineHeight: 1.7, color: C.sub, marginBottom: 10 }}>{X.meta[ty][0]}</div>
          {X.tree[ty].map((d, di) => {
            const ss = d.skills.filter((s) => !star || s.new || s.el.some((e) => e.new));
            if (!ss.length) return null;
            return <CcFold key={ty + d.name} id={ty + ":" + d.name} defaultOpen={di === 0} title={d.name} meta={`${ss.length}スキル　${ss.map((s) => (s.new ? "★" : "") + s.name).join("・")}`}>{ss.map((s) => <CcxSkill key={s.id} s={s} />)}</CcFold>;
          })}
          <div style={{ fontSize: 11.5, color: C.sub }}>領域を開き、スキル名を押すと、要素スキル・職位ごとの到達基準・証拠・つまずきが開く。</div>
        </>
      ) : null}
      {sub === "bound" ? (
        <>
          <p style={{ fontSize: 13, lineHeight: 1.75, margin: "0 0 10px" }}>境界をあいまいにしたまま契約すると、成果の責任が宙に浮く。案件の初期に、このルールで成果物と担当を分けておく。</p>
          <div style={{ display: "flex", gap: 6, marginBottom: 10, flexWrap: "wrap" }}>{[["", "すべて"], ["AI系の内側", "AI系の内側"], ["他の系統との境界", "他の系統との境界"]].map(([k, n]) => <button key={n} className="cc-btn" aria-pressed={bf === k} onClick={() => setBf(k)} style={tbtn(bf === k)}>{n}</button>)}</div>
          <CcoTable head={["組み合わせ", "重なる論点", "どちらの仕事か"]} widths={["28%", "20%"]} rows={X.boundary.filter((b) => !bf || b[4] === bf).map((b) => [`${b[0]} ${ccxName(b[0])} × ${b[1]} ${ccxName(b[1])}`, b[2], b[3]])} />
        </>
      ) : null}
      {sub === "lens" ? (
        <>
          <p style={{ fontSize: 13, lineHeight: 1.75, margin: "0 0 10px" }}>8つの専門家の視点でこのスキル体系を独立に点検した結果（元の成果物の記載）。</p>
          <CcFold id="lens" defaultOpen title="8つの視点の結論" meta={X.lens.map((l) => l[0]).join("・")}>
            <CcoTable head={["視点", "結論", "欠けがちなスキル（種類）", "価値が上がるスキル", "価値が下がるスキル", "最大の懸念", "他の視点への検証依頼"]} rows={X.lens} />
          </CcFold>
          <CcFold id="conflict" title="対立点とトレードオフ" meta={`${X.conflict.length}件　${X.conflict.map((c) => c[0]).join("・")}`}>
            <CcoTable head={["対立", "何がぶつかるか", "統合の方向"]} widths={["20%"]} rows={X.conflict} />
          </CcFold>
          <CcFold id="synth" title="統合提言" meta={`${X.synth.length}点`}>
            {X.synth.map((s, i) => <div key={i} style={{ fontSize: 13, lineHeight: 1.75, borderTop: i ? `1px solid ${C.line}` : "none", padding: "8px 0" }}>{s}</div>)}
          </CcFold>
          <CcFold id="assume" title="仮定と、この見立てが覆る条件" meta={`仮定 ${X.assume.length}・覆る条件 ${X.falsify.length}`}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,300px),1fr))", gap: 10 }}>
              <div>{ccH("仮定一覧")}<ul style={{ margin: 0, paddingLeft: 20 }}>{X.assume.map((x, i) => <li key={i} style={{ fontSize: 12.5, lineHeight: 1.7 }}>{x}</li>)}</ul></div>
              <div>{ccH("この見立てが覆る条件")}<ul style={{ margin: 0, paddingLeft: 20 }}>{X.falsify.map((x, i) => <li key={i} style={{ fontSize: 12.5, lineHeight: 1.7 }}>{x}</li>)}</ul></div>
            </div>
          </CcFold>
        </>
      ) : null}
      {sub === "news" ? (() => {
        const tc = CC.trendCheck || {}, hasTc = Object.keys(tc).length > 0;
        const nOk = Object.values(tc).filter((v) => v.ok).length, sc = CC.srcCheck || {}, nSrcOk = Object.values(sc).filter((v) => v.ok).length;
        return (
          <>
            <CcFold id="trends" defaultOpen title="最新動向（日付順）と、スキル要件への影響" meta={`${X.trends.length}件${hasTc ? `　出典で確認済み ${nOk}・未確認 ${X.trends.length - nOk}` : ""}`}>
              <CcoTable head={["日付", "出来事", "影響する種類", "スキル要件への影響", "出典"].concat(hasTc ? ["出典での確認"] : [])} widths={["13%"]} rows={X.trends.map((t, i) => { const ck = tc[String(i)]; const row = [t[0], t[1], t[2], t[3], <span key="s">{t[4].split("・").map((c) => <CcxSrcChip key={c} code={c} />)}</span>]; return hasTc ? row.concat([ck ? <span key="c" style={{ color: ck.ok ? C.green : C.amber }}><b>{ck.ok ? "確認済み" : "未確認"}</b>{ck.note ? <span style={{ display: "block", color: C.sub, fontSize: 11 }}>{ck.note}</span> : null}</span> : <span key="c" style={{ color: C.sub }}>—</span>]) : row; })} />
            </CcFold>
            <CcFold id="sources" title="出典と参照先" meta={`${Object.keys(X.src).length}件${Object.keys(sc).length ? `　確認済み ${nSrcOk}・未確認 ${Object.keys(sc).length - nSrcOk}` : ""}`}>
              <div style={{ fontSize: 12, color: C.sub, lineHeight: 1.7, marginBottom: 8 }}>{CC.srcCheckNote || "参照先は元の成果物の記載。法令・ガイドラインは、実務で使う前に必ず原文の最新版を確かめること。"}</div>
              {Object.entries(X.src).map(([code, s]) => {
                const chk = sc[code];
                return (
                  <div key={code} style={{ borderTop: `1px solid ${C.line}`, padding: "7px 0" }}>
                    <div style={{ fontSize: 12.5, lineHeight: 1.6 }}><CcxSrcChip code={code} /> <b>{s[0]}</b></div>
                    {chk ? <div style={{ fontSize: 11.5, color: chk.ok ? C.green : C.amber, lineHeight: 1.6 }}>{chk.ok ? "確認済み" : "未確認"}（{chk.date}）{chk.note ? "：" + chk.note : ""}</div> : null}
                    <div style={{ fontSize: 12, lineHeight: 1.7 }}>{s[1].map(([n, u], i) => <div key={i}>・<a href={u} target="_blank" rel="noopener noreferrer" style={{ color: C.blue }}>{n}</a></div>)}</div>
                  </div>
                );
              })}
            </CcFold>
          </>
        );
      })() : null}
      </CcFoldScope>
    </div>
  );
}
