// @@nova-part 20-techhub/218-AITOOLS.jsx
// ============ AIツール・エージェント（3タブ：AIツール／AIエージェント／関連）の画面 ============
// 中身は AITOOLS（216-AITOOLS_DATA.jsx。data/aitools-map/emit.py が data/aitools-map の調査結果から作る）。
// ここは図と詳細パネルだけを持つ。事実の文はここに書かない（直すときは data/aitools-map/*.json → emit.py）。

// 確かめ方の印：出典のページ本文で確認＝緑、検索結果で確認＝橙（どちらも背景に対して 4.5:1 以上）
const AIT_OK = "#6FD08C", AIT_SR = "#E8A25A";
const aitC = (k) => C[k] || C.muted;
const aitL = (x, en) => (Array.isArray(x) ? x[en ? 1 : 0] : x || "");
const aitDay = (d) => Date.parse(d + "T00:00:00Z") / 86400000;
const aitFam = (id) => AITOOLS.fams.find((f) => f.id === id) || AITOOLS.fams[0];
const aitHost = (u) => { try { const p = new URL(u); return p.hostname.replace(/^www\./, "") + (p.pathname && p.pathname !== "/" ? p.pathname : ""); } catch (e) { return u; } };
const aitUnvCount = () => AITOOLS.unv.reduce((a, g) => a + g.items.length, 0);

const AIT_CSS = `
.ait-card{background:${C.surface};border:1px solid ${C.line};border-radius:12px;padding:16px;margin-bottom:14px;min-width:0;}
.ait-h{display:flex;align-items:baseline;gap:4px 10px;flex-wrap:wrap;margin-bottom:4px;}
.ait-h b{font-size:15px;font-weight:800;color:${C.text};}
.ait-h small{font-size:10.5px;color:${C.gold};letter-spacing:.14em;text-transform:uppercase;font-weight:700;}
.ait-sub{font-size:11.5px;color:${C.dim};line-height:1.6;margin-bottom:12px;}
.ait-pill{font-size:10.5px;color:${C.muted};border:1px solid ${C.line};border-radius:999px;padding:2px 9px;white-space:normal;}
.ait-tile{display:flex;flex-direction:column;gap:3px;text-align:left;background:${C.surface2};border:1px solid ${C.line};border-radius:10px;padding:10px 12px;color:${C.text};cursor:pointer;min-width:0;font:inherit;transition:border-color .15s,background .15s;}
.ait-tile:hover{border-color:${C.gold};}
.ait-tn{font-size:13px;font-weight:800;line-height:1.45;}
.ait-tv{font-size:10.5px;color:${C.muted};line-height:1.45;}
.ait-t1{font-size:11.5px;color:${C.text};opacity:.88;line-height:1.6;}
.ait-tm{display:flex;gap:6px 8px;align-items:center;flex-wrap:wrap;margin-top:3px;}
.ait-rank{font-size:10px;font-weight:700;color:${C.teal};border:1px solid ${C.teal};border-radius:5px;padding:0 6px;}
.ait-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,220px),1fr));gap:8px;}
.ait-cols{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,190px),1fr));gap:10px;align-items:start;}
.ait-col{display:flex;flex-direction:column;gap:7px;min-width:0;}
.ait-colh{display:flex;align-items:center;justify-content:space-between;gap:6px;font-size:12px;font-weight:800;padding:5px 9px;border-radius:8px;background:${C.surface2};}
.ait-ul{margin:0;padding-left:17px;font-size:12px;line-height:1.7;}
.ait-ul li{margin-bottom:3px;}
.ait-more{background:none;border:none;color:${C.teal};font-size:11.5px;cursor:pointer;padding:2px 0;font-weight:700;font-family:inherit;}
.ait-chip{font-size:12px;font-weight:700;padding:5px 12px;border-radius:999px;cursor:pointer;font-family:inherit;}
.ait-tile:focus-visible,.ait-more:focus-visible,.ait-chip:focus-visible,.ait-bar:focus-visible,.ait-layer:focus-visible,.ait-x:focus-visible{outline:2px solid ${C.gold};outline-offset:2px;}
.ait-scroll{overflow-x:auto;-webkit-overflow-scrolling:touch;}
.ait-hint{display:none;font-size:10.5px;color:${C.dim};margin-bottom:4px;}
@media (max-width:700px){.ait-hint{display:block;}}
.ait-pt{cursor:pointer;}
.ait-pt:focus{outline:none;}
.ait-pt:focus-visible .ait-ring{stroke:${C.gold};stroke-width:2.5;}
.ait-split{display:grid;grid-template-columns:minmax(0,1fr) 340px;gap:14px;align-items:start;}
.ait-3{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr));gap:12px;}
.ait-k{font-size:10.5px;font-weight:800;letter-spacing:.1em;margin:0 0 5px;}
.ait-bar{display:grid;grid-template-columns:150px minmax(0,1fr) 26px;align-items:center;gap:8px;width:100%;background:transparent;border:1px solid transparent;border-radius:8px;padding:5px 6px;cursor:pointer;color:${C.text};font-family:inherit;text-align:left;}
.ait-bar:hover{border-color:${C.line};}
.ait-bl{font-size:11.5px;line-height:1.35;min-width:0;}
.ait-bt{height:12px;background:${C.surface2};border-radius:6px;overflow:hidden;}
.ait-bt>span{display:block;height:100%;border-radius:6px;}
.ait-bv{font-size:12.5px;font-weight:800;text-align:right;}
.ait-layer{display:flex;align-items:center;gap:10px;width:100%;text-align:left;padding:10px 12px;border-radius:10px;cursor:pointer;color:${C.text};font-family:inherit;min-width:0;transition:border-color .15s,background .15s;}
.ait-lchips{display:flex;gap:4px;flex-wrap:wrap;justify-content:flex-end;max-width:46%;}
.ait-lchips span{font-size:10px;color:${C.muted};border:1px solid ${C.line};border-radius:999px;padding:1px 7px;white-space:nowrap;}
.ait-flow{display:grid;grid-template-columns:minmax(0,1fr) 26px minmax(0,1fr) 26px minmax(0,1fr);gap:6px;align-items:stretch;}
.ait-arrow{display:flex;align-items:center;justify-content:center;color:${C.dim};}
.ait-node{background:${C.surface2};border:1px solid ${C.line};border-radius:10px;padding:10px 12px;min-width:0;}
.ait-link{background:${C.surface};border:1px solid ${C.line};border-radius:999px;color:${C.text};font-size:11.5px;padding:3px 10px;cursor:pointer;font-family:inherit;}
.ait-link:hover{border-color:${C.gold};}
.ait-link:focus-visible{outline:2px solid ${C.gold};outline-offset:2px;}
.ait-ov{position:fixed;inset:0;z-index:10000;background:rgba(6,4,14,.62);}
.ait-dr{position:fixed;top:0;right:0;bottom:0;width:min(440px,100%);box-sizing:border-box;background:${C.surface};border-left:1px solid ${C.line};box-shadow:-12px 0 32px rgba(0,0,0,.45);overflow-y:auto;padding:16px 18px 36px;z-index:10001;animation:aitIn .18s ease-out;}
.ait-x{flex-shrink:0;background:${C.surface2};border:1px solid ${C.line};color:${C.text};border-radius:8px;width:34px;height:34px;cursor:pointer;font-size:15px;}
.ait-src{display:block;font-size:11.5px;color:${C.teal};text-underline-offset:2px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;line-height:1.9;}
.ait-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;}
.ait-uc{font-size:10px;font-weight:700;color:${C.fore};border:1px solid ${C.fore};border-radius:999px;padding:0 7px;white-space:nowrap;}
.ait-chr{display:flex;flex-direction:column;gap:2px;}
.ait-chr-row{display:grid;grid-template-columns:minmax(0,220px) 44px minmax(0,1fr);align-items:center;gap:8px;border-radius:8px;padding:2px 4px;}
.ait-chr-track{position:relative;height:32px;display:block;min-width:0;}
.ait-chr-head .ait-chr-track{height:16px;}
.ait-chr-m{position:absolute;top:0;transform:translateX(-3px);font-size:10px;color:${C.dim};white-space:nowrap;}
.ait-chr-g{position:absolute;top:0;bottom:0;width:1px;background:${C.line};}
.ait-chr-dot{position:absolute;top:50%;width:12px;height:12px;margin:-6px 0 0 -6px;border-radius:50%;border:2px solid;padding:0;cursor:pointer;box-sizing:border-box;}
.ait-chr-dot.pre{position:static;margin:0;flex-shrink:0;}
.ait-chr-name{display:flex;flex-direction:column;text-align:left;background:transparent;border:none;border-left:3px solid;padding:3px 8px;color:${C.text};cursor:pointer;font-family:inherit;min-width:0;}
.ait-chr-n{font-size:12px;font-weight:700;line-height:1.35;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
.ait-chr-d{font-size:10px;color:${C.muted};}
.ait-chr-pre{display:flex;gap:3px;justify-content:center;align-items:center;font-size:10px;color:${C.dim};}
.ait-chr-dot:focus-visible,.ait-chr-name:focus-visible{outline:2px solid ${C.gold};outline-offset:2px;}
@media (max-width:560px){.ait-chr-row{grid-template-columns:108px 26px minmax(0,1fr);gap:5px;padding:2px;}.ait-chr-m{font-size:9px;}.ait-chr-n{font-size:11px;}}
@keyframes aitIn{from{transform:translateX(26px);opacity:.3}to{transform:none;opacity:1}}
@keyframes aitUp{from{transform:translateY(26px);opacity:.3}to{transform:none;opacity:1}}
@media (max-width:960px){.ait-split{grid-template-columns:1fr;}}
@media (max-width:760px){
  .ait-dr{top:auto;left:0;width:auto;max-height:84vh;border-left:none;border-top:1px solid ${C.line};border-radius:16px 16px 0 0;animation-name:aitUp;}
  .ait-flow{grid-template-columns:1fr;}
  .ait-arrow{transform:rotate(90deg);height:22px;}
  .ait-lchips{display:none;}
}
@media (max-width:560px){.ait-bar{grid-template-columns:112px minmax(0,1fr) 24px;gap:6px;}.ait-bl{font-size:10.5px;}}
@media (prefers-reduced-motion: reduce){.ait-dr{animation:none;}.ait-tile,.ait-layer{transition:none;}}
`;

