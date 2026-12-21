// ---------- AIスタック タブの画面 ----------
const AISTACK_TYPE = { act: ["実績", "Actual"], fc: ["予測", "Forecast"], est: ["推計", "Estimate"], plan: ["計画", "Plan"], dec: ["決定額", "Decided"] };
const AISTACK_STATUS = { "verified": ["一次情報で確認", "Checked at source"], "verified-secondary": ["一次情報を引く報道で確認", "Checked via a report citing the source"], "unfetched": ["サイトが取得を拒否（規格番号のみ使用）", "Site refused retrieval (standard ID only)"] };
const AISTACK_VIEWS = [["stack", ["スタック図", "Stack"]], ["frame", ["フレームワーク比較", "Frameworks"]], ["resp", ["責任分界", "Responsibility"]], ["matrix", ["9層×横断7軸", "9 layers × 7 axes"]], ["money", ["お金の流れ", "Money flows"]]];
const AISTACK_CSS = `
.aist-grid{display:grid;grid-template-columns:30px 26px minmax(0,1fr) repeat(7,30px);gap:5px;}
.aist-group{writing-mode:vertical-rl;text-orientation:mixed;display:flex;align-items:center;justify-content:center;border-radius:8px;font-size:11.5px;font-weight:800;letter-spacing:.1em;padding:6px 0;}
.aist-layer{text-align:left;display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:10px;cursor:pointer;color:${C.text};transition:opacity .2s,border-color .15s;min-width:0;}
.aist-layer:focus-visible,.aist-pillar:focus-visible,.aist-tab:focus-visible{outline:2px solid ${C.gold};outline-offset:2px;}
.aist-pillar{writing-mode:vertical-rl;text-orientation:mixed;border-radius:10px;cursor:pointer;font-size:12px;font-weight:800;letter-spacing:.08em;padding:8px 0;transition:opacity .2s;}
.aist-chip{flex-shrink:0;font-size:11px;font-weight:700;border:1px solid ${C.line};border-radius:999px;padding:2px 9px;color:${C.muted};white-space:nowrap;}
.aist-two{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:12px;}
@media (max-width:560px){.aist-chip{display:none;}.aist-grid{grid-template-columns:20px 18px minmax(0,1fr) repeat(7,17px);gap:3px;}.aist-pillar,.aist-group{font-size:9.5px;letter-spacing:0;padding:4px 0;}.aist-layer{padding:8px 8px;gap:6px;}}
@media (prefers-reduced-motion: reduce){.aist-layer,.aist-pillar{transition:none;}}
`;
const aistCol = (k) => C[k] || C.muted;
const aistItem = (id) => (id === AISTACK_USER.id ? AISTACK_USER : null) || AISTACK_LAYERS.find((x) => x.id === id) || AISTACK_PILLARS.find((x) => x.id === id) || null;

function AiStackSrc({ id, en }) {
  const s = AISTACK_SRC[id];
  if (!s) return null;
  return (
    <>
      <a href={s.u} target="_blank" rel="noopener noreferrer" style={{ color: C.teal, textUnderlineOffset: 2 }}>
        {s.n[en ? 1 : 0]}{en ? ` (${s.d})` : `（${s.d}）`}
      </a>
      {s.st === "verified-secondary" ? <span style={{ color: C.gold, fontSize: "0.92em" }}>{en ? " [checked via press report]" : "［報道で確認］"}</span> : null}
      {s.st === "unfetched" ? <span style={{ color: C.gold, fontSize: "0.92em" }}>{en ? " [standard number only]" : "［規格番号のみ］"}</span> : null}
    </>
  );
}

function AiStackTypeBadge({ t, en }) {
  const lab = AISTACK_TYPE[t];
  if (!lab) return null;
  const col = t === "act" ? C.teal : t === "est" ? C.gold : C.fore;
  return <span style={{ fontSize: 10.5, fontWeight: 800, color: col, border: `1px solid ${col}`, borderRadius: 5, padding: "0 6px", marginRight: 6 }}>{lab[en ? 1 : 0]}</span>;
}

