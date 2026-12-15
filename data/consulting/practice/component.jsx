// ============ 実務の型（業務改革の進め方・チェンジマネジメント・デリバリーの基本・Excel・PowerPoint の基本・実務クイズ） ============
// 原稿：data/consulting/practice/*.json（書き下ろし。題材の会社・数値はすべて架空）。部品は data/consulting/practice/emit.py で作る。部品を手で直さない。
// 中身は日本語だけ（英語の表示では見出しだけ英語にし、「日本語のみ」と出す）。
// 見た目の共通部品（CcHead・CcFold・CcFoldScope・CcFoldBar・CcEnNote・ccPill）は 025-CAREER.jsx のものを使う。

const PR_QKEY = "consulting_practice_quiz_v1";   // 実務クイズの解答記録 { 問題の添字: { ok, t } }（添字は PRACTICE_QUIZ の並び。問題は末尾に足すだけ）
const PR_DKEY = "consulting_practice_drill_v1";  // グラフ選択ドリルの解答記録 { ドリルの添字: { ok, t } }
// 実務クイズの範囲（t の値・開くタブ・色）。並びは Mastery Track の内訳（MASTERY_COUNTS.practiceT）の順。足すときは末尾に足す
const PR_T = [["業務改革", "bpr", C.blue], ["デリバリー", "delivery", C.teal], ["ツール", "tools", C.gold], ["チェンジ", "change", C.violet]];
const PR_KIND = { start: ["開始", C.green, "#E7F8EF"], task: ["作業", C.blue, "#EEF2FF"], decision: ["判断", C.amber, "#FFF4E0"], doc: ["帳票", C.violet, "#F3EFFF"], end: ["終了", C.crimson, "#FDECEE"] };
const PR_MONO = "ui-monospace, Menlo, Consolas, monospace";
const prLoad = async (k) => { try { const r = await window.storage.get(k); return r && r.value ? JSON.parse(r.value) || {} : {}; } catch (e) { return {}; } };
const prSave = (k, v) => { try { window.storage.set(k, JSON.stringify(v)); } catch (e) { /* 保存できなくても解ける */ } };
const prH = (t, sub) => (
  <div style={{ margin: "4px 0 8px" }}>
    <div style={{ fontSize: 12, fontWeight: 800, color: C.sub, letterSpacing: 0.5 }}>{t}</div>
    {sub ? <div style={{ fontSize: 11.5, color: C.sub, marginTop: 1 }}>{sub}</div> : null}
  </div>
);
function PrBullets({ items, mark = "・", col }) {
  return (
    <ul style={{ listStyle: "none", padding: 0, margin: "0 0 4px" }}>
      {items.map((x, i) => <li key={i} style={{ display: "flex", gap: 6, fontSize: 13, lineHeight: 1.75, marginBottom: 3 }}><span style={{ flex: "0 0 auto", color: col || C.sub, fontWeight: 800 }}>{mark}</span><span style={{ minWidth: 0 }}>{x}</span></li>)}
    </ul>
  );
}
function PrTN({ items, num = true, col }) {
  return (
    <ol style={{ listStyle: "none", padding: 0, margin: "0 0 4px" }}>
      {items.map((x, i) => (
        <li key={i} style={{ display: "flex", gap: 9, alignItems: "flex-start", padding: "7px 0", borderTop: i ? `1px solid ${C.line}` : "none" }}>
          {num ? <span style={{ flex: "0 0 auto", width: 22, height: 22, borderRadius: 11, background: col || C.ink, color: "#fff", fontSize: 11, fontWeight: 800, display: "inline-flex", alignItems: "center", justifyContent: "center", marginTop: 1 }}>{i + 1}</span> : null}
          <span style={{ minWidth: 0 }}><b style={{ display: "block", fontSize: 13.5, color: C.ink, lineHeight: 1.5 }}>{x.t}</b><span style={{ display: "block", fontSize: 12.8, lineHeight: 1.75, color: C.txt }}>{x.n}</span></span>
        </li>
      ))}
    </ol>
  );
}
function PrTable({ head, rows, min = 560, mono }) {
  return (
    <div style={{ overflowX: "auto", margin: "6px 0", WebkitOverflowScrolling: "touch" }}>
      <table style={{ borderCollapse: "collapse", fontSize: 12.5, width: "100%", minWidth: min }}>
        <thead><tr>{head.map((h, i) => <th key={i} style={{ textAlign: "left", background: "#F1F4F9", border: `1px solid ${C.line}`, padding: "6px 8px", whiteSpace: "nowrap" }}>{h}</th>)}</tr></thead>
        <tbody>{rows.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j} style={{ border: `1px solid ${C.line}`, padding: "6px 8px", verticalAlign: "top", lineHeight: 1.65, fontWeight: j === 0 ? 700 : 400, fontFamily: mono && mono.includes(j) ? PR_MONO : undefined, fontSize: mono && mono.includes(j) ? 12 : undefined }}>{c}</td>)}</tr>)}</tbody>
      </table>
    </div>
  );
}
const prNote = (children, col = C.gold, bg = "#FFF8E6") => <div style={{ fontSize: 12.8, lineHeight: 1.75, background: bg, borderLeft: `3px solid ${col}`, borderRadius: "0 8px 8px 0", padding: "8px 11px", margin: "8px 0" }}>{children}</div>;
const prChip = (on, col) => ({ fontSize: 12.5, fontWeight: 700, fontFamily: sans, cursor: "pointer", borderRadius: 999, padding: "6px 13px", border: `1.5px solid ${on ? col : C.line}`, background: on ? col : "#fff", color: on ? "#fff" : C.txt });
const prBtn = (primary) => ({ fontSize: 13, fontWeight: 700, fontFamily: sans, cursor: "pointer", borderRadius: 8, padding: "9px 18px", border: primary ? "none" : `1.5px solid ${C.line}`, background: primary ? C.ink : "#fff", color: primary ? "#fff" : C.ink });
// 触って印を付けるだけの確認リスト（保存しない。その場の点検用）
function PrChecklist({ items, col = C.teal, split }) {
  const [on, setOn] = useState({});
  const n = Object.values(on).filter(Boolean).length;
  return (
    <div>
      <div style={{ fontSize: 11.5, color: C.sub, marginBottom: 4 }}>{n} / {items.length} 確認済み（印は保存しない）</div>
      {items.map((x, i) => {
        const k = split ? x.indexOf("：") : -1;
        return (
          <label key={i} style={{ display: "flex", gap: 8, alignItems: "flex-start", fontSize: 13, lineHeight: 1.7, padding: "4px 0", cursor: "pointer" }}>
            <input type="checkbox" checked={!!on[i]} onChange={() => setOn({ ...on, [i]: !on[i] })} style={{ marginTop: 5, accentColor: col, flex: "0 0 auto" }} />
            <span style={{ minWidth: 0, color: on[i] ? C.sub : C.txt }}>{k > 0 ? <><b style={{ color: C.ink }}>{x.slice(0, k)}</b>：{x.slice(k + 1)}</> : x}</span>
          </label>
        );
      })}
    </div>
  );
}

