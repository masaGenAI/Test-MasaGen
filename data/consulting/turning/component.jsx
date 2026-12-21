// ============ 事例に学ぶ（事業の転換点の事例集・パターンで見る） ============
// 原稿：data/consulting/turning/cases/*.json（出典で確かめた事例）と patterns.json（型・地域・共通パターンの説明。書き下ろし）。
// 部品は data/consulting/turning/emit.py で作る。部品を手で直さない。
// 中身は日本語だけ（英語の表示では見出しだけ英語にし、「日本語のみ」と出す）。
// 見た目の共通部品（CcHead・CcEnNote・ccPill）は 025-CAREER.jsx、prChip・prBtn・prH・PrBullets は 027-PRACTICE.jsx のものを使う。

const TN_RKEY = "consulting_turning_read_v1";   // 読んだ印 { 事例の id: 読んだ時刻 }（id で持つので並べ替えても崩れない）
const TN_TYPE = Object.fromEntries(TURNING.types.map(([id, ja, d, col]) => [id, { ja, d, col }]));
const TN_PAT = Object.fromEntries(TURNING.patterns.map((p) => [p.id, p]));
const TN_JP = (c) => c.region === "日本";
// パターンの画面から事例の画面へ「このパターンで絞る／この事例を開く」を渡す（タブを替えると部品が作り直されるので、ここに置く）
let tnFocus = null;
// 数字ごとの照合の結果（data/consulting/turning/verify.py が付ける）：[表示, 色, 説明]
const TN_V = {
  primary_page: ["一次資料の本文で照合", C.green, "会社・当局の資料の本文を開いて、同じ数字を確かめた"],
  primary: ["一次資料で照合（要約）", C.teal, "会社・当局の資料に同じ数字があることを、検索結果の要約で確かめた（本文は開けていない）"],
  secondary: ["二次資料で照合", C.blue, "一次資料は見つからず、報道・百科事典で確かめた"],
  unconfirmed: ["再確認できず", C.amber, "探し直しても支える資料が見つからなかった。使う前に出典を開いて確かめる"],
};
const tnDecade = (y) => `${Math.floor(y / 10) * 10}年代`;
const tnHost = (u) => { try { return new URL(u).hostname.replace(/^www\./, ""); } catch (e) { return u; } };