// スタック図：一番上にユーザー、その下に0〜8層、右に横断7軸。左の括りで「現場・頭脳・AIインフラ（計算基盤／物理インフラ）」を示す。
// 層を押すと右（狭い画面では下）に詳細。視点を選ぶと関係の深い層だけ明るくなる
const AISTACK_GROUPS = [
  { col: 1, from: "L8", to: "L8", name: ["現場", "Front line"], key: false },
  { col: 1, from: "L7", to: "L6", name: ["頭脳", "Brains"], key: false },
  { col: 1, from: "L5", to: "L0", name: ["AIインフラ", "AI infrastructure"], key: true },
  { col: 2, from: "L5", to: "L4", name: ["計算基盤", "Compute"], key: true },
  { col: 2, from: "L3", to: "L0", name: ["物理インフラ", "Physical infra"], key: true },
];
function AiStackDiagram({ en, sel, setSel, hi }) {
  const L = (x) => x[en ? 1 : 0];
  const dim = (id) => hi.length > 0 && !hi.includes(id);
  const rows = [AISTACK_USER, ...AISTACK_LAYERS];
  const rowOf = (id) => rows.findIndex((x) => x.id === id) + 1;
  return (
    <div>
    <div className="aist-grid" role="group" aria-label={en ? "AI stack layers" : "AIスタックの層"}>
      {rows.map((ly, i) => {
        const col = aistCol(ly.col), on = sel === ly.id, top = ly.no == null;
        return (
          <button key={ly.id} type="button" className="aist-layer" onClick={() => setSel(ly.id)} aria-pressed={on}
            style={{ gridColumn: top ? "1 / 4" : 3, gridRow: i + 1, background: on ? C.surface2 : C.surface, border: `1px solid ${on ? col : C.line}`, borderLeft: `5px solid ${col}`, opacity: dim(ly.id) ? 0.35 : 1, ...(top ? { borderStyle: "solid", borderWidth: 2, borderLeftWidth: 5, marginBottom: 6 } : {}) }}>
            {top
              ? <span aria-hidden="true" style={{ flexShrink: 0, height: 26, padding: "0 9px", borderRadius: 13, border: `2px solid ${col}`, color: col, fontWeight: 800, fontSize: 11, display: "flex", alignItems: "center", justifyContent: "center", whiteSpace: "nowrap" }}>{en ? "USER" : "ユーザー"}</span>
              : <span aria-hidden="true" style={{ flexShrink: 0, width: 26, height: 26, borderRadius: "50%", border: `2px solid ${col}`, color: col, fontWeight: 800, fontSize: 13, display: "flex", alignItems: "center", justifyContent: "center" }}>{ly.no}</span>}
            <span style={{ minWidth: 0, flex: 1 }}>
              <span style={{ display: "block", fontSize: 13.5, fontWeight: 800 }}>{top ? "" : (en ? `L${ly.no} ` : `${ly.no}層 `)}{L(ly.name)}</span>
              <span style={{ display: "block", fontSize: 11.5, color: C.muted, lineHeight: 1.5 }}>{L(ly.tag)}</span>
              <span style={{ display: "block", fontSize: 11, color: C.gold, lineHeight: 1.5 }}>{en ? "User decides: " : "ユーザーが決めること："}{L(ly.decide)}</span>
            </span>
          </button>
        );
      })}
      {AISTACK_GROUPS.map((g, k) => (
        <div key={k} className="aist-group" role="note" aria-label={L(g.name)}
          style={{ gridColumn: g.col, gridRow: `${rowOf(g.from)} / ${rowOf(g.to) + 1}`, border: `${g.key ? 2 : 1}px solid ${g.key ? C.gold : C.line}`, color: g.key ? C.gold : C.muted, background: g.key && g.col === 1 ? C.surface2 : "transparent" }}>
          {L(g.name)}
        </div>
      ))}
      {AISTACK_PILLARS.map((p, k) => {
        const r0 = rowOf(p.span[0]);
        const r1 = rowOf(p.span[1]) + 1;
        const col = aistCol(p.col), on = sel === p.id;
        return (
          <button key={p.id} type="button" className="aist-pillar" onClick={() => setSel(p.id)} aria-pressed={on}
            style={{ gridColumn: 4 + k, gridRow: `${r0} / ${r1}`, background: on ? C.surface2 : C.surface, border: `1px dashed ${col}`, color: col, opacity: dim(p.id) ? 0.35 : 1 }}>
            {L(p.name)}
          </button>
        );
      })}
    </div>
    <div style={{ fontSize: 11.5, color: C.muted, lineHeight: 1.7, marginTop: 8 }}>
      {en
        ? "Left brackets: AI infrastructure = layers 0–5, made of physical infrastructure (L0–3: power, chipmaking, hardware, data centres) and compute platforms (L4–5: cloud, devices). Brains = L6–7 (models, middleware). Front line = L8 (apps). Right: seven cross-cutting axes A1–A7; each bar spans the layers where it matters most."
        : "左の括り：AIインフラ＝0〜5層。うち0〜3層は物理インフラ（電力・半導体製造・ハードウェア・データセンター）、4〜5層は計算基盤（クラウド・端末）。頭脳＝6〜7層（モデル・ミドルウェア）、現場＝8層（アプリ）。右の縦の帯は横断7軸（A1〜A7）で、帯の長さは特に効く層の範囲。"}
    </div>
    </div>
  );
}

