// @@nova-part 20-techhub/219-DEVBASICS.jsx
// ============ 開発の基礎（自分で作って公開するまでの用語 60語。データは src/data/devbasics.json） ============
// 原稿は data/devbasics/s1〜s6.json。python3 data/devbasics/build.py が検査して JSON を書く（JSON を手で直さない）。
// 各カードの事実は公式の説明を開いて確かめたもの（src）、「Project Nova ではここ」はリポジトリで確かめた場所。
// 問題は技術道場の開発・言語道場（DEV_QUIZ）にあり、カードの quiz からその分野へ飛ぶ。
const DB_SEE = {
  itsec: { l: ["ITセキュリティ基盤", "IT Security Foundations"], go: (setJump) => setJump({ tab: "itsec" }) },
  cloud: { l: ["クラウド道場の用語集", "Cloud Dojo glossary"], go: (setJump) => setJump({ tab: "dojo", dojoView: "cloud" }) },
  lexicon: { l: ["AI用語辞典", "AI Lexicon"], go: (setJump) => setJump({ tab: "lexicon" }) },
  aidd: { l: ["AI駆動開発 資料", "AI-Driven Dev Library"], go: (setJump) => setJump({ tab: "aidd" }) },
  gh900: { l: ["GH-900（GitHub の資格）", "GH-900 (GitHub cert)"], go: () => { try { window.location.hash = "#certification/gh900"; } catch (e) {} } },
};
// 図解：Project Nova の作りと届き方。四角を押すとその用語へ
const DB_PIPE = [
  { z: ["手元（ローカル）", "On your computer"], items: [
    { k: ["原稿", "Source"], v: "src/parts/*.jsx", id: "react" },
    { k: ["Node.js で道具を動かす", "Tools on Node.js"], v: "npm run nova:sync", id: "nodejs" },
    { k: ["ビルド（Vite）", "Build (Vite)"], v: "npm run build", id: "build" },
    { k: ["できあがり", "Output"], v: "dist/", id: "static" },
    { k: ["試しに開く", "Try it"], v: "localhost:4173", id: "localhost" },
  ] },
  { z: ["保存して共有（Git・GitHub）", "Save and share (Git, GitHub)"], items: [
    { k: ["記録", "Record"], v: "git commit", id: "commit" },
    { k: ["送る", "Send"], v: "git push", id: "pushpull" },
    { k: ["CI/CD", "CI/CD"], v: "GitHub Actions", id: "actions" },
    { k: ["ホスティング", "Hosting"], v: "Cloudflare Pages", id: "hosting" },
    { k: ["DNS・HTTPS", "DNS, HTTPS"], v: "project-nova-7o1.pages.dev", id: "https" },
  ] },
  { z: ["つなぐ（このアプリの中）", "Connect (inside this app)"], items: [
    { k: ["API", "API"], v: "AI講評 → api.anthropic.com", vEn: "AI feedback → api.anthropic.com", id: "api" },
    { k: ["APIキー", "API key"], v: "端末にだけ保存", vEn: "Kept on your device only", id: "apikey" },
  ] },
];

