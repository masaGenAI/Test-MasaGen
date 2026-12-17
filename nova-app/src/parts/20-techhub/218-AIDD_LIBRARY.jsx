// @@nova-part 20-techhub/218-AIDD_LIBRARY.jsx
// ============ AI駆動開発 資料ライブラリ（スライド・PDF。データは src/data/aidd-library.json） ============
// 2026-12-15 の調査（全件で実在・タイトル一致を確認）と、Googleドライブに保存した資料をまとめたもの。
// 技術道場の AI駆動開発テーマには、ここの資料だけを根拠にした問題（MCQS の src に資料 id）が入っている。
const AIDD_FM_ORDER = ["slide", "slidepdf", "report"];
const aiddL = (x, en) => (Array.isArray(x) ? x[en ? 1 : 0] : x || "");
const aiddPick = (it, k, en) => (en && it[k + "En"]) || it[k] || "";
// 発行年月の並べ替え用（「不明」は末尾、「2025」は年の初めとして扱う）
const aiddDateKey = (d) => { const m = String(d || "").match(/^(\d{4})(?:-(\d{2}))?/); return m ? Number(m[1]) * 100 + Number(m[2] || 0) : 0; };
const aiddQuizCount = (() => { let cache = null; return (id) => { if (!cache) { cache = {}; MCQS.forEach((m) => { if (m && m.src) cache[m.src] = (cache[m.src] || 0) + 1; }); } return cache[id] || 0; }; })();

function AiddBadge({ col, children }) {
  return <span style={{ display: "inline-block", fontSize: 10.5, fontWeight: 700, padding: "1px 8px", borderRadius: 999, border: `1px solid ${col || C.line}`, color: col || C.muted, marginRight: 5, marginTop: 4, whiteSpace: "nowrap" }}>{children}</span>;
}