function AiStackDetail({ en, item, lens }) {
  const L = (x) => x[en ? 1 : 0];
  if (!item) return null;
  const col = aistCol(item.col);
  const lensKeys = AISTACK_LENSES.filter((x) => x.id !== "all");
  const head = (s) => <div style={{ fontSize: 10.5, fontWeight: 800, color: C.gold, letterSpacing: ".1em", margin: "12px 0 6px" }}>{s}</div>;
  return (
    <Card style={{ borderTop: `3px solid ${col}` }}>
      <div style={{ fontSize: 11, color: col, fontWeight: 800, letterSpacing: ".08em" }}>{item.no != null ? (en ? `LAYER ${item.no}` : `${item.no}層`) : item.id === AISTACK_USER.id ? (en ? "TOP BAND — THE USER" : "最上段（利用者）") : (en ? "CROSS-CUTTING AXIS" : "横断軸")}</div>
      <div className="gh-display" style={{ fontSize: 19, fontWeight: 700, margin: "2px 0 6px" }}>{L(item.name)}</div>
      <div style={{ fontSize: 12.5, lineHeight: 1.8, color: C.text }}>{L(item.defn)}</div>
      {item.decide ? <div style={{ fontSize: 12.5, lineHeight: 1.8, marginTop: 6 }}><b style={{ color: C.gold }}>{en ? "User decides: " : "ユーザーが決めること："}</b>{L(item.decide)}</div> : null}
      {lens.id !== "all" ? (
        <div style={{ marginTop: 10, background: C.surface2, border: `1px solid ${C.gold}`, borderRadius: 9, padding: "9px 11px", fontSize: 12.5, lineHeight: 1.75 }}>
          <b style={{ color: C.gold }}>{L(lens.name)}{en ? " — " : "の視点 — "}{L(lens.q)}</b><br />{L(item.lens[lens.id])}
        </div>
      ) : null}
      {item.g ? (
        <>
          {head(en ? "PLAYERS" : "代表的なプレイヤー")}
          <div style={{ fontSize: 12, lineHeight: 1.75 }}>
            <div><span style={{ color: C.muted }}>{en ? "Global: " : "世界："}</span>{L(item.g)}</div>
            <div><span style={{ color: C.muted }}>{en ? "Japan: " : "日本："}</span>{L(item.jp)}</div>
          </div>
        </>
      ) : null}
      {head(en ? "KEY FIGURES (definition and period on each line)" : "主な数字（定義と期間を各行に明記）")}
      {item.figs.length === 0 ? <div style={{ fontSize: 12, color: C.dim, lineHeight: 1.7 }}>{en ? "No figure is shown yet: none could be confirmed in a public source's own text." : "公開の出典の本文で確かめられた数字がまだ無いため、載せていない。"}</div> : null}
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {item.figs.map((f, i) => (
          <div key={i} style={{ borderLeft: `2px solid ${C.line}`, paddingLeft: 9 }}>
            <div style={{ fontSize: 11.5, color: C.muted }}>{L(f.k)}</div>
            <div style={{ fontSize: 14, fontWeight: 800, color: C.text }}>{L(f.v)}</div>
            <div style={{ fontSize: 11, color: C.dim, lineHeight: 1.6 }}><AiStackTypeBadge t={f.t} en={en} />{L(f.p)}{" · "}{[].concat(f.s).map((id, j) => <span key={id}>{j ? (en ? "; " : "・") : null}<AiStackSrc id={id} en={en} /></span>)}</div>
          </div>
        ))}
      </div>
      {head(en ? "KEY ISSUE" : "論点")}
      <div style={{ fontSize: 12.5, lineHeight: 1.8 }}>{L(item.issue)}</div>
      {lens.id === "all" ? (
        <>
          {head(en ? "BY LENS" : "視点別の示唆")}
          <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
            {lensKeys.map((x) => (
              <div key={x.id} style={{ fontSize: 12, lineHeight: 1.7 }}><b style={{ color: C.gold }}>{L(x.name)}</b>{en ? ": " : "："}{L(item.lens[x.id])}</div>
            ))}
          </div>
        </>
      ) : null}
    </Card>
  );
}