function TnTypeBadge({ t, small }) {
  const x = TN_TYPE[t] || { ja: t, col: C.sub };
  return <span style={{ display: "inline-block", fontSize: small ? 10.5 : 11, fontWeight: 800, color: "#fff", background: x.col, borderRadius: 6, padding: small ? "1px 6px" : "2px 8px", whiteSpace: "nowrap" }}>{x.ja}</span>;
}
// 転換の流れ：①転換前 → ②引き金 → ③打った手 → ④転換後 を矢印でつなぐ（狭い画面では縦に並べて ↓）
const TN_FLOW_CSS = `.tn-flow{display:grid;grid-template-columns:minmax(0,1fr) 18px minmax(0,1fr) 18px minmax(0,1.3fr) 18px minmax(0,1fr);gap:4px;align-items:stretch;margin:8px 0}
.tn-flow .tn-ar{display:flex;align-items:center;justify-content:center;font-weight:800;font-size:15px}
.tn-flow .tn-ar::before{content:"→"}
@media (max-width:760px){.tn-flow{grid-template-columns:minmax(0,1fr)}.tn-flow .tn-ar{height:14px;font-size:13px}.tn-flow .tn-ar::before{content:"↓"}}`;
function TnFlow({ c }) {
  const box = (lab, col, body) => (
    <div style={{ background: "#fff", border: `1px solid ${C.line}`, borderTop: `3px solid ${col}`, borderRadius: 8, padding: "8px 10px", minWidth: 0 }}>
      <div style={{ fontSize: 11, fontWeight: 800, color: col, marginBottom: 3 }}>{lab}</div>
      <div style={{ fontSize: 12.8, lineHeight: 1.7, color: C.txt }}>{body}</div>
    </div>
  );
  const ar = (col) => <div className="tn-ar" aria-hidden="true" style={{ color: col }} />;
  return (
    <>
      <style>{TN_FLOW_CSS}</style>
      <div className="tn-flow" role="group" aria-label="転換前・引き金・打った手・転換後の流れ">
        {box("① 転換前", C.sub, c.before)}
        {ar(C.crimson)}
        {box("② 引き金", C.crimson, c.trigger)}
        {ar(C.blue)}
        {box("③ 打った手", C.blue, <PrBullets items={c.moves} mark="▸" col={C.blue} />)}
        {ar(C.green)}
        {box("④ 転換後", C.green, c.after)}
      </div>
    </>
  );
}
// 時代の位置：1960〜2030年の帯の上に、転換の中心の年を置く（期間の書き方は事例の表記のまま）
function TnEra({ c }) {
  const y0 = 1960, y1 = 2030;
  if (!c.year) return null;
  const x = Math.max(0, Math.min(100, ((c.year - y0) / (y1 - y0)) * 100));
  const ticks = [1960, 1980, 2000, 2020];
  return (
    <div style={{ margin: "4px 0 6px" }} aria-label={`転換の中心の年 ${c.year}（${c.period}）`}>
      <div style={{ position: "relative", height: 30 }}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 13, height: 4, borderRadius: 2, background: C.line }} />
        {ticks.map((t) => <div key={t} style={{ position: "absolute", left: `${((t - y0) / (y1 - y0)) * 100}%`, top: 19, fontSize: 9.5, color: C.sub, transform: "translateX(-50%)" }}>{t}</div>)}
        <div style={{ position: "absolute", left: `${x}%`, top: 8, width: 14, height: 14, borderRadius: "50%", background: C.blue, border: "2px solid #fff", boxShadow: `0 0 0 1px ${C.blue}`, transform: "translateX(-50%)" }} />
        <div style={{ position: "absolute", left: `${x}%`, top: -4, fontSize: 10.5, fontWeight: 800, color: C.blue, transform: `translateX(${x > 85 ? "-100%" : x < 15 ? "0" : "-50%"})`, whiteSpace: "nowrap" }}>{String(c.period) === String(c.year) ? c.year : `${c.year}・${c.period}`}</div>
      </div>
    </div>
  );
}
function TnSources({ c }) {
  return (
    <div style={{ fontSize: 11.8, color: C.sub, lineHeight: 1.7, marginTop: 6 }}>
      <span style={{ fontWeight: 800 }}>出典</span>{" "}
      <span style={{ fontSize: 10.5, fontWeight: 800, color: c.check === "page" ? C.green : C.amber, border: `1px solid ${c.check === "page" ? C.green : C.amber}`, borderRadius: 6, padding: "0 5px", marginRight: 6 }}>{c.check === "page" ? "本文で確認" : "検索結果で確認"}</span>
      {c.src.map((u, i) => <a key={i} href={u} target="_blank" rel="noopener noreferrer" style={{ color: C.blue, marginRight: 10, wordBreak: "break-all" }}>{tnHost(u)}</a>)}
      {c.conflict ? <div style={{ marginTop: 3, color: C.amber }}>出典の食い違い・注意：{c.conflict}</div> : null}
    </div>
  );
}
function TnCaseBody({ c, onPattern, hideAfter }) {
  return (
    <div style={{ marginTop: 8 }}>
      <TnEra c={c} />
      {hideAfter ? null : <TnFlow c={c} />}
      {c.numbers && c.numbers.length ? (
        <div style={{ margin: "8px 0" }}>
          {prH("数字で見る")}
          <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
            {c.numbers.map((n, i) => { const v = TN_V[n.v]; return (
              <li key={i} style={{ fontSize: 12.8, lineHeight: 1.7, padding: "3px 0", borderTop: i ? `1px dashed ${C.line}` : "none" }}>
                {n.text} <a href={n.src} target="_blank" rel="noopener noreferrer" style={{ fontSize: 11, color: C.blue }}>［{tnHost(n.src)}］</a>
                {v ? <span title={v[2]} style={{ fontSize: 10.5, fontWeight: 800, color: v[1], border: `1px solid ${v[1]}`, borderRadius: 6, padding: "0 5px", marginLeft: 6, whiteSpace: "nowrap" }}>{v[0]}</span> : null}
                {n.psrc && n.psrc !== n.src ? <a href={n.psrc} target="_blank" rel="noopener noreferrer" style={{ fontSize: 11, color: C.blue, marginLeft: 5 }}>［{tnHost(n.psrc)}］</a> : null}
                {n.vnote ? <span style={{ display: "block", fontSize: 11.5, color: C.sub }}>{n.vnote}</span> : null}
              </li>
            ); })}
          </ul>
        </div>
      ) : null}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,280px),1fr))", gap: 10 }}>
        <div>{prH("コンサルタントとしての教訓")}<PrBullets items={c.lessons} mark="◆" col={C.gold} /></div>
        <div>{prH("顧客に投げる問い")}<PrBullets items={c.questions} mark="？" col={C.violet} /></div>
      </div>
      <div style={{ marginTop: 4 }}>
        {c.patterns.map((p) => <button key={p} type="button" className="cc-btn" onClick={() => onPattern && onPattern(p)} style={{ fontSize: 11, fontWeight: 700, color: C.inkSoft, background: "#F1F4F9", border: `1px solid ${C.line}`, borderRadius: 999, padding: "2px 9px", marginRight: 5, marginBottom: 4, cursor: onPattern ? "pointer" : "default", fontFamily: sans }}>#{p}</button>)}
      </div>
      <TnSources c={c} />
    </div>
  );
}
function TnCard({ c, open, onToggle, read, onRead, onPattern }) {
  return (
    <div id={"tn-" + c.id} className="cc-card" style={{ background: "#fff", border: `1px solid ${open ? C.ink : C.line}`, borderRadius: 12, padding: "12px 14px", marginBottom: 10 }}>
      <button type="button" onClick={onToggle} aria-expanded={open} style={{ all: "unset", cursor: "pointer", display: "block", width: "100%" }}>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6, alignItems: "center", marginBottom: 4 }}>
          <TnTypeBadge t={c.type} />
          <span style={{ fontSize: 11.5, color: C.sub, fontWeight: 700 }}>{c.country}・{c.industry}・{c.period}</span>
          {read ? <span style={{ fontSize: 10.5, color: C.green, fontWeight: 800 }}>✓ 読んだ</span> : null}
        </div>
        <div style={{ fontSize: 15.5, fontWeight: 800, color: C.ink, lineHeight: 1.5 }}>{c.title}</div>
        <div style={{ fontSize: 12.5, color: C.sub, marginTop: 2 }}>{c.company}{c.company_en && c.company_en !== c.company ? `（${c.company_en}）` : ""} <span style={{ marginLeft: 6, color: C.blue, fontWeight: 700 }}>{open ? "▴ 閉じる" : "▾ 開く"}</span></div>
      </button>
      {open ? (
        <div>
          <TnCaseBody c={c} onPattern={onPattern} />
          <div style={{ textAlign: "right", marginTop: 6 }}>
            <button type="button" className="cc-btn" style={prBtn(!read)} onClick={onRead}>{read ? "読んだ印を外す" : "読んだ印を付ける"}</button>
          </div>
        </div>
      ) : null}
    </div>
  );
}

