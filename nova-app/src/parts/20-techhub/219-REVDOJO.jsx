// @@nova-part 20-techhub/219-REVDOJO.jsx
// ============ ガバナンス道場：設計レビュー（欠陥を仕込んだ構成図を審査する） ============
// 図・欠陥・統制の案・模範解答は data/agentsec/reviews.json が正本。python3 -I data/agentsec/build_reviews.py が検査して 219-REVDOJO_DATA.jsx を書く（そちらは手で直さない）。
// 部品と矢印の位置の数（RV_G）は、同じ値で build_reviews.py が「矢印が部品の上を通らないか・印が重ならないか」を調べている。変えるときは両方を直す。
const RV_KEY = "revdojo_v1";
const RV_G = { w: 134, h: 56, px: 186, py: 118, m: 24 };
const RV_KIND = { person: ["人", "Person"], ai: ["AI", "AI"], tool: ["システム", "System"], data: ["データ", "Data"], ext: ["社外", "Outside"], ctrl: ["統制", "Control"] };
const RV_IT = { endpoint: ["端末", "Endpoints"], id: ["認証・ID", "Identity"], net: ["ネットワーク", "Network"], sase: ["境界の守り", "Edge security"], cloud: ["クラウド", "Cloud"], data: ["データ保護", "Data protection"], ops: ["運用・監視", "Operations"], framework: ["規格・体制", "Frameworks"] };
const RV_LV = [["", ""], ["基本", "Basic"], ["標準", "Standard"], ["応用", "Advanced"]];
const RV_RUB = [
  ["何が残るかを、入口と結果まで具体的に書いた", "It says concretely what remains: where it enters and what it leads to"],
  ["なぜ無くせないかを書いた", "It says why the risk cannot be removed"],
  ["被害がどこで止まるかを、置いた統制の名前で書いた", "It says where the harm stops, naming the control that stops it"],
  ["受け入れる人を、役職で1人決めた", "It names one role that accepts the risk"],
  ["見直す時期か、見直すきっかけを書いた", "It gives a date or an event that triggers a review"]];
const RV_CSS = `.rv-cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,290px),1fr));gap:10px}
.rv-card{text-align:left;background:${C.surface};border:1px solid ${C.line};border-radius:12px;padding:14px 15px;color:${C.text};cursor:pointer;font-family:inherit;display:flex;flex-direction:column;gap:6px}
.rv-card:hover{border-color:${C.gold}}
.rv-scroll{overflow-x:auto;border:1px solid ${C.line};border-radius:12px;background:${C.surface}}
.rv-fig{position:relative;margin:0 auto}
.rv-node{position:absolute;background:${C.surface2};border:1.5px solid ${C.line};border-radius:10px;color:${C.text};font-family:inherit;cursor:pointer;padding:3px 7px;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;line-height:1.3}
.rv-node small{font-size:10px;color:${C.muted};line-height:1.3}.rv-node b{font-size:12.5px;font-weight:700}
.rv-ext{border-style:dashed}
.rv-mk{position:absolute;width:26px;height:26px;border-radius:50%;background:${C.bg};border:1.5px solid ${C.muted};color:${C.text};font-size:12px;font-weight:800;line-height:1;cursor:pointer;padding:0;font-family:ui-monospace,monospace}
.rv-node[aria-pressed=true],.rv-mk[aria-pressed=true]{box-shadow:0 0 0 3px ${C.gold}}
.rv-node:focus-visible,.rv-mk:focus-visible,.rv-card:focus-visible,.rv-chip:focus-visible{outline:2px solid ${C.gold};outline-offset:3px}
.rv-tag{position:absolute;top:-9px;right:-7px;font-size:10.5px;font-weight:800;border-radius:999px;padding:1px 7px;line-height:1.5;color:${C.bg};white-space:nowrap}
.rv-dot{top:-9px;right:-10px;width:16px;height:16px;padding:0;line-height:16px;font-size:11px;text-align:center}
.rv-chips{display:flex;flex-wrap:wrap;gap:6px;margin:10px 0 0}
.rv-chip{background:transparent;border:1px solid ${C.line};border-radius:8px;color:${C.muted};font-size:12px;line-height:1.5;padding:5px 9px;cursor:pointer;font-family:inherit;text-align:left}
.rv-chip b{color:${C.text};font-family:ui-monospace,monospace;margin-right:4px}.rv-chip[aria-pressed=true]{border-color:${C.gold};color:${C.text}}
.rv-item{border-top:1px solid ${C.line};padding:14px 0}
.rv-ta{width:100%;min-height:150px;background:${C.surface};border:1px solid ${C.line};border-radius:10px;color:${C.text};font-family:inherit;font-size:14px;line-height:1.8;padding:12px 14px;resize:vertical;box-sizing:border-box}`;