// フレームワークが本タブのどの層を覆うかを小さな柱で示す
function AiStackMini({ en, on }) {
  const L = (x) => x[en ? 1 : 0];
  const cell = (id, label, col) => {
    const hit = on.includes(id);
    return (
      <div key={id} style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 11.5, padding: "4px 8px", borderRadius: 6, border: `1px solid ${hit ? col : C.line}`, background: hit ? C.surface2 : "transparent", color: hit ? C.text : C.dim }}>
        <span aria-hidden="true" style={{ width: 8, height: 8, borderRadius: "50%", background: hit ? col : "transparent", border: `1px solid ${col}` }} />
        {label}<span className="gh-sr" style={{ position: "absolute", left: -9999 }}>{hit ? (en ? " (covered)" : "（対象）") : (en ? " (not covered)" : "（対象外）")}</span>
      </div>
    );
  };
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 4, minWidth: 0 }}>
      {cell(AISTACK_USER.id, L(AISTACK_USER.name), aistCol(AISTACK_USER.col))}
      {AISTACK_LAYERS.map((ly) => cell(ly.id, `${en ? "L" : ""}${ly.no}${en ? "" : "層"} ${L(ly.name)}`, aistCol(ly.col)))}
      {AISTACK_PILLARS.map((p) => cell(p.id, L(p.name), aistCol(p.col)))}
    </div>
  );
}

function AiStackFrameworks({ en }) {
  const L = (x) => x[en ? 1 : 0];
  const [fid, setFid] = useState(AISTACK_FRAMEWORKS[0].id);
  const f = AISTACK_FRAMEWORKS.find((x) => x.id === fid) || AISTACK_FRAMEWORKS[0];
  return (
    <div>
      <div style={{ fontSize: 12.5, color: C.muted, lineHeight: 1.75, marginBottom: 10 }}>
        {en ? "Frameworks disagree on the number of layers because they ask different questions. Pick one to see how it maps onto this tab's yardstick."
            : "層の数が違うのは、問いが違うから。フレームワークを選ぶと、本タブの物差しのどこを覆っているかが分かる。"}
      </div>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 12 }} role="tablist" aria-label={en ? "Frameworks" : "フレームワーク"}>
        {AISTACK_FRAMEWORKS.map((x) => (
          <button key={x.id} type="button" role="tab" aria-selected={x.id === fid} className="gh-btn aist-tab" onClick={() => setFid(x.id)}
            style={x.id === fid ? { borderColor: C.gold, color: C.gold, fontWeight: 800 } : { color: C.muted }}>{L(x.name)}</button>
        ))}
      </div>
      <div className="gv-split">
        <Card>
          <div style={{ fontSize: 11, color: C.gold, fontWeight: 800, letterSpacing: ".08em" }}>{f.d} · {L(f.n)}</div>
          <div className="gh-display" style={{ fontSize: 18, fontWeight: 700, margin: "2px 0 10px" }}>{L(f.name)}</div>
          <div style={{ fontSize: 12.5, lineHeight: 1.85 }}>
            <div><span style={{ color: C.muted }}>{en ? "Question it answers: " : "問い："}</span><b>{L(f.q)}</b></div>
            <div><span style={{ color: C.muted }}>{en ? "How it slices: " : "切り方："}</span>{L(f.cut)}</div>
            <div><span style={{ color: C.muted }}>{en ? "Maps onto this tab: " : "本タブへの写し替え："}</span>{L(f.map)}</div>
          </div>
          <div style={{ fontSize: 11, color: C.dim, marginTop: 10 }}><AiStackSrc id={f.s} en={en} /></div>
        </Card>
        <div className="gv-side"><AiStackMini en={en} on={f.hl} /></div>
      </div>
    </div>
  );
}