// ---------- 共通の小さな部品 ----------
function AitMarks({ t, en, short }) {
  const ok = t.check === "page";
  const col = ok ? AIT_OK : AIT_SR;
  const full = ok ? (en ? "Checked on the source page" : "公式で確認") : (en ? "Checked via search results" : "検索で確認");
  const lab = short ? (ok ? (en ? "Source" : "公式") : (en ? "Search" : "検索")) : full;
  return (
    <span style={{ display: "inline-flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
      <span title={full} style={{ display: "inline-flex", alignItems: "center", gap: 4, fontSize: 10.5, fontWeight: 700, color: col }}>
        <span aria-hidden="true" style={{ width: 7, height: 7, borderRadius: "50%", background: col, flexShrink: 0 }} />{lab}
        {short ? <span className="ait-sr">{full}</span> : null}
      </span>
      {t.conflict ? <span title={en ? "Sources disagree" : "食い違いあり"} style={{ fontSize: 10.5, fontWeight: 700, color: C.gold }}>⚠{short ? <span className="ait-sr">{en ? "Sources disagree" : "食い違いあり"}</span> : (en ? " Sources disagree" : " 食い違いあり")}</span> : null}
    </span>
  );
}

function AitBy({ by, en }) {
  const ind = by === "independent";
  const col = ind ? C.teal : C.muted;
  return <span style={{ fontSize: 10, fontWeight: 800, color: col, border: `1px solid ${col}`, borderRadius: 5, padding: "0 5px", marginRight: 6, whiteSpace: "nowrap" }}>{ind ? (en ? "Independent" : "独立評価") : (en ? "Vendor" : "自社発表")}</span>;
}

function AitMore({ items, n = 3, en, render, moreLabel }) {
  const [all, setAll] = useState(false);
  if (!items || !items.length) return <div style={{ fontSize: 12, color: C.dim }}>—</div>;
  const shown = all ? items : items.slice(0, n);
  return (
    <div>
      <ul className="ait-ul">{shown.map((x, i) => <li key={i}>{render ? render(x) : x}</li>)}</ul>
      {items.length > n ? (
        <button type="button" className="ait-more" aria-expanded={all} onClick={() => setAll(!all)}>
          {all ? (en ? "Show less ▲" : "たたむ ▲") : (moreLabel ? moreLabel(items.length - n) : (en ? `Show all (${items.length}) ▼` : `すべて表示（${items.length}） ▼`))}
        </button>
      ) : null}
    </div>
  );
}

function AitSources({ src, en }) {
  return (
    <div style={{ marginTop: 14, borderTop: `1px solid ${C.line}`, paddingTop: 10 }}>
      <div className="ait-k" style={{ color: C.muted }}>{en ? "SOURCES" : "出典"}</div>
      {src.map((u) => <a key={u} className="ait-src" href={u} target="_blank" rel="noopener noreferrer" title={u}>{aitHost(u)}</a>)}
    </div>
  );
}

// 使い方の例（usecases.json。note・YouTube・Instagram などから集めたもの）
function AitUc({ items, en }) {
  if (!items || !items.length) return null;
  return (
    <AitMore items={items} en={en} render={(u) => (
      <span style={{ display: "block" }}>
        <span style={{ fontSize: 10, fontWeight: 800, color: C.fore, border: `1px solid ${C.fore}`, borderRadius: 5, padding: "0 5px", marginRight: 6 }}>{u.platform}</span>
        <a href={u.url} target="_blank" rel="noopener noreferrer" style={{ color: C.text, fontWeight: 700, textUnderlineOffset: 2 }}>{u.t}</a>
        <span style={{ display: "block", fontSize: 11.5, color: C.text, opacity: 0.88 }}>{u.how}</span>
        <span style={{ display: "block", fontSize: 10.5, color: C.dim }}>{[u.who, u.date].filter(Boolean).join(" · ")} <span title={u.check === "page" ? (en ? "Checked on the page" : "ページで確認") : (en ? "Checked via search" : "検索で確認")} style={{ color: u.check === "page" ? AIT_OK : AIT_SR }}>●</span></span>
      </span>
    )} />
  );
}

// 日付の動き（emit.py が date・latest の文から取り出した event。新しい順）
function AitEvents({ events, en }) {
  if (!events || !events.length) return null;
  return <AitMore items={events} en={en} render={(e) => <><b style={{ color: C.gold, marginRight: 6 }}>{e.d}</b>{e.label}</>} />;
}

// 時系列（2026-01〜基準日の月の軸）。行＝道具、点＝日付の event。点や名前を押すと詳細
const AIT_CHR_FROM = "2026-01-01";
const aitEvKey = (d) => (d.length === 7 ? d + "-01" : d); // 月だけの日付は月初に置く
const aitShort = (name) => name.split(/[（(]/)[0].trim();
function AitChrono({ en, rows, none, legend }) {
  const from = aitDay(AIT_CHR_FROM), to = aitDay(AITOOLS.timeline.to);
  const pct = (d) => Math.max(0, Math.min(100, ((aitDay(aitEvKey(d)) - from) / (to - from)) * 100));
  const sorted = rows.filter((r) => r.events.length).sort((a, b) => aitEvKey(b.events[0].d).localeCompare(aitEvKey(a.events[0].d)) || a.name.localeCompare(b.name));
  const top = sorted.length ? aitEvKey(sorted[0].events[0].d) : "";
  const months = [];
  for (let m = 1; m <= 12; m++) months.push(`2026-${String(m).padStart(2, "0")}-01`);
  const grid = months.map((m) => <span key={m} className="ait-chr-g" style={{ left: pct(m) + "%" }} aria-hidden="true" />);
  // 近い日付の点は上下にずらして重ならないようにする（14日未満なら段を変える）
  const laneOf = (evs) => {
    const asc = [...evs].sort((a, b) => aitEvKey(a.d).localeCompare(aitEvKey(b.d)));
    const out = new Map(); let prev = null, k = 0;
    asc.forEach((e) => { k = prev && aitDay(aitEvKey(e.d)) - aitDay(aitEvKey(prev.d)) < 14 ? (k + 1) % 3 : 0; out.set(e, [0, -9, 9][k]); prev = e; });
    return out;
  };
  const dot = (r, e, i, newest, pre, dy) => (
    <button key={e.d + i} type="button" className={"ait-chr-dot" + (pre ? " pre" : "")} onClick={() => r.pick(e)} title={`${e.d}　${e.label}`} aria-label={`${r.name} ${e.d} ${e.label}`} data-d={e.d}
      style={{ ...(pre ? {} : { left: pct(e.d) + "%", marginTop: -6 + (dy || 0) }), borderColor: r.col, background: i === 0 ? r.col : C.bg, zIndex: i === 0 ? 2 : 1, ...(newest && i === 0 ? { boxShadow: `0 0 0 2px ${C.bg}, 0 0 0 4px ${C.gold}` } : {}) }} />
  );
  return (
    <div>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 10 }}>
        {legend.map(([lab, col]) => <span key={lab} className="ait-pill" style={{ color: col }}><span aria-hidden="true" style={{ display: "inline-block", width: 8, height: 8, borderRadius: "50%", background: col, marginRight: 4 }} />{lab}</span>)}
        <span className="ait-pill">{en ? "Filled = latest date for that item; hollow = earlier" : "塗り＝その道具の最新の日付／白抜き＝それより前"}</span>
        <span className="ait-pill" style={{ color: C.gold, borderColor: C.gold }}>{en ? "Gold ring = newest overall" : "金の輪＝いちばん新しい"}</span>
      </div>
      <div className="ait-chr" role="group" aria-label={en ? "Timeline" : "時系列"}>
        <div className="ait-chr-row ait-chr-head">
          <span style={{ fontSize: 10.5, color: C.dim, paddingLeft: 11 }}>{en ? "2026 (month)" : "2026年（月）"}</span>
          <span className="ait-chr-pre">{en ? "Earlier" : "以前"}</span>
          <span className="ait-chr-track">{months.map((m) => <span key={m} className="ait-chr-m" style={{ left: pct(m) + "%" }}>{Number(m.slice(5, 7))}</span>)}</span>
        </div>
        {sorted.map((r) => {
          const newest = aitEvKey(r.events[0].d) === top;
          const pre = r.events.filter((e) => e.d < "2026-01"), inr = r.events.filter((e) => e.d >= "2026-01");
          return (
            <div key={r.key} className="ait-chr-row" data-row={r.key} style={newest ? { background: C.surface2 } : null}>
              <button type="button" className="ait-chr-name" onClick={() => r.pick(r.events[0])} style={{ borderLeftColor: r.col }} title={r.name}>
                <span className="ait-chr-n">{r.name}</span>
                <span className="ait-chr-d">{r.events[0].d}{newest ? <b style={{ color: C.gold }}>{en ? " · newest" : " ・最新"}</b> : null}</span>
              </button>
              <span className="ait-chr-pre">{pre.map((e) => dot(r, e, r.events.indexOf(e), newest, true))}</span>
              <span className="ait-chr-track">{grid}{(() => { const ln = laneOf(inr); return inr.map((e) => dot(r, e, r.events.indexOf(e), newest, false, ln.get(e))); })()}</span>
            </div>
          );
        })}
      </div>
      {none && none.length ? (
        <div style={{ fontSize: 11, color: C.dim, lineHeight: 1.7, marginTop: 10 }}>
          {en ? `No dates in the sources (${none.length}): ` : `出典に日付の記載がないもの（${none.length}件）：`}{none.map((x) => x.name).join("、")}
        </div>
      ) : null}
    </div>
  );
}
// ツールの行を作る（色はジャンルの色）
const aitToolRows = (ids, colOf, onOpen) => ids.map((id) => {
  const t = AITOOLS.tools[id];
  return { key: id, name: aitShort(t.name), col: colOf(id), events: t.events || [], pick: () => onOpen(id) };
});

function AitViewToggle({ en, view, setView }) {
  const opts = [["map", en ? "Figures" : "図で見る"], ["time", en ? "Timeline" : "時系列で見る"]];
  return (
    <div role="tablist" aria-label={en ? "View" : "表示"} style={{ display: "flex", gap: 6, marginBottom: 14 }}>
      {opts.map(([id, lab]) => (
        <button key={id} type="button" role="tab" aria-selected={view === id} data-view={id} className="gh-btn aist-tab" onClick={() => setView(id)}
          style={view === id ? { borderColor: C.teal, background: C.teal, color: C.bg, fontWeight: 800 } : { color: C.muted, fontWeight: 700 }}>{lab}</button>
      ))}
    </div>
  );
}

function AitCardHead({ en, ja, enT, sub }) {
  return (
    <>
      <div className="ait-h"><b>{en ? enT : ja}</b>{en ? null : <small>{enT}</small>}</div>
      {sub ? <div className="ait-sub">{sub}</div> : null}
    </>
  );
}

// タブの先頭：見出し・1行の説明・時点と確かめ方の注記・印の凡例
function AitHead({ en, ja, enT, lead }) {
  const dot = (col) => <span aria-hidden="true" style={{ width: 7, height: 7, borderRadius: "50%", background: col, display: "inline-block", marginRight: 4 }} />;
  return (
    <>
      <style>{AIT_CSS}</style>
      <SectionTitle jp={ja} en={enT} />
      <div style={{ fontSize: 13, color: C.text, lineHeight: 1.7, marginBottom: 8 }}>{aitL(lead, en)}</div>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center", marginBottom: 16 }}>
        <span className="ait-pill" style={{ color: C.gold, borderColor: C.gold }}>{en ? `Checked as of ${AITOOLS.asof}` : `${AITOOLS.asof} 時点で確認`}</span>
        <span className="ait-pill">{en ? "Only facts checked against sources; the marks show how" : "出典で確かめた事実だけ。確かめ方を印で表示"}</span>
        <span className="ait-pill" style={{ color: AIT_OK }}>{dot(AIT_OK)}{en ? "Checked on the source page" : "公式で確認"}</span>
        <span className="ait-pill" style={{ color: AIT_SR }}>{dot(AIT_SR)}{en ? "Checked via search results" : "検索で確認"}</span>
        <span className="ait-pill" style={{ color: C.gold }}>⚠ {en ? "Sources disagree" : "食い違いあり"}</span>
        {en ? <span style={{ fontSize: 10.5, color: C.dim }}>Content in Japanese only</span> : null}
      </div>
    </>
  );
}

function AitTile({ id, onOpen, en, col, rank }) {
  const t = AITOOLS.tools[id];
  if (!t) return null;
  return (
    <button type="button" className="ait-tile" onClick={() => onOpen(id)} aria-haspopup="dialog" style={{ borderLeft: `3px solid ${col || C.line}` }}>
      <span className="ait-tn">{t.name}</span>
      <span className="ait-tv">{t.vendor}</span>
      <span className="ait-t1">{t.one}</span>
      <span className="ait-tm">
        <AitMarks t={t} en={en} short />
        {rank && t.rank ? <span className="ait-rank" title={t.rank.text}>{(en ? "Indep. " : "独立評価 ") + (t.rank.board ? t.rank.board + " " : "") + t.rank.lab}</span> : null}
        {t.starsShort ? <span style={{ fontSize: 10, color: C.dim }} title={t.stars}>★ {t.starsShort}</span> : null}
        {t.events && t.events.length ? <span style={{ fontSize: 10, color: C.muted }} title={t.events[0].label}>{en ? "Latest " : "最新 "}{t.events[0].d}</span> : null}
        {t.uc && t.uc.length ? <span className="ait-uc">{en ? `Use cases ${t.uc.length}` : `使い方の例 ${t.uc.length}`}</span> : null}
      </span>
    </button>
  );
}

// 詳細パネル：広い画面は右の引き出し、狭い画面（760px 未満）は下から出る
function AitDrawer({ id, onClose, en }) {
  const t = id ? AITOOLS.tools[id] : null;
  const closeRef = useRef(null);
  useEffect(() => {
    if (!t) return undefined;
    const back = typeof document !== "undefined" ? document.activeElement : null;
    const onKey = (e) => { if (e.key === "Escape") onClose(); };
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    try { if (closeRef.current) closeRef.current.focus({ preventScroll: true }); } catch (e) {}
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
      try { if (back && back.focus) back.focus({ preventScroll: true }); } catch (e) {}
    };
  }, [id]);
  if (!t) return null;
  const k = (s, col) => <div className="ait-k" style={{ color: col || C.gold, marginTop: 14 }}>{s}</div>;
  return (
    <>
      <div className="ait-ov" onClick={onClose} aria-hidden="true" />
      <div className="ait-dr" role="dialog" aria-modal="true" aria-label={t.name}>
        <div style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 10.5, color: C.gold, fontWeight: 800, letterSpacing: ".08em" }}>{t.genre}</div>
            <div className="gh-display" style={{ fontSize: 19, fontWeight: 700, lineHeight: 1.4, margin: "2px 0 2px" }}>{t.name}</div>
            <div style={{ fontSize: 11.5, color: C.muted }}>{t.vendor}</div>
          </div>
          <button type="button" ref={closeRef} className="ait-x" onClick={onClose} aria-label={en ? "Close" : "閉じる"}>✕</button>
        </div>
        <div style={{ marginTop: 8 }}><AitMarks t={t} en={en} /></div>
        {t.date || t.latest || t.stars ? (
          <div style={{ marginTop: 10, display: "flex", flexDirection: "column", gap: 3, fontSize: 11.5, lineHeight: 1.6, color: C.muted }}>
            {t.date ? <div><b style={{ color: C.dim }}>{en ? "First seen: " : "初出："}</b>{t.date}</div> : null}
            {t.latest ? <div><b style={{ color: C.dim }}>{en ? "Latest: " : "最新："}</b>{t.latest}</div> : null}
            {t.stars ? <div><b style={{ color: C.dim }}>{en ? "GitHub stars: " : "GitHub の星："}</b>{t.stars}</div> : null}
          </div>
        ) : null}
        <div style={{ fontSize: 12.5, lineHeight: 1.8, marginTop: 10 }}>{t.what}</div>
        {t.learn ? <>{k(en ? "WHAT YOU CAN LEARN" : "学べること", C.teal)}<div style={{ fontSize: 12.5, lineHeight: 1.75 }}>{t.learn}</div></> : null}
        {t.how && t.how.length ? <>{k(en ? "HOW STRONG USERS USE IT" : "上手い人の使い方", C.teal)}<AitMore key={id + "h"} items={t.how} n={3} en={en} /></> : null}
        {t.uc && t.uc.length ? <>{k(en ? "USE CASES" : "使い方の例", C.fore)}<AitUc key={id + "u"} items={t.uc} en={en} /></> : null}
        {t.events && t.events.length ? <>{k(en ? "DATED EVENTS" : "日付の動き", C.muted)}<AitEvents key={id + "v"} events={t.events} en={en} /></> : null}
        {k(en ? "WHAT IT CAN DO" : "できること")}
        <AitMore key={id + "c"} items={t.can} en={en} />
        {k(en ? "STRENGTHS" : "強み")}
        <AitMore key={id + "e"} items={t.edge} en={en} render={(e) => <><AitBy by={e.by} en={en} />{e.text}</>} />
        {k(en ? "LIMITS" : "弱み・制約", C.wineInk)}
        <AitMore key={id + "l"} items={t.limits} en={en} />
        {t.conflict ? (
          <div style={{ marginTop: 14, background: C.surface2, border: `1px solid ${C.gold}`, borderRadius: 9, padding: "9px 11px", fontSize: 12, lineHeight: 1.75 }}>
            <b style={{ color: C.gold }}>⚠ {en ? "Where sources disagree" : "食い違い"}</b><br />{t.conflict}
          </div>
        ) : null}
        <AitSources src={t.src} en={en} />
      </div>
    </>
  );
}

