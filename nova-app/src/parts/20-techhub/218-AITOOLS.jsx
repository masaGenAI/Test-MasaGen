// @@nova-part 20-techhub/218-AITOOLS.jsx
// ============ AIツールの地図（AIツール／AIエージェント／関連）と、ガバナンス道場の「AIツールの統制」の画面 ============
// 中身は AITOOLS（216-AITOOLS_DATA.jsx。data/aitools-map/emit.py が data/aitools-map の調査結果から作る）。
// ここは図と詳細パネルだけを持つ。事実の文はここに書かない（直すときは data/aitools-map/*.json → emit.py）。

// 確かめ方の印：出典のページ本文で確認＝緑、検索結果で確認＝橙（どちらも背景に対して 4.5:1 以上）
const AIT_OK = "#6FD08C", AIT_SR = "#E8A25A";
// LLM の系統を8色で分けるための追加の色（C に無いもの。どれも背景に対して 4.5:1 以上）
const AIT_PAL = { sky: "#6CB8F0", lav: "#C39BFF", rose: "#F4A3CF" };
const aitC = (k) => AIT_PAL[k] || C[k] || C.muted;
const aitL = (x, en) => (Array.isArray(x) ? x[en ? 1 : 0] : x || "");
const aitDay = (d) => Date.parse(d + "T00:00:00Z") / 86400000;
const aitFam = (id) => AITOOLS.fams.find((f) => f.id === id) || AITOOLS.fams[0];
const aitHost = (u) => { try { const p = new URL(u); return p.hostname.replace(/^www\./, "") + (p.pathname && p.pathname !== "/" ? p.pathname : ""); } catch (e) { return u; } };
const aitUnvCount = () => AITOOLS.unv.filter((g) => g.file !== "security").reduce((a, g) => a + g.items.length, 0);
const aitEvKey = (d) => (d.length === 7 ? d + "-01" : d); // 月だけの日付は月初に置く
const aitMo = (d) => !!d && d.length === 7;
const aitMoLab = (en) => (en ? "month only" : "月のみ");
const aitFirst = (s) => { const i = (s || "").indexOf("。"); return i >= 0 ? s.slice(0, i + 1) : s || ""; };
// 期間の切り替え（layout.json の periods：from か、基準日から months か月前）
const AIT_PERIODS = AITOOLS.periods && AITOOLS.periods.length ? AITOOLS.periods : [{ id: "all", name: ["全期間", "All"], from: AITOOLS.timeline.from }];
const aitFrom = (pid) => {
  const p = AIT_PERIODS.find((x) => x.id === pid) || AIT_PERIODS[0];
  if (p.from) return p.from;
  const t = new Date(AITOOLS.timeline.to + "T00:00:00Z"); t.setUTCMonth(t.getUTCMonth() - (p.months || 12));
  return t.toISOString().slice(0, 10);
};
// 目盛り：18か月を超える期間は年（と四半期の細い線）、それ以下は月
const aitTicks = (from, to, en) => {
  const out = [];
  const months = (Number(to.slice(0, 4)) - Number(from.slice(0, 4))) * 12 + Number(to.slice(5, 7)) - Number(from.slice(5, 7));
  const wide = months > 18;
  let y = Number(from.slice(0, 4)), m = Number(from.slice(5, 7));
  for (let k = 0; k <= months + 1; k++) {
    const d = `${y}-${String(m).padStart(2, "0")}-01`;
    if (d >= from && d <= to) {
      if (wide) { if (m === 1) out.push({ d, lab: String(y), major: true }); else if (m % 3 === 1) out.push({ d, lab: "", major: false }); }
      else out.push({ d, lab: m === 1 ? (en ? String(y) : `${y}年`) : en ? d.slice(0, 7) : `${m}月`, major: m === 1 });
    }
    m++; if (m > 12) { m = 1; y++; }
  }
  return { ticks: out, wide };
};
// 入れ物の幅を測る（図を実寸で描き、狭いときだけ横にスクロールさせる）
function useAitWidth(ref, fallback) {
  const [w, setW] = useState(fallback);
  useEffect(() => {
    const el = ref.current; if (!el) return undefined;
    const upd = () => { const cw = el.clientWidth; if (cw) setW(cw); };
    upd();
    let ro = null;
    try { ro = new ResizeObserver(upd); ro.observe(el); } catch (e) { window.addEventListener("resize", upd); }
    return () => { if (ro) ro.disconnect(); else window.removeEventListener("resize", upd); };
  }, []);
  return w;
}
// 狭い画面で横にスクロールする図は、最初に右端（新しい側）を見せる
function useAitRight(ref, deps) {
  useEffect(() => { try { const el = ref.current; if (el && el.scrollWidth > el.clientWidth) el.scrollLeft = el.scrollWidth; } catch (e) {} }, deps);
}
// 関連タブなどから、AIツールのタイムラインのある系統へ飛ぶ（次に開く TabAiTools が1回だけ読む）
let aitJumpTo = null;
const aitGoFam = (fid, onTab) => {
  aitJumpTo = { f: fid };
  if (onTab) onTab("aitools");
  else { try { window.location.hash = "#megatech/aitools"; } catch (e) {} }
};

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
.ait-scroll{overflow-x:auto;-webkit-overflow-scrolling:touch;position:relative;}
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
.ait-per{display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin-bottom:10px;}
.ait-per button{font-size:11.5px;font-weight:700;padding:4px 11px;border-radius:999px;cursor:pointer;font-family:inherit;border:1px solid ${C.line};background:${C.surface2};color:${C.muted};}
.ait-per button[aria-pressed="true"]{border-color:${C.gold};background:${C.gold};color:${C.bg};}
.ait-per button:focus-visible{outline:2px solid ${C.gold};outline-offset:2px;}
.ait-chr-name.stk{position:sticky;left:0;z-index:3;background:${C.surface};}
.ait-sect{width:100%;border-collapse:separate;border-spacing:0;font-size:11.5px;min-width:820px;}
.ait-sect th{font-size:10.5px;color:${C.muted};font-weight:800;text-align:left;padding:6px 8px;border-bottom:1px solid ${C.line};white-space:nowrap;}
.ait-sect td{padding:0;border-bottom:1px solid ${C.line};vertical-align:top;}
.ait-sect td:first-child,.ait-sect th:first-child{position:sticky;left:0;background:${C.surface};z-index:2;}
.ait-secc{display:flex;gap:7px;align-items:flex-start;width:100%;height:100%;text-align:left;background:transparent;border:1px solid transparent;border-radius:7px;padding:7px 8px;color:${C.text};cursor:pointer;font-family:inherit;font-size:11.5px;line-height:1.5;}
.ait-secc:hover{border-color:${C.gold};}
.ait-secc:focus-visible{outline:2px solid ${C.gold};outline-offset:-2px;}
.ait-secc .t{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;opacity:.9;}
.ait-mk{position:relative;flex-shrink:0;display:inline-flex;align-items:center;justify-content:center;min-width:22px;height:20px;border-radius:6px;font-size:11px;font-weight:800;border:1px solid;padding:0 4px;}
.ait-sp{cursor:pointer;}
.ait-sp:focus{outline:none;}
.ait-sp:focus-visible .ait-ring{stroke:${C.gold};stroke-width:2.5;}
.ait-pcards{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,250px),1fr));gap:10px;}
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
  return <AitMore items={events} en={en} render={(e) => <><b style={{ color: C.gold, marginRight: 6 }}>{e.dd || e.d}</b>{aitMo(e.d) && !e.dd ? <span style={{ fontSize: 10, color: C.dim, marginRight: 6 }}>（{aitMoLab(en)}）</span> : null}{e.label}</>} />;
}