// ---------- 業務フロー図（スイムレーン）：レーン＝行、手順＝列。判断の矢印は next[0]＝はい、next[1]＝いいえ ----------
function prWrap(t, n) { const out = []; for (let i = 0; i < t.length; i += n) out.push(t.slice(i, i + n)); return out.slice(0, 3); }
function PrSwimlane({ ex }) {
  const LW = 62, CW = 128, RH = 104, NW = 94, NH = 50, DW = 48, DH = 32, PAD = 6;
  const lanes = ex.lanes, nodes = ex.answer;
  const W = LW + nodes.length * CW + 10, H = lanes.length * RH + PAD * 2;
  const pos = nodes.map((n, i) => ({ x: LW + i * CW + CW / 2, y: PAD + lanes.indexOf(n.lane) * RH + RH / 2, r: lanes.indexOf(n.lane), c: i }));
  const occ = new Set(pos.map((p) => p.r + ":" + p.c));
  const hw = (i) => (nodes[i].kind === "decision" ? DW : NW / 2), hh = (i) => (nodes[i].kind === "decision" ? DH : NH / 2);
  const freeRow = (r, c0, c1) => { for (let c = Math.min(c0, c1) + 1; c < Math.max(c0, c1); c++) if (occ.has(r + ":" + c)) return false; return true; };
  const edges = [];
  nodes.forEach((n, i) => n.next.forEach((j, k) => {
    const a = pos[i], b = pos[j];
    const lab = n.kind === "decision" ? (k === 0 ? "はい" : "いいえ") : null;
    const col = lab ? (k === 0 ? C.green : C.crimson) : "#7A889E";
    let d, lx, ly;
    if (a.r === b.r && j > i && freeRow(a.r, a.c, b.c)) {           // 同じレーンで間が空いている：まっすぐ右へ
      d = `M${a.x + hw(i)},${a.y} H${b.x - hw(j) - 2}`; lx = a.x + hw(i) + 6; ly = a.y - 6;
    } else if (a.r === b.r) {                                         // 同じレーンで間に手順がある：下を回る
      const yb = a.y + RH / 2 - 8;
      d = `M${a.x},${a.y + hh(i)} V${yb} H${b.x} V${b.y + hh(j) + 2}`; lx = a.x + 6; ly = yb - 4;
    } else if (n.kind !== "decision" && b.c > a.c && freeRow(a.r, a.c, b.c + 1)) { // 別のレーン（判断以外）：自分のレーンを横へ動いてから相手の上か下に入る
      const up = b.y < a.y;
      d = `M${a.x + hw(i)},${a.y} H${b.x + 12} V${b.y + (up ? hh(j) + 2 : -hh(j) - 2)}`; lx = a.x + hw(i) + 6; ly = a.y - 6;
    } else if (freeRow(b.r, a.c, b.c) || b.c <= a.c) {               // 別のレーン（判断の分かれ道など）：自分の列で縦に動いてから相手のレーンを横へ
      const up = b.y < a.y;
      d = `M${a.x},${a.y + (up ? -hh(i) : hh(i))} V${b.y} H${b.x - hw(j) - 2}`; lx = a.x + 6; ly = a.y + (up ? -hh(i) - 8 : hh(i) + 14);
    } else {                                                          // 相手のレーンの途中がふさがっている：手前の列の隙間で縦に動く
      const xm = b.x - CW / 2;
      d = `M${a.x + hw(i)},${a.y} H${xm} V${b.y} H${b.x - hw(j) - 2}`; lx = a.x + hw(i) + 6; ly = a.y - 6;
    }
    edges.push({ d, lab, lx, ly, col, key: i + "-" + j });
  }));
  return (
    <div style={{ overflowX: "auto", border: `1px solid ${C.line}`, borderRadius: 10, background: "#fff", WebkitOverflowScrolling: "touch" }}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} role="img" aria-label="現行業務フロー図（模範解答）" style={{ display: "block", fontFamily: sans }}>
        <defs>{[["g", "#7A889E"], ["y", C.green], ["n", C.crimson]].map(([k, c]) => <marker key={k} id={"prArrow-" + k} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill={c} /></marker>)}</defs>
        {lanes.map((l, r) => (
          <g key={l}>
            <rect x={0} y={PAD + r * RH} width={W} height={RH} fill={r % 2 ? "#FFFFFF" : "#F6F8FB"} />
            <line x1={0} x2={W} y1={PAD + r * RH} y2={PAD + r * RH} stroke={C.line} />
            <rect x={0} y={PAD + r * RH} width={LW - 6} height={RH} fill="#EAEFF6" />
            <text x={(LW - 6) / 2} y={PAD + r * RH + RH / 2 + 4} textAnchor="middle" fontSize="12.5" fontWeight="800" fill={C.ink}>{l}</text>
          </g>
        ))}
        <line x1={0} x2={W} y1={PAD + lanes.length * RH} y2={PAD + lanes.length * RH} stroke={C.line} />
        {edges.map((e) => <path key={e.key} d={e.d} fill="none" stroke={e.col} strokeWidth={e.lab ? 1.8 : 1.4} markerEnd={`url(#prArrow-${e.lab ? (e.lab === "はい" ? "y" : "n") : "g"})`} />)}
        {edges.filter((e) => e.lab).map((e) => <text key={"l" + e.key} x={e.lx} y={e.ly} fontSize="11" fontWeight="800" fill={e.col} stroke="#fff" strokeWidth="3" paintOrder="stroke">{e.lab}</text>)}
        {nodes.map((n, i) => {
          const p = pos[i], K = PR_KIND[n.kind], w = hw(i), h = hh(i);
          const lines = prWrap(n.t, n.kind === "decision" ? 6 : 7);
          let shape;
          if (n.kind === "decision") shape = <polygon points={`${p.x},${p.y - h} ${p.x + w},${p.y} ${p.x},${p.y + h} ${p.x - w},${p.y}`} fill={K[2]} stroke={K[1]} strokeWidth="1.6" />;
          else if (n.kind === "doc") shape = <path d={`M${p.x - w},${p.y - h} H${p.x + w} V${p.y + h - 6} Q${p.x + w / 2},${p.y + h + 6} ${p.x},${p.y + h - 3} T${p.x - w},${p.y + h - 6} Z`} fill={K[2]} stroke={K[1]} strokeWidth="1.6" />;
          else shape = <rect x={p.x - w} y={p.y - h} width={w * 2} height={h * 2} rx={n.kind === "task" ? 6 : h} fill={K[2]} stroke={K[1]} strokeWidth="1.6" />;
          return (
            <g key={i}>
              {shape}
              <text x={p.x - w} y={p.y - h - 5} fontSize="10" fontWeight="800" fill={K[1]}>{i + 1}・{K[0]}</text>
              {lines.map((s, k) => <text key={k} x={p.x} y={p.y + (k - (lines.length - 1) / 2) * 14 + 4} textAnchor="middle" fontSize="11.5" fill={C.txt}>{s}</text>)}
            </g>
          );
        })}
      </svg>
    </div>
  );
}
function PrKindLegend() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "4px 14px", fontSize: 12, color: C.sub, margin: "4px 0 8px" }}>
      {Object.entries(PR_KIND).map(([k, v]) => <span key={k} style={{ display: "inline-flex", alignItems: "center", gap: 5 }}><span style={{ width: 12, height: 12, borderRadius: k === "decision" ? 2 : 3, transform: k === "decision" ? "rotate(45deg) scale(.8)" : "none", background: v[2], border: `1.5px solid ${v[1]}` }} />{v[0]}</span>)}
      <span><b style={{ color: C.green }}>はい</b>／<b style={{ color: C.crimson }}>いいえ</b>＝判断から出る矢印</span>
    </div>
  );
}
const prKindPill = (k) => ccPill(PR_KIND[k][0], PR_KIND[k][1]);