// ---------- 1. AIツール ----------
// モデル進化タイムライン：行＝系統、横軸＝日付。点を押すと下に詳細
function AitTimeline({ en, sel, onPick }) {
  const W = 760, LW = 96, RP = 22, TOP = 28, RH = 80;
  const fams = AITOOLS.fams;
  const d0 = aitDay(AITOOLS.timeline.from), d1 = aitDay(AITOOLS.timeline.to);
  const x = (d) => LW + ((aitDay(d) - d0) / (d1 - d0)) * (W - LW - RP);
  const H = TOP + fams.length * RH + 4;
  const ticks = [];
  for (let m = 0; m < 12; m++) {
    const s = AITOOLS.timeline.from.slice(0, 4) + "-" + String(m + 1).padStart(2, "0") + "-01";
    if (s >= AITOOLS.timeline.from && s <= AITOOLS.timeline.to) ticks.push(s);
  }
  const LANES = [-15, 23, -29, 37];
  const tw = (s) => [...s].reduce((a, ch) => a + (ch.charCodeAt(0) > 255 ? 11 : 6.3), 0);
  const rows = fams.map((f) => {
    const used = LANES.map(() => []);
    return f.versions.map((v) => {
      const cx = x(v.date), w = tw(v.short);
      let anchor = "middle", a = cx - w / 2, b = cx + w / 2;
      if (b > W - 2) { anchor = "end"; a = cx + 6 - w; b = cx + 6; }
      else if (a < LW - 2) { anchor = "start"; a = cx - 6; b = cx - 6 + w; }
      let li = LANES.findIndex((_, k) => used[k].every(([p, q]) => b + 5 < p || a - 5 > q));
      if (li < 0) li = 0;
      used[li].push([a, b]);
      return { v, cx, li, anchor };
    });
  });
  const key = (e, f) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); f(); } };
  // 狭い画面では図が横にスクロールする。最初は新しい側（右端）を見せる
  const wrap = useRef(null);
  useEffect(() => { try { const el = wrap.current; if (el && el.scrollWidth > el.clientWidth) el.scrollLeft = el.scrollWidth; } catch (e) {} }, []);
  return (
    <>
    <div className="ait-hint">{en ? "← Scroll sideways for older releases" : "← 横にスクロールすると古い版"}</div>
    <div className="ait-scroll" ref={wrap}>
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ minWidth: 620, display: "block" }} role="group" aria-label={en ? "Model release timeline" : "モデル進化タイムライン"}>
        {ticks.map((s) => (
          <g key={s}>
            <line x1={x(s)} x2={x(s)} y1={TOP - 6} y2={H - 4} stroke={C.line} strokeWidth="1" />
            <text x={x(s) + 3} y={TOP - 12} fontSize="10.5" fill={C.dim}>{en ? s.slice(0, 7) : `${Number(s.slice(5, 7))}月`}</text>
          </g>
        ))}
        <line x1={x(AITOOLS.timeline.to)} x2={x(AITOOLS.timeline.to)} y1={TOP - 6} y2={H - 4} stroke={C.gold} strokeWidth="1.2" strokeDasharray="3 3" />
        <text x={x(AITOOLS.timeline.to)} y={TOP - 12} fontSize="10.5" fill={C.gold} textAnchor="end">{AITOOLS.timeline.to.slice(5)}{en ? "" : " 時点"}</text>
        {fams.map((f, ri) => {
          const cy = TOP + ri * RH + RH / 2, col = aitC(f.col), onRow = sel.f === f.id;
          const xs = rows[ri].map((r) => r.cx);
          return (
            <g key={f.id}>
              <rect x="0" y={TOP + ri * RH + 2} width={W} height={RH - 4} rx="8" fill={onRow ? C.surface2 : "transparent"} opacity={onRow ? 0.7 : 1} pointerEvents="none" />
              <text x="8" y={cy - 2} fontSize="13" fontWeight="800" fill={col}>{f.name}</text>
              <text x="8" y={cy + 13} fontSize="10" fill={C.dim}>{f.vendor}</text>
              <line x1={Math.min(...xs)} x2={Math.max(...xs)} y1={cy} y2={cy} stroke={col} strokeWidth="2" opacity="0.35" />
              {rows[ri].map(({ v, cx, li, anchor }) => {
                const on = onRow && sel.v === v.name;
                const ring = v.check === "page" ? AIT_OK : AIT_SR;
                const pick = () => onPick(f.id, v.name);
                return (
                  <g key={v.name} className="ait-pt" role="button" tabIndex={0} aria-pressed={on} data-ver={v.name}
                     aria-label={`${v.name}（${v.date}）`} onClick={pick} onKeyDown={(e) => key(e, pick)}>
                    <circle cx={cx} cy={cy} r="14" fill="transparent" />
                    <circle className="ait-ring" cx={cx} cy={cy} r={on ? 10.5 : 9} fill="none" stroke={ring} strokeWidth="1.6" />
                    <circle cx={cx} cy={cy} r={on ? 7 : 5.5} fill={on ? col : C.bg} stroke={col} strokeWidth="2.2" />
                    {v.conflict ? <text x={cx + 8} y={cy - 6} fontSize="9" fill={C.gold} aria-hidden="true">⚠</text> : null}
                    <text x={cx} y={cy + LANES[li]} fontSize="10.5" fontWeight={on ? 800 : 600} fill={on ? C.text : C.muted} textAnchor={anchor}>{v.short}</text>
                    <title>{`${v.name} — ${v.date}`}</title>
                  </g>
                );
              })}
            </g>
          );
        })}
      </svg>
    </div>
    </>
  );
}

