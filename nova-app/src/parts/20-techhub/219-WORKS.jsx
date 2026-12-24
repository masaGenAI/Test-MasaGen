// @@nova-part 20-techhub/219-WORKS.jsx
// ============ ガバナンス道場：成果物と口頭試問（1つの案件で8つの文書を書き、役員・監査人・開発責任者の質問に答える） ============
// 文書の欄・採点表・案件・模範・役・質問は data/agentsec/works.json、採点表のために確かめた事実は work_facts.json が正本。
// python3 -I data/agentsec/build_works.py が検査して 219-WORKS_DATA.jsx を書く（そちらは手で直さない）。案件の会社・数字・事故は架空。
const WK_KEY = "works_v1";
const WK_OWN = "own"; // 自分の案件（模範は無い）
const WK_RATE = [["まだ", "Not yet"], ["一部", "Partly"], ["できている", "Done"]];
// 書いた文に、数字・日付・担当・3行の分かれが見当たらないときの手がかり。build_works.py の HINT と同じ見分け方
const WK_CHK = {
  num: [/\d/, /\d/, ["数字がまだありません", "No figure yet"]],
  date: [/\d+月|\d+日|\d{4}年|四半期|半年|毎月|毎週|毎年/, /\b(January|February|March|April|May|June|July|August|September|October|November|December|quarter|month|week|year|days?|20\d\d)/i, ["日付か期間がまだありません", "No date or period yet"]],
  who: [/長|役員|部|室|担当|責任者|委員会|当番|監査|課|係/, /manager|executive|head|owner|team|committee|officer|audit|department|staff|operator|director|desk|clerk/i, ["誰が、がまだありません", "No person named yet"]] };
const wkHints = (f, v, en) => { const t = (v || "").trim(); if (t.length < 12) return []; return (f.chk || []).map((c) => (c === "list3" ? (t.split("\n").filter((l) => l.trim()).length < 3 ? ["3つに分けて、改行して書いてください", "Split into three lines"] : null) : !WK_CHK[c][en ? 1 : 0].test(t) && !WK_CHK[c][en ? 0 : 1].test(t) ? WK_CHK[c][2] : null)).filter(Boolean); };
const wkFilled = (d, s) => d.f.filter((f) => ((s && s.f && s.f[f.k]) || "").trim().length >= 10).length;
const wkScore = (d, s) => d.rub.reduce((n, _, i) => n + ((s && s.s && s.s[i]) || 0), 0); // 5行×2点＝10点
const wkState = (d, s) => (wkFilled(d, s) < d.f.length ? (wkFilled(d, s) ? 1 : 0) : d.rub.every((_, i) => s && s.s && s.s[i] !== undefined) ? 3 : 2);
const WK_CSS = `.wk-steps{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:7px;margin:12px 0 16px}
.wk-step{display:grid;grid-template-columns:auto minmax(0,1fr);gap:2px 8px;text-align:left;background:${C.surface};border:1px solid ${C.line};border-radius:10px;color:${C.text};font-family:inherit;padding:9px 11px;cursor:pointer;align-items:baseline}
.wk-step:hover{border-color:${C.gold}}.wk-step[aria-pressed=true]{border-color:${C.gold};background:${C.surface2}}
.wk-step b{font-size:13px;line-height:1.45}.wk-step i{font-style:normal;font-size:11.5px;color:${C.muted};font-weight:800}.wk-step span{grid-column:2;font-size:11.5px;color:${C.dim};font-weight:700}
.wk-det{border-top:1px solid ${C.line};padding:9px 0;font-size:13px}.wk-det summary{cursor:pointer;font-weight:700;line-height:1.6}
.wk-pair{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:8px 20px;margin-top:7px}
.wk-rub{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:4px 16px;align-items:center}
.wk-tx{white-space:pre-wrap;font-size:13px;line-height:1.8}.wk-lb{font-size:11.5px;font-weight:800;color:${C.muted};margin-bottom:2px}
.wk-chat{display:flex;flex-direction:column;gap:10px;max-height:460px;overflow-y:auto;padding:2px}
.wk-msg{max-width:88%;border-radius:12px;padding:9px 13px;font-size:13.5px;line-height:1.75;white-space:pre-wrap}
@media(max-width:760px){.wk-steps{grid-template-columns:repeat(2,minmax(0,1fr))}.wk-rub{grid-template-columns:minmax(0,1fr)}}`;

