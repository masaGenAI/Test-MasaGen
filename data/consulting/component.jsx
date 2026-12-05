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
  return <div style={{ ...pre, color: C.sub }}>{typeof v === "string" ? v : JSON.stringify(v)}</div>;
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

// ---------- 1. コンサルタントの地図（7系統30種類） ----------
function CareerMapTab({ lang, goSkill }) {
  const [sel, setSel] = useState(null);
  const [venn, setVenn] = useState(0);
  const typ = sel ? CC.types[ccTypeIdx(sel)] : null;
  if (typ) {
    const ti = ccTypeIdx(sel), tsk = CC.tsk[sel] || {};
    const must = CC.skills.filter((s) => s.imp[ti] === 3);
    return (
      <div>
        <CcEnNote lang={lang} />
        <button onClick={() => setSel(null)} style={{ fontSize: 12.5, background: "#fff", border: `1px solid ${C.line}`, borderRadius: 8, padding: "6px 12px", cursor: "pointer", marginBottom: 12 }}>← 30種類の一覧</button>
        <Card style={{ marginBottom: 14, borderTop: `4px solid ${ccGroupCol[typ[0][0]]}` }}>
          <div style={{ fontSize: 11.5, fontWeight: 800, color: ccGroupCol[typ[0][0]] }}>{typ[0]}・{(CC.groups.find((g) => g[0] === typ[0][0]) || [])[1]}</div>
          <h2 style={{ fontFamily: serif, fontSize: 21, margin: "4px 0 6px" }}>{typ[1]}</h2>
          <div style={{ fontSize: 13.5, lineHeight: 1.75 }}>{typ[2]}</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,240px),1fr))", gap: 10, marginTop: 10 }}>
            {[["主なテーマ", typ[3]], ["向き合う相手", typ[4]], ["代表的な成果物", typ[5]]].map(([h, v]) => <div key={h} style={{ background: C.paper, borderRadius: 8, padding: "8px 10px" }}><div style={{ fontSize: 11, color: C.sub, fontWeight: 700 }}>{h}</div><div style={{ fontSize: 12.5, lineHeight: 1.65 }}>{v}</div></div>)}
          </div>
        </Card>
        <Card style={{ marginBottom: 14 }}>
          <div style={{ fontSize: 14, fontWeight: 800 }}>この種類で必須（◎）の横断スキル — {must.length}項目</div>
          <div style={{ marginTop: 8 }}>{must.map((s) => <button key={s.id} onClick={() => goSkill(s.id)} style={{ fontSize: 12, border: `1px solid ${C.line}`, background: "#fff", borderRadius: 14, padding: "3px 10px", margin: "0 5px 5px 0", cursor: "pointer" }}>{s.name}</button>)}</div>
        </Card>
        {tsk.skills ? (
          <Card style={{ marginBottom: 14 }}>
            <div style={{ fontSize: 14, fontWeight: 800, marginBottom: 6 }}>この種類の専門スキル（{tsk.skills.length}項目）</div>
            {tsk.skills.map((s, i) => (
              <div key={i} style={{ borderTop: i ? `1px solid ${C.line}` : "none", padding: "8px 0" }}>
                <div style={{ fontSize: 13.5, fontWeight: 700 }}>{i + 1}. {s.name}</div>
                <div style={{ fontSize: 12.5, lineHeight: 1.7 }}>{s.defn}</div>
                <div style={{ fontSize: 12, color: C.sub, marginTop: 2 }}>成果物：{s.output}{(s.related || []).length ? "　関連する横断スキル：" : ""}{(s.related || []).map((r) => { const k = ccSkill(r); return k ? <button key={r} onClick={() => goSkill(r)} style={{ fontSize: 11.5, border: "none", background: "transparent", color: C.blue, cursor: "pointer", padding: "0 4px", textDecoration: "underline" }}>{k.name}</button> : null; })}</div>
              </div>
            ))}
          </Card>
        ) : null}
        {tsk.deliverable && tsk.deliverable.top ? (
          <Card style={{ marginBottom: 14 }}>
            <div style={{ fontSize: 14, fontWeight: 800 }}>成果物の手本：{tsk.deliverable.title}</div>
            <div style={{ fontSize: 12.5, color: C.sub, lineHeight: 1.7, margin: "4px 0 10px" }}>題材（架空）：{tsk.deliverable.setting}</div>
            <CcSample s={tsk.deliverable} lang={lang} />
          </Card>
        ) : <div style={{ fontSize: 12.5, color: C.sub, marginBottom: 14 }}>この種類の成果物の手本は、アウトプット集のほうにある（このあとの段階で取り込む）。</div>}
      </div>
    );
  }
  const vv = CC.vennTypes[venn];
  return (
    <div>
      <CcEnNote lang={lang} />
      <h2 style={{ fontFamily: serif, fontSize: 22, margin: "0 0 6px" }}>コンサルタントの地図 — 7系統30種類</h2>
      <p style={{ fontSize: 13, color: C.sub, lineHeight: 1.75, margin: "0 0 14px" }}>分類の軸は「提供する機能」。金融・製造などの業界は別の軸で、どの種類とも組み合わさる。カードを押すと、その種類で必須の横断スキル・専門スキル・成果物の手本が開く。</p>
      {CC.groups.map((g) => (
        <div key={g[0]} style={{ marginBottom: 16 }}>
          <div style={{ display: "flex", gap: 8, alignItems: "baseline", marginBottom: 6 }}><span style={{ fontSize: 15, fontWeight: 800, color: ccGroupCol[g[0]] }}>{g[0]}　{g[1]}</span><span style={{ fontSize: 12, color: C.sub }}>{g[2]}</span></div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,260px),1fr))", gap: 8 }}>
            {CC.types.filter((t) => t[0][0] === g[0]).map((t) => (
              <button key={t[0]} onClick={() => { setSel(t[0]); if (typeof window !== "undefined") window.scrollTo({ top: 0 }); }} style={{ textAlign: "left", background: "#fff", border: `1px solid ${C.line}`, borderLeft: `4px solid ${ccGroupCol[g[0]]}`, borderRadius: 10, padding: "9px 11px", cursor: "pointer", fontFamily: sans }}>
                <div style={{ fontSize: 11, color: C.sub, fontWeight: 700 }}>{t[0]}</div>
                <div style={{ fontSize: 13.5, fontWeight: 800, color: C.txt }}>{t[1]}</div>
                <div style={{ fontSize: 12, color: C.sub, lineHeight: 1.55, marginTop: 2 }}>{t[2]}</div>
              </button>
            ))}
          </div>
        </div>
      ))}
      <Card style={{ marginTop: 8 }}>
        <div style={{ fontSize: 15, fontWeight: 800, marginBottom: 6 }}>紛らわしい種類の重なり（ベン図）</div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 5, marginBottom: 10 }}>{CC.vennTypes.map((x, i) => <button key={i} onClick={() => setVenn(i)} style={{ fontSize: 12, borderRadius: 14, padding: "4px 10px", cursor: "pointer", border: `1px solid ${venn === i ? C.ink : C.line}`, background: venn === i ? C.ink : "#fff", color: venn === i ? "#fff" : C.txt }}>{x.title}</button>)}</div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,300px),1fr))", gap: 12, alignItems: "start" }}>
          <div style={{ maxWidth: 420 }} dangerouslySetInnerHTML={{ __html: vv.svg }} />
          <div>
            {vv.rows.map((r, i) => <div key={i} style={{ fontSize: 12.5, lineHeight: 1.6, marginBottom: 5 }}><b>{r[0]} {r[1]}</b><div style={{ color: C.sub }}>{r[2]}</div></div>)}
            <div style={{ fontSize: 12.5, background: "#FFF8E6", borderRadius: 8, padding: "7px 10px", marginTop: 6 }}>見分け方：{vv.tip}</div>
          </div>
        </div>
      </Card>
    </div>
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
      <div>
        <CcEnNote lang={lang} />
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
        <Card style={{ marginBottom: 14 }}>
          <div style={{ fontSize: 14, fontWeight: 800, marginBottom: 8 }}>職位ごとに求められるレベル</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(5,minmax(0,1fr))", gap: 6 }}>
            {CC.ranks.map((r, i) => <div key={r} style={{ textAlign: "center", background: C.paper, borderRadius: 8, padding: "6px 4px" }}><div style={{ fontSize: 11, color: C.sub }}>{r}</div><div style={{ fontSize: 18, fontWeight: 800, color: C.ink }}>{sk.lv[i]}</div><div style={{ fontSize: 10.5, color: C.sub, lineHeight: 1.4 }}>{CC.levels[String(sk.lv[i])]}</div></div>)}
          </div>
          <div style={{ fontSize: 11.5, color: C.sub, marginTop: 6 }}>上の職位で数値が下がる項目は、自ら手を動かす必要が減ることを示す（能力が不要になるという意味ではない）。</div>
          {ccH("必須（◎）とする種類")}
          <div style={{ fontSize: 12.5, lineHeight: 1.7 }}>{sk.needlist || "必須とする種類はない（どの種類でも重要度は○以下）"}</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 6 }}>{groups.map(([g, n, all]) => <span key={g[0]} style={{ fontSize: 11.5, color: n ? ccGroupCol[g[0]] : C.sub }}>{g[1]} {n}/{all}</span>)}</div>
        </Card>
        {sample ? (
          <Card style={{ marginBottom: 14 }}>
            <div style={{ fontSize: 14, fontWeight: 800, marginBottom: 6 }}>弱い例と筋の良い例{sample.topic && sample.topic !== "共通" ? `（${sample.topic}）` : `（${CC.caseName}）`}</div>
            <CcSample s={sample} lang={lang} />
          </Card>
        ) : null}
      </div>
    );
  }
  const list = CC.skills.filter((s) => (cat === "all" || s.cat === cat) && (ai === "all" || s.ai === ai));
  const vv = CC.vennSkills[venn];
  return (
    <div>
      <CcEnNote lang={lang} />
      <h2 style={{ fontFamily: serif, fontSize: 22, margin: "0 0 6px" }}>スキル体系 — 横断スキル8カテゴリ71項目</h2>
      <p style={{ fontSize: 13, color: C.sub, lineHeight: 1.75, margin: "0 0 10px" }}>{CC.w5h.map((x) => `${x[0]}：${x[1]}`).slice(1, 2).join("")}　使い方：{(CC.w5h[3] || [])[1]}</p>
      <Card style={{ marginBottom: 14 }}>
        <div style={{ fontSize: 14, fontWeight: 800, marginBottom: 6 }}>この体系から言えること</div>
        {CC.insights.map((x, i) => <details key={i} style={{ marginBottom: 6 }}><summary style={{ fontSize: 13, fontWeight: 700, cursor: "pointer", lineHeight: 1.6 }}>{x[0]}</summary><div style={{ fontSize: 12.5, lineHeight: 1.75, color: C.sub, padding: "4px 0 0 14px" }}>{x[1]}</div></details>)}
      </Card>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 5, marginBottom: 8 }}>
        {[["all", "すべて"], ...CC.cats.map((c) => [c[0], c[1]])].map(([id, n]) => <button key={id} onClick={() => setCat(id)} style={{ fontSize: 12, borderRadius: 14, padding: "4px 10px", cursor: "pointer", border: `1px solid ${cat === id ? C.ink : C.line}`, background: cat === id ? C.ink : "#fff", color: cat === id ? "#fff" : C.txt }}>{n}</button>)}
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 5, marginBottom: 12 }}>
        {[["all", "AIの影響：すべて"], ...Object.entries(CC.ai).map(([k, v]) => [k, v[0]])].map(([id, n]) => <button key={id} onClick={() => setAi(id)} style={{ fontSize: 11.5, borderRadius: 14, padding: "3px 9px", cursor: "pointer", border: `1px solid ${ai === id ? (ccAiCol[id] || C.ink) : C.line}`, background: ai === id ? (ccAiCol[id] || C.ink) : "#fff", color: ai === id ? "#fff" : C.txt }}>{n}</button>)}
      </div>
      <div style={{ fontSize: 12, color: C.sub, marginBottom: 6 }}>{list.length}項目</div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,280px),1fr))", gap: 8 }}>
        {list.map((s) => (
          <button key={s.id} onClick={() => { setSel(s.id); if (typeof window !== "undefined") window.scrollTo({ top: 0 }); }} style={{ textAlign: "left", background: "#fff", border: `1px solid ${C.line}`, borderRadius: 10, padding: "9px 11px", cursor: "pointer", fontFamily: sans }}>
            <div style={{ display: "flex", justifyContent: "space-between", gap: 6 }}><span style={{ fontSize: 11, color: C.sub }}>{s.id}{s.common ? "・共通" : ""}</span><span style={{ fontSize: 10.5, fontWeight: 700, color: ccAiCol[s.ai] }}>{CC.ai[s.ai][0]}</span></div>
            <div style={{ fontSize: 13.5, fontWeight: 800, color: C.txt }}>{s.name}</div>
            <div style={{ fontSize: 12, color: C.sub, lineHeight: 1.55, marginTop: 2 }}>{s.defn}</div>
          </button>
        ))}
      </div>
      <Card style={{ marginTop: 16 }}>
        <div style={{ fontSize: 15, fontWeight: 800, marginBottom: 6 }}>紛らわしいスキルの重なり（ベン図）</div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 5, marginBottom: 10 }}>{CC.vennSkills.map((x, i) => <button key={i} onClick={() => setVenn(i)} style={{ fontSize: 12, borderRadius: 14, padding: "4px 10px", cursor: "pointer", border: `1px solid ${venn === i ? C.ink : C.line}`, background: venn === i ? C.ink : "#fff", color: venn === i ? "#fff" : C.txt }}>{x.title}</button>)}</div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,300px),1fr))", gap: 12, alignItems: "start" }}>
          <div style={{ maxWidth: 420 }} dangerouslySetInnerHTML={{ __html: vv.svg }} />
          <div>
            {vv.rows.map((r, i) => <div key={i} style={{ fontSize: 12.5, lineHeight: 1.6, marginBottom: 5 }}><b>{r[0]} {r[1]}</b><div style={{ color: C.sub }}>{r[2]}</div></div>)}
            <div style={{ fontSize: 12.5, background: "#FFF8E6", borderRadius: 8, padding: "7px 10px", marginTop: 6 }}>見分け方：{vv.tip}</div>
          </div>
        </div>
      </Card>
      <div style={{ fontSize: 11.5, color: C.sub, lineHeight: 1.7, marginTop: 14 }}>{CC.notes.map((n, i) => <div key={i}>※ {n}</div>)}</div>
    </div>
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
  const top = rows.filter((r) => r.pri > 0).sort((a, b) => b.pri - a.pri || b.imp - a.imp).slice(0, 10);
  const sel = { fontSize: 13, padding: "6px 8px", borderRadius: 8, border: `1px solid ${C.line}`, background: "#fff", fontFamily: sans };
  if (!ready) return null;
  return (
    <div>
      <CcEnNote lang={lang} />
      <h2 style={{ fontFamily: serif, fontSize: 22, margin: "0 0 6px" }}>自己診断 — 目指す種類と職位までの差</h2>
      <p style={{ fontSize: 13, color: C.sub, lineHeight: 1.75, margin: "0 0 12px" }}>目指す種類と職位を選び、71項目を今の自分のレベル（0〜4）で付ける。差（求められるレベル − 自分）×重要度（◎3・○2・△1）の大きい順に、鍛える項目を出す。入力はこの端末に保存する。</p>
      <Card style={{ marginBottom: 14 }}>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10, alignItems: "center" }}>
          <label style={{ fontSize: 12.5 }}>目指す種類　<select style={sel} value={st.type} onChange={(e) => save({ ...st, type: e.target.value })}>{CC.groups.map((g) => <optgroup key={g[0]} label={g[1]}>{CC.types.filter((t) => t[0][0] === g[0]).map((t) => <option key={t[0]} value={t[0]}>{t[0]} {t[1]}</option>)}</optgroup>)}</select></label>
          <label style={{ fontSize: 12.5 }}>目指す職位　<select style={sel} value={st.rank} onChange={(e) => save({ ...st, rank: Number(e.target.value) })}>{CC.ranks.map((r, i) => <option key={r} value={i}>{r}</option>)}</select></label>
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
      {CC.cats.map((c) => (
        <Card key={c[0]} style={{ marginBottom: 10, padding: 14 }}>
          <div style={{ fontSize: 13.5, fontWeight: 800, marginBottom: 4 }}>{c[1]} <span style={{ fontSize: 12, color: C.sub, fontWeight: 400 }}>{c[2]}</span></div>
          {rows.filter((r) => r.s.cat === c[0]).map(({ s, need, self, imp }) => (
            <div key={s.id} style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) auto", gap: 8, alignItems: "center", padding: "4px 0", borderTop: `1px solid ${C.line}` }}>
              <span style={{ fontSize: 12.5 }}><b style={{ color: imp === 3 ? C.crimson : C.sub }}>{CC.imp[String(imp)][0]}</b> {s.name} <span style={{ color: C.sub, fontSize: 11.5 }}>（必要 {need}）</span></span>
              <span style={{ display: "flex", gap: 3 }}>{[0, 1, 2, 3, 4].map((v) => <button key={v} aria-pressed={self === v} onClick={() => save({ ...st, self: { ...st.self, [s.id]: v } })} style={{ width: 28, height: 26, fontSize: 12, borderRadius: 6, cursor: "pointer", border: `1px solid ${self === v ? C.ink : C.line}`, background: self === v ? C.ink : (v < need ? "#fff" : "#F3F6FB"), color: self === v ? "#fff" : C.txt }}>{v}</button>)}</span>
            </div>
          ))}
        </Card>
      ))}
    </div>
  );
}