// ---------- 1. 業務改革の進め方 ----------
function PrStages({ stages }) {
  const [i, setI] = useState(0);
  const s = stages[i];
  const top = useRef(null);
  const pick = (k) => { setI(k); try { top.current && top.current.getBoundingClientRect().top < 0 && top.current.scrollIntoView({ block: "start", behavior: "smooth" }); } catch (e) { /* 何もしない */ } };
  return (
    <div ref={top} style={{ background: "#fff", border: `1px solid ${C.line}`, borderRadius: 12, marginBottom: 14 }}>
      <div role="tablist" aria-label="8つの段階" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(min(100%,150px),1fr))", gap: 6, padding: 12, borderBottom: `1px solid ${C.line}` }}>
        {stages.map((x, k) => {
          const on = k === i;
          return (
            <button key={x.id} role="tab" aria-selected={on} className="cc-btn" onClick={() => pick(k)}
              style={{ display: "flex", gap: 7, alignItems: "center", textAlign: "left", cursor: "pointer", fontFamily: sans, borderRadius: 9, padding: "7px 9px", border: `1.5px solid ${on ? C.violet : C.line}`, background: on ? "#F3EFFF" : "#fff" }}>
              <span style={{ flex: "0 0 auto", width: 22, height: 22, borderRadius: 11, background: on ? C.violet : k < i ? "#B9A8FF" : C.paper, color: on || k < i ? "#fff" : C.sub, fontSize: 11.5, fontWeight: 800, display: "inline-flex", alignItems: "center", justifyContent: "center" }}>{k + 1}</span>
              <span style={{ fontSize: 12.5, fontWeight: on ? 800 : 600, color: on ? C.ink : C.txt, lineHeight: 1.35 }}>{x.t}</span>
            </button>
          );
        })}
      </div>
      <div style={{ padding: "14px 16px 16px" }}>
        <div style={{ fontSize: 11.5, fontWeight: 800, color: C.violet, letterSpacing: 0.5 }}>STEP {i + 1} / {stages.length}</div>
        <h3 style={{ fontFamily: serif, fontSize: 20, margin: "2px 0 8px", color: C.ink }}>{s.t}</h3>
        {prNote(<><b>この段階のねらい：</b>{s.goal}</>, C.violet, "#F6F3FF")}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,320px),1fr))", gap: "6px 22px", marginTop: 10 }}>
          <div>{prH(`やること（${s.tasks.length}）`)}<PrTN items={s.tasks} col={C.violet} /></div>
          <div>
            {prH(`成果物（${s.outputs.length}）`)}
            {s.outputs.map((o, k) => <div key={k} style={{ border: `1px solid ${C.line}`, borderLeft: `3px solid ${C.blue}`, borderRadius: 8, padding: "7px 10px", marginBottom: 6 }}><b style={{ fontSize: 13, color: C.ink }}>{o.t}</b><div style={{ fontSize: 12.5, lineHeight: 1.7, color: C.txt }}>{o.n}</div></div>)}
            {prH("よくある落とし穴")}
            <PrBullets items={s.pitfalls} mark="✕" col={C.crimson} />
          </div>
        </div>
        {prH("終わったかの確認（自分に問う）")}
        <PrChecklist key={s.id} items={s.check} col={C.violet} />
        {s.tips.map((x, k) => <React.Fragment key={k}>{prNote(<><b>コツ：</b>{x}</>)}</React.Fragment>)}
        <div style={{ display: "flex", justifyContent: "space-between", gap: 8, marginTop: 12 }}>
          <button className="cc-btn" disabled={i === 0} onClick={() => pick(i - 1)} style={{ ...prBtn(false), opacity: i === 0 ? 0.4 : 1, cursor: i === 0 ? "default" : "pointer" }}>← 前の段階</button>
          <button className="cc-btn" disabled={i === stages.length - 1} onClick={() => pick(i + 1)} style={{ ...prBtn(true), opacity: i === stages.length - 1 ? 0.4 : 1, cursor: i === stages.length - 1 ? "default" : "pointer" }}>次の段階 →</button>
        </div>
      </div>
    </div>
  );
}
function PrFlowExercise({ ex }) {
  const [show, setShow] = useState(false);
  return (
    <div style={{ background: "#fff", border: `1px solid ${C.line}`, borderTop: `4px solid ${C.amber}`, borderRadius: 12, padding: "14px 16px 16px", marginBottom: 14 }}>
      <div style={{ fontSize: 11.5, fontWeight: 800, color: C.amber, letterSpacing: 0.5 }}>EXERCISE</div>
      <h3 style={{ fontFamily: serif, fontSize: 19, margin: "2px 0 8px", color: C.ink }}>{ex.title}</h3>
      <p style={{ fontSize: 13, lineHeight: 1.8, margin: "0 0 8px" }}>{ex.company}</p>
      {prH(`聞き取りメモ（${ex.memo.length}件）`)}
      <div style={{ background: "#FBFAF6", border: `1px dashed ${C.line}`, borderRadius: 8, padding: "8px 12px" }}><PrBullets items={ex.memo} mark="—" /></div>
      {prNote(<><b>課題：</b>{ex.task}</>, C.amber, "#FFF6E8")}
      <div style={{ fontSize: 12, color: C.sub, margin: "0 0 10px" }}>レーン：{ex.lanes.join("・")}。紙に描いてから模範解答と見比べる。</div>
      <button className="cc-btn" aria-expanded={show} onClick={() => setShow(!show)} style={prBtn(!show)}>{show ? "模範解答を隠す" : "模範解答を見る"}</button>
      {show ? (
        <div style={{ marginTop: 14 }}>
          {prH("模範解答：現行の業務フロー図", "横にスクロールできる。番号は手順の順番")}
          <PrKindLegend />
          <PrSwimlane ex={ex} />
          {prH("手順の一覧")}
          <ol style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(min(100%,260px),1fr))", gap: "2px 16px" }}>
            {ex.answer.map((n, i) => (
              <li key={i} style={{ fontSize: 12.5, lineHeight: 1.6, padding: "4px 0", borderBottom: `1px solid ${C.line}` }}>
                <b style={{ color: C.ink }}>{i + 1}.</b> {prKindPill(n.kind)}<span style={{ color: C.sub }}>{n.lane}：</span>{n.t}
                {n.kind === "decision" ? <span style={{ color: C.sub }}>（<b style={{ color: C.green }}>はい</b>→{n.next[0] + 1}・<b style={{ color: C.crimson }}>いいえ</b>→{n.next[1] + 1}）</span>
                  : n.next.length && n.next[0] !== i + 1 ? <span style={{ color: C.sub }}>（→{n.next[0] + 1}）</span> : null}
              </li>
            ))}
          </ol>
          {prH("読み解きのポイント")}
          <PrTN items={ex.notes.map((x) => ({ t: "", n: x }))} col={C.amber} />
          {prH("自己採点の観点")}
          <PrChecklist items={ex.rubric} col={C.amber} />
        </div>
      ) : null}
    </div>
  );
}
function PrMatrix({ m }) {
  const cell = (c, col, bg) => (
    <div style={{ background: bg, border: `1.5px solid ${col}`, borderRadius: 10, padding: "10px 11px", minWidth: 0 }}>
      <div style={{ fontSize: 13, fontWeight: 800, color: col, lineHeight: 1.45 }}>{c.t}</div>
      <div style={{ fontSize: 12.3, lineHeight: 1.7, color: C.txt, marginTop: 3 }}>{c.n}</div>
    </div>
  );
  const ax = { fontSize: 11.5, fontWeight: 800, color: C.sub };
  // cells の並びは [効果大・実現性高, 効果大・実現性低, 効果小・実現性高, 効果小・実現性低]（emit.py が確かめる）。右ほど実現性が高く、上ほど効果が大きい
  return (
    <div style={{ display: "grid", gridTemplateColumns: "22px minmax(0,1fr) minmax(0,1fr)", gap: 8, alignItems: "stretch" }}>
      <div style={{ ...ax, gridRow: "1 / 3", writingMode: "vertical-rl", transform: "rotate(180deg)", textAlign: "center" }}>{m.y}　小 ← → 大</div>
      {cell(m.cells[1], C.blue, "#EEF3FF")}
      {cell(m.cells[0], C.green, "#E9F8F0")}
      {cell(m.cells[3], C.sub, "#F4F6F9")}
      {cell(m.cells[2], C.gold, "#FFF8E6")}
      <div />
      <div style={{ ...ax, gridColumn: "2 / 4", textAlign: "center" }}>{m.x}　低 ← → 高</div>
    </div>
  );
}
function PracticeBprTab({ lang }) {
  const B = PRACTICE.bpr;
  return (
    <CcFoldScope scope="pbpr"><div>
      <CcEnNote lang={lang} />
      <CcHead eyebrow="PRACTICE · BUSINESS PROCESS REFORM" title="業務改革の進め方 — 8つの段階" lead={B.lead}
        stats={[[String(B.stages.length), "段階"], [String(B.stages.reduce((a, s) => a + s.tasks.length, 0)), "やること"], [String(B.stages.reduce((a, s) => a + s.outputs.length, 0)), "成果物"], [String(B.flow_exercise.answer.length), "演習の手順"]]} />
      <PrStages stages={B.stages} />
      <PrFlowExercise ex={B.flow_exercise} />
      <CcFoldBar />
      <CcFold id="gap" defaultOpen title={B.gap_example.title} meta={`${B.gap_example.rows.length}行 × ${B.gap_example.cols.join("・")}`}>
        <PrTable head={B.gap_example.cols} rows={B.gap_example.rows} min={760} />
        <div style={{ fontSize: 11.5, color: C.sub }}>※ 題材は演習と同じ架空の会社。表は横にスクロールできる。</div>
      </CcFold>
      <CcFold id="matrix" defaultOpen title={B.priority_matrix.title} meta={B.priority_matrix.cells.map((c) => c.t.replace(/^.*（|）$/g, "")).join("・")}>
        <PrMatrix m={B.priority_matrix} />
      </CcFold>
      <div style={{ margin: "22px 0 6px", paddingBottom: 6, borderBottom: `1px solid ${C.line}` }}>
        <div style={{ fontSize: 11.5, fontWeight: 800, color: C.violet, letterSpacing: 0.5 }}>DEEP DIVE</div>
        <div style={{ fontFamily: serif, fontSize: 19, fontWeight: 700, color: C.ink }}>段階を深掘りする道具</div>
      </div>
      <CcFold id="asis" defaultOpen title={B.asis_tools.title} meta={`${B.asis_tools.tools.length}つの道具・段階②で使う`}>
        <p style={{ fontSize: 13, lineHeight: 1.8, margin: "0 0 8px" }}>{B.asis_tools.lead}</p>
        <PrAsisTools tools={B.asis_tools.tools} />
      </CcFold>
      <CcFold id="depth" defaultOpen title={B.depth.title} meta={`浅い分析と深い分析 ${B.depth.rows.length}例・段階④で使う`}>
        <p style={{ fontSize: 13, lineHeight: 1.8, margin: "0 0 8px" }}>{B.depth.lead}</p>
        <PrTable head={B.depth.cols} rows={B.depth.rows} min={820} />
        {prH("深さを確かめる3つの問い")}
        <PrBullets items={B.depth.tests} mark="?" col={C.violet} />
      </CcFold>
      <CcFold id="patterns" defaultOpen title={B.patterns.title} meta={`${B.patterns.items.length}つの問い・段階⑤で使う`}>
        <p style={{ fontSize: 13, lineHeight: 1.8, margin: "0 0 8px" }}>{B.patterns.lead}</p>
        <PrTable head={["打ち手", "自分に問うこと", "例（架空のB社など）"]} rows={B.patterns.items.map((x, i) => [(i + 1) + ". " + x.t, x.q, x.ex])} min={640} />
        {prNote(<><b>コツ：</b>{B.patterns.note}</>)}
      </CcFold>
      <div style={{ fontSize: 11.5, color: C.sub, lineHeight: 1.7 }}>※ 一般的な進め方を書き下ろしたもの。会社名・数値はすべて架空。</div>
    </div></CcFoldScope>
  );
}