const rvPos = (n) => ({ x: RV_G.m + n.c * RV_G.px, y: RV_G.m + 12 + n.r * RV_G.py });
const rvLine = (a, b) => {
  const p = rvPos(a), q = rvPos(b), w = RV_G.w / 2, h = RV_G.h / 2;
  const x1 = p.x + w, y1 = p.y + h, x2 = q.x + w, y2 = q.y + h, dx = x2 - x1, dy = y2 - y1;
  const k = Math.min(dx ? w / Math.abs(dx) : 9, dy ? h / Math.abs(dy) : 9);
  return { x1: x1 + dx * k, y1: y1 + dy * k, x2: x2 - dx * k, y2: y2 - dy * k };
};

// 構成図。mark(id) が返す {c, s} を、部品と矢印の印の右肩に出す
function RvDiagram({ d, en, sel, onSel, mark }) {
  const L = (x) => x[en ? 1 : 0];
  const N = Object.fromEntries(d.nodes.map((n) => [n.id, n]));
  const W = RV_G.m * 2 + Math.max(...d.nodes.map((n) => n.c)) * RV_G.px + RV_G.w;
  const H = RV_G.m * 2 + 12 + Math.max(...d.nodes.map((n) => n.r)) * RV_G.py + RV_G.h;
  const tag = (id, k) => { const m = mark(id); return m ? <span className={k ? "rv-tag rv-dot" : "rv-tag"} style={{ background: m.c }}>{k ? m.k : m.s}</span> : null; };
  const say = (id, t) => { const m = mark(id); return t + (m ? `（${m.s}）` : ""); };
  return (
    <div className="rv-scroll">
      <div className="rv-fig" style={{ width: W, height: H }}>
        <svg width={W} height={H} style={{ position: "absolute", inset: 0 }} aria-hidden="true">
          <defs><marker id="rvArrow" viewBox="0 0 8 8" refX="7" refY="4" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 z" fill={C.muted} /></marker></defs>
          {d.zones.map((z, i) => {
            const x = RV_G.m + z.c[0] * RV_G.px - 13, y = RV_G.m + 12 + z.r[0] * RV_G.py - 24, x2 = RV_G.m + z.c[1] * RV_G.px + RV_G.w + 13, y2 = RV_G.m + 12 + z.r[1] * RV_G.py + RV_G.h + 14;
            return <g key={i}><rect x={x} y={y} width={x2 - x} height={y2 - y} rx="14" fill="none" stroke={C.line} strokeWidth="1.5" strokeDasharray="5 5" /><text x={x + 12} y={y + 14} fill={C.muted} fontSize="11.5" fontWeight="700">{L(z.t)}</text></g>;
          })}
          {d.edges.map((e) => { const l = rvLine(N[e.from], N[e.to]); return <line key={e.id} {...l} stroke={sel === e.id ? C.gold : C.muted} strokeWidth={sel === e.id ? 2.6 : 1.5} markerEnd="url(#rvArrow)" markerStart={e.two ? "url(#rvArrow)" : undefined} />; })}
        </svg>
        {d.nodes.map((n) => { const p = rvPos(n), m = mark(n.id); return (
          <button key={n.id} type="button" className={"rv-node" + (n.k === "ext" ? " rv-ext" : "")} aria-pressed={sel === n.id} aria-label={say(n.id, `${L(RV_KIND[n.k])}：${L(n.t)}`)} onClick={() => onSel(n.id)} style={{ left: p.x, top: p.y, width: RV_G.w, height: RV_G.h, ...(m ? { borderColor: m.c } : {}) }}>
            <small>{L(RV_KIND[n.k])}</small><b>{L(n.t)}</b>{tag(n.id)}
          </button>); })}
        {d.edges.map((e) => { const l = rvLine(N[e.from], N[e.to]), m = mark(e.id), k = e.m || 0.5; return (
          <button key={e.id} type="button" className="rv-mk" aria-pressed={sel === e.id} aria-label={say(e.id, `${en ? "Arrow" : "矢印"} ${e.id.toUpperCase()}：${L(e.t)}`)} onClick={() => onSel(e.id)} style={{ left: l.x1 + (l.x2 - l.x1) * k - 13, top: l.y1 + (l.y2 - l.y1) * k - 13, ...(m ? { borderColor: m.c } : {}) }}>
            {e.id.toUpperCase()}{tag(e.id, true)}
          </button>); })}
      </div>
    </div>
  );
}