// ---------- 事例集 ----------
function TurningTab({ lang, go }) {
  const all = TURNING.cases;
  const f0 = tnFocus; tnFocus = null;
  const [region, setRegion] = useState("all");      // all / jp / ov / 地域名
  const [type, setType] = useState("all");
  const [pat, setPat] = useState(f0 && f0.pattern ? f0.pattern : "all");
  const [ind, setInd] = useState("all");
  const [q, setQ] = useState("");
  const [sort, setSort] = useState("new");
  const [open, setOpen] = useState(f0 && f0.id ? { [f0.id]: true } : {});
  const [read, setRead] = useState({});
  const [mode, setMode] = useState("list");         // list / drill
  useEffect(() => { prLoad(TN_RKEY).then(setRead); }, []);
  useEffect(() => { if (f0 && f0.id) { const el = typeof document !== "undefined" && document.getElementById("tn-" + f0.id); if (el) el.scrollIntoView({ block: "start" }); } }, []);
  const toggleRead = (id) => setRead((r) => { const n = { ...r }; if (n[id]) delete n[id]; else n[id] = Date.now(); prSave(TN_RKEY, n); return n; });
  const inds = TURNING.sectors.filter((x) => all.some((c) => c.sector === x));
  const usedRegions = TURNING.regions.filter((r) => all.some((c) => c.region === r));
  const qq = q.trim().toLowerCase();
  const list = all.filter((c) =>
    (region === "all" || (region === "jp" ? TN_JP(c) : region === "ov" ? !TN_JP(c) : c.region === region)) &&
    (type === "all" || c.type === type) && (pat === "all" || c.patterns.includes(pat)) && (ind === "all" || c.sector === ind) &&
    (!qq || [c.company, c.company_en, c.title, c.country, c.industry, c.before, c.trigger, c.after, ...c.moves, ...c.lessons].join(" ").toLowerCase().includes(qq))
  ).sort((a, b) => sort === "new" ? b.year - a.year : sort === "old" ? a.year - b.year : a.company.localeCompare(b.company, "ja"));
  const nRead = all.filter((c) => read[c.id]).length;
  const nJp = all.filter(TN_JP).length;
  const sel = { fontSize: 12.5, fontFamily: sans, border: `1.5px solid ${C.line}`, borderRadius: 8, padding: "6px 8px", background: "#fff", color: C.txt, maxWidth: "100%" };
  const onPattern = (p) => { setPat(p); if (typeof window !== "undefined") window.scrollTo({ top: 0 }); };
  return (
    <div>
      <CcHead eyebrow="CASES · BUSINESS TURNING POINTS" title="事業の転換点 — 日本と世界の事例集" lead={TURNING.lead}
        stats={[[String(all.length), "事例"], [String(nJp), "日本"], [String(all.length - nJp), "海外"], [String(new Set(all.map((c) => c.country)).size), "か国・地域"], [`${nRead}`, "読んだ"]]} />
      <CcEnNote lang={lang} />
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 10 }}>
        <button type="button" className="cc-btn" style={prChip(mode === "list", C.ink)} onClick={() => setMode("list")}>事例を読む</button>
        <button type="button" className="cc-btn" style={prChip(mode === "drill", C.crimson)} onClick={() => setMode("drill")}>自分ならどうする（演習）</button>
        <button type="button" className="cc-btn" style={prChip(false, C.gold)} onClick={() => go("tpatterns")}>パターンで見る →</button>
      </div>
      {mode === "drill" ? <TurningDrill /> : (
        <div>
          <div style={{ background: "#fff", border: `1px solid ${C.line}`, borderRadius: 12, padding: "10px 12px", marginBottom: 12 }}>
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 8 }}>
              {[["all", "すべて"], ["jp", "日本"], ["ov", "海外"]].map(([k, l]) => <button key={k} type="button" className="cc-btn" style={prChip(region === k, C.ink)} onClick={() => setRegion(k)}>{l}</button>)}
              {usedRegions.filter((r) => r !== "日本").map((r) => <button key={r} type="button" className="cc-btn" style={prChip(region === r, C.teal)} onClick={() => setRegion(r)}>{r}</button>)}
            </div>
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 8 }}>
              <button type="button" className="cc-btn" style={prChip(type === "all", C.ink)} onClick={() => setType("all")}>全部の型</button>
              {TURNING.types.map(([id, ja, , col]) => <button key={id} type="button" className="cc-btn" style={prChip(type === id, col)} onClick={() => setType(id)}>{ja}</button>)}
            </div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
              <select aria-label="パターン" value={pat} onChange={(e) => setPat(e.target.value)} style={sel}>
                <option value="all">パターン：すべて</option>
                {TURNING.patterns.map((p) => <option key={p.id} value={p.id}>{p.id}（{all.filter((c) => c.patterns.includes(p.id)).length}）</option>)}
              </select>
              <select aria-label="業界" value={ind} onChange={(e) => setInd(e.target.value)} style={sel}>
                <option value="all">業界：すべて</option>
                {inds.map((x) => <option key={x} value={x}>{x}（{all.filter((c) => c.sector === x).length}）</option>)}
              </select>
              <select aria-label="並び" value={sort} onChange={(e) => setSort(e.target.value)} style={sel}>
                <option value="new">新しい順</option><option value="old">古い順</option><option value="name">社名順</option>
              </select>
              <input type="search" aria-label="事例を検索" placeholder="社名・業界・言葉で探す" value={q} onChange={(e) => setQ(e.target.value)} style={{ ...sel, flex: "1 1 180px" }} />
            </div>
          </div>
          {pat !== "all" && TN_PAT[pat] ? prNote(<span><b>#{pat}</b>　{TN_PAT[pat].def} <button type="button" onClick={() => setPat("all")} style={{ fontSize: 11.5, color: C.blue, background: "none", border: "none", cursor: "pointer", fontFamily: sans }}>絞り込みを外す</button></span>, C.gold) : null}
          <div style={{ fontSize: 12, color: C.sub, margin: "0 0 8px" }}>{list.length}件を表示</div>
          {list.map((c) => <TnCard key={c.id} c={c} open={!!open[c.id]} onToggle={() => setOpen((o) => ({ ...o, [c.id]: !o[c.id] }))} read={!!read[c.id]} onRead={() => toggleRead(c.id)} onPattern={onPattern} />)}
          {!list.length ? <div style={{ fontSize: 13, color: C.sub, padding: 20, textAlign: "center" }}>条件に合う事例がありません。</div> : null}
          <div style={{ fontSize: 11.5, color: C.sub, lineHeight: 1.7, marginTop: 14 }}>
            事実・数字は出典に書かれている範囲だけを載せた（「本文で確認」は出典の本文を開いて確かめたもの、「検索結果で確認」は検索結果の要約で確かめたもの）。主な数字は別の担当が確かめ直し、数字の横に印を付けた（一次資料の本文で照合／一次資料で照合（要約）／二次資料で照合／再確認できず）。印のない数字は確かめ直していない。教訓と問いは、事例の事実から引き出した筆者の見立て。数字は時点つきで読み、使う前に出典を開き直すこと。
          </div>
        </div>
      )}
    </div>
  );
}