// 現状把握の道具箱：道具を選んで中身を見る（1つずつ開く）
function PrAsisTools({ tools }) {
  const [i, setI] = useState(0);
  const x = tools[i];
  return (
    <div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 10 }} role="tablist" aria-label="現状把握の道具">
        {tools.map((t, k) => <button key={t.id} role="tab" aria-selected={k === i} className="cc-btn" onClick={() => setI(k)} style={prChip(k === i, C.violet)}>{k + 1}. {t.t}</button>)}
      </div>
      <div style={{ border: `1px solid ${C.line}`, borderLeft: `3px solid ${C.violet}`, borderRadius: 10, padding: "10px 14px", background: "#fff" }}>
        <div style={{ fontSize: 15, fontWeight: 800, color: C.ink }}>{x.t}</div>
        {prNote(<><b>何のために：</b>{x.purpose}</>, C.violet, "#F6F3FF")}
        {prH(`進め方（${x.how.length}）`)}
        <PrTN items={x.how.map((n) => ({ t: "", n }))} col={C.violet} />
        {x.sheet ? <>{prH(x.sheet.title, "横にスクロールできる。数値は架空")}<PrTable head={x.sheet.cols} rows={x.sheet.rows} min={760} /></> : null}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,300px),1fr))", gap: "4px 22px" }}>
          <div>{prH("終わったかの確認")}<PrChecklist key={x.id} items={x.check} col={C.violet} /></div>
          <div>{prH("よくある落とし穴")}<PrBullets items={[x.pit]} mark="✕" col={C.crimson} /></div>
        </div>
      </div>
    </div>
  );
}