function RevDojo({ en, d0, go, onTab }) {
  const T = asL(en), L = (x) => x[en ? 1 : 0];
  const [st, setSt] = useState({});
  const [id, setId] = useState(REVDOJO.some((d) => d.id === d0) ? d0 : null);
  useEffect(() => { let live = true; (async () => { try { const r = await window.storage.get(RV_KEY); const v = r && r.value ? JSON.parse(r.value) : null; if (live && v) setSt((p) => ({ ...v, ...p })); } catch (e) {} })(); return () => { live = false; }; }, []);
  const save = (k, patch) => setSt((p) => { const n = { ...p, [k]: patch === null ? undefined : { ...(p[k] || {}), ...patch } }; try { window.storage.set(RV_KEY, JSON.stringify(n)); } catch (e) {} return n; });
  const score = (d) => { const s = st[d.id] || {}; const f = s.f || [], p = s.p || {}; return { ck: !!s.ck, found: d.flaws.filter((x) => x.at.some((a) => f.includes(a))).length, fix: d.flaws.filter((x, i) => p[i] !== undefined && x.fix[p[i]].ok).length, done: Object.keys(p).length, rub: s.md ? RV_RUB.filter((_, i) => (s.rb || []).includes(i)).length : null }; };
  const top = useRef(null);
  const open = (k) => { setId(k); setTimeout(() => { try { if (top.current) window.scrollTo({ top: Math.max(0, top.current.getBoundingClientRect().top + window.scrollY - 70), behavior: "smooth" }); } catch (e) {} }, 30); };
  const d = REVDOJO.find((x) => x.id === id);
  if (d) return <div ref={top}><style>{RV_CSS}</style><RvOne key={d.id} d={d} en={en} s={st[d.id] || {}} save={(p) => save(d.id, p)} back={() => open(null)} next={(() => { const i = REVDOJO.indexOf(d); const r = [...REVDOJO.slice(i + 1), ...REVDOJO.slice(0, i)].find((x) => !(st[x.id] || {}).ck); return r ? () => open(r.id) : null; })()} go={go} onTab={onTab} /></div>;
  // 答え合わせを終えた図で、見落とした考え方を数える
  const miss = {}; REVDOJO.forEach((x) => { const s = st[x.id]; if (s && s.ck) x.flaws.forEach((f) => { if (!f.at.some((a) => (s.f || []).includes(a))) { const k = f.pr === "IT" ? "IT:" + f.it : f.pr; miss[k] = (miss[k] || 0) + 1; } }); });
  const missed = Object.entries(miss).sort((a, b) => b[1] - a[1]).slice(0, 4);
  return (
    <div ref={top}>
      <style>{RV_CSS}</style>
      <h3 style={{ fontSize: 17, margin: "4px 0 6px", color: C.text }}>{T("設計レビュー", "Design review")}</h3>
      <p style={{ fontSize: 13, color: C.muted, lineHeight: 1.8, margin: "0 0 14px", maxWidth: 760 }}>{T("構成図を審査します。設計書の記述を読んで穴に印を付け、統制を選び、最後に残るリスクを自分の言葉で書きます。どの図にも、AIの穴と従来のITの穴が混ざっています。", "You review an architecture. Read the design notes and flag the holes, choose a control for each, then write the remaining risk in your own words. Every design mixes AI holes with ordinary IT ones.")}</p>
      {missed.length > 0 && <div style={{ ...AS_BOX, margin: "0 0 14px" }}>
        <div style={{ fontSize: 12.5, fontWeight: 700, marginBottom: 7 }}>{T("これまでに見落とした種類", "What you have missed so far")}</div>
        <div className="as-row" style={{ margin: 0 }}>{missed.map(([k, n]) => { const p = AGENTSEC.principles.find((x) => x.id === k); return <button key={k} type="button" className="as-opt" onClick={() => (p ? go("agent", { p: k }) : onTab && onTab("itsec"))}>{p ? `${k} ${L(p.t)}` : `${T("IT", "IT")}：${L(RV_IT[k.slice(3)])}`} <span style={{ color: C.gold }}>{T(`${n}回`, `×${n}`)}</span> →</button>; })}</div>
      </div>}
      <div className="rv-cards">{[...REVDOJO].sort((a, b) => a.lv - b.lv).map((x) => { const s = score(x), n = x.flaws.length; return (
        <button key={x.id} type="button" className="rv-card" onClick={() => open(x.id)}>
          <span style={{ fontSize: 11.5, color: C.muted }}>{L(x.ind)}・{L(RV_LV[x.lv])}</span>
          <span style={{ fontSize: 15, fontWeight: 800, lineHeight: 1.4 }}>{L(x.t)}</span>
          <span style={{ fontSize: 12, color: C.muted, lineHeight: 1.6 }}>{T(`部品 ${x.nodes.length}・矢印 ${x.edges.length}`, `${x.nodes.length} parts, ${x.edges.length} arrows`)}</span>
          <span style={{ fontSize: 12, color: s.ck ? C.teal : C.dim, fontWeight: 700, marginTop: "auto" }}>{!s.ck ? T("まだ審査していない", "Not reviewed yet") : T(`見つけた穴 ${s.found}/${n}・統制 ${s.fix}/${n}${s.rub === null ? "" : `・残るリスク ${s.rub}/5`}`, `Holes ${s.found}/${n}, controls ${s.fix}/${n}${s.rub === null ? "" : `, remaining risk ${s.rub}/5`}`)}</span>
        </button>); })}</div>
      <AsNote>{T("構成図・会社・設計書は、この道場で作った架空のものです。穴と統制は「エージェント・セキュリティ」の10の考え方と、一般的なITセキュリティの考え方に沿って作っています。", "The designs, companies and notes are fictional and made for this dojo. Holes and controls follow the ten principles in Agent security and ordinary IT security practice.")}</AsNote>
    </div>
  );
}