// 期間の切り替え（全期間／2025年〜／直近12か月）
function AitPeriod({ en, pid, setPid, children }) {
  return (
    <div className="ait-per" role="group" aria-label={en ? "Period" : "期間"}>
      <span style={{ fontSize: 10.5, color: C.dim, fontWeight: 700 }}>{en ? "Period" : "期間"}</span>
      {AIT_PERIODS.map((p) => <button key={p.id} type="button" data-period={p.id} aria-pressed={pid === p.id} onClick={() => setPid(p.id)}>{aitL(p.name, en)}</button>)}
      {children}
    </div>
  );
}

// 時系列（期間の始まり〜基準日）。行＝道具、点＝日付の event。期間より前の点は「以前」の欄に寄せる。点や名前を押すと詳細
const aitShort = (name) => name.split(/[（(]/)[0].trim();
function AitChrono({ en, rows, none, legend, pid }) {
  const fromS = aitFrom(pid), toS = AITOOLS.timeline.to;
  const from = aitDay(fromS), to = aitDay(toS);
  const pct = (d) => Math.max(0, Math.min(100, ((aitDay(aitEvKey(d)) - from) / (to - from)) * 100));
  const sorted = rows.filter((r) => r.events.length).sort((a, b) => aitEvKey(b.events[0].d).localeCompare(aitEvKey(a.events[0].d)) || a.name.localeCompare(b.name));
  const top = sorted.length ? aitEvKey(sorted[0].events[0].d) : "";
  const { ticks, wide } = aitTicks(fromS, toS, en);
  const grid = ticks.map((m) => <span key={m.d} className="ait-chr-g" style={{ left: pct(m.d) + "%", opacity: m.major || !wide ? 1 : 0.45 }} aria-hidden="true" />);
  // 近い日付の点は上下にずらして重ならないようにする（期間の 3.5% 未満なら段を変える）
  const thr = (to - from) * 0.035;
  const laneOf = (evs) => {
    const asc = [...evs].sort((a, b) => aitEvKey(a.d).localeCompare(aitEvKey(b.d)));
    const out = new Map(); let prev = null, k = 0;
    asc.forEach((e) => { k = prev && aitDay(aitEvKey(e.d)) - aitDay(aitEvKey(prev.d)) < thr ? (k + 1) % 3 : 0; out.set(e, [0, -9, 9][k]); prev = e; });
    return out;
  };
  const dot = (r, e, i, newest, pre, dy) => (
    <button key={e.d + i} type="button" className={"ait-chr-dot" + (pre ? " pre" : "")} onClick={() => r.pick(e)} title={`${e.dd || e.d}${aitMo(e.d) ? `（${aitMoLab(en)}）` : ""}　${e.label}`} aria-label={`${r.name} ${e.dd || e.d} ${e.label}`} data-d={e.d}
      style={{ ...(pre ? {} : { left: pct(e.d) + "%", marginTop: -6 + (dy || 0) }), borderColor: r.col, borderStyle: aitMo(e.d) ? "dashed" : "solid", background: i === 0 ? r.col : C.bg, zIndex: i === 0 ? 2 : 1, ...(newest && i === 0 ? { boxShadow: `0 0 0 2px ${C.bg}, 0 0 0 4px ${C.gold}` } : {}) }} />
  );
  const wrap = useRef(null);
  useAitRight(wrap, [pid]);
  return (
    <div>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 10 }}>
        {legend.map(([lab, col]) => <span key={lab} className="ait-pill" style={{ color: col }}><span aria-hidden="true" style={{ display: "inline-block", width: 8, height: 8, borderRadius: "50%", background: col, marginRight: 4 }} />{lab}</span>)}
        <span className="ait-pill">{en ? "Filled = latest date for that item; hollow = earlier; dashed = month only" : "塗り＝その道具の最新の日付／白抜き＝それより前／点線＝月のみ"}</span>
        <span className="ait-pill" style={{ color: C.gold, borderColor: C.gold }}>{en ? "Gold ring = newest overall" : "金の輪＝いちばん新しい"}</span>
      </div>
      <div className="ait-hint">{en ? "← Scroll sideways for older dates" : "← 横にスクロールすると古い日付"}</div>
      <div className="ait-scroll" ref={wrap}>
        <div className="ait-chr" role="group" aria-label={en ? "Timeline" : "時系列"} style={{ minWidth: wide ? 820 : 0 }}>
          <div className="ait-chr-row ait-chr-head">
            <span className="ait-chr-name stk" style={{ borderLeftColor: "transparent", fontSize: 10.5, color: C.dim, cursor: "default" }}>{wide ? (en ? "Year" : "年") : (en ? "Month" : "月")}</span>
            <span className="ait-chr-pre">{en ? "Earlier" : "以前"}</span>
            <span className="ait-chr-track">{ticks.filter((m) => m.lab).map((m) => <span key={m.d} className="ait-chr-m" style={{ left: pct(m.d) + "%" }}>{m.lab}</span>)}</span>
          </div>
          {sorted.map((r) => {
            const newest = aitEvKey(r.events[0].d) === top;
            const pre = r.events.filter((e) => aitEvKey(e.d) < fromS), inr = r.events.filter((e) => aitEvKey(e.d) >= fromS);
            return (
              <div key={r.key} className="ait-chr-row" data-row={r.key} style={newest ? { background: C.surface2 } : null}>
                <button type="button" className="ait-chr-name stk" onClick={() => r.pick(r.events[0])} style={{ borderLeftColor: r.col, background: newest ? C.surface2 : C.surface }} title={r.name}>
                  <span className="ait-chr-n">{r.name}</span>
                  <span className="ait-chr-d">{r.events[0].dd || r.events[0].d}{newest ? <b style={{ color: C.gold }}>{en ? " · newest" : " ・最新"}</b> : null}</span>
                </button>
                <span className="ait-chr-pre">{pre.slice(0, 3).map((e) => dot(r, e, r.events.indexOf(e), newest, true))}{pre.length > 3 ? <span>+{pre.length - 3}</span> : null}</span>
                <span className="ait-chr-track">{grid}{(() => { const ln = laneOf(inr); return inr.map((e) => dot(r, e, r.events.indexOf(e), newest, false, ln.get(e))); })()}</span>
              </div>
            );
          })}
        </div>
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

// 詳細パネルの枠：広い画面は右の引き出し、狭い画面（760px 未満）は下から出る。Esc・✕・外側で閉じる
function AitPanel({ k, kicker, title, sub, onClose, en, children }) {
  const closeRef = useRef(null);
  useEffect(() => {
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
  }, [k]);
  return (
    <>
      <div className="ait-ov" onClick={onClose} aria-hidden="true" />
      <div className="ait-dr" role="dialog" aria-modal="true" aria-label={title}>
        <div style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 10.5, color: C.gold, fontWeight: 800, letterSpacing: ".08em" }}>{kicker}</div>
            <div className="gh-display" style={{ fontSize: 19, fontWeight: 700, lineHeight: 1.4, margin: "2px 0 2px" }}>{title}</div>
            {sub ? <div style={{ fontSize: 11.5, color: C.muted }}>{sub}</div> : null}
          </div>
          <button type="button" ref={closeRef} className="ait-x" onClick={onClose} aria-label={en ? "Close" : "閉じる"}>✕</button>
        </div>
        {children}
      </div>
    </>
  );
}