function Works({ en, v0, c0, d0, r0, go }) {
  const T = asL(en), L = (x) => x[en ? 1 : 0];
  const [st, setSt] = useState({});
  const [cid, setCid] = useState(c0 && (c0 === WK_OWN || WORKCASES.some((c) => c.id === c0)) ? c0 : WORKCASES[0].id);
  const [view, setView] = useState(v0 === "oral" ? "oral" : "docs");
  const [did, setDid] = useState(WORKDOCS.some((d) => d.id === d0) ? d0 : null);
  const top = useRef(null);
  useEffect(() => { let live = true; (async () => { try { const r = await window.storage.get(WK_KEY); const v = r && r.value ? JSON.parse(r.value) : null; if (live && v) { setSt((p) => ({ ...v, ...p })); if (!c0 && v.cur) setCid(v.cur); } } catch (e) {} })(); return () => { live = false; }; }, []);
  const put = (fn) => setSt((p) => { const n = fn(p); try { window.storage.set(WK_KEY, JSON.stringify(n)); } catch (e) {} return n; });
  const mine = st[cid] || {};
  const saveDoc = (id, patch) => put((p) => { const c = p[cid] || {}; return { ...p, cur: cid, [cid]: { ...c, [id]: patch === null ? undefined : { ...(c[id] || {}), ...patch } } }; });
  const pickCase = (k) => { setCid(k); setDid(null); put((p) => ({ ...p, cur: k })); };
  const up = () => setTimeout(() => { try { if (top.current) window.scrollTo({ top: Math.max(0, top.current.getBoundingClientRect().top + window.scrollY - 70), behavior: "smooth" }); } catch (e) {} }, 30);
  const c = WORKCASES.find((x) => x.id === cid) || null, d = WORKDOCS.find((x) => x.id === did) || null;
  const done = WORKDOCS.filter((x) => wkState(x, mine[x.id]) >= 2).length;
  return (
    <div ref={top}>
      <style>{RV_CSS + TD_CSS + WK_CSS}</style>
      <h3 style={{ fontSize: 17, margin: "4px 0 6px", color: C.text }}>{T("成果物と口頭試問", "Deliverables and oral exam")}</h3>
      <p style={{ fontSize: 13, color: C.muted, lineHeight: 1.8, margin: "0 0 10px", maxWidth: 800 }}>{T("1つの案件について8つの文書を順に書き、採点表と模範で見比べます。そろったら、役員・監査人・開発責任者の質問に、書いた文書を根拠に答えます。書いた内容はこの端末に残ります。", "Write eight documents for one case, then compare them with a rubric and a model. When they are ready, answer questions from a director, an auditor and a development head, using your documents as evidence. What you write stays on this device.")}</p>
      <div className="as-row" role="group" aria-label={T("案件", "Case")}>{[...WORKCASES.map((x) => [x.id, x.t]), [WK_OWN, ["自分の案件", "Your own case"]]].map(([k, t]) => <button key={k} type="button" className="as-opt" aria-pressed={cid === k} onClick={() => pickCase(k)}>{L(t)}</button>)}</div>
      {c ? <WkCase c={c} en={en} go={go} /> : <label style={{ display: "block", margin: "10px 0 4px", maxWidth: 820 }}><span style={{ display: "block", fontSize: 13, fontWeight: 700, marginBottom: 4 }}>{T("案件の名前と、ひとことの説明", "Case name and a line about it")}</span><textarea className="td-in" rows={2} value={mine.note || ""} onChange={(e) => { const v = e.target.value; put((p) => ({ ...p, cur: cid, [cid]: { ...(p[cid] || {}), note: v } })); }} placeholder={T("例：営業の議事録を要約して、顧客管理に書き込むAI。顧客名は書かずに進めてください。", "e.g. An AI that summarises sales minutes into the CRM. Leave out client names.")} /></label>}
      <div className="as-row" role="group" aria-label={T("書くか、答えるか", "Write or answer")} style={{ marginTop: 12 }}>{[["docs", T(`8つの文書（${done}/8）`, `Eight documents (${done}/8)`)], ["oral", T("口頭試問", "Oral exam")]].map(([k, t]) => <button key={k} type="button" className="as-opt" aria-pressed={view === k} onClick={() => setView(k)}>{t}</button>)}</div>
      {view === "docs" && <>
        <div className="wk-steps">{WORKDOCS.map((x, i) => { const s = mine[x.id], z = wkState(x, s); return (
          <button key={x.id} type="button" className="wk-step" aria-pressed={did === x.id} onClick={() => { setDid(x.id); }}><i>{i + 1}</i><b>{L(x.t)}</b><span style={z >= 2 ? { color: C.teal } : undefined}>{[T("まだ", "Not started"), T(`${wkFilled(x, s)}/${x.f.length} 欄`, `${wkFilled(x, s)}/${x.f.length} fields`), T("書いた・採点はまだ", "Written, not scored"), T(`自己採点 ${wkScore(x, s)}/10`, `Self score ${wkScore(x, s)}/10`)][z]}</span></button>); })}</div>
        {d ? <WkDoc key={cid + d.id} d={d} c={c} en={en} all={mine} s={mine[d.id] || {}} save={(p) => saveDoc(d.id, p)} go={go} next={(() => { const i = WORKDOCS.indexOf(d), n = WORKDOCS[i + 1]; return n ? { t: n.t, open: () => { setDid(n.id); up(); } } : { t: null, open: () => { setView("oral"); up(); } }; })()} />
          : <div style={{ fontSize: 13, color: C.muted, lineHeight: 1.8 }}>{T("上から順に書くと、前の文書が次の材料になります。急ぐときは、脅威モデル・統制設計・リスク受容書・取締役会の1枚の4つから始めてください。", "Work from the first: each document feeds the next. Short of time? Start with the threat model, control design, risk acceptance and the board page.")}</div>}
        {done > 0 && <WkPack c={c} en={en} mine={mine} />}
      </>}
      {view === "oral" && <WkOral key={cid} c={c} en={en} mine={mine} st={st} put={put} r0={r0} go={go} toDocs={(k) => { setView("docs"); setDid(k); up(); }} />}
    </div>
  );
}