function TabDevBasics() {
  const en = useLang() === "en";
  const { jump, setJump } = useJump();
  const D = DEVBASICS;
  const P = (x, k) => (en && x[k + "En"]) || x[k] || "";
  const byId = useMemo(() => Object.fromEntries(D.terms.map((t) => [t.id, t])), []);
  const [st, setSt] = useState(1);
  const [q, setQ] = useState("");
  const [hi, setHi] = useState("");
  const __opBack = useLocalHistory([[st, setSt]]);
  useRegisterBack(__opBack.back, __opBack.canBack);
  const listTop = useRef(null);
  const nq = normalizeSearch(q);
  const rows = D.terms.filter((t) => (nq ? normalizeSearch([t.t, t.en, t.one, t.oneEn, t.ana, t.nova, t.arch, t.trip, t.cmd, t.id].join(" ")).includes(nq) : !st || t.st === st));
  const stName = (n) => { const s = D.stages.find((x) => x.st === n); return s ? P(s, "name") : ""; };
  const focus = (id) => {
    const t = byId[id]; if (!t) return;
    setQ(""); setSt(t.st); setHi(id);
    setTimeout(() => { try { const el = document.getElementById("db-" + id); if (el) el.scrollIntoView({ behavior: "smooth", block: "center" }); } catch (e) {} }, 60);
  };
  // TechHub 検索から用語を選んだとき
  useEffect(() => { if (jump && jump.tab === "devbasics" && jump.dbId) focus(jump.dbId); }, [jump && jump.nonce]);
  const quizLabel = (k) => { const c = DEV_QUIZ.find((x) => x.key === k); return c ? (en ? c.labelEn || c.label : c.label) : k; };
  const quizN = (k) => { const c = DEV_QUIZ.find((x) => x.key === k); return c ? c.questions.length : 0; };
  const lab = { fontSize: 11, fontWeight: 700, color: C.gold, letterSpacing: ".04em" };
  const row = (k, v) => (v ? <div className="db-row"><span style={lab}>{k}</span><span>{v}</span></div> : null);
  const card = (t) => (
    <div key={t.id} id={"db-" + t.id} className="db-card" style={{ borderColor: hi === t.id ? C.gold : C.line }}>
      <div style={{ display: "flex", alignItems: "baseline", gap: 8, flexWrap: "wrap" }}>
        <b style={{ fontSize: 17 }}>{en ? t.en : t.t}</b>
        {!en && t.en !== t.t ? <span style={{ color: C.dim, fontSize: 12 }}>{t.en}</span> : null}
        <span style={{ fontSize: 10.5, border: `1px solid ${C.line}`, borderRadius: 99, padding: "1px 8px", color: C.muted }}>{t.st} {stName(t.st)}</span>
      </div>
      <div style={{ fontSize: 14.5, fontWeight: 500, lineHeight: 1.6 }}>{P(t, "one")}</div>
      {row(en ? "Analogy" : "たとえ", P(t, "ana"))}
      {row(en ? "In Project Nova" : "Nova ではここ", P(t, "nova"))}
      <div style={{ borderLeft: `3px solid ${C.teal}`, background: "rgba(95,211,194,.07)", padding: "7px 10px", borderRadius: "0 8px 8px 0", fontSize: 12.8, lineHeight: 1.7 }}>
        <div style={{ fontSize: 11, fontWeight: 700, color: C.teal }}>{en ? "As an AI architect" : "AIアーキテクトとして"}</div>{P(t, "arch")}
      </div>
      {row(en ? "Common trip-ups" : "つまずき", P(t, "trip"))}
      {t.cmd ? row(en ? "Example" : "例", <code style={{ background: C.surface2, border: `1px solid ${C.line}`, borderRadius: 5, padding: "1px 6px", fontSize: 12, overflowWrap: "anywhere" }}>{t.cmd}</code>) : null}
      <div style={{ display: "flex", flexWrap: "wrap", gap: 6, alignItems: "center", borderTop: `1px solid ${C.line}`, paddingTop: 8, fontSize: 11.5 }}>
        {t.rel.map((r) => byId[r] ? <button key={r} type="button" className="db-chip" onClick={() => focus(r)}>{en ? byId[r].en : byId[r].t}</button> : null)}
        <span style={{ flex: 1 }} />
        {t.quiz.map((k) => <button key={k} type="button" className="db-go" onClick={() => setJump({ tab: "dojo", dojoView: "devlang", devCat: k })}>{en ? `Practice: ${quizLabel(k)} (${quizN(k)}) →` : `道場で解く：${quizLabel(k)}（${quizN(k)}問）→`}</button>)}
      </div>
      {t.see.length ? <div style={{ fontSize: 11.5, color: C.dim }}>{en ? "See also: " : "あわせて読む："}{t.see.map((s, i) => <React.Fragment key={s}>{i ? "・" : ""}<button type="button" className="db-link" onClick={() => DB_SEE[s].go(setJump)}>{DB_SEE[s].l[en ? 1 : 0]}</button></React.Fragment>)}</div> : null}
      <div style={{ fontSize: 11, color: C.dim, overflowWrap: "anywhere" }}>{en ? "Sources: " : "出典："}{t.src.map((u, i) => <React.Fragment key={u}>{i ? "　" : ""}<a href={u} target="_blank" rel="noopener noreferrer" style={{ color: C.muted }}>{u.replace(/^https:\/\//, "").replace(/\/$/, "")}</a></React.Fragment>)}</div>
    </div>
  );
  return (
    <div>
      <style>{`.db-flow{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:8px}
.db-st{background:${C.surface2};border:1px solid ${C.line};border-radius:10px;padding:10px;text-align:left;color:${C.text};cursor:pointer;font-family:inherit;position:relative}
.db-st[aria-pressed=true]{border-color:${C.gold};box-shadow:0 0 0 1px ${C.gold} inset}
.db-st:focus-visible,.db-chip:focus-visible,.db-go:focus-visible,.db-box:focus-visible,.db-link:focus-visible{outline:2px solid ${C.gold};outline-offset:2px}
.db-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
.db-card{background:${C.surface};border:1px solid ${C.line};border-radius:12px;padding:14px 16px;display:flex;flex-direction:column;gap:8px;scroll-margin:90px}
.db-row{display:grid;grid-template-columns:7.4em minmax(0,1fr);gap:8px;font-size:12.8px;line-height:1.7}
.db-chip{background:${C.surface2};border:1px solid ${C.line};border-radius:6px;padding:2px 8px;color:${C.text};font-size:11.5px;cursor:pointer;font-family:inherit}
.db-chip:hover{border-color:${C.gold}}
.db-go{background:none;border:none;color:${C.teal};font-weight:700;font-size:11.5px;cursor:pointer;padding:2px 0;font-family:inherit;text-align:right}
.db-link{background:none;border:none;color:${C.teal};font-size:11.5px;cursor:pointer;padding:0;font-family:inherit;text-decoration:underline;text-underline-offset:2px}
.db-pipe{display:flex;flex-wrap:wrap;align-items:center;gap:6px}
.db-box{background:${C.surface2};border:1px solid ${C.line};border-radius:8px;padding:6px 10px;font-size:12px;color:${C.text};cursor:pointer;text-align:left;font-family:inherit}
.db-box:hover{border-color:${C.gold}}
.db-box em{display:block;font-style:normal;font-size:10.5px;color:${C.teal}}
.db-box code{font-size:11.5px;color:${C.gold};overflow-wrap:anywhere}
.db-tbl{width:100%;border-collapse:collapse;font-size:12.5px}.db-tbl td,.db-tbl th{border-top:1px solid ${C.line};padding:7px 8px;text-align:left;vertical-align:top}.db-tbl th{color:${C.gold};font-size:11px}
@media(max-width:820px){.db-flow{grid-template-columns:repeat(3,minmax(0,1fr))}.db-grid{grid-template-columns:minmax(0,1fr)}}
@media(max-width:460px){.db-flow{grid-template-columns:repeat(2,minmax(0,1fr))}.db-row{grid-template-columns:minmax(0,1fr);gap:0}}`}</style>
      <SectionTitle jp="開発の基礎" en="DEVELOPMENT BASICS" />
      <div style={{ fontSize: 13, color: C.muted, lineHeight: 1.8, maxWidth: 820, marginBottom: 14 }}>
        {en ? `${D.terms.length} terms you meet when you build something yourself and put it online, in the order you meet them. Read each card as "in one line, analogy, where it shows up in Project Nova, and what it means for an AI architect", then practise in the Tech Dojo's development and languages section. Checked against official documentation as of ${D.asof}.`
          : `自分で作って公開するまでに出てくる ${D.terms.length} 語を、作業の順に並べた辞典。カードは「一言・たとえ・Project Nova ではここ・AIアーキテクトとして」の順に読み、問題は技術道場の開発・言語道場で解く。中身は ${D.asof} 時点の公式の説明で確かめた。`}
      </div>

      <div style={{ fontSize: 11, letterSpacing: ".12em", color: C.gold, fontWeight: 700, margin: "4px 0 8px" }}>{en ? "THE FLOW — tap a step to show its terms" : "全体の流れ — 押すとその段の用語に絞る"}</div>
      <div className="db-flow" role="group" aria-label={en ? "Steps" : "段"}>
        {D.stages.map((s) => {
          const n = D.terms.filter((t) => t.st === s.st).length;
          return (
            <button key={s.st} type="button" className="db-st" aria-pressed={!q && st === s.st} onClick={() => { setQ(""); setSt(s.st); setHi(""); }}>
              <span style={{ position: "absolute", top: 8, right: 9, fontSize: 11, color: C.dim }}>{en ? `${n}` : `${n}語`}</span>
              <span style={{ fontSize: 11, color: C.gold, fontWeight: 700 }}>{s.st}</span>
              <b style={{ display: "block", fontSize: 14, margin: "2px 0" }}>{P(s, "name")}</b>
              <span style={{ display: "block", fontSize: 11, color: C.muted, lineHeight: 1.5 }}>{P(s, "sub")}</span>
            </button>
          );
        })}
      </div>

      <Card style={{ marginTop: 14 }}>
        <div style={{ fontSize: 13.5, fontWeight: 700, marginBottom: 2 }}>{en ? "How Project Nova itself is built and delivered" : "図解：Project Nova はこう作られて、こう届く"}</div>
        <div style={{ fontSize: 12, color: C.muted, marginBottom: 6 }}>{en ? "The app you use every day is the teaching material. Tap a box to open its term." : "毎日使っているこのアプリの仕組みが教材になる。四角を押すと、その用語のカードへ飛ぶ。"}</div>
        {DB_PIPE.map((g) => (
          <div key={g.z[0]}>
            <div style={{ fontSize: 10.5, color: C.dim, letterSpacing: ".08em", margin: "10px 0 4px" }}>{g.z[en ? 1 : 0]}</div>
            <div className="db-pipe">
              {g.items.map((b, i) => (
                <React.Fragment key={b.id + i}>
                  {i ? <span aria-hidden="true" style={{ color: C.dim }}>→</span> : null}
                  <button type="button" className="db-box" onClick={() => focus(b.id)}><em>{b.k[en ? 1 : 0]}</em><code>{(en && b.vEn) || b.v}</code></button>
                </React.Fragment>
              ))}
            </div>
          </div>
        ))}
      </Card>

      <div ref={listTop} style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap", margin: "18px 0 10px" }}>
        <div style={{ fontSize: 14, fontWeight: 700 }}>{q ? (en ? `Search results (${rows.length})` : `検索の結果（${rows.length}語）`) : `${st} ${stName(st)}（${rows.length}${en ? "" : "語"}）`}</div>
        <span style={{ flex: 1 }} />
        <input className="gh-input" type="search" value={q} onChange={(e) => { setQ(e.target.value); setHi(""); }} placeholder={en ? "Search all terms (e.g. npm, API key)" : "全60語から探す（例：npm、APIキー）"} aria-label={en ? "Search terms" : "用語を探す"} style={{ width: "min(100%, 320px)" }} />
      </div>
      {rows.length ? <div className="db-grid">{rows.map(card)}</div> : <div style={{ color: C.muted, fontSize: 13 }}>{en ? "No matching term." : "見つかりませんでした。"}</div>}

      <Card style={{ marginTop: 18 }}>
        <div style={{ fontSize: 13.5, fontWeight: 700, marginBottom: 6 }}>{en ? "Other places in Project Nova" : "Project Nova の中のほかの学び場"}</div>
        <div style={{ overflowX: "auto" }}>
          <table className="db-tbl">
            <thead><tr><th>{en ? "Where" : "場所"}</th><th>{en ? "What" : "中身"}</th><th>{en ? "Form" : "形"}</th></tr></thead>
            <tbody>
              <tr><td><button type="button" className="db-link" onClick={() => setJump({ tab: "dojo", dojoView: "devlang" })}>{en ? "Tech Dojo › Development & languages" : "技術道場 › 開発・言語道場"}</button></td><td>{en ? "Git, programming basics, HTTP/API, JSON, containers, testing, Python, SQL, TS/JS and more" : "Git・プログラミング基礎・HTTP/API・JSON・コンテナ・テスト・Python・SQL・TS/JS など"}</td><td>{DEV_QUIZ.length}{en ? " areas · " : "分野・"}{DEV_QUIZ.reduce((s, c) => s + c.questions.length, 0).toLocaleString()}{en ? " questions" : "問"}</td></tr>
              <tr><td><button type="button" className="db-link" onClick={() => DB_SEE.cloud.go(setJump)}>{DB_SEE.cloud.l[en ? 1 : 0]}</button></td><td>{en ? "Cloud terms: IaaS/PaaS, serverless, DNS, CDN, CI/CD, IAM" : "クラウドの用語：IaaS/PaaS・サーバーレス・DNS・CDN・CI/CD・IAM"}</td><td>{en ? "Glossary" : "用語集"}</td></tr>
              <tr><td><button type="button" className="db-link" onClick={() => DB_SEE.lexicon.go(setJump)}>{DB_SEE.lexicon.l[en ? 1 : 0]}</button></td><td>{en ? "AI architecture terms: inference, RAG, agents, evaluation" : "AI アーキテクチャの用語：推論・RAG・エージェント・評価"}</td><td>{LEXICON.length}{en ? " terms" : "語"}</td></tr>
              <tr><td><button type="button" className="db-link" onClick={() => DB_SEE.itsec.go(setJump)}>{DB_SEE.itsec.l[en ? 1 : 0]}</button></td><td>{en ? "IAM, SSO, MFA, secrets, TLS, logging" : "IAM・SSO・MFA・シークレット管理・TLS・ログ管理"}</td><td>{en ? "Concept cards" : "概念カード"}</td></tr>
              <tr><td><button type="button" className="db-link" onClick={() => DB_SEE.gh900.go(setJump)}>{DB_SEE.gh900.l[en ? 1 : 0]}</button></td><td>{en ? "Repositories, commits, branches, pull requests, Actions" : "リポジトリ・コミット・ブランチ・プルリクエスト・Actions"}</td><td>{en ? "Certification kit" : "資格の対策キット"}</td></tr>
              <tr><td><button type="button" className="db-link" onClick={() => DB_SEE.aidd.go(setJump)}>{DB_SEE.aidd.l[en ? 1 : 0]}</button></td><td>{en ? "How to have AI build software: slides and reports" : "AI に開発させる進め方の資料"}</td><td>{AIDD_LIB.items.length}{en ? " documents" : "本"}</td></tr>
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