function AitVersionDetail({ en, fam, ver }) {
  const [fold, setFold] = useState(false);
  const col = aitC(fam.col);
  const latest = fam.versions[fam.versions.length - 1] === ver;
  const colHead = (ja, e, c) => <div className="ait-k" style={{ color: c }}>{en ? e : ja}</div>;
  return (
    <div className="ait-card" style={{ borderTop: `3px solid ${col}` }} aria-live="polite">
      <div style={{ display: "flex", gap: "4px 10px", alignItems: "baseline", flexWrap: "wrap" }}>
        <span style={{ fontSize: 11, fontWeight: 800, color: col, letterSpacing: ".08em" }}>{fam.vendor} · {fam.name}</span>
        {latest ? <span className="ait-pill" style={{ color: col, borderColor: col }}>{en ? "Latest in family" : "系統の最新"}</span> : null}
      </div>
      <div className="gh-display" data-ait="ver-name" style={{ fontSize: 19, fontWeight: 700, margin: "2px 0 4px" }}>{ver.name}</div>
      <div style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap", fontSize: 11.5, color: C.muted, marginBottom: 12 }}>
        <span>{ver.date}</span><AitMarks t={ver} en={en} />
      </div>
      <div className="ait-3">
        <div>{colHead("変わった", "WHAT CHANGED", C.gold)}<AitMore items={ver.changed} en={en} /></div>
        <div>{colHead("できる", "WHAT IT CAN DO NOW", C.teal)}<AitMore items={ver.can_now} en={en} /></div>
        <div>{colHead("強み", "STRENGTHS", C.fore)}<AitMore items={ver.edge} en={en} render={(e) => <><AitBy by={e.by} en={en} />{e.text}</>} /></div>
      </div>
      {(ver.uc || []).length + (fam.uc || []).length ? (
        <div style={{ marginTop: 12 }}>{colHead("使い方の例", "USE CASES", C.fore)}<AitUc items={[...(ver.uc || []), ...(fam.uc || [])]} en={en} /></div>
      ) : null}
      <button type="button" className="ait-more" style={{ marginTop: 12 }} aria-expanded={fold} onClick={() => setFold(!fold)}>
        {fold ? "▾ " : "▸ "}{en ? "Limits, price and disagreements" : "弱み・料金・食い違い"}
      </button>
      {fold ? (
        <div style={{ marginTop: 6, display: "flex", flexDirection: "column", gap: 10 }}>
          <div>{colHead("弱み・制約", "LIMITS", C.wineInk)}<AitMore items={ver.limits} en={en} /></div>
          {ver.price ? <div>{colHead("料金", "PRICE", C.muted)}<div style={{ fontSize: 12, lineHeight: 1.7 }}>{ver.price}</div></div> : null}
          {ver.conflict ? <div style={{ background: C.surface2, border: `1px solid ${C.gold}`, borderRadius: 9, padding: "9px 11px", fontSize: 12, lineHeight: 1.75 }}><b style={{ color: C.gold }}>⚠ {en ? "Where sources disagree" : "食い違い"}</b><br />{ver.conflict}</div> : null}
        </div>
      ) : null}
      <AitSources src={ver.src} en={en} />
    </div>
  );
}