function WkCase({ c, en, go }) {
  const T = asL(en), L = (x) => x[en ? 1 : 0];
  return (
    <div style={{ maxWidth: 860 }}>
      <p style={{ fontSize: 13.5, lineHeight: 1.85, margin: "10px 0 8px" }}>{L(c.lead)}</p>
      <details className="wk-det"><summary>{T("案件の資料を開く（会社・構成・数字・試験の結果・決まっていること）", "Open the case file: company, design, figures, test results, decisions")}</summary>
        {c.sheet.map((s, i) => <div key={i} style={{ marginTop: 10 }}><div className="wk-lb" style={{ color: C.gold }}>{L(s.h)}</div><ul style={{ margin: 0, paddingLeft: "1.2em", fontSize: 13, lineHeight: 1.8 }}>{s.r.map((r, j) => <li key={j}>{L(r)}</li>)}</ul></div>)}
        <div style={{ marginTop: 10, display: "flex", flexWrap: "wrap", gap: 10, alignItems: "center" }}><button type="button" className="gh-btn" onClick={() => go("review", { d: c.rv })}>{T("直す前の構成図を設計レビューで見る", "See the design before fixes")} →</button><span style={{ fontSize: 11.5, color: C.dim }}>{T("会社・数字・事故は架空です。", "Company, figures and incident are fictional.")}</span></div>
      </details>
    </div>
  );
}