// ---------- 2. チェンジマネジメント ----------
// 4つの局面：気持ちの高さを曲線で示す（形は説明用の模式図で、測った値ではない）
function PrCurve({ stages }) {
  const W = 640, H = 150, xs = [80, 230, 400, 560], ys = [58, 112, 92, 40];
  const d = `M20,48 C60,48 ${xs[0] - 20},${ys[0]} ${xs[0]},${ys[0]} S${xs[1] - 50},${ys[1]} ${xs[1]},${ys[1]} S${xs[2] - 60},${ys[2]} ${xs[2]},${ys[2]} S${xs[3] - 60},${ys[3]} ${xs[3]},${ys[3]} L620,36`;
  const col = [C.sub, C.crimson, C.amber, C.green];
  return (
    <div style={{ overflowX: "auto", border: `1px solid ${C.line}`, borderRadius: 10, background: "#fff", WebkitOverflowScrolling: "touch", marginBottom: 10 }}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} role="img" aria-label="変化を受け止める4つの局面の模式図" style={{ display: "block", fontFamily: sans }}>
        <line x1="20" x2="620" y1="132" y2="132" stroke={C.line} />
        <text x="22" y="146" fontSize="10.5" fill={C.sub}>時間 →</text>
        <text x="22" y="16" fontSize="10.5" fill={C.sub}>受け入れの度合い・仕事の調子（模式図）</text>
        <path d={d} fill="none" stroke={C.violet} strokeWidth="2.4" />
        {stages.map((s, i) => (
          <g key={i}>
            <circle cx={xs[i]} cy={ys[i]} r="6" fill="#fff" stroke={col[i]} strokeWidth="2.4" />
            <text x={xs[i]} y={ys[i] + (i === 1 || i === 2 ? 24 : -12)} textAnchor="middle" fontSize="12.5" fontWeight="800" fill={col[i]}>{i + 1}. {s.t}</text>
          </g>
        ))}
      </svg>
    </div>
  );
}
// パワーマップ：上ほど影響力が大きく、右ほど賛成。cells の並びは [大・反対, 大・賛成, 小・反対, 小・賛成]（emit.py が確かめる）
function PrPowerMap({ m, people }) {
  const cell = (c, col, bg, who) => (
    <div style={{ background: bg, border: `1.5px solid ${col}`, borderRadius: 10, padding: "10px 11px", minWidth: 0 }}>
      <div style={{ fontSize: 13, fontWeight: 800, color: col, lineHeight: 1.45 }}>{c.t}</div>
      <div style={{ fontSize: 12.3, lineHeight: 1.7, color: C.txt, marginTop: 3 }}>{c.n}</div>
      {who && who.length ? <div style={{ marginTop: 6 }}>{who.map((w) => <span key={w} style={{ display: "inline-block", fontSize: 12, fontWeight: 700, background: "#fff", border: `1px solid ${col}`, color: C.ink, borderRadius: 999, padding: "2px 9px", margin: "0 5px 4px 0" }}>{w}</span>)}</div> : null}
    </div>
  );
  const ax = { fontSize: 11.5, fontWeight: 800, color: C.sub };
  const at = (p, s) => (people || []).filter((x) => x.power === p && x.stance === s).map((x) => x.who);
  const mid = (people || []).filter((x) => x.stance === "中立/不明");
  return (
    <div>
      <div style={{ display: "grid", gridTemplateColumns: "22px minmax(0,1fr) minmax(0,1fr)", gap: 8, alignItems: "stretch" }}>
        <div style={{ ...ax, gridRow: "1 / 3", writingMode: "vertical-rl", transform: "rotate(180deg)", textAlign: "center" }}>{m.y}　小 ← → 大</div>
        {cell(m.cells[0], C.crimson, "#FDEEEF", people && at("大", "反対"))}
        {cell(m.cells[1], C.green, "#E9F8F0", people && at("大", "賛成"))}
        {cell(m.cells[2], C.amber, "#FFF6E8", people && at("小", "反対"))}
        {cell(m.cells[3], C.blue, "#EEF3FF", people && at("小", "賛成"))}
        <div />
        <div style={{ ...ax, gridColumn: "2 / 4", textAlign: "center" }}>{m.x}　反対 ← → 賛成</div>
      </div>
      {mid.length ? <div style={{ fontSize: 12.5, color: C.sub, marginTop: 8 }}>中立・不明（早めに会って確かめる）：{mid.map((x) => <span key={x.who} style={{ display: "inline-block", fontSize: 12, fontWeight: 700, background: "#fff", border: `1px dashed ${C.sub}`, color: C.ink, borderRadius: 999, padding: "2px 9px", margin: "0 5px 4px 0" }}>{x.who}（影響力{x.power}）</span>)}</div> : null}
    </div>
  );
}
function PrPowerExercise({ ex, m }) {
  const [show, setShow] = useState(false);
  return (
    <div style={{ background: "#fff", border: `1px solid ${C.line}`, borderTop: `4px solid ${C.amber}`, borderRadius: 12, padding: "14px 16px 16px", marginBottom: 14 }}>
      <div style={{ fontSize: 11.5, fontWeight: 800, color: C.amber, letterSpacing: 0.5 }}>EXERCISE</div>
      <h3 style={{ fontFamily: serif, fontSize: 19, margin: "2px 0 8px", color: C.ink }}>{ex.title}</h3>
      <p style={{ fontSize: 13, lineHeight: 1.8, margin: "0 0 8px" }}>{ex.company}</p>
      {prH(`関係者のメモ（${ex.memo.length}件）`)}
      <div style={{ background: "#FBFAF6", border: `1px dashed ${C.line}`, borderRadius: 8, padding: "8px 12px" }}><PrBullets items={ex.memo} mark="—" /></div>
      {prNote(<><b>課題：</b>{ex.task}</>, C.amber, "#FFF6E8")}
      <button className="cc-btn" aria-expanded={show} onClick={() => setShow(!show)} style={prBtn(!show)}>{show ? "模範解答を隠す" : "模範解答を見る"}</button>
      {show ? (
        <div style={{ marginTop: 14 }}>
          {prH("模範解答：パワーマップ")}
          <PrPowerMap m={m} people={ex.answer} />
          {prH("だれに・何をするか")}
          <PrTable head={["関係者", "影響力", "姿勢", "働きかけ"]} rows={ex.answer.map((x) => [x.who, x.power, x.stance, x.act])} min={640} />
          {prH("読み解きのポイント")}
          <PrTN items={ex.notes.map((n) => ({ t: "", n }))} col={C.amber} />
          {prH("自己採点の観点")}
          <PrChecklist items={ex.rubric} col={C.amber} />
        </div>
      ) : null}
    </div>
  );
}
function PracticeChangeTab({ lang }) {
  const X = PRACTICE.change;
  return (
    <CcFoldScope scope="pchg"><div>
      <CcEnNote lang={lang} />
      <CcHead eyebrow="PRACTICE · CHANGE MANAGEMENT" title="チェンジマネジメント — 人が動いて初めて改革になる" lead={X.lead}
        stats={[[String(X.curve.stages.length), "局面"], [String(X.roles.length), "役割"], [String(X.commitment.levels.length), "関わりの段階"], [String(X.resistance.length), "抵抗の種類"]]} />
      {prH(X.curve.title)}
      <p style={{ fontSize: 13, lineHeight: 1.8, margin: "0 0 8px" }}>{X.curve.lead}</p>
      <PrCurve stages={X.curve.stages} />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,220px),1fr))", gap: 8, marginBottom: 8 }}>
        {X.curve.stages.map((s, i) => (
          <div key={i} style={{ background: "#fff", border: `1px solid ${C.line}`, borderTop: `3px solid ${[C.sub, C.crimson, C.amber, C.green][i]}`, borderRadius: 10, padding: "9px 11px" }}>
            <div style={{ fontSize: 11, fontWeight: 800, color: [C.sub, C.crimson, C.amber, C.green][i] }}>局面 {i + 1}</div>
            <div style={{ fontSize: 15, fontWeight: 800, color: C.ink }}>{s.t}</div>
            <div style={{ fontSize: 12.3, lineHeight: 1.7, color: C.sub, marginTop: 3 }}>{s.voice}</div>
            <div style={{ fontSize: 12.3, lineHeight: 1.7, marginTop: 4 }}><b>見える兆し：</b>{s.sign}</div>
            <div style={{ fontSize: 12.3, lineHeight: 1.7, marginTop: 4 }}><b>支援する側がすること：</b>{s.act}</div>
          </div>
        ))}
      </div>
      {prNote(<><b>切替直後の落ち込み：</b>{X.curve.dip}</>, C.violet, "#F6F3FF")}
      <CcFoldBar />
      <CcFold id="roles" defaultOpen title="推進の役割" meta={X.roles.map((r) => r.t.replace(/（.*）/, "")).join("・")}>
        <PrTable head={["役割", "だれが", "何をするか", "よくある失敗"]} rows={X.roles.map((r) => [r.t, r.who, r.does, r.pit])} min={820} />
      </CcFold>
      <CcFold id="commit" defaultOpen title={X.commitment.title} meta={X.commitment.levels.map((l) => l.t).join(" → ")}>
        <p style={{ fontSize: 13, lineHeight: 1.8, margin: "0 0 8px" }}>{X.commitment.lead}</p>
        <ol style={{ listStyle: "none", padding: 0, margin: 0 }}>
          {X.commitment.levels.map((l, i) => (
            <li key={i} style={{ display: "grid", gridTemplateColumns: "34px minmax(0,1fr)", gap: 10, padding: "8px 0", borderTop: i ? `1px solid ${C.line}` : "none", marginLeft: `${Math.min(i, 5) * 2}%` }}>
              <span style={{ width: 30, height: 30, borderRadius: 8, background: C.violet, opacity: 0.45 + i * 0.11, color: "#fff", fontWeight: 800, display: "inline-flex", alignItems: "center", justifyContent: "center" }}>{i + 1}</span>
              <span style={{ minWidth: 0 }}><b style={{ fontSize: 14, color: C.ink }}>{l.t}</b>
                <span style={{ display: "block", fontSize: 12.5, lineHeight: 1.7 }}><span style={{ color: C.sub }}>確かめ方：</span>{l.sign}</span>
                <span style={{ display: "block", fontSize: 12.5, lineHeight: 1.7 }}><span style={{ color: C.sub }}>次の段に上げる働きかけ：</span>{l.push}</span></span>
            </li>
          ))}
        </ol>
      </CcFold>
      <CcFold id="power" defaultOpen title={X.powermap.title} meta={`作り方${X.powermap.steps.length}手順・4つの区画`}>
        <p style={{ fontSize: 13, lineHeight: 1.8, margin: "0 0 8px" }}>{X.powermap.lead}</p>
        <PrPowerMap m={X.powermap} />
        {prH(`作り方（${X.powermap.steps.length}）`)}
        <PrTN items={X.powermap.steps.map((n) => ({ t: "", n }))} col={C.violet} />
        {X.powermap.cautions.map((c, i) => <React.Fragment key={i}>{prNote(<><b>注意：</b>{c}</>, C.crimson, "#FDEEEF")}</React.Fragment>)}
      </CcFold>
      <PrPowerExercise ex={X.exercise} m={X.powermap} />
      <CcFold id="stake" title={X.stakeholder.title} meta={`${X.stakeholder.rows.length}つのまとまり × ${X.stakeholder.cols.length - 1}つの観点`}>
        <PrTable head={X.stakeholder.cols} rows={X.stakeholder.rows} min={900} />
      </CcFold>
      <CcFold id="msg" title={X.messages.title} meta={`伝える中身${X.messages.themes.length}つ・相手別の例${X.messages.examples.length}`}>
        <p style={{ fontSize: 13, lineHeight: 1.8, margin: "0 0 8px" }}>{X.messages.lead}</p>
        <PrTN items={X.messages.themes} col={C.violet} />
        {prH("例：相手に合わせた芯の文（架空のB社）")}
        <PrTable head={["相手", "芯の文"]} rows={X.messages.examples} min={520} />
        {prH("伝え方の決まり")}
        <PrBullets items={X.messages.rules} mark="・" col={C.violet} />
      </CcFold>
      <CcFold id="plan" title={X.comm_plan.title} meta={`${X.comm_plan.rows.length}つの時期・${X.comm_plan.cols.slice(1).join("・")}`}>
        <PrTable head={X.comm_plan.cols} rows={X.comm_plan.rows} min={980} />
      </CcFold>
      <CcFold id="chan" title="伝える手段の使い分け" meta={`${X.channels.length}つの手段`}>
        <PrTable head={["手段", "向いていること", "気をつけること"]} rows={X.channels.map((c) => [c.t, c.good, c.bad])} min={640} />
      </CcFold>
      <CcFold id="resist" defaultOpen title="抵抗の5つの型と向き合い方" meta={X.resistance.map((r) => r.t).join("・")}>
        <PrTable head={["型", "よく聞く声", "背景", "向き合い方"]} rows={X.resistance.map((r) => [r.t, r.voice, r.why, r.act])} min={820} />
      </CcFold>
      <CcFold id="board" title={X.board.title} meta={X.board.cols.join(" → ")}>
        <p style={{ fontSize: 13, lineHeight: 1.8, margin: "0 0 8px" }}>{X.board.lead}</p>
        <div style={{ display: "grid", gridTemplateColumns: `repeat(${X.board.cols.length}, minmax(96px,1fr))`, gap: 6, overflowX: "auto", marginBottom: 8 }}>
          {X.board.cols.map((c, i) => <div key={c} style={{ background: "#F1F4F9", border: `1px solid ${C.line}`, borderRadius: 8, padding: "6px 8px", fontSize: 12.5, fontWeight: 800, color: C.ink, textAlign: "center" }}>{c}</div>)}
        </div>
        <PrBullets items={X.board.rules} mark="・" col={C.violet} />
      </CcFold>
      <CcFold id="kpi" defaultOpen title={X.kpi.title} meta={X.kpi.layers.map((l) => l.t.replace(/（.*）/, "")).join(" → ")}>
        <p style={{ fontSize: 13, lineHeight: 1.8, margin: "0 0 8px" }}>{X.kpi.lead}</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,230px),1fr))", gap: 8 }}>
          {X.kpi.layers.map((l, i) => (
            <div key={i} style={{ background: "#fff", border: `1px solid ${C.line}`, borderTop: `3px solid ${[C.sub, C.violet, C.green][i % 3]}`, borderRadius: 10, padding: "9px 11px" }}>
              <div style={{ fontSize: 14, fontWeight: 800, color: C.ink }}>{l.t}</div>
              <div style={{ fontSize: 12.3, lineHeight: 1.7, color: C.txt, margin: "3px 0 5px" }}>{l.n}</div>
              <PrBullets items={l.ex} mark="▸" col={[C.sub, C.violet, C.green][i % 3]} />
            </div>
          ))}
        </div>
        <PrBullets items={X.kpi.tips} mark="・" col={C.violet} />
      </CcFold>
      <CcFold id="pit" title="チェンジマネジメントのよくある失敗" meta={`${X.pitfalls.length}つ`}>
        <PrBullets items={X.pitfalls} mark="✕" col={C.crimson} />
      </CcFold>
      <div style={{ fontSize: 11.5, color: C.sub, lineHeight: 1.7 }}>※ 一般的な考え方を書き下ろしたもの。会社・人物・数値はすべて架空。</div>
    </div></CcFoldScope>
  );
}