// セキュリティ・統制の印（layout.json の sec_marks。ok＝出典に記載あり／none＝無い／check＝確かめきれていない）
const AIT_SEC_COLS = [["data", ["学習への利用・保持", "Training use & retention"]], ["admin", ["企業向けの統制", "Enterprise controls"]], ["cert", ["認証・準拠", "Certifications"]]];
const AIT_MK = { ok: ["✓", C.teal, ["記載あり", "Documented"]], none: ["—", C.dim, ["無い", "None"]], check: ["？", C.gold, ["要確認", "Needs checking"]] };
function AitMk({ m, en }) {
  const [sym, col, lab] = AIT_MK[m] || AIT_MK.check;
  return <span className="ait-mk" style={{ color: col, borderColor: col }} title={aitL(lab, en)}>{sym}<span className="ait-sr">{aitL(lab, en)}</span></span>;
}
// ツールの詳細・版の詳細に出す「セキュリティ・統制」（security.json の tool_sec）
function AitSecBlock({ id, en, srcs = true }) {
  const s = AITOOLS.sec && AITOOLS.sec.tool[id];
  if (!s) return null;
  return (
    <div data-ait="sec-block">
      {AIT_SEC_COLS.map(([key, lab], i) => (
        <div key={key} style={{ display: "flex", gap: 8, alignItems: "flex-start", marginBottom: 7 }}>
          <AitMk m={s.marks[i]} en={en} />
          <div style={{ fontSize: 12, lineHeight: 1.7, minWidth: 0 }}><b style={{ color: C.muted, fontSize: 10.5, display: "block" }}>{aitL(lab, en)}</b>{s[key]}</div>
        </div>
      ))}
      {s.risks.length ? <><div className="ait-k" style={{ color: C.wineInk, marginTop: 8 }}>{en ? `KNOWN RISKS (${s.risks.length})` : `既知のリスク（${s.risks.length}）`}</div><AitMore items={s.risks} n={2} en={en} /></> : null}
      <div style={{ marginTop: 6 }}><AitMarks t={s} en={en} /></div>
      {srcs ? <AitSources src={s.src} en={en} /> : null}
    </div>
  );
}

// 詳細パネル（ツール）
function AitDrawer({ id, onClose, en, onTab }) {
  const t = id ? AITOOLS.tools[id] : null;
  if (!t) return null;
  const k = (s, col) => <div className="ait-k" style={{ color: col || C.gold, marginTop: 14 }}>{s}</div>;
  const fam = AITOOLS.famLinks && AITOOLS.famLinks[id];
  const hasSec = AITOOLS.sec && AITOOLS.sec.tool[id];
  return (
    <AitPanel k={id} kicker={t.genre} title={t.name} sub={t.vendor} onClose={onClose} en={en}>
        <div style={{ marginTop: 8 }}><AitMarks t={t} en={en} /></div>
        {fam ? (
          <button type="button" className="ait-link" data-ait="to-family" style={{ marginTop: 10, borderColor: aitC(aitFam(fam).col) }} onClick={() => { onClose(); aitGoFam(fam, onTab); }}>
            {en ? `See the ${aitFam(fam).name} family on the timeline →` : `${aitFam(fam).name} の系統をタイムラインで見る →`}
          </button>
        ) : null}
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
        {hasSec ? <>{k(en ? "SECURITY & CONTROLS" : "セキュリティ・統制", C.wineInk)}<AitSecBlock key={id + "s"} id={id} en={en} srcs={false} /></> : null}
        {t.conflict ? (
          <div style={{ marginTop: 14, background: C.surface2, border: `1px solid ${C.gold}`, borderRadius: 9, padding: "9px 11px", fontSize: 12, lineHeight: 1.75 }}>
            <b style={{ color: C.gold }}>⚠ {en ? "Where sources disagree" : "食い違い"}</b><br />{t.conflict}
          </div>
        ) : null}
        <AitSources src={hasSec ? [...t.src, ...AITOOLS.sec.tool[id].src.filter((u) => !t.src.includes(u))] : t.src} en={en} />
    </AitPanel>
  );
}