function WkDoc({ d, c, en, all, s, save, go, next }) {
  const T = asL(en), L = (x) => x[en ? 1 : 0];
  const [ai, setAi] = useState({});
  const n = wkFilled(d, s), m = c ? c.model[d.id] : null, show = !!s.open;
  const put = (k, v) => save({ f: { ...(s.f || {}), [k]: v } });
  const from = d.from.map((k) => WORKDOCS.find((x) => x.id === k));
  const plan = d.id === "test" ? T("攻撃試験の画面で、必要な回数と言える上限を計算できます", "The attack-testing screen computes tries and the upper bound") : null;
  const askAi = async () => {
    if (ai.busy) return; setAi({ busy: true });
    try {
      const body = d.f.map((f) => `■${L(f.t)}\n${((s.f || {})[f.k] || "").trim() || T("（空欄）", "(blank)")}`).join("\n\n");
      const facts = c ? c.sheet.map((x) => `${L(x.h)}：${x.r.map(L).join(" ")}`).join("\n") : (all.note || "");
      const sys = en ? `You review AI governance documents. Score the user's ${L(d.t)} against the rubric. Output JSON only: {"rows":[{"score":0-2,"c":"one sentence: what is there or missing, quoting the user's words"} x5],"fix":[{"k":"field name","t":"rewritten text"} up to 2],"q":"the hardest question a reviewer would ask"}. Do not invent facts, laws or figures that are not in the case file or the user's text.`
        : `あなたはAIガバナンスの文書を審査する人です。利用者の「${L(d.t)}」を採点表で見てください。JSONだけを出力：{"rows":[{"score":0〜2,"c":"利用者の言葉を引きながら、何があり何が足りないかを1文で"}を5つ],"fix":[{"k":"欄の名前","t":"書き直した文"}を2つまで],"q":"審査の場で聞かれる、いちばん厳しい質問"}。案件の資料と利用者の文に無い事実・法令・数字を足さないこと。`;
      const j = extractJSON(await callClaude(sys, [{ role: "user", content: `${T("採点表", "Rubric")}：\n${d.rub.map((r, i) => `${i + 1}. ${L(r.t)}（${L(r.w)}）`).join("\n")}\n\n${T("案件の資料", "Case file")}：\n${facts}\n\n${T("利用者の文書", "The user's document")}：\n${body}` }]));
      if (!Array.isArray(j.rows) || j.rows.length !== 5) throw new Error("format");
      setAi({ out: j });
    } catch (e) { setAi({ err: true }); }
  };
  return (
    <div style={{ maxWidth: 900 }}>
      <h4 style={{ fontSize: 16, margin: "0 0 3px", color: C.text }}>{L(d.t)}</h4>
      <div style={{ fontSize: 12.5, color: C.muted, lineHeight: 1.7, marginBottom: 10 }}>{T("読む人：", "Read by: ")}{L(d.read)}{T("。使い道：", ". Use: ")}{L(d.use)}</div>
      {from.length > 0 && <details className="wk-det"><summary>{T("前の文書を見ながら書く", "Refer to earlier documents")}（{from.map((x) => L(x.t)).join(T("・", ", "))}）</summary>
        {from.map((x) => <div key={x.id} style={{ marginTop: 8 }}><div className="wk-lb" style={{ color: C.gold }}>{L(x.t)}</div>{wkFilled(x, all[x.id]) ? x.f.map((f) => (((all[x.id] || {}).f || {})[f.k] || "").trim() ? <div key={f.k} style={{ marginBottom: 6 }}><span className="wk-lb">{L(f.t)}</span><div className="wk-tx">{all[x.id].f[f.k]}</div></div> : null) : <div style={{ fontSize: 12.5, color: C.dim }}>{T("まだ書いていません。", "Not written yet.")}</div>}</div>)}</details>}
      <div style={{ marginTop: 12 }}>{d.f.map((f) => { const v = (s.f || {})[f.k] || "", h = wkHints(f, v, en); return (
        <label key={f.k} style={{ display: "block", margin: "0 0 14px" }}>
          <span style={{ display: "block", fontSize: 13.5, fontWeight: 700 }}>{L(f.t)}</span><span style={{ display: "block", fontSize: 12, color: C.muted, lineHeight: 1.65, margin: "1px 0 5px" }}>{L(f.h)}</span>
          <textarea className="td-in" rows={(f.chk || []).includes("list3") ? 4 : 3} value={v} onChange={(e) => put(f.k, e.target.value)} />
          {h.length > 0 && <span role="status" style={{ display: "block", fontSize: 12, color: C.gold, marginTop: 3 }}>{h.map(L).join(T("／", " / "))}</span>}
        </label>); })}</div>
      {plan && <div style={{ fontSize: 12.5, color: C.muted, marginBottom: 12 }}>{plan} <button type="button" onClick={() => go("test", { v: "plan" })} style={{ background: "none", border: "none", color: C.teal, cursor: "pointer", padding: 0, fontSize: 12.5, fontFamily: "inherit" }}>{T("開く →", "Open →")}</button></div>}
      <div style={{ display: "flex", flexWrap: "wrap", gap: 10, alignItems: "center" }}>
        {!show && <button type="button" className="gh-btn gh-btn-primary" onClick={() => save({ open: 1 })}>{m ? T("採点表と模範で見比べる", "Compare with rubric and model") : T("採点表を開く", "Open the rubric")}</button>}
        {!show && n < d.f.length && <span style={{ fontSize: 12.5, color: C.muted }}>{T(`あと${d.f.length - n}欄。先に書いてから開くと力が付きます。`, `${d.f.length - n} fields left. Writing first builds the skill.`)}</span>}
        {n > 0 && <button type="button" className="gh-btn" disabled={ai.busy} onClick={askAi}>{ai.busy ? T("講評を待っています…", "Waiting for feedback…") : T("AIの講評を受ける", "Get AI feedback")}</button>}
      </div>
      {ai.err && <div style={{ fontSize: 13, color: C.wineInk, marginTop: 8 }}>{T("講評を受け取れませんでした。もう一度押すか、採点表で見比べてください。", "No feedback came back. Try again, or use the rubric.")}</div>}
      {ai.out && <div style={AS_BOX}><div className="wk-lb" style={{ color: C.gold }}>{T("AIの講評", "AI feedback")}（{ai.out.rows.reduce((a, r) => a + (Number(r.score) || 0), 0)}/10）</div>
        <ul style={{ margin: 0, paddingLeft: "1.2em", fontSize: 13, lineHeight: 1.8 }}>{ai.out.rows.map((r, i) => <li key={i}><b>{L(d.rub[i].t)}：{r.score}</b>　{r.c}</li>)}</ul>
        {(ai.out.fix || []).map((x, i) => <div key={i} style={{ marginTop: 8 }}><div className="wk-lb">{T("書き直しの例：", "Rewrite: ")}{x.k}</div><div className="wk-tx">{x.t}</div></div>)}
        {ai.out.q && <div style={{ marginTop: 8, fontSize: 13, lineHeight: 1.75 }}><b>{T("聞かれそうな質問：", "Likely question: ")}</b>{ai.out.q}</div>}</div>}
      {show && <div style={{ marginTop: 18 }}>
        <h5 style={{ fontSize: 14, fontWeight: 800, color: C.gold, margin: "0 0 4px" }}>{T("採点表で自分を採点する", "Score yourself")}（{wkScore(d, s)}/10）</h5>
        {d.rub.map((r, i) => <div key={i} className="rv-item" style={{ padding: "10px 0" }}><div className="wk-rub"><div><div style={{ fontSize: 13.5, fontWeight: 700, lineHeight: 1.6 }}>{L(r.t)}</div><div style={{ fontSize: 12.5, color: C.muted, lineHeight: 1.7 }}>{L(r.w)}</div></div>
          <div className="as-row" role="group" aria-label={L(r.t)} style={{ margin: 0, flexWrap: "nowrap" }}>{WK_RATE.map((x, j) => <button key={j} type="button" className="as-opt" style={{ padding: "5px 11px", fontSize: 12.5 }} aria-pressed={!!s.s && s.s[i] === j} onClick={() => save({ s: { ...(s.s || {}), [i]: j } })}>{L(x)}</button>)}</div></div>
          {r.cite.length > 0 && <details style={{ fontSize: 12, color: C.muted, marginTop: 5 }}><summary style={{ cursor: "pointer" }}>{T("この行の根拠", "Evidence for this line")}</summary><EvList cites={r.cite} map={WORKCITE} en={en} go={go} /></details>}</div>)}
        {m && <><h5 style={{ fontSize: 14, fontWeight: 800, color: C.gold, margin: "18px 0 4px" }}>{T("模範と見比べる", "Compare with the model")}</h5>
          {d.f.map((f) => <div key={f.k} className="rv-item" style={{ padding: "10px 0" }}><div style={{ fontSize: 13.5, fontWeight: 700 }}>{L(f.t)}</div><div className="wk-pair"><div><div className="wk-lb">{T("自分", "Yours")}</div><div className="wk-tx" style={{ color: ((s.f || {})[f.k] || "").trim() ? C.text : C.dim }}>{((s.f || {})[f.k] || "").trim() || T("（空欄）", "(blank)")}</div></div><div><div className="wk-lb" style={{ color: C.teal }}>{T("模範", "Model")}</div><div className="wk-tx">{L(m.f[f.k])}</div></div></div></div>)}
          {(m.cite || []).length > 0 && <details className="wk-det"><summary>{T("模範が使った根拠（出典で確かめた行）", "Evidence used by the model (checked against the source)")}</summary><EvList cites={m.cite} map={WORKCITE} en={en} go={go} /></details>}</>}
        <div style={{ ...AS_BOX, borderLeft: `3px solid ${C.wine}` }}><div className="wk-lb">{T("よく見る、足りない書き方", "A common weak version")}（{L(d.f.find((f) => f.k === d.weak.k).t)}・{L(WORKCASES[0].t)}）</div><div className="wk-tx">{L(d.weak.t)}</div><div style={{ fontSize: 13, color: C.muted, lineHeight: 1.75, marginTop: 5 }}>{L(d.weak.why)}</div></div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10, alignItems: "center" }}><button type="button" className="gh-btn gh-btn-primary" onClick={next.open}>{next.t ? T(`次は${L(next.t)}`, `Next: ${L(next.t)}`) : T("口頭試問へ進む", "Go to the oral exam")} →</button><AsNote>{T("模範は書き方の1つです。法令の当てはめは、実際の案件では法務に確かめてください。", "The model is one way to write it. For real cases, confirm legal points with counsel.")}</AsNote></div>
      </div>}
    </div>
  );
}