function AitBars({ en, sel, onPick }) {
  const aa = AITOOLS.aa;
  return (
    <div className="ait-card">
      <AitCardHead en={en} ja="総合力の独立評価" enT="Independent overall score"
        sub={<>{aa.name}{en ? ` (as of ${aa.asof}, independent). ` : `（${aa.asof} 時点・独立評価）。`}<a href={aa.bars[0] ? aa.bars[0].src : "#"} target="_blank" rel="noopener noreferrer" style={{ color: C.teal }}>artificialanalysis.ai</a></>} />
      <div role="group" aria-label={aa.name} style={{ display: "flex", flexDirection: "column", gap: 2 }}>
        {aa.bars.map((b) => {
          const f = aitFam(b.fam), col = aitC(f.col), on = sel.f === b.fam && sel.v === b.ver;
          return (
            <button key={b.label} type="button" className="ait-bar" aria-pressed={on} data-bar={b.label} onClick={() => onPick(b.fam, b.ver)}
              style={on ? { borderColor: col, background: C.surface2 } : null}>
              <span className="ait-bl" style={{ fontWeight: on ? 800 : 500 }}>{b.label}</span>
              <span className="ait-bt"><span style={{ width: `${(b.value / aa.max) * 100}%`, background: col, opacity: on ? 1 : 0.7 }} /></span>
              <span className="ait-bv" style={{ color: on ? col : C.text }}>{b.value}</span>
            </button>
          );
        })}
      </div>
      <div style={{ fontSize: 11, color: C.dim, marginTop: 8, lineHeight: 1.6 }}>{en ? "Tap a bar to select that release on the timeline." : "棒を押すと、タイムラインのその版が選ばれる。"}</div>
    </div>
  );
}