function TabAidd() {
  const lang = useLang();
  const en = lang === "en";
  const { jump, setJump } = useJump();
  const M = AIDD_LIB.meta;
  const items = AIDD_LIB.items;
  const byId = useMemo(() => Object.fromEntries(items.map((x) => [x.id, x])), []);
  const [q, setQ] = useState("");
  const [th, setTh] = useState("");
  const [rg, setRg] = useState("");
  const [fm, setFm] = useState("");
  const [pt, setPt] = useState("");
  const [dv, setDv] = useState(false);
  const [sort, setSort] = useState("date");
  const listTop = useRef(null);
  const __opBack = useLocalHistory([[th, setTh], [fm, setFm], [rg, setRg], [pt, setPt]]);
  useRegisterBack(__opBack.back, __opBack.canBack);
  const filtered = q || th || rg || fm || pt || dv;
  const rows = useMemo(() => {
    const nq = normalizeSearch(q);
    const r = items.filter((x) => (!th || x.th === th) && (!rg || x.rg === rg) && (!fm || x.fm === fm) && (!pt || x.pt === pt) && (!dv || x.drive)
      && (!nq || normalizeSearch([x.title, x.titleEn, x.pub, x.pubEn, x.sum, x.sumEn, x.data, x.dataEn, x.id].filter(Boolean).join(" ")).includes(nq)));
    return sort === "date" ? [...r].sort((a, b) => aiddDateKey(b.date) - aiddDateKey(a.date)) : r;
  }, [q, th, rg, fm, pt, dv, sort]);
  const count = (f) => items.filter(f).length;
  const kpi = [
    [items.length, en ? "DOCUMENTS" : "資料", C.text],
    [count((x) => x.ver === "webfetch"), en ? "VERIFIED (FETCH)" : "実在確認（取得）", C.teal],
    [count((x) => x.drive), en ? "SAVED TO DRIVE" : "Drive保存", C.gold],
    [count((x) => x.rg === "jp") + " / " + count((x) => x.rg === "intl"), en ? "JAPAN / GLOBAL" : "国内 / 海外", C.fore],
    [MCQS.filter((m) => m && m.src && byId[m.src]).length, en ? "DOJO QUESTIONS" : "道場の問題", C.wineInk],
  ];
  const showDoc = (id) => { setQ(id); setTh(""); setRg(""); setFm(""); setPt(""); setDv(false); try { listTop.current && listTop.current.scrollIntoView({ behavior: "smooth", block: "start" }); } catch (e) {} };
  // TechHub 検索から資料を選んだとき：その資料だけを一覧に出す
  useEffect(() => { if (jump && jump.tab === "aidd" && jump.aiddId && byId[jump.aiddId]) showDoc(jump.aiddId); }, [jump && jump.nonce]);
  const pickCell = (t2, f2) => { setTh(t2); setFm(f2); setQ(""); try { listTop.current && listTop.current.scrollIntoView({ behavior: "smooth", block: "start" }); } catch (e) {} };
  const quizOf = (ids, label) => setJump({ tab: "dojo", dojoView: "mcq", quizSrc: ids, quizLabel: label });
  const row = (x) => {
    const n = aiddQuizCount(x.id);
    return (
      <div key={x.id} className="aidd-row" style={{ borderTop: `1px solid ${C.line}` }}>
        <div style={{ fontSize: 11.5, color: C.muted }}>{x.date === "不明" ? (en ? "n.d." : "不明") : x.date}<div style={{ fontSize: 10, color: C.dim, marginTop: 2 }}>{x.id}</div></div>
        <div>
          <a href={x.url} target="_blank" rel="noopener noreferrer" title={x.dead ? (en ? `Link not found (HTTP 404, checked ${x.dead})` : `リンク切れ（404、${x.dead} 確認）`) : undefined} style={{ color: x.dead ? C.muted : C.text, textDecoration: x.dead ? "line-through" : "none", fontWeight: 700, borderBottom: `1px solid ${C.line}` }}>{aiddPick(x, "title", en)} ↗</a>
          <div style={{ fontSize: 11, color: C.dim, marginTop: 3 }}>{aiddPick(x, "pub", en)}{x.cc ? " · " + aiddPick(x, "cc", en) : ""}</div>
          <div>
            <AiddBadge col={C.gold}>{aiddL(M.themes[x.th], en)}</AiddBadge>
            <AiddBadge>{aiddL(M.forms[x.fm], en)}</AiddBadge>
            <AiddBadge>{aiddL(M.pubTypes[x.pt], en)}</AiddBadge>
            {x.drive ? <AiddBadge col={C.teal}>{en ? "Saved to Drive" : "Drive保存済"}</AiddBadge> : null}
            {x.dead ? <AiddBadge col={C.wine}>{en ? `Broken link (404, checked ${x.dead})` : `リンク切れ（404・${x.dead} 確認）`}</AiddBadge> : null}
          </div>
        </div>
        <div>
          <div>{aiddPick(x, "sum", en)}</div>
          {x.data ? <div style={{ marginTop: 6, fontSize: 12, color: C.gold }}><span style={{ color: C.dim, fontSize: 10.5, fontWeight: 700, letterSpacing: ".08em", marginRight: 6 }}>{en ? "KEY DATA" : "主要データ"}</span>{aiddPick(x, "data", en)}</div> : null}
          {n ? <button className="gh-btn" onClick={() => quizOf([x.id], aiddPick(x, "title", en))} style={{ marginTop: 8, fontSize: 11.5, padding: "4px 10px", color: C.teal, borderColor: C.teal }}>{en ? `Solve ${n} question${n > 1 ? "s" : ""} on this document` : `この資料の問題を解く（${n}問）`}</button> : null}
        </div>
      </div>
    );
  };
  return (
    <div>
      <style>{`.aidd-row{display:grid;grid-template-columns:78px minmax(0,1.35fr) minmax(0,2fr);gap:14px;padding:12px 16px;font-size:12.5px;line-height:1.7;align-items:start;}
.aidd-mx{width:100%;border-collapse:collapse;font-size:12.5px;}.aidd-mx th,.aidd-mx td{border-top:1px solid ${C.line};padding:7px 10px;text-align:right;}.aidd-mx th:first-child,.aidd-mx td:first-child{text-align:left;}
.aidd-mx button{background:none;border:none;color:${C.text};cursor:pointer;font:inherit;padding:2px 6px;border-radius:6px;}.aidd-mx button:hover{background:${C.surface2};color:${C.gold};}
@media (max-width:720px){.aidd-row{grid-template-columns:1fr;gap:6px;}}`}</style>
      <SectionTitle jp="AI駆動開発 資料ライブラリ" en="AI-Driven Development Library" />
      <div style={{ fontSize: 13, color: C.muted, lineHeight: 1.8, marginBottom: 14, maxWidth: 860 }}>
        {en
          ? `Public slide decks and PDFs on building software with AI — coding agents, spec-driven development, AI-DLC, quality assurance, organizational adoption and governance. Every entry was opened to confirm it exists and matches its title (checked ${M.checked}). Figures come from different populations, definitions and years, so do not compare them side by side.`
          : `AIコーディングエージェント・仕様駆動開発・AI-DLC・品質保証・組織導入・ガバナンスに関する公開スライドとPDF。全件を開いて、実在とタイトルの一致を確かめた（${M.checked}時点）。数値は資料ごとに母集団・定義・時点が異なるので、横並びで比べないこと。`}
      </div>
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 16 }}>
        {kpi.map(([v, l, col]) => (
          <div key={l} style={{ background: C.surface, border: `1px solid ${C.line}`, borderRadius: 12, padding: "10px 16px", minWidth: 120 }}>
            <div className="gh-display" style={{ fontSize: 24, fontWeight: 700, color: col, lineHeight: 1.2 }}>{v}</div>
            <div style={{ fontSize: 10.5, color: C.muted, letterSpacing: ".06em" }}>{l}</div>
          </div>
        ))}
      </div>

      <FoldSection id="aidd-insights" color={C.gold} defaultOpen={true} title={en ? "What the documents say — six cross-cutting insights" : "資料群から読み取れる示唆（6つの観点）"} meta={en ? "Click a source to open it" : "出典を押すと資料が開く"}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,330px),1fr))", gap: 10 }}>
          {AIDD_LIB.insights.map((ins, i) => (
            <Card key={ins.id}>
              <div style={{ display: "flex", gap: 10, alignItems: "baseline" }}>
                <span className="gh-display" style={{ fontSize: 20, color: C.gold, lineHeight: 1.1, flexShrink: 0 }}>{String(i + 1).padStart(2, "0")}</span>
                <div style={{ fontSize: 14, fontWeight: 700, lineHeight: 1.5 }}>{aiddL(ins.h, en)}</div>
              </div>
              <div style={{ fontSize: 10.5, color: C.dim, letterSpacing: ".1em", margin: "8px 0 2px" }}>{aiddL(ins.lens, en)}</div>
              <div style={{ fontSize: 12.5, color: C.muted, lineHeight: 1.8 }}>{aiddL(ins.body, en)}</div>
              <div style={{ fontSize: 12.5, lineHeight: 1.75, marginTop: 8, borderLeft: `3px solid ${C.teal}`, paddingLeft: 10 }}><b style={{ color: C.teal }}>So What　</b>{aiddL(ins.so, en)}</div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 10 }}>
                {ins.refs.map((rid) => { const d = byId[rid]; return d ? (
                  <a key={rid} href={d.url} target="_blank" rel="noopener noreferrer" title={aiddPick(d, "title", en)}
                     style={{ fontSize: 11, color: C.gold, textDecoration: "none", border: `1px solid ${C.line}`, borderRadius: 6, padding: "3px 8px" }}>{aiddPick(d, "short", en) || aiddPick(d, "pub", en)} ↗</a>
                ) : null; })}
              </div>
              <button className="gh-btn" onClick={() => quizOf(ins.refs, aiddL(ins.h, en))} style={{ marginTop: 10, fontSize: 11.5, padding: "4px 10px" }}>{en ? "Questions from these sources" : "これらの資料の問題を解く"}</button>
            </Card>
          ))}
        </div>
      </FoldSection>

      <FoldSection id="aidd-matrix" color={C.teal} defaultOpen={false} title={en ? "Theme × format" : "テーマ × 形式の件数"} meta={en ? "Pick a cell to filter the list" : "数字を押すと一覧を絞り込む"}>
        <Card style={{ overflowX: "auto" }}>
          <table className="aidd-mx">
            <thead><tr><th>{en ? "Theme" : "テーマ"}</th>{AIDD_FM_ORDER.map((f) => <th key={f}>{aiddL(M.forms[f], en)}</th>)}<th>{en ? "Total" : "計"}</th></tr></thead>
            <tbody>
              {Object.keys(M.themes).map((t2) => (
                <tr key={t2}>
                  <td>{aiddL(M.themes[t2], en)}</td>
                  {AIDD_FM_ORDER.map((f) => { const n = count((x) => x.th === t2 && x.fm === f); return <td key={f}>{n ? <button onClick={() => pickCell(t2, f)}>{n}</button> : <span style={{ color: C.dim }}>0</span>}</td>; })}
                  <td><button onClick={() => pickCell(t2, "")}>{count((x) => x.th === t2)}</button></td>
                </tr>
              ))}
              <tr><td style={{ fontWeight: 700 }}>{en ? "Total" : "計"}</td>{AIDD_FM_ORDER.map((f) => <td key={f} style={{ fontWeight: 700 }}>{count((x) => x.fm === f)}</td>)}<td style={{ fontWeight: 700 }}>{items.length}</td></tr>
            </tbody>
          </table>
        </Card>
      </FoldSection>

      <div ref={listTop} style={{ scrollMarginTop: 70 }} />
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, margin: "18px 0 10px", alignItems: "center" }}>
        <input className="gh-input" type="search" value={q} onChange={(e) => setQ(e.target.value)} aria-label={en ? "Search title, publisher or content" : "資料名・発信者・内容で検索"} placeholder={en ? "Search title, publisher or content" : "資料名・発信者・内容で検索"} style={{ flex: "1 1 220px" }} />
        <select className="gh-select" value={th} onChange={(e) => setTh(e.target.value)} aria-label={en ? "Theme" : "テーマ"}>
          <option value="">{en ? "All themes" : "すべてのテーマ"}</option>
          {Object.keys(M.themes).map((k) => <option key={k} value={k}>{aiddL(M.themes[k], en)}</option>)}
        </select>
        <select className="gh-select" value={fm} onChange={(e) => setFm(e.target.value)} aria-label={en ? "Format" : "形式"}>
          <option value="">{en ? "All formats" : "すべての形式"}</option>
          {AIDD_FM_ORDER.map((k) => <option key={k} value={k}>{aiddL(M.forms[k], en)}</option>)}
        </select>
        <select className="gh-select" value={pt} onChange={(e) => setPt(e.target.value)} aria-label={en ? "Publisher type" : "発信主体"}>
          <option value="">{en ? "All publishers" : "すべての発信主体"}</option>
          {Object.keys(M.pubTypes).map((k) => <option key={k} value={k}>{aiddL(M.pubTypes[k], en)}</option>)}
        </select>
        <select className="gh-select" value={rg} onChange={(e) => setRg(e.target.value)} aria-label={en ? "Region" : "地域"}>
          <option value="">{en ? "Japan and global" : "国内・海外"}</option><option value="jp">{en ? "Japan" : "国内"}</option><option value="intl">{en ? "Global" : "海外"}</option>
        </select>
        <select className="gh-select" value={sort} onChange={(e) => setSort(e.target.value)} aria-label={en ? "Order" : "並べ方"}>
          <option value="date">{en ? "Newest first" : "新しい順"}</option><option value="theme">{en ? "By theme" : "テーマ順"}</option>
        </select>
        <label style={{ fontSize: 12.5, color: C.muted, display: "inline-flex", alignItems: "center", gap: 6 }}><input type="checkbox" checked={dv} onChange={(e) => setDv(e.target.checked)} />{en ? "Saved to Drive only" : "Drive保存済みのみ"}</label>
        {filtered ? <button className="gh-btn" onClick={() => { setQ(""); setTh(""); setRg(""); setFm(""); setPt(""); setDv(false); }} style={{ fontSize: 12, padding: "5px 11px" }}>{en ? "Clear" : "解除"}</button> : null}
      </div>
      <div style={{ fontSize: 11.5, color: C.dim, marginBottom: 8, display: "flex", gap: 12, flexWrap: "wrap" }}>
        <span>{en ? `${rows.length} documents` : `${rows.length}件`}</span>
        {!NOVA_PUBLIC_BUILD && M.driveFolder ? <a href={M.driveFolder} target="_blank" rel="noopener noreferrer" style={{ color: C.teal }}>{en ? "Open the Google Drive folder ↗" : "Googleドライブの保存フォルダを開く ↗"}</a> : null}
      </div>
      {!filtered && sort === "theme" ? Object.keys(M.themes).map((t2) => {
        const its = rows.filter((x) => x.th === t2);
        return (
          <FoldSection key={t2} id={"aidd-" + t2} color={C.gold} title={aiddL(M.themes[t2], en)} meta={en ? `${its.length} documents` : `${its.length}件`}>
            <FsLibRows rows={its} render={row} en={en} />
          </FoldSection>
        );
      }) : <FsLibRows rows={rows} render={row} en={en} />}
      <div style={{ fontSize: 11.5, color: C.dim, lineHeight: 1.75, marginTop: 12 }}>
        {en
          ? "Verified = opened and matched to its title on the check date. Saved to Drive = the PDF was downloaded and stored (Speaker Deck PDFs are the publisher's own download). Company case figures are self-reported."
          : "実在確認＝点検日に資料を開き、タイトルの一致を確かめたもの。Drive保存済＝PDFを取得して保存したもの（Speaker Deck は投稿者が配布しているPDF）。企業事例の数値は各社の公表値。"}
      </div>
    </div>
  );
}