// ---------- 演習：転換前と引き金だけを見て、打ち手を考えてから答え合わせ ----------
function TurningDrill() {
  const all = TURNING.cases;
  const [seed, setSeed] = useState(() => Math.floor(Math.random() * all.length));
  const [scope, setScope] = useState("all");
  const pool = all.filter((c) => scope === "all" || (scope === "jp" ? TN_JP(c) : !TN_JP(c)));
  const c = pool.length ? pool[seed % pool.length] : null;
  const [memo, setMemo] = useState("");
  const [shown, setShown] = useState(false);
  const next = () => { setSeed((s) => s + 1 + Math.floor(Math.random() * Math.max(1, pool.length - 1))); setMemo(""); setShown(false); };
  if (!c) return null;
  return (
    <div>
      {prNote("会社名を伏せずに出す。転換前と引き金だけを読み、「自分が経営者・コンサルタントなら何をするか」を3つ書いてから答え合わせをする。書いた内容は保存しない。", C.crimson, "#FDECEE")}
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 10 }}>
        {[["all", "すべて"], ["jp", "日本"], ["ov", "海外"]].map(([k, l]) => <button key={k} type="button" className="cc-btn" style={prChip(scope === k, C.ink)} onClick={() => { setScope(k); setShown(false); setMemo(""); }}>{l}</button>)}
      </div>
      <div style={{ background: "#fff", border: `1px solid ${C.line}`, borderRadius: 12, padding: "14px 16px" }}>
        <div style={{ display: "flex", gap: 6, alignItems: "center", flexWrap: "wrap", marginBottom: 4 }}>
          {shown ? <TnTypeBadge t={c.type} /> : <span style={{ fontSize: 11, fontWeight: 800, color: C.sub, border: `1px dashed ${C.line}`, borderRadius: 6, padding: "1px 7px" }}>型は答え合わせで表示</span>}
          <span style={{ fontSize: 11.5, color: C.sub, fontWeight: 700 }}>{c.country}・{c.industry}・{c.period}</span>
        </div>
        <div style={{ fontSize: 16, fontWeight: 800, color: C.ink, marginBottom: 8 }}>{c.company}</div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,240px),1fr))", gap: 8 }}>
          <div style={{ background: "#F6F7F9", borderRadius: 8, padding: "8px 10px" }}><div style={{ fontSize: 11, fontWeight: 800, color: C.sub }}>転換前</div><div style={{ fontSize: 13, lineHeight: 1.75 }}>{c.before}</div></div>
          <div style={{ background: "#FDECEE", borderRadius: 8, padding: "8px 10px" }}><div style={{ fontSize: 11, fontWeight: 800, color: C.crimson }}>引き金</div><div style={{ fontSize: 13, lineHeight: 1.75 }}>{c.trigger}</div></div>
        </div>
        <textarea aria-label="自分の打ち手" value={memo} onChange={(e) => setMemo(e.target.value)} placeholder="打ち手を3つ書く（例：何を捨てるか・何に集中するか・だれを動かすか）" rows={4} style={{ width: "100%", boxSizing: "border-box", marginTop: 10, fontSize: 13, fontFamily: sans, lineHeight: 1.7, border: `1.5px solid ${C.line}`, borderRadius: 8, padding: "8px 10px" }} />
        <div style={{ display: "flex", gap: 8, marginTop: 8, flexWrap: "wrap" }}>
          {!shown ? <button type="button" className="cc-btn" style={prBtn(true)} onClick={() => setShown(true)}>答え合わせ</button> : null}
          <button type="button" className="cc-btn" style={prBtn(false)} onClick={next}>別の事例</button>
        </div>
        {shown ? (
          <div style={{ marginTop: 12, borderTop: `1px solid ${C.line}`, paddingTop: 10 }}>
            <div style={{ fontSize: 15, fontWeight: 800, color: C.ink, marginBottom: 6 }}>{c.title}</div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,240px),1fr))", gap: 8 }}>
              <div style={{ border: `1px solid ${C.line}`, borderTop: `3px solid ${C.blue}`, borderRadius: 8, padding: "8px 10px" }}><div style={{ fontSize: 11, fontWeight: 800, color: C.blue }}>実際に打った手</div><PrBullets items={c.moves} mark="▸" col={C.blue} /></div>
              <div style={{ border: `1px solid ${C.line}`, borderTop: `3px solid ${C.green}`, borderRadius: 8, padding: "8px 10px" }}><div style={{ fontSize: 11, fontWeight: 800, color: C.green }}>転換後</div><div style={{ fontSize: 13, lineHeight: 1.75 }}>{c.after}</div></div>
            </div>
            <TnCaseBody c={c} hideAfter />
          </div>
        ) : null}
      </div>
    </div>
  );
}