const wkText = (docs, mine, en) => { const L = (x) => x[en ? 1 : 0]; return docs.map((d) => `# ${L(d.t)}\n${d.f.map((f) => `## ${L(f.t)}\n${(((mine[d.id] || {}).f || {})[f.k] || "").trim() || (en ? "(blank)" : "（未記入）")}`).join("\n")}`).join("\n\n"); };

function WkPack({ c, en, mine }) {
  const T = asL(en), L = (x) => x[en ? 1 : 0];
  const [msg, setMsg] = useState("");
  const docs = WORKDOCS.filter((d) => wkFilled(d, mine[d.id])), text = `${c ? L(c.t) : (mine.note || T("自分の案件", "My case"))}\n\n${wkText(docs, mine, en)}`;
  const copy = async () => { try { await navigator.clipboard.writeText(text); setMsg(T("写しました", "Copied")); } catch (e) { setMsg(T("写せませんでした。下を開いて選んでください", "Could not copy. Open the text below")); } setTimeout(() => setMsg(""), 4000); };
  return (
    <div style={{ marginTop: 22, borderTop: `1px solid ${C.line}`, paddingTop: 12, maxWidth: 900 }}>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 10, alignItems: "center" }}><button type="button" className="gh-btn" onClick={copy}>{T(`書いた${docs.length}つをまとめて写す`, `Copy the ${docs.length} documents`)}</button><span role="status" style={{ fontSize: 12.5, color: C.teal }}>{msg}</span></div>
      <details className="wk-det" style={{ borderTop: "none" }}><summary>{T("まとめて読む", "Read them together")}</summary><pre className="td-cmd" style={{ whiteSpace: "pre-wrap", fontFamily: "inherit" }}>{text}</pre></details>
    </div>
  );
}