function AiStackResponsibility({ en }) {
  const L = (x) => x[en ? 1 : 0];
  const tone = { C: [C.wineInk, en ? "Customer" : "顧客"], M: [C.teal, "Microsoft"], S: [C.gold, en ? "Shared" : "共同"], "C/M": [C.fore, en ? "Customer if self-hosted / Microsoft if hosted API" : "自社ホストなら顧客・ホスト型APIならMicrosoft"] };
  const th = { textAlign: "left", fontSize: 11, color: C.muted, fontWeight: 700, padding: "6px 8px", borderBottom: `1px solid ${C.line}` };
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      <Card>
        <div style={{ fontSize: 13.5, fontWeight: 800, marginBottom: 4 }}>{en ? "Who owns what: IaaS / PaaS / SaaS (Microsoft AI shared responsibility)" : "誰が何を負うか：IaaS／PaaS／SaaS（MicrosoftのAI責任共有）"}</div>
        <div style={{ fontSize: 12, color: C.muted, lineHeight: 1.7, marginBottom: 8 }}>{en ? "Responsibility moves toward the customer from SaaS to PaaS to IaaS. The last three rows stay with the customer everywhere." : "SaaS→PaaS→IaaSの順に顧客の責任が増える。下の3行はどの形態でも顧客に残る。"}</div>
        <div className="gh-figscroll">
          <table style={{ width: "100%", borderCollapse: "collapse", minWidth: 480 }}>
            <thead><tr><th style={th}>{en ? "Area" : "領域"}</th><th style={th}>IaaS</th><th style={th}>PaaS</th><th style={th}>SaaS</th></tr></thead>
            <tbody>
              {AISTACK_RESP_ROWS.map((r, i) => (
                <tr key={i}>
                  <td style={{ fontSize: 12, padding: "7px 8px", borderBottom: `1px solid ${C.line}` }}>{L(r.k)}</td>
                  {r.v.map((v, j) => (
                    <td key={j} style={{ padding: "7px 8px", borderBottom: `1px solid ${C.line}` }}>
                      <span style={{ fontSize: 11.5, fontWeight: 800, color: tone[v][0], border: `1px solid ${tone[v][0]}`, borderRadius: 5, padding: "1px 7px" }} title={tone[v][1]}>{v}</span>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div style={{ fontSize: 11, color: C.dim, marginTop: 8, lineHeight: 1.7 }}>
          {Object.keys(tone).map((k) => <span key={k} style={{ marginRight: 12 }}><b style={{ color: tone[k][0] }}>{k}</b> = {tone[k][1]}</span>)}
          <br /><AiStackSrc id="ms_ai" en={en} />
        </div>
      </Card>
      <div className="aist-two">
        <Card>
          <div style={{ fontSize: 13.5, fontWeight: 800, marginBottom: 6 }}>{en ? "Three layers added for agents" : "エージェントで増える3層"}</div>
          {AISTACK_AGENT_LAYERS.map((a, i) => (
            <div key={i} style={{ fontSize: 12, lineHeight: 1.7, marginBottom: 6 }}><b style={{ color: C.teal }}>{L(a.k)}</b>{en ? ": " : "："}{L(a.v)}</div>
          ))}
          <div style={{ fontSize: 12, lineHeight: 1.7, color: C.muted }}>{en ? "Trust boundary: user → agent → tools → other agents. Reapply input safety at every hop." : "信頼境界は 利用者→エージェント→ツール→他のエージェント と連鎖する。境界ごとに入力の安全対策をかけ直す。"}</div>
        </Card>
        <Card>
          <div style={{ fontSize: 13.5, fontWeight: 800, marginBottom: 6 }}>{en ? "Japan's AI guidelines: three actors (roles, not layers)" : "AI事業者ガイドライン：3主体（役割であって層ではない）"}</div>
          {AISTACK_GUIDE_ROLES.map((g, i) => (
            <div key={i} style={{ fontSize: 12, lineHeight: 1.7, marginBottom: 6 }}><b style={{ color: C.gold }}>{L(g.k)}</b> <span style={{ color: C.dim }}>{L(g.m)}</span><br />{L(g.v)}</div>
          ))}
          <div style={{ fontSize: 11, color: C.dim }}>{en ? "One company usually holds several roles. " : "1つの事業者が複数の役割を兼ねるのが普通。"}<AiStackSrc id="aiguide" en={en} /></div>
        </Card>
      </div>
    </div>
  );
}

function AiStackMoney({ en }) {
  const L = (x) => x[en ? 1 : 0];
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      <div style={{ fontSize: 12.5, color: C.muted, lineHeight: 1.75 }}>
        {en ? "One panel = one source, one definition, one period. Panels are not meant to be compared with each other."
            : "1つのパネル＝1つの出典・1つの定義・1つの期間。パネル同士の数値は並べて比べない。"}
      </div>
      {AISTACK_SPEND.map((p) => {
        const max = Math.max(...p.rows.map((r) => r.v));
        return (
          <Card key={p.id}>
            <div style={{ fontSize: 13.5, fontWeight: 800, marginBottom: 4 }}>{L(p.title)}</div>
            <div style={{ fontSize: 11.5, color: C.muted, marginBottom: 10 }}>{L(p.note)}</div>
            <div role="list" style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {p.rows.map((r, i) => {
                const pct = (r.v / p.total) * 100;
                return (
                  <div key={i} role="listitem">
                    <div style={{ display: "flex", justifyContent: "space-between", gap: 8, fontSize: 12 }}>
                      <span>{L(r.k)} <span style={{ color: C.dim, fontSize: 11 }}>{L(r.layer)}</span></span>
                      <span style={{ fontWeight: 800, fontVariantNumeric: "tabular-nums" }}>{L(r.lab)} <span style={{ color: C.muted, fontWeight: 500 }}>{pct.toFixed(1)}%</span></span>
                    </div>
                    <div aria-hidden="true" style={{ height: 8, background: C.surface2, borderRadius: 4, marginTop: 3 }}>
                      <div style={{ width: `${Math.max(1.2, (r.v / max) * 100)}%`, height: "100%", borderRadius: 4, background: C.teal }} />
                    </div>
                  </div>
                );
              })}
            </div>
            <div style={{ fontSize: 11, color: C.dim, marginTop: 10 }}>{en ? "% = share of the panel total. " : "％はパネルの総額に対する割合。"}<AiStackSrc id={p.s} en={en} /></div>
          </Card>
        );
      })}
      <Card>
        <div style={{ fontSize: 13.5, fontWeight: 800, marginBottom: 8 }}>{L(AISTACK_MARGINS.title)}</div>
        <div className="aist-two">
          {AISTACK_MARGINS.rows.map((r, i) => (
            <div key={i} style={{ borderLeft: `3px solid ${[C.wine, C.gold, C.teal][i] || C.teal}`, paddingLeft: 10 }}>
              <div style={{ fontSize: 24, fontWeight: 800 }}>{L(r.v)}</div>
              <div style={{ fontSize: 12, color: C.muted }}>{L(r.k)}</div>
              <div style={{ fontSize: 11, color: C.dim }}><AiStackSrc id={r.s} en={en} /></div>
            </div>
          ))}
        </div>
        {AISTACK_MARGINS.note && <div style={{ fontSize: 11.5, color: C.muted, marginTop: 10, lineHeight: 1.7 }}>{L(AISTACK_MARGINS.note)}</div>}
      </Card>
      <Card>
        <div style={{ fontSize: 13.5, fontWeight: 800, marginBottom: 4 }}>{L(AISTACK_OPM.title)}</div>
        <div style={{ fontSize: 11.5, color: C.muted, marginBottom: 10, lineHeight: 1.7 }}>{L(AISTACK_OPM.note)}</div>
        <div style={{ fontSize: 11, color: C.dim, marginBottom: 6 }}>{en ? "Bar = operating margin (full width = 80%). Faded bar = operating loss." : "棒＝営業利益率（端まで＝80%）。薄い棒は営業損失。"}</div>
        <div className="gh-figscroll">
          <table style={{ width: "100%", borderCollapse: "collapse", minWidth: 520 }}>
            <thead><tr>{[en ? "Company" : "会社", en ? "Layer" : "層", en ? "Operating margin" : "営業利益率", en ? "Period and basis" : "期間と根拠"].map((h) => <th key={h} style={{ textAlign: "left", fontSize: 11, color: C.muted, fontWeight: 700, padding: "6px 8px", borderBottom: `1px solid ${C.line}` }}>{h}</th>)}</tr></thead>
            <tbody>
              {AISTACK_OPM.rows.map((r, i) => (
                <tr key={i}>
                  <td style={{ fontSize: 12, padding: "7px 8px", borderBottom: `1px solid ${C.line}`, fontWeight: 700 }}>{L(r.k)}</td>
                  <td style={{ fontSize: 11.5, padding: "7px 8px", borderBottom: `1px solid ${C.line}`, color: C.dim, whiteSpace: "nowrap" }}>{L(r.layer)}</td>
                  <td style={{ fontSize: 14, padding: "7px 8px", borderBottom: `1px solid ${C.line}`, fontWeight: 800, fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap", minWidth: 150 }}>
                    {L(r.v)}
                    <div aria-hidden="true" style={{ position: "relative", height: 7, background: C.surface2, borderRadius: 4, marginTop: 4 }}>
                      {r.n >= 0
                        ? <div style={{ width: `${Math.max(1.5, (r.n / 80) * 100)}%`, height: "100%", borderRadius: 4, background: r.n >= 50 ? C.wine : r.n >= 20 ? C.teal : C.gold }} />
                        : <div style={{ width: `${Math.max(2, (-r.n / 80) * 100)}%`, height: "100%", borderRadius: 4, background: C.wineInk, opacity: 0.6 }} />}
                    </div>
                  </td>
                  <td style={{ fontSize: 11, padding: "7px 8px", borderBottom: `1px solid ${C.line}`, color: C.muted, lineHeight: 1.6 }}>{L(r.p)} · <AiStackSrc id={r.s} en={en} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

// 9層×横断7軸：各セルは、その層でその軸が問うこと（—は対象外）。強弱の評価はしない
function AiStackMatrix({ en }) {
  const L = (x) => x[en ? 1 : 0];
  const th = { fontSize: 11, color: C.gold, fontWeight: 800, padding: "6px 6px", borderBottom: `1px solid ${C.line}`, textAlign: "left", whiteSpace: "nowrap" };
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <div style={{ fontSize: 12.5, color: C.muted, lineHeight: 1.75 }}>{L(AISTACK_MATRIX.lead)}</div>
      <Card>
        <div className="gh-figscroll">
          <table style={{ borderCollapse: "collapse", minWidth: 860, width: "100%" }}>
            <thead><tr><th style={th}>{en ? "Layer \\ Axis" : "層 ＼ 横断軸"}</th>{AISTACK_PILLARS.map((p) => <th key={p.id} style={{ ...th, color: aistCol(p.col) }}>{L(p.name)}</th>)}</tr></thead>
            <tbody>
              {AISTACK_MATRIX.rows.map((r) => {
                const ly = AISTACK_LAYERS.find((x) => x.id === r.id);
                return (
                  <tr key={r.id}>
                    <td style={{ fontSize: 12, fontWeight: 800, padding: "7px 6px", borderBottom: `1px solid ${C.line}`, whiteSpace: "nowrap", borderLeft: `4px solid ${aistCol(ly.col)}` }}>{en ? `L${ly.no} ` : `${ly.no}層 `}{L(ly.name).replace(/（.*）/, "")}</td>
                    {r.c.map((c, k) => (
                      <td key={k} style={{ fontSize: 11.5, padding: "7px 6px", borderBottom: `1px solid ${C.line}`, color: c ? C.text : C.dim, lineHeight: 1.5, verticalAlign: "top" }}>{c ? L(c) : "—"}</td>
                    ))}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <div style={{ fontSize: 11, color: C.dim, marginTop: 8, lineHeight: 1.7 }}>{L(AISTACK_MATRIX.note)}</div>
      </Card>
    </div>
  );
}

function TabAiStack() {
  const lang = useLang();
  const en = lang === "en";
  const L = (x) => x[en ? 1 : 0];
  const [view, setView] = useState("stack");
  const [sel, setSel] = useState("L8");
  const [lensId, setLensId] = useState("all");
  const [qmode, setQmode] = useState("drill");
  const lens = AISTACK_LENSES.find((x) => x.id === lensId) || AISTACK_LENSES[0];
  const pick = (id) => { setLensId(id); const l = AISTACK_LENSES.find((x) => x.id === id); if (l && l.hi.length && !l.hi.includes(sel)) setSel(l.hi[0]); };
  const srcIds = Object.keys(AISTACK_SRC);
  return (
    <div>
      <style>{AISTACK_CSS}</style>
      <SectionTitle jp="AIスタック — AIを何層で捉えるか" en="AI Stack — how many layers does AI have?" />
      <Card style={{ marginBottom: 14, borderLeft: `4px solid ${C.gold}` }}>
        <div style={{ fontSize: 10.5, fontWeight: 800, color: C.gold, letterSpacing: ".12em", marginBottom: 6 }}>{en ? "BOTTOM LINE" : "結論"}</div>
        <ol style={{ margin: 0, paddingLeft: 20, fontSize: 13, lineHeight: 1.85 }}>
          {AISTACK_LEAD.map((x, i) => <li key={i}>{L(x)}</li>)}
        </ol>
        <div style={{ fontSize: 11, color: C.dim, marginTop: 6 }}>{en ? "Figures checked on 1–2 and 7 Dec 2026: most against the source text, some only via press reports or by standard number (marked on each line and in the source list). Each line states its definition and period." : "数値は2026年12月1〜2日・7日に確認。多くは出典の本文で、一部は報道経由・規格番号のみ（各行と出典一覧に明記）。各行に定義と期間を明記。"}</div>
      </Card>

      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 12 }} role="tablist" aria-label={en ? "Views" : "表示"}>
        {AISTACK_VIEWS.map(([id, lab]) => (
          <button key={id} type="button" role="tab" aria-selected={view === id} className="gh-btn aist-tab" onClick={() => setView(id)}
            style={view === id ? { borderColor: C.teal, background: C.teal, color: C.bg, fontWeight: 800 } : { color: C.muted, fontWeight: 700 }}>{L(lab)}</button>
        ))}
      </div>

      {view === "stack" ? (
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap", marginBottom: 10 }}>
            <span style={{ fontSize: 11, color: C.dim, marginRight: 2 }}>{en ? "Lens" : "視点"}</span>
            {AISTACK_LENSES.map((x) => (
              <button key={x.id} type="button" className="gh-btn aist-tab" aria-pressed={lensId === x.id} onClick={() => pick(x.id)}
                style={{ fontSize: 12, padding: "5px 11px", ...(lensId === x.id ? { borderColor: C.gold, color: C.gold, fontWeight: 800 } : { color: C.muted }) }}>{L(x.name)}</button>
            ))}
          </div>
          <div style={{ fontSize: 12, color: C.muted, marginBottom: 10 }}>{L(lens.q)}{lens.id !== "all" ? (en ? " — highlighted layers matter most for this lens." : " — 明るい層がこの視点の要所。") : ""}</div>
          <div className="gv-split">
            <AiStackDiagram en={en} sel={sel} setSel={setSel} hi={lens.hi} />
            <div className="gv-side" aria-live="polite"><AiStackDetail en={en} item={aistItem(sel)} lens={lens} /></div>
          </div>
        </div>
      ) : null}
      {view === "frame" ? <AiStackFrameworks en={en} /> : null}
      {view === "resp" ? <AiStackResponsibility en={en} /> : null}
      {view === "matrix" ? <AiStackMatrix en={en} /> : null}
      {view === "money" ? <AiStackMoney en={en} /> : null}

      <div style={{ marginTop: 22, display: "flex", flexDirection: "column", gap: 4 }}>
        <FoldSection id="aistack-tensions" title={en ? "Where the expert lenses clash — resolution and what would overturn it" : "専門家レンズの対立点 — 統合案と反証条件"} color={C.gold} meta={en ? `${AISTACK_TENSIONS.length} tensions` : `${AISTACK_TENSIONS.length}件`}>
          <div style={{ display: "flex", flexDirection: "column", gap: 10, margin: "8px 0 14px" }}>
            {AISTACK_TENSIONS.map((x, i) => (
              <Card key={i}>
                <div style={{ fontSize: 13, fontWeight: 800, color: C.gold, marginBottom: 6 }}>{L(x.who)}</div>
                <div style={{ fontSize: 12.5, lineHeight: 1.8 }}><b>{en ? "Clash: " : "対立："}</b>{L(x.c)}</div>
                <div style={{ fontSize: 12.5, lineHeight: 1.8 }}><b style={{ color: C.teal }}>{en ? "Resolution: " : "統合："}</b>{L(x.r)}</div>
                <div style={{ fontSize: 12.5, lineHeight: 1.8 }}><b style={{ color: C.wineInk }}>{en ? "Overturned if: " : "反証条件："}</b>{L(x.f)}</div>
              </Card>
            ))}
          </div>
        </FoldSection>
        <FoldSection id="aistack-myths" title={en ? "Common misconceptions" : "よくある誤解"} color={C.wineInk} meta={en ? `${AISTACK_MYTHS.length} items` : `${AISTACK_MYTHS.length}件`}>
          <div style={{ display: "flex", flexDirection: "column", gap: 8, margin: "8px 0 14px" }}>
            {AISTACK_MYTHS.map((x, i) => (
              <Card key={i} style={{ padding: 12 }}>
                <div style={{ fontSize: 12.5, fontWeight: 800, color: C.wineInk }}>✕ {L(x.m)}</div>
                <div style={{ fontSize: 12.5, lineHeight: 1.8, marginTop: 4 }}>○ {L(x.t)}</div>
                {x.s.length ? <div style={{ fontSize: 11, color: C.dim, marginTop: 4, display: "flex", gap: 10, flexWrap: "wrap" }}>{x.s.map((s) => <AiStackSrc key={s} id={s} en={en} />)}</div> : null}
              </Card>
            ))}
          </div>
        </FoldSection>
        <FoldSection id="aistack-quiz" title={en ? `Quiz (${AISTACK_BANK.length} questions)` : `理解度クイズ（${AISTACK_BANK.length}問）`} color={C.teal} meta={en ? `${AISTACK_DOMAINS.length} themes` : `${AISTACK_DOMAINS.length}テーマ`} defaultOpen>
          <div style={{ display: "flex", gap: 6, margin: "8px 0 12px" }}>
            {[["drill", ["練習", "Practice"]], ["exam", ["模擬試験", "Mock exam"]]].map(([id, lab]) => (
              <button key={id} type="button" className="gh-btn" aria-pressed={qmode === id} onClick={() => setQmode(id)}
                style={qmode === id ? { borderColor: C.teal, color: C.teal, fontWeight: 800 } : { color: C.muted }}>{L(lab)}</button>
            ))}
          </div>
          {qmode === "drill"
            ? <CheckEngine bank={AISTACK_BANK} domains={AISTACK_DOMAINS} storeKey="aistack_stats_v1" noTitle
                intro={`AIスタックの${AISTACK_DOMAINS.length}テーマの理解度問題です。数値の問題は解説に出典と時点を書いています。`}
                introEn={`Comprehension questions across ${AISTACK_DOMAINS.length} AI-stack themes; explanations of figures name the source and date. `} />
            : <GovExam en={en} bank={AISTACK_BANK} />}
        </FoldSection>
        <FoldSection id="aistack-sources" title={en ? "Sources (checked 1–2 and 7 Dec 2026)" : "出典（2026年12月1〜2日・7日に確認）"} color={C.muted} meta={en ? `${srcIds.length} sources` : `${srcIds.length}件`}>
          <ol style={{ margin: "8px 0 14px", paddingLeft: 22, fontSize: 12, lineHeight: 1.9 }}>
            {srcIds.map((id) => (
              <li key={id}><AiStackSrc id={id} en={en} /> <span style={{ color: C.dim, fontSize: 11 }}>— {L(AISTACK_STATUS[AISTACK_SRC[id].st] || ["", ""])}</span></li>
            ))}
          </ol>
        </FoldSection>
      </div>
    </div>
  );
}