function TabAiTools() {
  const en = useLang() === "en";
  const fams = AITOOLS.fams;
  const f0 = fams[0];
  const [sel, setSel] = useState({ f: f0.id, v: f0.versions[f0.versions.length - 1].name });
  const [open, setOpen] = useState(null);
  const [mg, setMg] = useState(AITOOLS.media[0].id);
  const detRef = useRef(null);
  const fam = aitFam(sel.f);
  const ver = fam.versions.find((v) => v.name === sel.v) || fam.versions[fam.versions.length - 1];
  const pick = (f, v) => setSel({ f, v });
  const pickBar = (f, v) => {
    setSel({ f, v });
    try { if (window.innerWidth <= 960 && detRef.current) detRef.current.scrollIntoView({ behavior: "smooth", block: "start" }); } catch (e) {}
  };
  const group = AITOOLS.media.find((g) => g.id === mg) || AITOOLS.media[0];
  const [view, setView] = useState("map");
  // 時系列：LLM の系統（版の公開日）と生成ツール（date・latest から取り出した日付）
  const famRows = fams.map((f) => ({
    key: f.id, name: `${f.name}（${f.vendor}）`, col: aitC(f.col),
    events: f.versions.flatMap((v) => (v.events || []).map((e) => ({ ...e, ver: v.name }))).sort((a, b) => aitEvKey(b.d).localeCompare(aitEvKey(a.d))),
    pick: (e) => { setSel({ f: f.id, v: e.ver }); setView("map"); setTimeout(() => { try { if (detRef.current) detRef.current.scrollIntoView({ behavior: "smooth", block: "start" }); } catch (x) {} }, 60); },
  }));
  const mcol = (id) => aitC((AITOOLS.media.find((g) => g.ids.includes(id)) || {}).col);
  const mids = AITOOLS.media.flatMap((g) => g.ids);
  return (
    <div>
      <AitHead en={en} ja="AIツール — モデルと生成ツールの今" enT="AI Tools — models and generative tools now"
        lead={["LLM 4系統の版の動きと、生成ツールの今を図で見る。点・棒・タイルを押すと詳しく開く。", "Releases across four LLM families and today's generative tools, at a glance. Tap a dot, bar or tile for details."]} />
      <AitViewToggle en={en} view={view} setView={setView} />
      {view === "time" ? (
        <div className="ait-card">
          <AitCardHead en={en} ja="時系列 — 版と生成ツールの日付" enT="Timeline — releases and tool dates"
            sub={en ? "LLM rows are release dates; tool rows are the dates written in each tool's first-seen and latest fields. Newest rows first." : "LLM の行は版の公開日、生成ツールの行は「初出」「最新」の欄に書かれた日付。新しい行が上。点を押すと詳細。"} />
          <AitChrono en={en} rows={[...famRows, ...aitToolRows(mids, mcol, setOpen)]} none={aitToolRows(mids, mcol, setOpen).filter((x) => !x.events.length)}
            legend={[...fams.map((f) => [f.name, aitC(f.col)]), ...AITOOLS.media.map((g) => [aitL(g.name, en), aitC(g.col)])]} />
        </div>
      ) : <>
      <div className="ait-card">
        <AitCardHead en={en} ja="モデル進化タイムライン" enT="Model release timeline"
          sub={en ? `Rows are families, the axis runs ${AITOOLS.timeline.from} to ${AITOOLS.timeline.to}. Ring colour shows how the release was checked.` : `行＝系統、横軸＝${AITOOLS.timeline.from}〜${AITOOLS.timeline.to}。点を押すと下に詳細。点の外輪の色は確かめ方（緑＝公式・橙＝検索）。`} />
        <AitTimeline en={en} sel={sel} onPick={pick} />
      </div>
      <div className="ait-split">
        <div ref={detRef} style={{ minWidth: 0, scrollMarginTop: 70 }}>
          <AitVersionDetail key={fam.id + "|" + ver.name} en={en} fam={fam} ver={ver} />
        </div>
        <AitBars en={en} sel={sel} onPick={pickBar} />
      </div>
      <div className="ait-card">
        <AitCardHead en={en} ja="生成ツールのジャンル図" enT="Generative tools by genre"
          sub={en ? "Switch genre with the chips. Independent rankings (Artificial Analysis arenas) are shown on the tiles where available." : "チップでジャンルを切り替える。独立評価の順位（Artificial Analysis のアリーナ）があるものはタイルに表示。"} />
        <div role="tablist" aria-label={en ? "Genres" : "ジャンル"} style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 12 }}>
          {AITOOLS.media.map((g) => {
            const on = g.id === mg;
            return (
              <button key={g.id} type="button" role="tab" aria-selected={on} className="ait-chip" onClick={() => setMg(g.id)}
                style={on ? { border: `1px solid ${C.teal}`, background: C.teal, color: C.bg } : { border: `1px solid ${C.line}`, background: C.surface2, color: C.muted }}>
                {aitL(g.name, en)} <span style={{ opacity: 0.75, fontWeight: 600 }}>{g.ids.length}</span>
              </button>
            );
          })}
        </div>
        <div className="ait-grid" role="tabpanel">
          {group.ids.map((id) => <AitTile key={id} id={id} en={en} onOpen={setOpen} col={aitC(group.col)} rank />)}
        </div>
      </div>
      </>}
      <AitDrawer id={open} onClose={() => setOpen(null)} en={en} />
    </div>
  );
}