// ---------- パターンで見る ----------
function TurningPatternsTab({ lang, go }) {
  const all = TURNING.cases;
  const [openP, setOpenP] = useState({});
  const regionsUsed = TURNING.regions.filter((r) => all.some((c) => c.region === r));
  const decades = [...new Set(all.map((c) => Math.floor(c.year / 10) * 10))].sort((a, b) => a - b);
  const openCase = (id) => { tnFocus = { id }; go("turning"); };
  const byPattern = (p) => all.filter((c) => c.patterns.includes(p)).sort((a, b) => a.year - b.year);
  const cell = { border: `1px solid ${C.line}`, padding: "5px 7px", fontSize: 12, textAlign: "center" };
  return (
    <div>
      <CcHead eyebrow="CASES · PATTERNS" title="パターンで見る — 転換点に共通する16の型" lead="事例を、似た局面ごとに束ねた。パターンの説明・見分けるサイン・典型の打ち手・顧客への問いは、事例から引き出した筆者のまとめ。事例名を押すと事例集のその事例を開く。"
        stats={[[String(TURNING.patterns.length), "パターン"], [String(all.length), "事例"], [String(TURNING.types.length), "型"]]} />
      <CcEnNote lang={lang} />
      {prH("型 × 地域（件数）", "どの地域のどの型が手薄かも見える。")}
      <div style={{ overflowX: "auto", marginBottom: 16, WebkitOverflowScrolling: "touch" }}>
        <table style={{ borderCollapse: "collapse", minWidth: 520, width: "100%" }}>
          <thead><tr><th style={{ ...cell, background: "#F1F4F9", textAlign: "left" }}>型</th>{regionsUsed.map((r) => <th key={r} style={{ ...cell, background: "#F1F4F9" }}>{r}</th>)}<th style={{ ...cell, background: "#F1F4F9" }}>計</th></tr></thead>
          <tbody>
            {TURNING.types.map(([id, ja, , col]) => (
              <tr key={id}><td style={{ ...cell, textAlign: "left", fontWeight: 800, color: col }}>{ja}</td>
                {regionsUsed.map((r) => { const n = all.filter((c) => c.type === id && c.region === r).length; return <td key={r} style={{ ...cell, background: n ? `rgba(46,91,255,${Math.min(0.08 + n * 0.06, 0.4)})` : "#fff" }}>{n || ""}</td>; })}
                <td style={{ ...cell, fontWeight: 800 }}>{all.filter((c) => c.type === id).length}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
      {prH("年代で見る", "転換の中心の年で並べた。")}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,150px),1fr))", gap: 8, marginBottom: 18 }}>
        {decades.map((d) => (
          <div key={d} style={{ background: "#fff", border: `1px solid ${C.line}`, borderRadius: 10, padding: "8px 10px" }}>
            <div style={{ fontSize: 12.5, fontWeight: 800, color: C.ink, marginBottom: 4 }}>{d}年代</div>
            {all.filter((c) => Math.floor(c.year / 10) * 10 === d).sort((a, b) => a.year - b.year).map((c) => (
              <button key={c.id} type="button" onClick={() => openCase(c.id)} style={{ all: "unset", cursor: "pointer", display: "flex", gap: 5, alignItems: "center", fontSize: 12, lineHeight: 1.6, color: C.txt }}>
                <span style={{ width: 7, height: 7, borderRadius: 4, background: (TN_TYPE[c.type] || {}).col, flex: "0 0 auto" }} /><span style={{ color: C.sub }}>{c.year}</span> {c.company}
              </button>
            ))}
          </div>
        ))}
      </div>
      {prH("16のパターン")}
      {TURNING.patterns.map((p) => {
        const cs = byPattern(p.id);
        const o = !!openP[p.id];
        return (
          <div key={p.id} style={{ background: "#fff", border: `1px solid ${C.line}`, borderRadius: 12, padding: "12px 14px", marginBottom: 10 }}>
            <button type="button" onClick={() => setOpenP((x) => ({ ...x, [p.id]: !x[p.id] }))} aria-expanded={o} style={{ all: "unset", cursor: "pointer", display: "block", width: "100%" }}>
              <div style={{ display: "flex", gap: 8, alignItems: "baseline", flexWrap: "wrap" }}>
                <span style={{ fontSize: 15, fontWeight: 800, color: C.ink }}>#{p.id}</span>
                <span style={{ fontSize: 11.5, color: C.sub, fontWeight: 700 }}>{cs.length}件</span>
                <span style={{ fontSize: 11.5, color: C.blue, fontWeight: 700 }}>{o ? "▴ 閉じる" : "▾ 開く"}</span>
              </div>
              <div style={{ fontSize: 13, lineHeight: 1.75, color: C.txt, marginTop: 3 }}>{p.def}</div>
            </button>
            {o ? (
              <div style={{ marginTop: 8 }}>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,240px),1fr))", gap: 10 }}>
                  <div>{prH("見分けるサイン")}<PrBullets items={p.signs} mark="!" col={C.crimson} /></div>
                  <div>{prH("典型の打ち手")}<PrBullets items={p.moves} mark="▸" col={C.blue} /></div>
                </div>
                {prNote(<span><b>顧客への問い：</b>{p.ask}</span>, C.violet, "#F3EFFF")}
                {prH("このパターンの事例")}
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                  {cs.map((c) => <button key={c.id} type="button" className="cc-btn" onClick={() => openCase(c.id)} style={{ fontSize: 12, fontFamily: sans, cursor: "pointer", border: `1px solid ${C.line}`, borderLeft: `4px solid ${(TN_TYPE[c.type] || {}).col}`, borderRadius: 8, background: "#fff", padding: "4px 9px", textAlign: "left" }}>{c.company}<span style={{ color: C.sub }}>（{c.country}・{c.year}）</span></button>)}
                  {!cs.length ? <span style={{ fontSize: 12, color: C.sub }}>まだ事例がない。</span> : null}
                </div>
                <div style={{ marginTop: 8 }}><button type="button" className="cc-btn" style={prBtn(false)} onClick={() => { tnFocus = { pattern: p.id }; go("turning"); }}>このパターンで事例集を絞る →</button></div>
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