// ---------- 1. AIツール ----------
// モデル進化タイムライン：行＝系統、横軸＝期間の始まり〜基準日。点を押すと下に詳細。
// 図は入れ物の幅で実寸に描き、期間が広いときは最小幅を取って横にスクロールさせる（最初は右端＝新しい側）
const AIT_TL_MIN = { all: 1040, "2025": 760 };
function AitTimeline({ en, sel, onPick, pid, rules, ruleSel, onRule }) {
  const wrap = useRef(null);
  const cw = useAitWidth(wrap, 760);
  const fromS = aitFrom(pid), toS = AITOOLS.timeline.to;
  const W = Math.max(cw, AIT_TL_MIN[pid] || 620);
  const LW = 104, RP = 26, TOP = 42, RH = 70;
  const fams = AITOOLS.fams;
  const d0 = aitDay(fromS), d1 = aitDay(toS);
  const x = (d) => LW + ((aitDay(aitEvKey(d)) - d0) / (d1 - d0)) * (W - LW - RP);
  const RB = rules && rules.length ? 40 : 0;
  const H = TOP + fams.length * RH + RB + 6;
  const { ticks, wide } = aitTicks(fromS, toS, en);
  const LANES = [-18, 27, -31];
  const tw = (s) => [...s].reduce((a, ch) => a + (ch.charCodeAt(0) > 255 ? 11 : 6.2), 0);
  const rows = fams.map((f) => {
    const used = LANES.map(() => []);
    const vs = f.versions.filter((v) => aitEvKey(v.date) >= fromS);
    // 選んでいる版のラベルを先に置く（混んでいても必ず出す）。ほかは新しい順に、空いている段があればラベルを出す
    const order = [...vs].sort((a, b) => (sel.f === f.id && a.name === sel.v ? -1 : sel.f === f.id && b.name === sel.v ? 1 : aitEvKey(b.date).localeCompare(aitEvKey(a.date))));
    const placed = new Map();
    order.forEach((v) => {
      const cx = x(v.date), w = tw(v.short);
      let anchor = "middle", a = cx - w / 2, b = cx + w / 2;
      if (b > W - 2) { anchor = "end"; a = cx + 6 - w; b = cx + 6; }
      else if (a < LW - 2) { anchor = "start"; a = cx - 6; b = cx - 6 + w; }
      let li = LANES.findIndex((_, k) => used[k].every(([p, q]) => b + 5 < p || a - 5 > q));
      if (li >= 0) used[li].push([a, b]);
      placed.set(v.name, { v, cx, li, anchor });
    });
    // 近すぎる点（14px 未満）は上下にずらして、どれも押せるようにする
    const asc = [...placed.values()].sort((a, b) => a.cx - b.cx);
    let prev = null, k = 0;
    asc.forEach((p) => { k = prev && p.cx - prev.cx < 14 ? (k + 1) % 3 : 0; p.dy = [0, -9, 9][k]; prev = p; });
    return { vs: vs.map((v) => placed.get(v.name)), before: f.versions.length - vs.length };
  });
  const key = (e, f) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); f(); } };
  useAitRight(wrap, [pid, W > cw]);
  const og = AITOOLS.origin;
  const ogIn = og && og.d >= fromS && og.d <= toS;
  const ry = TOP + fams.length * RH + RB / 2;
  return (
    <>
    <div className="ait-hint">{en ? "← Scroll sideways for older releases" : "← 横にスクロールすると古い版"}</div>
    <div className="ait-scroll" ref={wrap}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{ display: "block" }} role="group" aria-label={en ? "Model release timeline" : "モデル進化タイムライン"} data-ait="timeline">
        {ticks.map((s) => (
          <g key={s.d}>
            <line x1={x(s.d)} x2={x(s.d)} y1={TOP - 6} y2={H - 4} stroke={C.line} strokeWidth="1" opacity={s.major || !wide ? 1 : 0.45} />
            {s.lab ? <text x={x(s.d) + 3} y={TOP - 10} fontSize="10.5" fill={C.dim}>{s.lab}</text> : null}
          </g>
        ))}
        {ogIn ? (
          <g data-ait="origin">
            <line x1={x(og.d)} x2={x(og.d)} y1={TOP - 24} y2={H - 4} stroke={C.teal} strokeWidth="1.2" strokeDasharray="2 3" />
            <text x={x(og.d) + 4} y={TOP - 25} fontSize="10" fontWeight="700" fill={C.teal}>{aitL(og.label, en)} {og.d}</text>
          </g>
        ) : null}
        <line x1={x(toS)} x2={x(toS)} y1={TOP - 6} y2={H - 4} stroke={C.gold} strokeWidth="1.2" strokeDasharray="3 3" />
        <text x={x(toS)} y={TOP - 25} fontSize="10.5" fill={C.gold} textAnchor="end">{toS}{en ? "" : " 時点"}</text>
        {fams.map((f, ri) => {
          const cy = TOP + ri * RH + RH / 2, col = aitC(f.col), onRow = sel.f === f.id;
          const xs = rows[ri].vs.map((r) => r.cx);
          return (
            <g key={f.id} data-fam={f.id}>
              <rect x="0" y={TOP + ri * RH + 2} width={W} height={RH - 4} rx="8" fill={onRow ? C.surface2 : "transparent"} opacity={onRow ? 0.7 : 1} pointerEvents="none" />
              <text x="8" y={cy - 2} fontSize="13" fontWeight="800" fill={col}>{f.name}</text>
              <text x="8" y={cy + 13} fontSize="10" fill={C.dim}>{f.vendor.length > 14 ? f.vendor.slice(0, 13) + "…" : f.vendor}</text>
              {rows[ri].before ? <text x={LW - 2} y={cy + 25} fontSize="9.5" fill={C.dim}>{en ? `‹ ${rows[ri].before} earlier` : `‹ 以前 ${rows[ri].before}`}</text> : null}
              {xs.length ? <line x1={Math.min(...xs)} x2={Math.max(...xs)} y1={cy} y2={cy} stroke={col} strokeWidth="2" opacity="0.35" /> : null}
              {rows[ri].vs.map(({ v, cx, li, anchor, dy }) => {
                const on = onRow && sel.v === v.name;
                const ring = v.check === "page" ? AIT_OK : AIT_SR;
                const mo = aitMo(v.date);
                const pick = () => onPick(f.id, v.name);
                return (
                  <g key={v.name} className="ait-pt" role="button" tabIndex={0} aria-pressed={on} data-ver={v.name} data-d={v.date}
                     aria-label={`${v.name}（${v.date}${mo ? "・" + aitMoLab(en) : ""}）`} onClick={pick} onKeyDown={(e) => key(e, pick)}>
                    <circle cx={cx} cy={cy + dy} r="11" fill="transparent" />
                    <circle className="ait-ring" cx={cx} cy={cy + dy} r={on ? 10.5 : 8.5} fill="none" stroke={ring} strokeWidth="1.6" strokeDasharray={mo ? "2.5 2" : undefined} />
                    <circle cx={cx} cy={cy + dy} r={on ? 7 : 5} fill={on ? col : C.bg} stroke={col} strokeWidth="2.2" />
                    {v.conflict && li >= 0 ? <text x={cx + 7} y={cy + dy - 6} fontSize="9" fill={C.gold} aria-hidden="true">⚠</text> : null}
                    {li >= 0 ? <text x={cx} y={cy + LANES[li]} fontSize="10.5" fontWeight={on ? 800 : 600} fill={on ? C.text : C.muted} textAnchor={anchor}>{v.short}</text> : null}
                    <title>{`${v.name} — ${v.date}${mo ? `（${aitMoLab(en)}）` : ""}`}</title>
                  </g>
                );
              })}
            </g>
          );
        })}
        {RB ? (
          <g data-ait="rules-band">
            <rect x="0" y={TOP + fams.length * RH + 4} width={W} height={RB - 6} rx="8" fill={C.surface2} opacity="0.5" />
            <text x="8" y={ry + 4} fontSize="11" fontWeight="800" fill={C.gold}>{en ? "Rules" : "規制の節目"}</text>
            {rules.filter((r) => aitEvKey(r.d) >= fromS).map((r, i) => {
              const cx = x(r.d), on = ruleSel === r;
              const pick = () => onRule(on ? null : r);
              return (
                <g key={r.d + i} className="ait-sp" role="button" tabIndex={0} aria-pressed={on} data-rule={r.d} aria-label={`${r.d} ${r.t}`} onClick={pick} onKeyDown={(e) => key(e, pick)}>
                  <rect x={cx - 9} y={ry - 9} width="18" height="18" fill="transparent" />
                  <rect className="ait-ring" x={cx - 4.5} y={ry - 4.5} width="9" height="9" transform={`rotate(45 ${cx} ${ry})`} fill={on ? C.gold : C.bg} stroke={C.gold} strokeWidth="1.6" />
                  <title>{`${r.d}　${r.t}`}</title>
                </g>
              );
            })}
          </g>
        ) : null}
      </svg>
    </div>
    </>
  );
}