// ---------- 3. デリバリーの基本 ----------
function PrSkill({ s, col }) {
  return (
    <CcFold id={s.id} title={s.t} accent={col} meta={`手順${s.steps.length}・型「${s.template.title}」・確認${s.check.length}`}>
      <p style={{ fontSize: 13, lineHeight: 1.8, margin: "0 0 8px" }}><b>なぜ大事か：</b>{s.why}</p>
      {prH(`手順（${s.steps.length}）`)}
      <PrTN items={s.steps} col={col} />
      {prH(`型：${s.template.title}`, "埋めた項目に印を付けて使う")}
      <div style={{ background: "#F8FAFC", border: `1px solid ${C.line}`, borderRadius: 8, padding: "6px 12px", marginBottom: 6 }}><PrChecklist items={s.template.fields} col={col} split /></div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,300px),1fr))", gap: "4px 22px" }}>
        <div>{prH("仕上がりの確認")}<PrBullets items={s.check} mark="□" col={col} /></div>
        <div>{prH("よくある落とし穴")}<PrBullets items={s.pitfalls} mark="✕" col={C.crimson} /></div>
      </div>
      {prNote(<><b>例：</b>{s.example}</>)}
    </CcFold>
  );
}
function PracticeDeliveryTab({ lang }) {
  const D = PRACTICE.delivery;
  const groups = useMemo(() => [...new Set(D.skills.map((s) => s.g))], []);
  const gCol = (g) => [C.blue, C.teal, C.violet, C.amber, C.gold, C.green][groups.indexOf(g) % 6];
  const [g, setG] = useState("all");
  return (
    <CcFoldScope scope="pdel"><div>
      <CcEnNote lang={lang} />
      <CcHead eyebrow="PRACTICE · DELIVERY" title="デリバリーの基本 — プロジェクトを回す型" lead={D.lead}
        stats={[[String(D.flow.length), "工程"], [String(D.roles.length), "職位"], [String(D.skills.length), "スキル"], [String(D.skills.reduce((a, s) => a + s.template.fields.length, 0)), "型の項目"]]} />
      {prH("提案から最終報告までの流れ")}
      <ol style={{ listStyle: "none", padding: 0, margin: "0 0 16px", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,200px),1fr))", gap: 8 }}>
        {D.flow.map((x, i) => (
          <li key={i} style={{ background: "#fff", border: `1px solid ${C.line}`, borderTop: `3px solid ${C.teal}`, borderRadius: 10, padding: "9px 11px" }}>
            <div style={{ fontSize: 11, fontWeight: 800, color: C.teal }}>STEP {i + 1}</div>
            <div style={{ fontSize: 14, fontWeight: 800, color: C.ink }}>{x.t}</div>
            <div style={{ fontSize: 12.3, lineHeight: 1.7, color: C.txt, marginTop: 2 }}>{x.n}</div>
          </li>
        ))}
      </ol>
      <CcFoldBar />
      <CcFold id="roles" title="職位ごとの役割" meta={D.roles.map((r) => r.t).join("・")}>
        <PrTable head={["職位", "役割と期待されること"]} rows={D.roles.map((r) => [r.t, r.n])} min={480} />
      </CcFold>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 6, margin: "16px 0 4px" }} role="group" aria-label="スキルの区分">
        <button className="cc-btn" onClick={() => setG("all")} style={prChip(g === "all", C.ink)}>全部（{D.skills.length}）</button>
        {groups.map((x) => <button key={x} className="cc-btn" onClick={() => setG(x)} style={prChip(g === x, gCol(x))}>{x}（{D.skills.filter((s) => s.g === x).length}）</button>)}
      </div>
      {groups.filter((x) => g === "all" || g === x).map((x) => (
        <div key={x}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, margin: "18px 0 8px", paddingBottom: 6, borderBottom: `1px solid ${C.line}` }}>
            <span style={{ width: 10, height: 10, borderRadius: 3, background: gCol(x) }} />
            <span style={{ fontSize: 16, fontWeight: 800, color: C.ink }}>{x}</span>
            <span style={{ fontSize: 11.5, color: C.sub, fontWeight: 700 }}>{D.skills.filter((s) => s.g === x).length}スキル</span>
          </div>
          {D.skills.filter((s) => s.g === x).map((s) => <PrSkill key={s.id} s={s} col={gCol(x)} />)}
        </div>
      ))}
      <div style={{ fontSize: 11.5, color: C.sub, lineHeight: 1.7 }}>※ 一般的な仕事の進め方を書き下ろしたもの。例の会社・数値はすべて架空。</div>
    </div></CcFoldScope>
  );
}