// ---------- 2. AIエージェント ----------
function AitStack({ en, onOpen }) {
  const [sid, setSid] = useState(AITOOLS.stack[0].id);
  const cur = AITOOLS.stack.find((s) => s.id === sid) || AITOOLS.stack[0];
  return (
    <div className="ait-split">
      <div role="group" aria-label={en ? "Stack layers" : "使いこなしスタックの層"} style={{ display: "flex", flexDirection: "column", gap: 6, minWidth: 0 }}>
        {AITOOLS.stack.map((s, i) => {
          const col = aitC(s.col), on = s.id === sid;
          return (
            <button key={s.id} type="button" className="ait-layer" aria-pressed={on} data-layer={s.id} onClick={() => setSid(s.id)}
              style={{ background: on ? C.surface2 : C.surface, border: `1px solid ${on ? col : C.line}`, borderLeft: `5px solid ${col}`}}>
              <span aria-hidden="true" style={{ flexShrink: 0, width: 26, height: 26, borderRadius: "50%", border: `2px solid ${col}`, color: col, fontWeight: 800, fontSize: 13, display: "flex", alignItems: "center", justifyContent: "center" }}>{i + 1}</span>
              <span style={{ flex: 1, minWidth: 0 }}>
                <span style={{ display: "block", fontSize: 13.5, fontWeight: 800 }}>{aitL(s.name, en)} <span style={{ fontSize: 11, color: C.dim, fontWeight: 600 }}>{s.ids.length}</span></span>
                <span style={{ display: "block", fontSize: 11.5, color: C.muted, lineHeight: 1.5 }}>{aitL(s.tag, en)}</span>
              </span>
              <span className="ait-lchips" aria-hidden="true">
                {s.ids.slice(0, 3).map((id) => <span key={id}>{AITOOLS.tools[id].name.split(/[（(]/)[0].trim()}</span>)}
                {s.ids.length > 3 ? <span>+{s.ids.length - 3}</span> : null}
              </span>
            </button>
          );
        })}
        <div style={{ fontSize: 11, color: C.dim, lineHeight: 1.6, marginTop: 2 }}>{en ? "Top to bottom: the agent, then what it knows, what it connects to, how you talk to it, and how to run many at once." : "上から：本体 → 覚えさせる → つなぐ → 声で頼む → 並べて回す。層を押すと右（狭い画面では下）に道具が出る。"}</div>
      </div>
      <div style={{ minWidth: 0 }} aria-live="polite">
        <div className="ait-k" style={{ color: aitC(cur.col) }} data-ait="layer-name">{aitL(cur.name, en)}</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
          {cur.ids.map((id) => <AitTile key={id} id={id} en={en} onOpen={onOpen} col={aitC(cur.col)} />)}
        </div>
      </div>
    </div>
  );
}

function AitGithubCard({ id, en, onOpen }) {
  const t = AITOOLS.tools[id];
  return (
    <div className="ait-node" style={{ background: C.surface2, display: "flex", flexDirection: "column", gap: 6 }}>
      <div style={{ display: "flex", gap: 8, alignItems: "baseline", justifyContent: "space-between" }}>
        <span style={{ fontSize: 13, fontWeight: 800, minWidth: 0 }}>{t.name}</span>
        {t.starsShort ? <span style={{ fontSize: 10.5, color: C.dim, whiteSpace: "nowrap" }} title={t.stars}>★ {t.starsShort}</span> : null}
      </div>
      <div style={{ fontSize: 10.5, color: C.muted, marginTop: -4 }}>{t.vendor}</div>
      <div style={{ fontSize: 11.5, lineHeight: 1.6, opacity: 0.9 }}>{t.one}</div>
      {t.learn ? (
        <div style={{ fontSize: 12, lineHeight: 1.65, borderLeft: `2px solid ${C.teal}`, paddingLeft: 8 }}>
          <span className="ait-k" style={{ color: C.teal, display: "block", margin: 0 }}>{en ? "WHAT YOU CAN LEARN" : "学べること"}</span>{t.learn}
        </div>
      ) : null}
      {t.how && t.how.length ? (
        <div>
          <div className="ait-k" style={{ color: C.gold, margin: "2px 0 3px" }}>{en ? "HOW STRONG USERS USE IT" : "上手い人の使い方"}</div>
          <AitMore items={t.how} n={2} en={en} moreLabel={(k) => (en ? `Open ${k} more ▼` : `残り${k}件を開く ▼`)} />
        </div>
      ) : null}
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: "auto", paddingTop: 4, flexWrap: "wrap" }}>
        <AitMarks t={t} en={en} short />
        {t.uc && t.uc.length ? <span className="ait-uc">{en ? `Use cases ${t.uc.length}` : `使い方の例 ${t.uc.length}`}</span> : null}
        <button type="button" className="ait-link" style={{ marginLeft: "auto" }} onClick={() => onOpen(id)} aria-haspopup="dialog">{en ? "Details →" : "詳しく →"}</button>
      </div>
    </div>
  );
}