function RvOne({ d, en, s, save, back, next, go, onTab }) {
  const T = asL(en), L = (x) => x[en ? 1 : 0];
  const [step, setStep0] = useState(1);
  const bar = useRef(null);
  // 段を進めたら、段の切り替えが画面の上に来る位置まで送る（前の段が長いと、次の段の途中から見えてしまう）
  const setStep = (k) => { setStep0(k); setTimeout(() => { try { if (bar.current) window.scrollTo({ top: Math.max(0, bar.current.getBoundingClientRect().top + window.scrollY - 70) }); } catch (e) {} }, 30); };
  const [sel, setSel] = useState(null);
  const [seen, setSeen] = useState({});
  const [hint, setHint] = useState(false);
  const [ai, setAi] = useState({});
  const f = s.f || [], p = s.p || {}, ck = !!s.ck, n = d.flaws.length;
  const El = {}; d.nodes.forEach((x) => { El[x.id] = { ...x, node: true }; }); d.edges.forEach((x) => { El[x.id] = x; });
  const flawAt = (k) => d.flaws.findIndex((x) => x.at.includes(k));
  const name = (k) => (El[k].node ? L(El[k].t) : `${k.toUpperCase()} ${L(El[k].t)}`);
  const all = Object.keys(El);
  const got = d.flaws.map((x) => x.at.some((a) => f.includes(a)));
  const over = f.filter((a) => flawAt(a) < 0);
  const mark = (k) => {
    if (!ck) return f.includes(k) ? { c: C.wineInk, s: T("穴？", "Flag"), k: "?" } : null;
    const i = flawAt(k);
    if (i < 0) return f.includes(k) ? { c: C.muted, s: T("穴ではない", "Fine"), k: "−" } : null;
    return got[i] ? { c: C.teal, s: T("発見", "Found"), k: "✓" } : { c: C.wineInk, s: T("見落とし", "Missed"), k: "!" };
  };
  const pick = (k) => { setSel(k); setSeen((o) => ({ ...o, [k]: 1 })); };
  const flag = (k) => save({ f: f.includes(k) ? f.filter((x) => x !== k) : [...f, k] });
  const cur = sel && El[sel];
  const chip = (x) => { const pr = AGENTSEC.principles.find((y) => y.id === x.pr); return pr ? <button type="button" className="as-opt" style={{ fontSize: 11.5, padding: "3px 9px" }} onClick={() => go("agent", { p: x.pr })}>{x.pr} {L(pr.t)} →</button> : <button type="button" className="as-opt" style={{ fontSize: 11.5, padding: "3px 9px" }} onClick={() => onTab && onTab("itsec")}>{T("ITセキュリティ", "IT security")}：{L(RV_IT[x.it])} →</button>; };
  const steps = [[1, T("穴を見つける", "Find the holes")], [2, T("統制を選ぶ", "Choose controls")], [3, T("残るリスクを書く", "Write the remaining risk")]];
  const fixed = d.flaws.filter((x, i) => p[i] !== undefined && x.fix[p[i]].ok).length;
  const fineWhy = (k) => { const x = d.fine.find((y) => y.at === k); return x ? L(x.why) : T("設計書に書かれた範囲では、穴と言える点は無い。", "Nothing in the design notes makes this a hole."); };
  const askAi = async () => {
    if (ai.busy) return; setAi({ busy: true });
    try {
      const sys = en ? "You are a senior AI security reviewer. The user wrote a residual-risk statement for the design below. In under 160 words, say what is concrete and correct, what is missing among: what remains, why it cannot be removed, where the harm stops, who accepts it, when it is reviewed. Then give one improved sentence. Do not invent facts that are not in the design. Plain text."
        : "あなたはAIセキュリティの上級審査者です。利用者が、下の設計について残るリスクの文を書きました。300字以内で、具体的で正しい点、次の5つのうち欠けている点（何が残るか・なぜ無くせないか・被害がどこで止まるか・誰が受け入れるか・いつ見直すか）、書き直した一文、の順に返してください。設計に無い事実は足さないこと。書式なしの文で返してください。";
      const usr = `${L(d.t)}\n${L(d.brief)}\n${d.flaws.map((x) => "- " + L(x.t) + " → " + L(x.fix.find((y) => y.ok).t)).join("\n")}\n\n${T("参考の模範解答", "Model answer")}：${L(d.res)}\n\n${T("利用者の文", "The user's statement")}：\n${(s.tx || "").trim()}`;
      setAi({ out: String(await callClaude(sys, [{ role: "user", content: usr }]) || "").trim() });
    } catch (e) { setAi({ err: true }); }
  };
  const diagram = <RvDiagram d={d} en={en} sel={sel} onSel={pick} mark={mark} />;
  return (
    <div>
      <button type="button" className="as-opt" onClick={back} style={{ marginBottom: 12 }}>← {T("構成図の一覧", "All designs")}</button>
      <div style={{ fontSize: 11.5, color: C.muted }}>{L(d.ind)}・{L(RV_LV[d.lv])}</div>
      <h3 style={{ fontSize: 18, margin: "2px 0 8px", color: C.text, lineHeight: 1.4 }}>{L(d.t)}</h3>
      <p style={{ fontSize: 13.5, lineHeight: 1.85, margin: "0 0 14px", maxWidth: 800 }}>{L(d.brief)}</p>
      <div ref={bar} className="as-row" role="group" aria-label={T("進み方", "Steps")}>{steps.map(([k, t]) => <button key={k} type="button" className="as-opt" aria-pressed={step === k} disabled={k > 1 && !ck} title={k > 1 && !ck ? T("答え合わせのあとに開きます", "Opens after you check your answers") : undefined} style={k > 1 && !ck ? { opacity: 0.5, cursor: "not-allowed" } : undefined} onClick={() => setStep(k)}>{k}. {t}</button>)}</div>

      {step === 1 && <>
        <div style={{ fontSize: 12.5, color: C.muted, lineHeight: 1.7, margin: "0 0 8px" }}>{ck ? T("図の印を押すと、それぞれの判定が出ます。", "Press any part to see how it was judged.") : T("部品と矢印を押すと、設計書の記述が下に出ます。穴だと思う所に印を付けてください。", "Press a part or an arrow to read the design note below. Flag the ones you think are holes.")}</div>
        {diagram}
        <div className="rv-chips" aria-label={T("矢印の一覧", "Arrows")}>{d.edges.map((e) => { const m = mark(e.id); return <button key={e.id} type="button" className="rv-chip" aria-pressed={sel === e.id} onClick={() => pick(e.id)}><b>{e.id.toUpperCase()}</b>{L(e.t)}{m && <span style={{ color: m.c, fontWeight: 700, marginLeft: 6 }}>{m.s}</span>}</button>; })}</div>
        {(cur || !ck) && <div style={{ ...AS_BOX, minHeight: 104 }} aria-live="polite">
          {!cur ? <div style={{ fontSize: 13, color: C.muted }}>{T("まだ何も選んでいません。", "Nothing selected yet.")}</div> : <>
            <div style={{ fontSize: 14, fontWeight: 800 }}>{name(sel)}</div>
            <div style={{ fontSize: 13.5, lineHeight: 1.8, margin: "4px 0 10px" }}>{L(cur.spec)}</div>
            {!ck ? <button type="button" className="as-opt" aria-pressed={f.includes(sel)} onClick={() => flag(sel)}>{f.includes(sel) ? T("印を外す", "Remove the flag") : T("ここは穴だと思う", "I think this is a hole")}</button>
              : flawAt(sel) >= 0 ? <div style={{ fontSize: 13, lineHeight: 1.75 }}><b style={{ color: got[flawAt(sel)] ? C.teal : C.wineInk }}>{T("穴：", "Hole: ")}{L(d.flaws[flawAt(sel)].t)}</b><br />{L(d.flaws[flawAt(sel)].why)}</div>
              : <div style={{ fontSize: 13, lineHeight: 1.75 }}><b>{T("穴ではない。", "Not a hole. ")}</b>{fineWhy(sel)}</div>}
          </>}
        </div>}
        {!ck ? <div style={{ display: "flex", flexWrap: "wrap", gap: 10, alignItems: "center" }}>
          <button type="button" className="gh-btn gh-btn-primary" disabled={!f.length} style={!f.length ? { opacity: 0.5 } : undefined} onClick={() => { save({ ck: true }); setSel(null); }}>{T("答え合わせをする", "Check my answers")}</button>
          <span style={{ fontSize: 12.5, color: C.muted }}>{T(`印 ${f.length}・読んだ所 ${Object.keys(seen).length}/${all.length}`, `${f.length} flagged, ${Object.keys(seen).length}/${all.length} read`)}</span>
          {hint ? <span style={{ fontSize: 12.5, color: C.gold }}>{T(`この図の穴は ${n} つです`, `This design has ${n} holes`)}</span> : <button type="button" className="as-opt" onClick={() => setHint(true)}>{T("穴の数を見る", "Show how many holes")}</button>}
        </div> : <div>
          <AsVerdict tone={got.every(Boolean) && !over.length ? "ok" : got.filter(Boolean).length * 2 >= n ? "mid" : "ng"} head={T(`${n}つの穴のうち ${got.filter(Boolean).length} つを見つけた`, `You found ${got.filter(Boolean).length} of ${n} holes`)}>{over.length ? T(`穴ではない所に付けた印が ${over.length} つ。`, `${over.length} flag(s) on parts that are fine.`) : T("余計な印はありません。", "No flags on parts that are fine.")}</AsVerdict>
          <div style={{ marginTop: 14 }}>{d.flaws.map((x, i) => (
            <div key={i} className="rv-item">
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "baseline" }}><span style={{ fontSize: 12, fontWeight: 800, color: got[i] ? C.teal : C.wineInk }}>{got[i] ? T("発見", "Found") : T("見落とし", "Missed")}</span><b style={{ fontSize: 14.5 }}>{L(x.t)}</b></div>
              <div style={{ fontSize: 12, color: C.muted, margin: "2px 0 5px" }}>{x.at.map((a) => name(a)).join(en ? ", " : "、")}</div>
              <div style={{ fontSize: 13.5, lineHeight: 1.8, marginBottom: 8 }}>{L(x.why)}</div>{chip(x)}
            </div>))}</div>
          <FoldSection id={"rv-fine-" + d.id} color={C.gold} title={T("疑わしく見えるが、穴ではない所", "Looks suspicious, but is fine")} meta={T(`${d.fine.length}か所`, `${d.fine.length}`)}>{d.fine.map((x) => <div key={x.at} className="rv-item"><b style={{ fontSize: 13.5 }}>{name(x.at)}</b><div style={{ fontSize: 13, lineHeight: 1.75, color: C.text }}>{L(x.why)}</div></div>)}</FoldSection>
          <button type="button" className="gh-btn gh-btn-primary" onClick={() => setStep(2)}>{T("統制を選ぶ", "Choose controls")} →</button>
        </div>}
      </>}

      {step === 2 && <>
        <div style={{ fontSize: 12.5, color: C.muted, lineHeight: 1.7 }}>{T("穴ごとに、いちばん効く案を1つ選びます。最初の選択が記録に残ります。", "Pick the control that works best for each hole. Your first choice is what counts.")}</div>
        {d.flaws.map((x, i) => { const a = p[i]; return (
          <div key={i} className="rv-item">
            <b style={{ fontSize: 14.5 }}>{i + 1}. {L(x.t)}</b>
            <div style={{ fontSize: 12, color: C.muted, margin: "2px 0 8px" }}>{x.at.map((k) => name(k)).join(en ? ", " : "、")}</div>
            <div style={{ display: "grid", gap: 7 }}>{x.fix.map((y, j) => { const shown = a !== undefined; const col = !shown ? C.line : y.ok ? C.teal : a === j ? C.wineInk : C.line; return (
              <button key={j} type="button" className="as-opt" disabled={shown} onClick={() => save({ p: { ...p, [i]: j } })} style={{ borderColor: col, fontSize: 13, padding: "9px 12px", cursor: shown ? "default" : "pointer" }}>
                {shown && (y.ok || a === j) && <b style={{ color: col, marginRight: 6 }}>{y.ok ? T("効く", "Works") : T("選んだ案", "Your pick")}</b>}{L(y.t)}
                {shown && <span style={{ display: "block", fontSize: 12.5, color: C.muted, lineHeight: 1.7, marginTop: 4 }}>{L(y.fb)}</span>}
              </button>); })}</div>
            {a !== undefined && <div style={{ fontSize: 13, lineHeight: 1.75, marginTop: 9 }}><b style={{ color: C.gold }}>{T("直しても残ること：", "What still remains: ")}</b>{L(x.rest)}</div>}
          </div>); })}
        <div style={{ display: "flex", flexWrap: "wrap", gap: 12, alignItems: "center", marginTop: 8 }}>
          <button type="button" className="gh-btn gh-btn-primary" onClick={() => setStep(3)}>{T("残るリスクを書く", "Write the remaining risk")} →</button>
          <span style={{ fontSize: 12.5, color: C.muted }}>{T(`選んだ ${Object.keys(p).length}/${n}・効く案 ${fixed}`, `${Object.keys(p).length}/${n} chosen, ${fixed} effective`)}</span>
        </div>
      </>}

      {step === 3 && <>
        <p style={{ fontSize: 13.5, lineHeight: 1.85, margin: "4px 0 10px", maxWidth: 800 }}>{T("統制をすべて入れたとして、役員に出す1段落を書きます。何が残るか、なぜ無くせないか、被害はどこで止まるか、誰が受け入れるか、いつ見直すかを入れてください。", "Assume every control is in place. Write one paragraph for the executives: what remains, why it cannot be removed, where the harm stops, who accepts it, and when it is reviewed.")}</p>
        <textarea className="rv-ta" value={s.tx || ""} onChange={(e) => save({ tx: e.target.value })} aria-label={T("残るリスク", "Remaining risk")} placeholder={T("統制を入れても残るのは…", "Even with the controls in place…")} />
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10, alignItems: "center", margin: "8px 0 4px" }}>
          {!s.md && <button type="button" className="gh-btn gh-btn-primary" onClick={() => save({ md: true })}>{T("模範解答と比べる", "Compare with the model answer")}</button>}
          <button type="button" className="gh-btn" disabled={!(s.tx || "").trim() || ai.busy} style={!(s.tx || "").trim() ? { opacity: 0.5 } : undefined} onClick={askAi}>{ai.busy ? T("講評を待っています…", "Waiting for feedback…") : T("AIの講評を受ける", "Get AI feedback")}</button>
          <span style={{ fontSize: 12.5, color: C.muted }}>{en ? `${(s.tx || "").trim().split(/\s+/).filter(Boolean).length} words` : `${(s.tx || "").trim().length}字`}</span>
        </div>
        {ai.err && <div style={{ fontSize: 13, color: C.wineInk }}>{T("講評を受け取れませんでした。もう一度押すか、模範解答と比べてください。", "No feedback came back. Try again, or compare with the model answer.")}</div>}
        {ai.out && <div style={{ ...AS_BOX, whiteSpace: "pre-wrap", fontSize: 13.5, lineHeight: 1.85 }}>{ai.out}</div>}
        {s.md && <>
          <div style={AS_BOX}><div style={{ fontSize: 13, fontWeight: 800, color: C.gold, marginBottom: 5 }}>{T("模範解答", "Model answer")}</div><div style={{ fontSize: 13.5, lineHeight: 1.9 }}>{L(d.res)}</div></div>
          <div style={{ fontSize: 13.5, fontWeight: 800, margin: "4px 0 6px" }}>{T("自分の文を採点する", "Score your own paragraph")}　<span style={{ color: C.gold }}>{(s.rb || []).length}/5</span></div>
          {RV_RUB.map((r, i) => <label key={i} style={{ display: "flex", gap: 9, alignItems: "flex-start", fontSize: 13.5, lineHeight: 1.7, padding: "6px 0", cursor: "pointer" }}><input type="checkbox" checked={(s.rb || []).includes(i)} onChange={() => save({ rb: (s.rb || []).includes(i) ? s.rb.filter((x) => x !== i) : [...(s.rb || []), i] })} style={{ marginTop: 5, accentColor: C.teal }} />{L(r)}</label>)}
        </>}
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 16 }}>
          {next && <button type="button" className="gh-btn" onClick={next}>{T("次の構成図へ", "Next design")} →</button>}
          <button type="button" className="gh-btn" onClick={() => { save(null); setStep(1); setSel(null); setSeen({}); setHint(false); setAi({}); }}>{T("この図の記録を消してやり直す", "Clear my record and start over")}</button>
        </div>
      </>}
    </div>
  );
}