// 規制・指針・事故の1件の詳細（時系列の点を押したとき）
function AitSecEvent({ o, kind, en, onClose }) {
  if (!o) return null;
  const inc = kind === "incident";
  const col = inc ? C.wineInk : C.gold;
  return (
    <div className="ait-node" style={{ marginTop: 10, borderLeft: `3px solid ${col}` }} aria-live="polite" data-ait="sec-event">
      <div style={{ display: "flex", gap: 8, alignItems: "baseline", flexWrap: "wrap" }}>
        <span style={{ fontSize: 10.5, fontWeight: 800, color: col, letterSpacing: ".08em" }}>{inc ? (en ? "INCIDENT" : "事故・脆弱性") : (en ? "RULE / GUIDANCE" : "規制・指針")}</span>
        <b style={{ color: C.gold, fontSize: 12 }}>{o.d}</b>{aitMo(o.d) ? <span style={{ fontSize: 10, color: C.dim }}>（{aitMoLab(en)}）</span> : null}
        {o.region ? <span className="ait-pill">{o.region}</span> : null}
        {o.who ? <span className="ait-pill">{o.who}</span> : null}
        {onClose ? <button type="button" className="ait-more" style={{ marginLeft: "auto" }} onClick={onClose}>{en ? "Close ✕" : "閉じる ✕"}</button> : null}
      </div>
      <div style={{ fontSize: 13.5, fontWeight: 800, margin: "4px 0", lineHeight: 1.5 }} data-ait="sec-event-title">{o.t}</div>
      <div style={{ fontSize: 12, lineHeight: 1.75 }}>{o.what}</div>
      {o.lesson ? <div style={{ fontSize: 12, lineHeight: 1.7, marginTop: 6, borderLeft: `2px solid ${C.teal}`, paddingLeft: 8 }}><b style={{ color: C.teal, fontSize: 10.5, display: "block" }}>{en ? "LESSON" : "教訓"}</b>{o.lesson}</div> : null}
      <div style={{ marginTop: 6 }}><AitMarks t={o} en={en} /></div>
      <AitSources src={o.src} en={en} />
    </div>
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
      <div style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap", fontSize: 11.5, color: C.muted, marginBottom: ver.one ? 6 : 12 }}>
        <span>{ver.date}{aitMo(ver.date) ? `（${aitMoLab(en)}）` : ""}</span><AitMarks t={ver} en={en} />
      </div>
      {ver.one ? <div style={{ fontSize: 12.5, lineHeight: 1.7, marginBottom: 12, color: C.text }}>{ver.one}</div> : null}
      <div className="ait-3">
        <div>{colHead("変わった", "WHAT CHANGED", C.gold)}<AitMore items={ver.changed} en={en} /></div>
        <div>{colHead("できる", "WHAT IT CAN DO NOW", C.teal)}<AitMore items={ver.can_now} en={en} /></div>
        <div>{colHead("強み", "STRENGTHS", C.fore)}<AitMore items={ver.edge} en={en} render={(e) => <><AitBy by={e.by} en={en} />{e.text}</>} /></div>
      </div>
      {(ver.uc || []).length + (fam.uc || []).length ? (
        <div style={{ marginTop: 12 }}>{colHead("使い方の例", "USE CASES", C.fore)}<AitUc items={[...(ver.uc || []), ...(fam.uc || [])]} en={en} /></div>
      ) : null}
      <button type="button" className="ait-more" style={{ marginTop: 12 }} aria-expanded={fold} onClick={() => setFold(!fold)}>
        {fold ? "▾ " : "▸ "}{en ? "Limits, price and disagreements" : "弱み・料金・食い違い"}{AITOOLS.sec && AITOOLS.sec.tool[fam.id] ? (en ? ", security (family)" : "・セキュリティ（系統）") : ""}
      </button>
      {fold ? (
        <div style={{ marginTop: 6, display: "flex", flexDirection: "column", gap: 10 }}>
          <div>{colHead("弱み・制約", "LIMITS", C.wineInk)}<AitMore items={ver.limits} en={en} /></div>
          {ver.price ? <div>{colHead("料金", "PRICE", C.muted)}<div style={{ fontSize: 12, lineHeight: 1.7 }}>{ver.price}</div></div> : null}
          {ver.conflict ? <div style={{ background: C.surface2, border: `1px solid ${C.gold}`, borderRadius: 9, padding: "9px 11px", fontSize: 12, lineHeight: 1.75 }}><b style={{ color: C.gold }}>⚠ {en ? "Where sources disagree" : "食い違い"}</b><br />{ver.conflict}</div> : null}
          {AITOOLS.sec && AITOOLS.sec.tool[fam.id] ? <div>{colHead("セキュリティ・統制（系統の製品）", "SECURITY & CONTROLS (FAMILY)", C.wineInk)}<AitSecBlock id={fam.id} en={en} /></div> : null}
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

function TabAiTools({ onTab } = {}) {
  const en = useLang() === "en";
  const fams = AITOOLS.fams;
  const f0 = fams[0];
  const [sel, setSel] = useState(() => {
    const j = aitJumpTo; aitJumpTo = null;
    const f = (j && fams.find((x) => x.id === j.f)) || f0;
    return { f: f.id, v: f.versions[f.versions.length - 1].name, jumped: !!j };
  });
  const [pid, setPid] = useState(AIT_PERIODS[0].id);
  const [showRules, setShowRules] = useState(false);
  const [rule, setRule] = useState(null);
  const tlRef = useRef(null);
  useEffect(() => { if (sel.jumped) { try { setTimeout(() => { if (tlRef.current) tlRef.current.scrollIntoView({ behavior: "smooth", block: "start" }); }, 80); } catch (e) {} } }, []);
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
        lead={[`ChatGPT の公開（2022-11-30）から今日までの LLM ${fams.length}系統の版の動きと、生成ツールの今を図で見る。点・棒・タイルを押すと詳しく開く。`, `Releases across ${fams.length} LLM families since ChatGPT launched (2022-11-30), and today's generative tools. Tap a dot, bar or tile for details.`]} />
      <AitViewToggle en={en} view={view} setView={setView} />
      {view === "time" ? (
        <div className="ait-card">
          <AitCardHead en={en} ja="時系列 — 版と生成ツールの日付" enT="Timeline — releases and tool dates"
            sub={en ? "LLM rows are release dates; tool rows are the dates written in each tool's first-seen and latest fields. Newest rows first." : "LLM の行は版の公開日、生成ツールの行は「初出」「最新」の欄に書かれた日付。新しい行が上。点を押すと詳細。"} />
          <AitPeriod en={en} pid={pid} setPid={setPid} />
          <AitChrono en={en} pid={pid} rows={[...famRows, ...aitToolRows(mids, mcol, setOpen)]} none={aitToolRows(mids, mcol, setOpen).filter((x) => !x.events.length)}
            legend={[...fams.map((f) => [f.name, aitC(f.col)]), ...AITOOLS.media.map((g) => [aitL(g.name, en), aitC(g.col)])]} />
        </div>
      ) : <>
      <div className="ait-card" ref={tlRef} style={{ scrollMarginTop: 70 }}>
        <AitCardHead en={en} ja="モデル進化タイムライン" enT="Model release timeline"
          sub={en ? `Rows are ${fams.length} families, the axis runs from the period start to ${AITOOLS.timeline.to}. Ring colour shows how the release was checked; a dashed ring means only the month is known. Labels are hidden where dots crowd; tap a dot for its name.` : `行＝${fams.length}系統、横軸＝期間の始まり〜${AITOOLS.timeline.to}。点を押すと下に詳細。外輪の色は確かめ方（緑＝公式・橙＝検索）、点線の輪は月までしか分からない版。混んだところは名前を省くので、点を押して見る。`} />
        <AitPeriod en={en} pid={pid} setPid={setPid}>
          {AITOOLS.sec ? (
            <button type="button" data-ait="rules-toggle" aria-pressed={showRules} onClick={() => { setShowRules(!showRules); setRule(null); }} style={{ marginLeft: 6 }}>
              {en ? "Overlay rule milestones" : "規制の節目を重ねる"}
            </button>
          ) : null}
        </AitPeriod>
        <AitTimeline en={en} sel={sel} onPick={pick} pid={pid} rules={showRules && AITOOLS.sec ? AITOOLS.sec.rules : null} ruleSel={rule} onRule={setRule} />
        {showRules && rule ? <AitSecEvent o={rule} kind="rule" en={en} onClose={() => setRule(null)} /> : null}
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
      <AitDrawer id={open} onClose={() => setOpen(null)} en={en} onTab={onTab} />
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

function TabAiAgents({ onTab } = {}) {
  const en = useLang() === "en";
  const [open, setOpen] = useState(null);
  const [view, setView] = useState("map");
  const [pid, setPid] = useState(AIT_PERIODS[0].id);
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
          <AitPeriod en={en} pid={pid} setPid={setPid} />
          <AitChrono en={en} pid={pid} rows={rows} none={rows.filter((x) => !x.events.length)}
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
      <AitDrawer id={open} onClose={() => setOpen(null)} en={en} onTab={onTab} />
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
  const [pid, setPid] = useState(AIT_PERIODS[0].id);
  const rcol = (id) => aitC((AITOOLS.related.find((g) => g.ids.includes(id)) || {}).col);
  const rows = aitToolRows(AITOOLS.related.flatMap((g) => g.ids), rcol, setOpen);
  return (
    <div>
      <AitHead en={en} ja="関連 — LLM・エージェントの周りのツール" enT="Related — tools around LLMs and agents"
        lead={["オープンウェイトのモデルや周りのツールと、新しい情報の追いかけ方。タイルを押すと詳しく開く（Grok・DeepSeek・Qwen・Mistral は詳細から系統のタイムラインへ）。", "Open-weight models, nearby tools, and how to keep up. Tap a tile for details (Grok, DeepSeek, Qwen and Mistral link to their family timeline)."]} />
      <AitViewToggle en={en} view={view} setView={setView} />
      {view === "time" ? (
        <div className="ait-card">
          <AitCardHead en={en} ja="時系列 — 関連ツールの日付" enT="Timeline — related tools"
            sub={en ? "Dates written in each item's first-seen and latest fields. Newest rows first." : "「初出」「最新」の欄に書かれた日付。新しい行が上。点を押すと詳細。"} />
          <AitPeriod en={en} pid={pid} setPid={setPid} />
          <AitChrono en={en} pid={pid} rows={rows} none={rows.filter((x) => !x.events.length)} legend={AITOOLS.related.map((g) => [aitL(g.name, en), aitC(g.col)])} />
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
          {AITOOLS.unv.filter((g) => g.file !== "security").map((g) => (
            <div key={aitL(g.name, false)} style={{ marginBottom: 12 }}>
              <div className="ait-k" style={{ color: C.gold }}>{aitL(g.name, en)}（{g.items.length}）</div>
              <ul className="ait-ul">{g.items.map((x, i) => <li key={i}>{x}</li>)}</ul>
            </div>
          ))}
        </div>
      </FoldSection>
      <AitDrawer id={open} onClose={() => setOpen(null)} en={en} onTab={onTab} />
    </div>
  );
}

// ---------- 4. セキュリティ・ガバナンス ----------
// 中身は AITOOLS.sec（data/aitools-map/security.json）。表の印は layout.json の sec_marks
function AitSecTable({ en, onRow }) {
  const S = AITOOLS.sec;
  const ids = Object.keys(S.tool);
  return (
    <>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 10 }}>
        {Object.keys(AIT_MK).map((m) => <span key={m} className="ait-pill" style={{ display: "inline-flex", alignItems: "center", gap: 5 }}><AitMk m={m} en={en} />{aitL(AIT_MK[m][2], en)}</span>)}
        <span className="ait-pill">{en ? "Tap a row or cell for the full text and sources" : "行・セルを押すと全文と出典"}</span>
      </div>
      <div className="ait-hint">{en ? "← Scroll the table sideways" : "← 表は横にスクロールできる"}</div>
      <div className="ait-scroll" data-ait="sec-table-wrap">
        <table className="ait-sect" data-ait="sec-table">
          <thead>
            <tr>
              <th style={{ width: 170 }}>{en ? "Tool / model" : "ツール・モデル"}</th>
              {AIT_SEC_COLS.map(([k, lab]) => <th key={k}>{aitL(lab, en)}</th>)}
              <th style={{ width: 86 }}>{en ? "Known risks" : "既知のリスク"}</th>
            </tr>
          </thead>
          <tbody>
            {ids.map((id) => {
              const s = S.tool[id];
              const col = s.kind === "family" ? aitC(aitFam(id).col) : C.line;
              return (
                <tr key={id} data-sec={id}>
                  <td>
                    <button type="button" className="ait-secc" onClick={() => onRow(id)} aria-haspopup="dialog" style={{ borderLeft: `3px solid ${col}`, flexDirection: "column", gap: 1 }}>
                      <b style={{ fontSize: 12, lineHeight: 1.4 }}>{aitShort(s.name)}</b>
                      <span style={{ fontSize: 10, color: C.dim }}>{s.kind === "family" ? (en ? "LLM family" : "LLM の系統") : (AITOOLS.tools[id] ? AITOOLS.tools[id].vendor : "")}</span>
                    </button>
                  </td>
                  {AIT_SEC_COLS.map(([k], i) => (
                    <td key={k}>
                      <button type="button" className="ait-secc" onClick={() => onRow(id)} aria-haspopup="dialog" aria-label={`${s.name} ${aitL(AIT_SEC_COLS[i][1], en)}`}>
                        <AitMk m={s.marks[i]} en={en} /><span className="t">{aitFirst(s[k])}</span>
                      </button>
                    </td>
                  ))}
                  <td>
                    <button type="button" className="ait-secc" onClick={() => onRow(id)} aria-haspopup="dialog" style={{ justifyContent: "center" }}>
                      <span className="gh-display" style={{ fontSize: 17, fontWeight: 700, color: s.risks.length ? C.wineInk : C.dim }}>{s.risks.length}</span>
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </>
  );
}

// 事故・脆弱性（上の段）と規制・指針（下の段）を1本の時系列に。点を押すと下に詳細
const AIT_ST_MIN = { all: 900, "2025": 700 };
function AitSecTimeline({ en, pid, pick, onPick }) {
  const S = AITOOLS.sec;
  const wrap = useRef(null);
  const cw = useAitWidth(wrap, 760);
  const fromS = aitFrom(pid), toS = AITOOLS.timeline.to;
  const W = Math.max(cw, AIT_ST_MIN[pid] || 600);
  const LW = 96, RP = 16, TOP = 26, RH = 78;
  const d0 = aitDay(fromS), d1 = aitDay(toS);
  const x = (d) => LW + ((aitDay(aitEvKey(d)) - d0) / (d1 - d0)) * (W - LW - RP);
  const { ticks, wide } = aitTicks(fromS, toS, en);
  const lanes = [0, -20, 20, -32, 32];
  const place = (items) => {
    const asc = items.filter((o) => aitEvKey(o.d) >= fromS).map((o) => ({ o, cx: x(o.d) })).sort((a, b) => a.cx - b.cx);
    const last = lanes.map(() => -1e9);
    return asc.map((p) => { let k = last.findIndex((l) => p.cx - l >= 13); if (k < 0) k = last.indexOf(Math.min(...last)); last[k] = p.cx; return { ...p, dy: lanes[k] }; });
  };
  const rows = [["incident", en ? "Incidents" : "事故・脆弱性", C.wineInk, place(S.incidents)], ["rule", en ? "Rules" : "規制・指針", C.gold, place(S.rules)]];
  const H = TOP + rows.length * RH + 4;
  const key = (e, f) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); f(); } };
  useAitRight(wrap, [pid, W > cw]);
  const og = AITOOLS.origin;
  return (
    <>
      <div className="ait-hint">{en ? "← Scroll sideways for older events" : "← 横にスクロールすると古い出来事"}</div>
      <div className="ait-scroll" ref={wrap}>
        <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{ display: "block" }} role="group" aria-label={en ? "Incidents and rules timeline" : "事故・規制の時系列"} data-ait="sec-timeline">
          {ticks.map((s) => (
            <g key={s.d}>
              <line x1={x(s.d)} x2={x(s.d)} y1={TOP - 4} y2={H - 4} stroke={C.line} opacity={s.major || !wide ? 1 : 0.45} />
              {s.lab ? <text x={x(s.d) + 3} y={TOP - 9} fontSize="10.5" fill={C.dim}>{s.lab}</text> : null}
            </g>
          ))}
          {og && og.d >= fromS ? <line x1={x(og.d)} x2={x(og.d)} y1={TOP - 4} y2={H - 4} stroke={C.teal} strokeDasharray="2 3" /> : null}
          {rows.map(([kind, lab, col, pts], ri) => {
            const cy = TOP + ri * RH + RH / 2;
            return (
              <g key={kind} data-row={kind}>
                <rect x="0" y={TOP + ri * RH + 3} width={W} height={RH - 6} rx="8" fill={C.surface2} opacity="0.45" pointerEvents="none" />
                <text x="8" y={cy + 4} fontSize="12" fontWeight="800" fill={col}>{lab}</text>
                <text x="8" y={cy + 19} fontSize="10" fill={C.dim}>{pts.length}{en ? "" : "件"}</text>
                {pts.map(({ o, cx, dy }, i) => {
                  const on = pick && pick.o === o;
                  const mo = aitMo(o.d);
                  const go = () => onPick(on ? null : { o, kind });
                  return (
                    <g key={o.d + i} className="ait-sp" role="button" tabIndex={0} aria-pressed={on} data-sev={kind} data-d={o.d} aria-label={`${o.d} ${o.t}`} onClick={go} onKeyDown={(e) => key(e, go)}>
                      <circle cx={cx} cy={cy + dy} r="10" fill="transparent" />
                      {kind === "incident"
                        ? <circle className="ait-ring" cx={cx} cy={cy + dy} r={on ? 7 : 5.5} fill={on ? col : C.bg} stroke={col} strokeWidth="2" strokeDasharray={mo ? "2.5 2" : undefined} />
                        : <rect className="ait-ring" x={cx - 5} y={cy + dy - 5} width="10" height="10" transform={`rotate(45 ${cx} ${cy + dy})`} fill={on ? col : C.bg} stroke={col} strokeWidth="2" strokeDasharray={mo ? "2.5 2" : undefined} />}
                      <title>{`${o.d}${mo ? `（${aitMoLab(en)}）` : ""}　${o.t}`}</title>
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

function AitSecDrawer({ id, onClose, en, onOpenTool, onTab }) {
  const s = id && AITOOLS.sec ? AITOOLS.sec.tool[id] : null;
  if (!s) return null;
  return (
    <AitPanel k={"sec-" + id} kicker={en ? "SECURITY & CONTROLS" : "セキュリティ・統制"} title={s.name} sub={s.kind === "family" ? (en ? "LLM family" : "LLM の系統") : (AITOOLS.tools[id] || {}).vendor} onClose={onClose} en={en}>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", margin: "10px 0 12px" }}>
        {s.kind === "tool" ? <button type="button" className="ait-link" onClick={() => onOpenTool(id)}>{en ? "Tool details →" : "ツールの詳細 →"}</button> : null}
        {s.kind === "family" ? <button type="button" className="ait-link" onClick={() => { onClose(); aitGoFam(id, onTab); }}>{en ? "Family timeline →" : "系統のタイムライン →"}</button> : null}
      </div>
      <AitSecBlock id={id} en={en} />
    </AitPanel>
  );
}

function TabAiSecurity({ onTab } = {}) {
  const en = useLang() === "en";
  const S = AITOOLS.sec;
  const [sid, setSid] = useState(null);
  const [open, setOpen] = useState(null);
  const [pid, setPid] = useState(AIT_PERIODS[0].id);
  const [ev, setEv] = useState(null);
  if (!S) return <div style={{ color: C.dim }}>{en ? "No data." : "データがありません。"}</div>;
  const unv = AITOOLS.unv.find((g) => g.file === "security");
  return (
    <div>
      <AitHead en={en} ja="AIツールの統制 — ツールごとの比較と、安全に使う型" enT="Controls by AI tool — comparison and patterns for safe use"
        lead={["ツールごとの統制を表で、事故と規制の流れを時系列で、安全に使う型をカードで見る。押すと詳しく開く。", "Controls per tool as a table, incidents and rules on one timeline, and safe-use patterns as cards. Tap for details."]} />
      <div className="ait-card">
        <AitCardHead en={en} ja="ツールの統制の比較" enT="Controls by tool"
          sub={en ? `${Object.keys(S.tool).length} tools and models. Marks summarise what the sources say; read the full text before relying on them.` : `${Object.keys(S.tool).length}件。印は出典の記載の要約。使う前に全文と出典を確かめる。`} />
        <AitSecTable en={en} onRow={setSid} />
      </div>
      <div className="ait-card">
        <AitCardHead en={en} ja="事故・脆弱性と規制・指針の時系列" enT="Incidents and rules over time"
          sub={en ? `Top: incidents and vulnerabilities (${S.incidents.length}). Bottom: rules and guidance (${S.rules.length}). Dashed = month only. Tap a mark for what happened, the lesson and sources.` : `上の段＝事故・脆弱性（${S.incidents.length}件）、下の段＝規制・指針（${S.rules.length}件）。点線＝月のみ。印を押すと、何が起きたか・教訓・出典。`} />
        <AitPeriod en={en} pid={pid} setPid={(p) => { setPid(p); setEv(null); }} />
        <AitSecTimeline en={en} pid={pid} pick={ev} onPick={setEv} />
        {ev ? <AitSecEvent o={ev.o} kind={ev.kind} en={en} onClose={() => setEv(null)} /> : <div style={{ fontSize: 11, color: C.dim, marginTop: 8 }}>{en ? "Tap a mark to see the details here." : "印を押すと、ここに詳細が出る。"}</div>}
      </div>
      <div className="ait-card">
        <AitCardHead en={en} ja="安全に使う実務の型" enT="Patterns for safe use" sub={en ? `${S.practices.length} patterns drawn from the incidents above.` : `${S.practices.length}の型。上の事故から引いた教訓。`} />
        <div className="ait-pcards">
          {S.practices.map((p, i) => (
            <div key={p.t} className="ait-node" data-ait="practice" style={{ borderTop: `3px solid ${[C.teal, C.gold, C.fore, C.wineInk][i % 4]}` }}>
              <div style={{ display: "flex", gap: 8, alignItems: "flex-start" }}>
                <span className="gh-display" aria-hidden="true" style={{ fontSize: 18, fontWeight: 700, color: [C.teal, C.gold, C.fore, C.wineInk][i % 4], lineHeight: 1.1, flexShrink: 0 }}>{String(i + 1).padStart(2, "0")}</span>
                <b style={{ fontSize: 13, lineHeight: 1.5 }}>{p.t}</b>
              </div>
              <div style={{ fontSize: 11.5, lineHeight: 1.7, marginTop: 6, opacity: 0.9 }}>{p.how}</div>
              <div style={{ marginTop: 6 }}>{p.src.map((u) => <a key={u} className="ait-src" style={{ lineHeight: 1.6, fontSize: 10.5 }} href={u} target="_blank" rel="noopener noreferrer" title={u}>{aitHost(u)}</a>)}</div>
            </div>
          ))}
        </div>
      </div>
      {unv ? (
        <FoldSection id="ait-sec-unverified" title={en ? "Points we could not fully check" : "確かめきれなかった点"} color={C.muted} meta={en ? `${unv.items.length} items` : `${unv.items.length}件`}>
          <div className="ait-card" style={{ marginTop: 6 }}>
            <ul className="ait-ul">{unv.items.map((x, i) => <li key={i}>{x}</li>)}</ul>
          </div>
        </FoldSection>
      ) : null}
      <AitSecDrawer id={sid} onClose={() => setSid(null)} en={en} onTab={onTab} onOpenTool={(id) => { setSid(null); setOpen(id); }} />
      <AitDrawer id={open} onClose={() => setOpen(null)} en={en} onTab={onTab} />
    </div>
  );
}