// ---------- 4. Excel・PowerPoint の基本 ----------
function PrSkillCards({ items, col }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(min(100%,300px),1fr))", gap: 10 }}>
      {items.map((x, i) => (
        <div key={i} style={{ border: `1px solid ${C.line}`, borderTop: `3px solid ${col}`, borderRadius: 10, padding: "10px 12px", background: "#fff", minWidth: 0 }}>
          <div style={{ fontSize: 14, fontWeight: 800, color: C.ink, lineHeight: 1.45, marginBottom: 4 }}>{x.t}</div>
          <PrTN items={x.steps.map((s) => ({ t: "", n: s }))} col={col} />
          <div style={{ fontSize: 12.3, lineHeight: 1.7, background: "#FDF1F2", borderRadius: 6, padding: "6px 9px" }}><b style={{ color: C.crimson }}>落とし穴：</b>{x.pit}</div>
        </div>
      ))}
    </div>
  );
}
function PrChartDrill({ items }) {
  const [i, setI] = useState(0);
  const [rec, setRec] = useState({});
  const [picked, setPicked] = useState(null);
  useEffect(() => { let ok = true; prLoad(PR_DKEY).then((v) => { if (ok) setRec(v); }); return () => { ok = false; }; }, []);
  // 選択肢の並びは問題ごとに決まった順（描き直しても変わらない）
  const opts = useMemo(() => items.map((x, k) => { const all = [x.a, ...x.w]; return seededPerm(k * 31 + 7, all.length).map((p) => all[p]); }), [items]);
  const x = items[i];
  const done = Object.keys(rec).filter((k) => items[+k]), okN = done.filter((k) => rec[k].ok).length;
  const choose = (o) => {
    if (picked != null) return;
    setPicked(o);
    const next = { ...rec, [i]: { ok: o === x.a, t: Date.now() } };
    setRec(next); prSave(PR_DKEY, next);
  };
  const go = (k) => { setI(k); setPicked(null); };
  return (
    <div>
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: 8, fontSize: 12, color: C.sub, marginBottom: 8 }}>
        <span>第 {i + 1} 問 / {items.length}</span>
        <span>解いた {done.length}・正解 {okN}</span>
      </div>
      <div style={{ fontSize: 14.5, fontWeight: 700, lineHeight: 1.7, color: C.ink, marginBottom: 10 }}>{x.q}<span style={{ display: "block", fontSize: 12.5, fontWeight: 500, color: C.sub }}>どのグラフを使うか。</span></div>
      <div style={{ display: "grid", gap: 7 }}>
        {opts[i].map((o) => {
          const isA = o === x.a, isP = o === picked, rev = picked != null;
          const bd = rev && isA ? C.green : rev && isP ? C.red : C.line;
          return (
            <button key={o} className="cc-btn" onClick={() => choose(o)} disabled={rev}
              style={{ textAlign: "left", fontFamily: sans, fontSize: 13.5, lineHeight: 1.5, padding: "10px 13px", borderRadius: 9, cursor: rev ? "default" : "pointer", border: `1.5px solid ${bd}`, background: rev && isA ? "#E9F8F0" : rev && isP ? "#FDECEC" : "#fff", color: C.txt }}>
              {rev && isA ? "✓ " : rev && isP ? "✕ " : ""}{o}
            </button>
          );
        })}
      </div>
      {picked != null ? prNote(<><b style={{ color: picked === x.a ? C.green : C.red }}>{picked === x.a ? "正解。" : `不正解。正解は「${x.a}」。`}</b>{x.why}</>, picked === x.a ? C.green : C.red, picked === x.a ? "#EFFAF4" : "#FEF2F2") : null}
      <div style={{ display: "flex", justifyContent: "space-between", gap: 8, marginTop: 10 }}>
        <button className="cc-btn" disabled={i === 0} onClick={() => go(i - 1)} style={{ ...prBtn(false), opacity: i === 0 ? 0.4 : 1 }}>← 前へ</button>
        <button className="cc-btn" onClick={() => go((i + 1) % items.length)} style={prBtn(true)}>{i === items.length - 1 ? "最初の問題へ" : "次の問題 →"}</button>
      </div>
    </div>
  );
}
function PracticeToolsTab({ lang }) {
  const T = PRACTICE.tools;
  const [app, setApp] = useState("all");
  return (
    <CcFoldScope scope="ptools"><div>
      <CcEnNote lang={lang} />
      <CcHead eyebrow="PRACTICE · EXCEL & POWERPOINT" title="Excel・PowerPoint の基本 — 速く正しく作る" lead={T.lead}
        stats={[[String(T.excel_funcs.length), "関数"], [String(T.excel_skills.length), "Excel の操作"], [String(T.ppt_skills.length), "PowerPoint の操作"], [String(T.chart_drill.length), "グラフ選択ドリル"]]} />
      <CcFoldBar />
      <CcFold id="funcs" defaultOpen title="Excel の基本関数" meta={T.excel_funcs.map((f) => f.f).join("・")}>
        <PrTable head={["関数", "できること", "書き方", "例", "落とし穴"]} rows={T.excel_funcs.map((f) => [f.f, f.what, f.syntax, f.ex, f.pit])} min={900} mono={[0, 2]} />
      </CcFold>
      <CcFold id="xl" title="Excel の操作" meta={T.excel_skills.map((x) => x.t.split("（")[0]).join("・")}>
        <PrSkillCards items={T.excel_skills} col={C.green} />
      </CcFold>
      <CcFold id="pp" title="PowerPoint の操作" meta={T.ppt_skills.map((x) => x.t.split("（")[0]).join("・")}>
        <PrSkillCards items={T.ppt_skills} col={C.amber} />
      </CcFold>
      <CcFold id="slide" defaultOpen title={`スライドの書き方（${T.slide_writing.length}の決まり）`} meta={T.slide_writing.map((x) => x.t).join("・")}>
        <PrTN items={T.slide_writing} col={C.ink} />
      </CcFold>
      <CcFold id="chart" title="グラフの選び方" meta={T.chart_guide.map((x) => x.purpose).join("・")}>
        <PrTable head={["伝えたいこと", "使うグラフ", "避けるもの"]} rows={T.chart_guide.map((x) => [x.purpose, x.chart, x.avoid])} min={640} />
      </CcFold>
      <CcFold id="drill" defaultOpen title="グラフ選択ドリル" meta={`${T.chart_drill.length}問。選ぶと正解と理由が出る（記録は端末に残る）`} accent={C.blue}>
        <PrChartDrill items={T.chart_drill} />
      </CcFold>
      <CcFold id="keys" title="よく使うショートカット" meta={`Excel ${T.shortcuts.filter((x) => x.app === "Excel").length}・PowerPoint ${T.shortcuts.filter((x) => x.app === "PowerPoint").length}`}>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 6 }}>
          {[["all", "全部"], ["Excel", "Excel"], ["PowerPoint", "PowerPoint"]].map(([k, l]) => <button key={k} className="cc-btn" onClick={() => setApp(k)} style={prChip(app === k, C.ink)}>{l}</button>)}
        </div>
        <PrTable head={["キー", "アプリ", "できること"]} rows={T.shortcuts.filter((x) => app === "all" || x.app === app).map((x) => [x.k, x.app, x.n])} min={420} mono={[0]} />
        <div style={{ fontSize: 11.5, color: C.sub }}>※ Windows 版のキー。Mac では Ctrl を ⌘ に読み替えるものが多い。</div>
      </CcFold>
    </div></CcFoldScope>
  );
}