// 口頭試問：質問帳（キーなしで練習）と、役になったAIとの対話
function WkOral({ c, en, mine, st, put, r0, go, toDocs }) {
  const T = asL(en), L = (x) => x[en ? 1 : 0];
  const [mode, setMode] = useState("book");
  const [rid, setRid] = useState(WORKROLES.some((r) => r.id === r0) ? r0 : WORKROLES[0].id);
  const [q, setQ] = useState(null);
  const [show, setShow] = useState(false);
  const [tx, setTx] = useState("");
  const role = WORKROLES.find((r) => r.id === rid), rated = st.oral || {};
  const list = WORKORAL.filter((o) => o.role === rid), cur = list.find((o) => o.doc === q) || null, key = (o) => `${o.role}-${o.doc}`;
  const open = (k) => { setQ(k); setShow(false); setTx(""); };
  const rate = (o, r) => put((p) => ({ ...p, oral: { ...(p.oral || {}), [key(o)]: r } }));
  const nx = cur ? WORKDOCS[(WORKDOCS.findIndex((d) => d.id === cur.doc) + 1) % 8].id : null;
  return (
    <div style={{ maxWidth: 900 }}>
      <p style={{ fontSize: 13, color: C.muted, lineHeight: 1.8, margin: "10px 0" }}>{T("同じ文書でも、相手によって聞くことが違います。役を選び、まず質問帳で型をつかんでから、対話で打ち返します。", "Each reader asks something different about the same document. Pick a role, learn the pattern in the question book, then take it live.")}</p>
      <div className="rv-cards" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,240px),1fr))" }}>{WORKROLES.map((r) => { const ok = WORKORAL.filter((o) => o.role === r.id && rated[key(o)] === 2).length; return (
        <button key={r.id} type="button" className="rv-card" aria-pressed={rid === r.id} style={rid === r.id ? { borderColor: C.gold, background: C.surface2 } : undefined} onClick={() => { setRid(r.id); setQ(null); }}><span style={{ fontSize: 14.5, fontWeight: 800 }}>{L(r.t)}</span><span style={{ fontSize: 12.5, color: C.muted, lineHeight: 1.65 }}>{L(r.set)}</span><span style={{ fontSize: 12, color: ok === 8 ? C.teal : C.dim, fontWeight: 700, marginTop: "auto" }}>{T(`質問帳 ${ok}/8 答えられた`, `Question book: ${ok}/8 answered`)}</span></button>); })}</div>
      <div className="as-row" role="group" aria-label={T("練習の仕方", "How to practise")} style={{ marginTop: 12 }}>{[["book", T("質問帳", "Question book")], ["live", T("AIと対話する", "Talk with the AI")]].map(([k, t]) => <button key={k} type="button" className="as-opt" aria-pressed={mode === k} onClick={() => setMode(k)}>{t}</button>)}</div>
      {mode === "live" && <WkLive key={rid} role={role} c={c} en={en} mine={mine} st={st} put={put} />}
      {mode === "book" && <>
        <div style={{ borderTop: `1px solid ${C.line}` }}>{list.map((o) => { const d = WORKDOCS.find((x) => x.id === o.doc), r = rated[key(o)], on = q === o.doc; return (
          <div key={o.doc} style={{ borderBottom: `1px solid ${C.line}` }}>
            <button type="button" aria-expanded={on} onClick={() => open(on ? null : o.doc)} style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) auto", gap: 10, width: "100%", textAlign: "left", background: "none", border: "none", color: C.text, fontFamily: "inherit", cursor: "pointer", padding: "11px 2px", alignItems: "baseline" }}><span><span style={{ fontSize: 11.5, color: C.muted, fontWeight: 700 }}>{L(d.t)}</span><br /><span style={{ fontSize: 14, fontWeight: 700, lineHeight: 1.6 }}>{L(o.q)}</span></span><span style={{ fontSize: 12, fontWeight: 700, color: r === 2 ? C.teal : r === undefined ? C.dim : C.gold }}>{r === undefined ? T("未挑戦", "Untried") : L(TQ_RATE[r])}</span></button>
            {on && <div style={{ padding: "0 2px 16px" }}>
              <textarea className="rv-ta" style={{ minHeight: 84 }} value={tx} onChange={(e) => setTx(e.target.value)} aria-label={T("自分の答え", "Your answer")} placeholder={T("声に出して30秒で答えてから、下を開いてください。", "Answer aloud in 30 seconds, then open below.")} />
              {!show ? <button type="button" className="gh-btn gh-btn-primary" style={{ marginTop: 9 }} onClick={() => setShow(true)}>{T("返し方を見る", "See how to answer")}</button> : <div style={{ marginTop: 10 }}>
                <div className="wk-lb">{T("相手が確かめたいこと", "What they are testing")}</div><div style={{ fontSize: 13, lineHeight: 1.75, marginBottom: 10 }}>{L(o.aim)}</div>
                <AsVerdict tone="ok" head={T(`返し方の例（${L((WORKCASES.find((x) => x.id === o.case)).t)}の場合）`, `A good answer (${L((WORKCASES.find((x) => x.id === o.case)).t)})`)}>{L(o.good)}</AsVerdict>
                <AsVerdict tone="ng" head={T(`言ってしまいがちな返し：「${L(o.weak)}」`, `Tempting but weak: "${L(o.weak)}"`)}>{L(o.why)}</AsVerdict>
                <div style={{ fontSize: 13, lineHeight: 1.75, marginTop: 12 }}><b style={{ color: C.gold }}>{T("次に来る質問：", "Next they ask: ")}</b>{L(o.next)}</div>
                {(o.cite || []).length > 0 && <details style={{ fontSize: 12, color: C.muted, marginTop: 8 }}><summary style={{ cursor: "pointer" }}>{T("根拠（出典で確かめた行）", "Evidence (checked against the source)")}</summary><EvList cites={o.cite} map={WORKCITE} en={en} go={go} /></details>}
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8, alignItems: "center", marginTop: 13 }}>{TQ_RATE.map((x, i) => <button key={i} type="button" className="as-opt" aria-pressed={r === i} onClick={() => rate(o, i)}>{L(x)}</button>)}{r !== undefined && <button type="button" className="gh-btn gh-btn-primary" onClick={() => open(nx)}>{T("次の質問", "Next question")} →</button>}<button type="button" className="gh-btn" onClick={() => toDocs(o.doc)}>{T("この文書を直しに戻る", "Go back and fix the document")}</button></div>
              </div>}
            </div>}
          </div>); })}</div>
      </>}
    </div>
  );
}