function TabAiAgents() {
  const en = useLang() === "en";
  const [open, setOpen] = useState(null);
  const [view, setView] = useState("map");
  const ids = [...new Set([...AITOOLS.agentCols.flatMap((c) => c.ids), ...AITOOLS.stack.flatMap((s) => s.ids), ...AITOOLS.github])];
  const acol = (id) => {
    const c = AITOOLS.agentCols.find((x) => x.ids.includes(id)); if (c) return aitC(c.col);
    const s = AITOOLS.stack.find((x) => x.ids.includes(id)); if (s) return aitC(s.col);
    return C.dim;
  };
  const rows = aitToolRows(ids, acol, setOpen);
  return (
    <div>
      <AitHead en={en} ja="AIエージェント — 種類と使いこなしの道具" enT="AI Agents — kinds and the tools around them"
        lead={["エージェントの種類を地図で、使いこなすための周辺の道具を層で見る。タイルを押すと詳しく開く。", "Agents on a map by kind, and the add-ons that make them useful as layers. Tap a tile for details."]} />
      <AitViewToggle en={en} view={view} setView={setView} />
      {view === "time" ? (
        <div className="ait-card">
          <AitCardHead en={en} ja="時系列 — エージェントと周辺の道具の日付" enT="Timeline — agents and add-ons"
            sub={en ? "Dates written in each item's first-seen and latest fields. Newest rows first." : "「初出」「最新」の欄に書かれた日付。新しい行が上。点を押すと詳細。"} />
          <AitChrono en={en} rows={rows} none={rows.filter((x) => !x.events.length)}
            legend={[...AITOOLS.agentCols.map((c) => [aitL(c.name, en), aitC(c.col)]), ...AITOOLS.stack.slice(1).map((s) => [aitL(s.name, en), aitC(s.col)])]} />
        </div>
      ) : <>
      <div className="ait-card">
        <AitCardHead en={en} ja="エージェントの地図" enT="Agent map" sub={en ? "Columns are kinds of agent." : "列＝エージェントの種類。"} />
        <div className="ait-cols">
          {AITOOLS.agentCols.map((c) => (
            <div key={c.id} className="ait-col">
              <div className="ait-colh" style={{ color: aitC(c.col), borderLeft: `3px solid ${aitC(c.col)}` }}>{aitL(c.name, en)}<span style={{ color: C.dim, fontWeight: 600 }}>{c.ids.length}</span></div>
              {c.ids.map((id) => <AitTile key={id} id={id} en={en} onOpen={setOpen} col={aitC(c.col)} />)}
            </div>
          ))}
        </div>
      </div>
      <div className="ait-card">
        <AitCardHead en={en} ja="使いこなしスタック" enT="The usage stack" sub={en ? "Which add-on sits where around an agent. Tap a layer to see its tools." : "エージェントの周りに、どの道具がどの役目で付くか。層を押すとその層の道具が出る。"} />
        <AitStack en={en} onOpen={setOpen} />
      </div>
      <div className="ait-card">
        <AitCardHead en={en} ja="GitHub の活用集" enT="Learning from GitHub"
          sub={en ? `${AITOOLS.github.length} repositories. Star counts as shown on GitHub when checked (${AITOOLS.asof}).` : `${AITOOLS.github.length}件。星の数は ${AITOOLS.asof} 取得時点の GitHub の表示。`} />
        <div className="ait-grid" style={{ gridTemplateColumns: "repeat(auto-fill,minmax(min(100%,270px),1fr))" }}>
          {AITOOLS.github.map((id) => <AitGithubCard key={id} id={id} en={en} onOpen={setOpen} />)}
        </div>
      </div>
      </>}
      <AitDrawer id={open} onClose={() => setOpen(null)} en={en} />
    </div>
  );
}

// ---------- 3. 関連 ----------
function AitFlow({ en, onOpen, onTab }) {
  const arrow = <div className="ait-arrow" aria-hidden="true"><svg width="22" height="14" viewBox="0 0 22 14"><path d="M1 7h17M13 2l6 5-6 5" fill="none" stroke="currentColor" strokeWidth="1.8" /></svg></div>;
  const cols = [AIT_OK, C.teal, C.gold];
  return (
    <div className="ait-flow">
      {AITOOLS.flow.map((s, i) => (
        <React.Fragment key={s.id}>
          {i ? arrow : null}
          <div className="ait-node" style={{ borderTop: `3px solid ${cols[i % 3]}` }}>
            <div style={{ fontSize: 10.5, fontWeight: 800, color: cols[i % 3], letterSpacing: ".08em" }}>{i + 1}. {aitL(s.role, en)}</div>
            <div style={{ fontSize: 14, fontWeight: 800, margin: "2px 0 3px" }}>{aitL(s.name, en)}</div>
            <div style={{ fontSize: 11.5, color: C.muted, lineHeight: 1.6, marginBottom: 8 }}>{aitL(s.note, en)}</div>
            <div style={{ display: "flex", gap: 5, flexWrap: "wrap" }}>
              {s.ids.map((id) => <button key={id} type="button" className="ait-link" onClick={() => onOpen(id)} aria-haspopup="dialog">{AITOOLS.tools[id].name.split(/[（(]/)[0].trim()}</button>)}
              {!s.ids.length && onTab ? (
                <>
                  <button type="button" className="ait-link" onClick={() => onTab("aitools")}>{en ? "AI Tools" : "AIツール"}</button>
                  <button type="button" className="ait-link" onClick={() => onTab("aiagents")}>{en ? "AI Agents" : "AIエージェント"}</button>
                </>
              ) : null}
            </div>
          </div>
        </React.Fragment>
      ))}
    </div>
  );
}

function TabAiRelated({ onTab } = {}) {
  const en = useLang() === "en";
  const [open, setOpen] = useState(null);
  const n = aitUnvCount();
  const [view, setView] = useState("map");
  const rcol = (id) => aitC((AITOOLS.related.find((g) => g.ids.includes(id)) || {}).col);
  const rows = aitToolRows(AITOOLS.related.flatMap((g) => g.ids), rcol, setOpen);
  return (
    <div>
      <AitHead en={en} ja="関連 — LLM・エージェントの周りのツール" enT="Related — tools around LLMs and agents"
        lead={["主要4系統の外にあるモデルや周りのツールと、新しい情報の追いかけ方。タイルを押すと詳しく開く。", "Models beyond the four main families, nearby tools, and how to keep up. Tap a tile for details."]} />
      <AitViewToggle en={en} view={view} setView={setView} />
      {view === "time" ? (
        <div className="ait-card">
          <AitCardHead en={en} ja="時系列 — 関連ツールの日付" enT="Timeline — related tools"
            sub={en ? "Dates written in each item's first-seen and latest fields. Newest rows first." : "「初出」「最新」の欄に書かれた日付。新しい行が上。点を押すと詳細。"} />
          <AitChrono en={en} rows={rows} none={rows.filter((x) => !x.events.length)} legend={AITOOLS.related.map((g) => [aitL(g.name, en), aitC(g.col)])} />
        </div>
      ) : <>
      <div className="ait-card">
        <AitCardHead en={en} ja="ジャンル別の地図" enT="Map by genre" sub={en ? `${Object.values(AITOOLS.tools).filter((t) => t.file === "adjacent").length} tools.` : `${Object.values(AITOOLS.tools).filter((t) => t.file === "adjacent").length}件。`} />
        <div className="ait-cols" style={{ gridTemplateColumns: "repeat(auto-fill,minmax(min(100%,230px),1fr))" }}>
          {AITOOLS.related.map((g) => (
            <div key={g.id} className="ait-col">
              <div className="ait-colh" style={{ color: aitC(g.col), borderLeft: `3px solid ${aitC(g.col)}` }}>{aitL(g.name, en)}<span style={{ color: C.dim, fontWeight: 600 }}>{g.ids.length}</span></div>
              {g.ids.map((id) => <AitTile key={id} id={id} en={en} onOpen={setOpen} col={aitC(g.col)} />)}
            </div>
          ))}
        </div>
      </div>
      <div className="ait-card">
        <AitCardHead en={en} ja="追いかけ方" enT="How to keep up" sub={en ? "Use each kind of source for what it is good at." : "情報源は役目で使い分ける。"} />
        <AitFlow en={en} onOpen={setOpen} onTab={onTab} />
      </div>
      </>}
      <FoldSection id="ait-unverified" title={en ? "Points we could not fully check" : "確かめきれなかった点"} color={C.muted} meta={en ? `${n} items` : `${n}件`}>
        <div className="ait-card" style={{ marginTop: 6 }}>
          {AITOOLS.unv.map((g) => (
            <div key={aitL(g.name, false)} style={{ marginBottom: 12 }}>
              <div className="ait-k" style={{ color: C.gold }}>{aitL(g.name, en)}（{g.items.length}）</div>
              <ul className="ait-ul">{g.items.map((x, i) => <li key={i}>{x}</li>)}</ul>
            </div>
          ))}
        </div>
      </FoldSection>
      <AitDrawer id={open} onClose={() => setOpen(null)} en={en} />
    </div>
  );
}