// ---------- 5. 実務クイズ（記録は consulting_practice_quiz_v1 に { 添字: { ok, t } }） ----------
// ref（問題の元になった所）を画面上の場所の名前にする。知らない ref はそのまま出す
const PR_REF = {
  depth: "業務改革の進め方 › 分析を症状で止めない", patterns: "業務改革の進め方 › 打ち手の型",
  c_curve: "チェンジマネジメント › 変化を受け止める4つの局面", c_roles: "チェンジマネジメント › 推進の役割", c_commit: "チェンジマネジメント › 関わりの深さの6段階",
  c_power: "チェンジマネジメント › パワーマップ", c_ex: "チェンジマネジメント › 演習：パワーマップ", c_stake: "チェンジマネジメント › 関係者分析表",
  c_msg: "チェンジマネジメント › キーメッセージ", c_plan: "チェンジマネジメント › コミュニケーション計画", c_chan: "チェンジマネジメント › 伝える手段の使い分け",
  c_resist: "チェンジマネジメント › 抵抗の5つの型", c_board: "チェンジマネジメント › 見える化ボード", c_kpi: "チェンジマネジメント › 進み具合と成果の測り方",
  flow: "業務改革の進め方 › 演習：業務フロー図", gap: "業務改革の進め方 › ギャップ分析の表", matrix: "業務改革の進め方 › 施策の優先順位付け",
  roles: "デリバリーの基本 › 職位ごとの役割", chart: "Excel・PowerPoint の基本 › グラフの選び方", chart2: "Excel・PowerPoint の基本 › グラフの選び方",
  slide: "Excel・PowerPoint の基本 › スライドの書き方",
  table: "Excel・PowerPoint の基本 › Excel の操作", filter: "Excel・PowerPoint の基本 › Excel の操作", ref: "Excel・PowerPoint の基本 › Excel の操作",
  pivot: "Excel・PowerPoint の基本 › Excel の操作", format: "Excel・PowerPoint の基本 › Excel の操作", label: "Excel・PowerPoint の基本 › Excel の操作",
  align: "Excel・PowerPoint の基本 › PowerPoint の操作", master: "Excel・PowerPoint の基本 › PowerPoint の操作", fmtcopy: "Excel・PowerPoint の基本 › PowerPoint の操作",
  autofit: "Excel・PowerPoint の基本 › PowerPoint の操作", shape: "Excel・PowerPoint の基本 › PowerPoint の操作",
};
const prRefLabel = (ref) => {
  if (!ref) return null;
  const st = PRACTICE.bpr.stages.find((s) => s.id === ref);
  if (st) return "業務改革の進め方 › " + st.t;
  const at = PRACTICE.bpr.asis_tools.tools.find((s) => s.id === ref);
  if (at) return "業務改革の進め方 › 現状把握の道具箱 › " + at.t;
  const sk = PRACTICE.delivery.skills.find((s) => s.id === ref);
  if (sk) return "デリバリーの基本 › " + sk.t;
  if (PR_REF[ref]) return PR_REF[ref];
  if (/^[A-Z]{2,}$/.test(ref)) return "Excel・PowerPoint の基本 › Excel の基本関数 › " + ref;
  return ref;
};
function PracticeQuizTab({ lang, go }) {
  const N = PRACTICE_QUIZ.length;
  const [rec, setRec] = useState({});
  const [loaded, setLoaded] = useState(false);
  const [filt, setFilt] = useState("all");
  const [mode, setMode] = useState("all");
  const [pool, setPool] = useState([]);
  const [pos, setPos] = useState(0);
  const [picked, setPicked] = useState(null);
  const recRef = useRef({});
  const build = (f, m, r) => {
    const ids = PRACTICE_QUIZ.map((q, i) => i).filter((i) => (f === "all" || PRACTICE_QUIZ[i].t === f) && (m === "all" || (m === "new" ? !r[i] : r[i] && !r[i].ok)));
    setPool(ids); setPicked(null);
    const first = ids.findIndex((i) => !r[i]);
    setPos(first < 0 ? 0 : first);
  };
  useEffect(() => { let ok = true; prLoad(PR_QKEY).then((v) => { if (!ok) return; recRef.current = v; setRec(v); build("all", "all", v); setLoaded(true); }); return () => { ok = false; }; }, []);
  const head = (
    <CcHead eyebrow="PRACTICE · QUIZ" title="実務クイズ — 型を使えるかを確かめる"
      lead="業務改革の進め方・チェンジマネジメント・デリバリーの基本・Excel・PowerPoint の基本から出す4択。1問ずつ解き、選ぶと正解と解説が出る。解いた記録は端末に残り、ポータルの Mastery Track・今日の記録にも数える。" />
  );
  if (!N) return (
    <div>
      <CcEnNote lang={lang} />
      {head}
      <Card style={{ textAlign: "center", padding: "28px 20px" }}>
        <div style={{ fontSize: 30 }}>🛠</div>
        <div style={{ fontSize: 16, fontWeight: 800, color: C.ink, marginTop: 6 }}>準備中</div>
        <div style={{ fontSize: 13, color: C.sub, lineHeight: 1.8, marginTop: 4 }}>実務クイズの問題を作っているところ。先に「業務改革の進め方」「チェンジマネジメント」「デリバリーの基本」「Excel・PowerPoint の基本」を読んでおくと解きやすい。</div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, justifyContent: "center", marginTop: 14 }}>
          {PR_T.map(([l, id, col]) => <button key={id} className="cc-btn" onClick={() => go && go(id)} style={prChip(false, col)}>{HUB_TABS[id].ja} →</button>)}
        </div>
      </Card>
    </div>
  );
  const cnt = (f) => { const ids = PRACTICE_QUIZ.map((q, i) => i).filter((i) => f === "all" || PRACTICE_QUIZ[i].t === f); const a = ids.filter((i) => rec[i]); return [ids.length, a.length, a.filter((i) => rec[i].ok).length]; };
  const [nAll, aAll, cAll] = cnt("all");
  const qi = pool[pos], q = qi == null ? null : PRACTICE_QUIZ[qi];
  const tCol = (t) => (PR_T.find((x) => x[0] === t) || [0, 0, C.sub])[2];
  const tTab = (t) => (PR_T.find((x) => x[0] === t) || [0, null])[1];
  const choose = (k) => {
    if (picked != null || !q) return;
    setPicked(k);
    const next = { ...recRef.current, [qi]: { ok: k === q.a, t: Date.now() } };
    recRef.current = next; setRec(next); prSave(PR_QKEY, next);
  };
  const move = (d) => { setPicked(null); setPos((p) => Math.min(Math.max(p + d, 0), Math.max(pool.length - 1, 0))); };
  const reset = () => { if (typeof window !== "undefined" && window.confirm && !window.confirm("実務クイズの解答記録を消します。よいですか。")) return; recRef.current = {}; setRec({}); prSave(PR_QKEY, {}); build(filt, mode, {}); };
  return (
    <div>
      <CcEnNote lang={lang} />
      {head}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,150px),1fr))", gap: 8, marginBottom: 14 }}>
        {[["all", "全部", C.ink]].concat(PR_T).map(([f, l, col]) => {
          const [n, a, c] = cnt(f === "all" ? "all" : f);
          return <div key={f} style={{ background: "#fff", border: `1px solid ${C.line}`, borderTop: `3px solid ${f === "all" ? C.ink : col}`, borderRadius: 10, padding: "7px 11px" }}><div style={{ fontSize: 11.5, color: C.sub, fontWeight: 700 }}>{f === "all" ? "全部" : f}</div><div style={{ fontSize: 13, color: C.ink }}><b style={{ fontFamily: serif, fontSize: 18 }}>{a}</b> / {n} 解答・正解 {c}</div></div>;
        })}
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 6 }} role="group" aria-label="出題範囲">
        {[["all", "全部", C.ink]].concat(PR_T.map(([l, id, col]) => [l, l, col])).map(([f, l, col]) => <button key={f} className="cc-btn" onClick={() => { setFilt(f); build(f, mode, recRef.current); }} style={prChip(filt === f, col)}>{l}（{cnt(f)[0]}）</button>)}
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 14 }} role="group" aria-label="出し方">
        {[["all", "すべて"], ["new", "まだ解いていない問題"], ["miss", "間違えた問題"]].map(([m, l]) => <button key={m} className="cc-btn" onClick={() => { setMode(m); build(filt, m, recRef.current); }} style={prChip(mode === m, C.crimson)}>{l}</button>)}
      </div>
      {!loaded ? null : !q ? (
        <Card style={{ textAlign: "center", color: C.sub, fontSize: 13.5 }}>{mode === "miss" ? "間違えた問題はない。" : mode === "new" ? "この範囲はすべて解いた。" : "この範囲に問題がない。"}</Card>
      ) : (
        <Card style={{ borderTop: `4px solid ${tCol(q.t)}` }}>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: 6, fontSize: 12, color: C.sub, marginBottom: 8 }}>
            <span>{ccPill(q.t, tCol(q.t))}{rec[qi] ? ccPill(rec[qi].ok ? "前回 正解" : "前回 不正解", rec[qi].ok ? C.green : C.red) : null}</span>
            <span>{pos + 1} / {pool.length}　（通し番号 {qi + 1}）</span>
          </div>
          <div style={{ fontSize: 15, fontWeight: 700, lineHeight: 1.75, color: C.ink, marginBottom: 12, whiteSpace: "pre-wrap" }}>{q.q}</div>
          <div style={{ display: "grid", gap: 7 }}>
            {q.o.map((o, k) => {
              const rev = picked != null, isA = k === q.a, isP = k === picked;
              return (
                <button key={k} className="cc-btn" onClick={() => choose(k)} disabled={rev}
                  style={{ display: "flex", gap: 9, textAlign: "left", fontFamily: sans, fontSize: 13.5, lineHeight: 1.6, padding: "10px 13px", borderRadius: 9, cursor: rev ? "default" : "pointer", border: `1.5px solid ${rev && isA ? C.green : rev && isP ? C.red : C.line}`, background: rev && isA ? "#E9F8F0" : rev && isP ? "#FDECEC" : "#fff", color: C.txt }}>
                  <b style={{ flex: "0 0 auto", color: C.sub }}>{"ABCD"[k]}</b><span style={{ minWidth: 0 }}>{o}</span>
                </button>
              );
            })}
          </div>
          {picked != null ? (
            <div>
              {prNote(<><b style={{ color: picked === q.a ? C.green : C.red }}>{picked === q.a ? "正解！" : `不正解。正解は ${"ABCD"[q.a]}。`}</b> {q.x}</>, picked === q.a ? C.green : C.red, picked === q.a ? "#EFFAF4" : "#FEF2F2")}
              {q.ref || tTab(q.t) ? (
                <div style={{ fontSize: 12, color: C.sub, display: "flex", flexWrap: "wrap", gap: 8, alignItems: "center" }}>
                  {q.ref ? <span>参照：{prRefLabel(q.ref)}</span> : null}
                  {tTab(q.t) && go ? <button className="cc-btn" onClick={() => go(tTab(q.t))} style={{ ...prChip(false, tCol(q.t)), fontSize: 11.5, padding: "3px 10px" }}>{HUB_TABS[tTab(q.t)].ja}を開く →</button> : null}
                </div>
              ) : null}
            </div>
          ) : null}
          <div style={{ display: "flex", justifyContent: "space-between", gap: 8, marginTop: 14 }}>
            <button className="cc-btn" disabled={pos === 0} onClick={() => move(-1)} style={{ ...prBtn(false), opacity: pos === 0 ? 0.4 : 1 }}>← 前へ</button>
            <button className="cc-btn" disabled={pos >= pool.length - 1} onClick={() => move(1)} style={{ ...prBtn(true), opacity: pos >= pool.length - 1 ? 0.4 : 1 }}>次の問題 →</button>
          </div>
        </Card>
      )}
      <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 8, alignItems: "center", marginTop: 12, fontSize: 12, color: C.sub }}>
        <span>全{nAll}問中 {aAll}問を解答・正解 {cAll}問{aAll ? `（正答率 ${Math.round((cAll / aAll) * 100)}%）` : ""}</span>
        {aAll ? <button className="cc-btn" onClick={reset} style={{ ...prBtn(false), fontSize: 12, padding: "5px 12px", color: C.red }}>記録を消す</button> : null}
      </div>
    </div>
  );
}