function WkLive({ role, c, en, mine, st, put }) {
  const T = asL(en), L = (x) => x[en ? 1 : 0];
  const own = WORKDOCS.filter((d) => wkFilled(d, mine[d.id]));
  const [msgs, setMsgs] = useState([]);
  const [tx, setTx] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [rev, setRev] = useState(null);
  const box = useRef(null);
  useEffect(() => { try { if (box.current) box.current.scrollTop = box.current.scrollHeight; } catch (e) {} }, [msgs.length, busy]);
  const turns = msgs.filter((m) => m.role === "user").length;
  // 自分の文書が無ければ、模範の文書で答える練習にする
  const docs = own.length ? wkText(own, mine, en) : c ? WORKDOCS.map((d) => `# ${L(d.t)}\n${d.f.map((f) => `${L(f.t)}：${L(c.model[d.id].f[f.k])}`).join("\n")}`).join("\n\n") : "";
  const facts = c ? c.sheet.map((x) => `${L(x.h)}：${x.r.map(L).join(" ")}`).join("\n") : (mine.note || "");
  const ctx = `${T("案件の資料", "Case file")}：\n${facts}\n\n${T("相手が出した文書", "Documents submitted")}：\n${docs.slice(0, 9000)}`;
  const sys = en ? `Play this person in an oral review of an AI project. Role: ${L(role.t)}. Background: ${L(role.set)} What they want to find out: ${L(role.agenda)}\nRules: reply in English, in character, 2 to 4 sentences, exactly one pointed question each time. Start from weak or inconsistent points in the submitted documents and quote them. Ask for evidence when the answer is vague; soften a little when it is concrete and honest. Never state laws, figures or facts that are not in the material below. After six exchanges, move to a close: say what you would approve and on what condition.\n\n${ctx}`
    : `あなたはAI案件の口頭試問で、次の人物になりきります。役：${L(role.t)}。人物：${L(role.set)} 確かめたいこと：${L(role.agenda)}\n決まり：日本語で、その人物として2〜4文で返す。毎回、鋭い質問をちょうど1つ入れる。提出された文書の弱い所や食い違いを引きながら聞く。曖昧なら証拠を求め、具体的で正直なら少しだけ態度を和らげる。下の資料に無い法令・数字・事実を言わない。6往復を超えたら、何を条件に認めるかを言って締めに入る。\n\n${ctx}`;
  const start = () => { setMsgs([{ role: "assistant", content: L(role.open) }]); setRev(null); setErr(""); setTx(""); };
  const send = async () => { const t = tx.trim(); if (!t || busy) return; const n = [...msgs, { role: "user", content: t }]; setMsgs(n); setTx(""); setBusy(true); setErr(""); try { const a = await callClaude(sys, n); setMsgs([...n, { role: "assistant", content: String(a || "").trim() }]); } catch (e) { setMsgs(msgs); setTx(t); setErr(T("返事を受け取れませんでした。もう一度送ってください。", "No reply came back. Send it again.")); } setBusy(false); };
  const grade = async () => {
    if (busy || turns < 3) return; setBusy(true); setErr("");
    const g = en ? `You coach people for reviews by a ${L(role.t)}. Score only the user's answers, strictly. Output JSON only: {"axes":[{"score":0-20,"c":"one sentence"} x5, in this order: ${WORKAXES.map(L).join(" / ")}],"good":["quote and why it worked"],"gap":["quote a claim made without evidence, and which document should show it"],"rewrite":"rewrite the weakest answer in 1-3 sentences"}`
      : `あなたは、${L(role.t)}の質問に答える人の指導役です。利用者の答えだけを厳しめに採点します。JSONだけを出力：{"axes":[{"score":0〜20,"c":"1文"}を5つ。順番は ${WORKAXES.map(L).join("／")}],"good":["良かった発言を引いて、理由を1文"],"gap":["根拠を示せなかった発言を引いて、どの文書で示すべきか"],"rewrite":"いちばん惜しい答えを1〜3文で言い直した例"}`;
    try {
      const j = extractJSON(await callClaude(g, [{ role: "user", content: `${ctx}\n\n${T("やり取り", "Transcript")}：\n${msgs.map((m) => `${m.role === "user" ? T("利用者", "User") : L(role.t)}：${m.content}`).join("\n")}` }]));
      if (!Array.isArray(j.axes) || j.axes.length !== 5) throw new Error("format");
      const total = j.axes.reduce((a, x) => a + (Number(x.score) || 0), 0);
      setRev({ ...j, total }); put((p) => ({ ...p, live: [...(p.live || []).slice(-19), { r: role.id, c: c ? c.id : WK_OWN, t: Date.now(), n: total }] }));
    } catch (e) { setErr(T("講評を受け取れませんでした。もう一度押してください。", "No review came back. Try again.")); }
    setBusy(false);
  };
  const past = (st.live || []).filter((x) => x.r === role.id).slice(-5);
  if (!c && !own.length) return <div style={{ fontSize: 13, color: C.muted, lineHeight: 1.8 }}>{T("自分の案件では、先に文書を1つ以上書いてください。書いた文書をもとに質問します。", "For your own case, write at least one document first. The questions are based on it.")}</div>;
  return (
    <div>
      <div style={{ fontSize: 12.5, color: C.muted, lineHeight: 1.75, marginBottom: 10 }}>{own.length ? T(`あなたが書いた${own.length}つの文書を読んだうえで質問します。`, `Questions are based on the ${own.length} documents you wrote.`) : T("まだ文書を書いていないので、模範の文書を出した前提で質問します。", "You have not written documents yet, so the questions assume the model documents.")} {T("会話には自分のAPIキーを使います。キーが無いときは、Claude に貼って続けられます。会話は保存しません。", "Uses your own API key; without one you can paste into Claude. The conversation is not saved.")}</div>
      <div style={{ fontSize: 12.5, lineHeight: 1.75, marginBottom: 10 }}><b>{T("見られる点：", "They look at: ")}</b>{role.focus.map(L).join(T("／", " / "))}</div>
      {!msgs.length ? <button type="button" className="gh-btn gh-btn-primary" onClick={start}>{T(`${L(role.t)}と始める`, `Start with the ${L(role.t).toLowerCase()}`)}</button> : <>
        <div className="wk-chat" ref={box}>{msgs.map((m, i) => <div key={i} className="wk-msg" style={m.role === "user" ? { alignSelf: "flex-end", background: C.surface2 } : { alignSelf: "flex-start", border: `1px solid ${C.line}` }}><div className="wk-lb" style={{ color: m.role === "user" ? C.teal : C.gold }}>{m.role === "user" ? T("あなた", "You") : L(role.t)}</div>{m.content}</div>)}{busy && <div style={{ fontSize: 12.5, color: C.dim }}>{T("返事を待っています…", "Waiting for a reply…")}</div>}</div>
        {!rev && <><textarea className="rv-ta" style={{ minHeight: 80, marginTop: 10 }} value={tx} onChange={(e) => setTx(e.target.value)} aria-label={T("答え", "Your answer")} placeholder={T("結論から。根拠になる文書の名前を1つ入れてください。", "Answer first, and name one document as evidence.")} />
          <div style={{ display: "flex", flexWrap: "wrap", gap: 9, alignItems: "center", marginTop: 8 }}><button type="button" className="gh-btn gh-btn-primary" disabled={busy || !tx.trim()} onClick={send}>{T("答える", "Answer")}</button><button type="button" className="gh-btn" disabled={busy || turns < 3} onClick={grade}>{T("講評を受ける", "Get the review")}</button>{turns < 3 && <span style={{ fontSize: 12, color: C.dim }}>{T(`あと${3 - turns}回答えると、講評を受けられます`, `${3 - turns} more answers before a review`)}</span>}</div></>}
        {rev && <div style={AS_BOX}><div style={{ fontSize: 15, fontWeight: 800, color: C.gold, marginBottom: 6 }}>{T("講評", "Review")}　{rev.total}/100</div>
          {rev.axes.map((a, i) => <div key={i} style={{ fontSize: 13, lineHeight: 1.75, padding: "4px 0", borderTop: i ? `1px solid ${C.line}` : "none" }}><b>{L(WORKAXES[i])}：{a.score}/20</b>　<span style={{ color: C.muted }}>{a.c}</span></div>)}
          {(rev.good || []).map((x, i) => <div key={"g" + i} style={{ fontSize: 13, lineHeight: 1.75, color: C.teal, marginTop: 6 }}>{T("良かった：", "Worked: ")}{x}</div>)}
          {(rev.gap || []).map((x, i) => <div key={"p" + i} style={{ fontSize: 13, lineHeight: 1.75, color: C.gold, marginTop: 6 }}>{T("根拠が足りない：", "Needs evidence: ")}{x}</div>)}
          {rev.rewrite && <div style={{ fontSize: 13, lineHeight: 1.8, marginTop: 8 }}><b>{T("言い直しの例：", "Rewrite: ")}</b>{rev.rewrite}</div>}
          <button type="button" className="gh-btn" style={{ marginTop: 10 }} onClick={start}>{T("もう一度", "Again")}</button></div>}
        {err && <div role="status" style={{ fontSize: 13, color: C.wineInk, marginTop: 8 }}>{err}</div>}
      </>}
      {past.length > 0 && <div style={{ fontSize: 12, color: C.dim, marginTop: 12 }}>{T("この役の最近の点：", "Recent scores with this role: ")}{past.map((x) => `${new Date(x.t).getMonth() + 1}/${new Date(x.t).getDate()} ${x.n}`).join(T("、", ", "))}</div>}
    </div>
  );
}
