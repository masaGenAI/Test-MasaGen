// @@nova-part 20-techhub/219-TAXANS.jsx
// ============ ガバナンス道場：論点体系の77の問いの答え（辞書）と、問いに答える練習 ============
// 答えは data/agentsec/answers.json、この画面のために確かめた事実は data/agentsec/tax_facts.json が正本。
// python3 -I data/agentsec/build_answers.py が検査して 219-TAXANS_DATA.jsx を書く（そちらは手で直さない）。問いの本文は 200-GOVDOJO_SCENARIOS.jsx の GTX_SEC・GTX_GOV。
const TQ_KEY = "taxqa_v1";
const TQ_RATE = [["まだ答えられない", "Not yet"], ["一部は言えた", "Partly"], ["答えられた", "I could answer"]];
const tqAll = () => [...GTX_SEC, ...GTX_GOV].flatMap((x) => x.q.map((q, i) => ({ id: `${x.id}-${i + 1}`, x, q })));

// 根拠の行。出典で確かめた行（規制マップ・実務キットなど、または事実カード）をそのまま出す。map は TAXCITE か WORKCITE
const EV_NM = { regmap: ["規制マップ", "Regulation map"], kit: ["実務キット", "Practice kits"], lowcode: ["ローコード統制", "Low-code governance"], industry: ["業界別チェック", "Industry checks"] };
function EvList({ cites, map, en, go }) {
  const T = asL(en), L = (x) => x[en ? 1 : 0];
  return <ul className="as-src">{cites.map((c) => { const z = map[c]; return z ? <li key={c}><span style={{ color: C.text }}>{L(z.t)}</span><br />{z.u ? <a href={z.u} target="_blank" rel="noopener noreferrer">{L(z.s)}</a> : <button type="button" onClick={() => go && z.go && go(z.go.m, z.go)} style={{ background: "none", border: "none", padding: 0, color: C.muted, textDecoration: "underline", cursor: "pointer", fontSize: 11.5, fontFamily: "inherit", textAlign: "left" }}>{z.go ? L(EV_NM[z.go.m]) + (en ? ": " : "：") : ""}{L(z.s)}</button>}{z.d && z.d !== "不明" ? `（${z.d}）` : ""}{z.k2 ? T("・二次情報", " · secondary source") : ""}</li> : null; })}</ul>;
}

// 1問の答え
function TaxAnswer({ id, en, go }) {
  const T = asL(en), L = (x) => x[en ? 1 : 0];
  const a = TAXANS[id]; if (!a) return null;
  const Sec = ({ t, xs }) => <div style={{ marginTop: 11 }}><div style={{ fontSize: 12, fontWeight: 800, color: C.gold, marginBottom: 2 }}>{t}</div><ul style={{ margin: 0, paddingLeft: "1.2em", fontSize: 13, lineHeight: 1.75, color: C.text }}>{xs.map((x, i) => <li key={i}>{L(x)}</li>)}</ul></div>;
  return (
    <div>
      <div style={{ fontSize: 14, fontWeight: 700, lineHeight: 1.8, color: C.text }}>{L(a.a)}</div>
      <Sec t={T("判断の目安", "How to decide")} xs={a.rule} />
      <Sec t={T("よくある失敗", "Common mistakes")} xs={a.trap} />
      <Sec t={T("残す文書", "What to keep on file")} xs={a.doc} />
      <div style={{ marginTop: 11 }}><div style={{ fontSize: 12, fontWeight: 800, color: C.gold, marginBottom: 2 }}>{T("根拠（出典で確かめた行）", "Evidence (checked against the source)")}</div><EvList cites={a.cite} map={TAXCITE} en={en} go={go} /></div>
      <div style={{ fontSize: 11.5, color: C.dim, lineHeight: 1.6, marginTop: 8 }}>{T("結論と目安は、根拠をもとにしたこの道場の判断です。法的な助言ではありません。", "The answer and guides are this dojo's judgement based on the evidence, not legal advice.")}</div>
    </div>
  );
}

function TaxQa({ en, id0, go }) {
  const T = asL(en), L = (x) => x[en ? 1 : 0];
  const all = useMemo(tqAll, []);
  const [st, setSt] = useState({});
  const [f, setF] = useState("all");
  const [id, setId] = useState(all.some((q) => q.id === id0) ? id0 : null);
  const [show, setShow] = useState(false);
  const [tx, setTx] = useState("");
  const [ai, setAi] = useState({});
  const top = useRef(null);
  useEffect(() => { let live = true; (async () => { try { const r = await window.storage.get(TQ_KEY); const v = r && r.value ? JSON.parse(r.value) : null; if (live && v) setSt((p) => ({ ...v, ...p })); } catch (e) {} })(); return () => { live = false; }; }, []);
  const rate = (k, r) => setSt((p) => { const n = { ...p, [k]: { r, t: Date.now() } }; try { window.storage.set(TQ_KEY, JSON.stringify(n)); } catch (e) {} return n; });
  const pool = all.filter((q) => f === "all" || (f === "s" ? q.id[0] === "S" : f === "g" ? q.id[0] === "G" : st[q.id] && st[q.id].r < 2));
  const cnt = [0, 1, 2].map((r) => all.filter((q) => st[q.id] && st[q.id].r === r).length);
  const open = (k) => { setId(k); setShow(false); setTx(""); setAi({}); setTimeout(() => { try { if (top.current) window.scrollTo({ top: Math.max(0, top.current.getBoundingClientRect().top + window.scrollY - 70), behavior: "smooth" }); } catch (e) {} }, 30); };
  // 次の1問：まだ解いていないものから。無ければ、評価の低いもの・前に解いた日の古いもの
  const next = () => { const other = (xs) => xs.filter((q) => q.id !== id), rest = other(pool).length ? other(pool) : other(all), fresh = rest.filter((q) => !st[q.id]); const xs = fresh.length ? fresh : [...rest].sort((a, b) => (st[a.id].r - st[b.id].r) || (st[a.id].t - st[b.id].t)).slice(0, 5); if (xs.length) open(xs[Math.floor(Math.random() * xs.length)].id); };
  const cur = all.find((q) => q.id === id);
  const askAi = async () => {
    if (ai.busy) return; setAi({ busy: true }); const a = TAXANS[id];
    try {
      const sys = en ? "You are a senior AI governance reviewer. The user answered a review question. In under 140 words: what is right and concrete, what is missing compared with the reference answer, and one improved sentence they could say aloud. Do not add facts that are not in the reference. Plain text."
        : "あなたはAIガバナンスの上級審査者です。利用者が、審査の問いに答えました。250字以内で、具体的で正しい点、参考の答えと比べて欠けている点、口に出して言える形に直した一文、の順に返してください。参考に無い事実は足さないこと。書式なしの文で返してください。";
      setAi({ out: String(await callClaude(sys, [{ role: "user", content: `${T("問い", "Question")}：${L(cur.q)}\n${T("参考の答え", "Reference")}：${L(a.a)}\n${a.rule.map((r) => "- " + L(r)).join("\n")}\n\n${T("利用者の答え", "The user's answer")}：\n${tx.trim()}` }]) || "").trim() });
    } catch (e) { setAi({ err: true }); }
  };
  const chips = [["all", T("すべて", "All"), all.length], ["s", T("セキュリティ", "Security"), all.filter((q) => q.id[0] === "S").length], ["g", T("ガバナンス", "Governance"), all.filter((q) => q.id[0] === "G").length], ["w", T("まだ・一部のもの", "Not yet or partly"), cnt[0] + cnt[1]]];
  const dot = (r) => (r === undefined ? "transparent" : r === 2 ? C.teal : r === 1 ? C.gold : C.wineInk);
  return (
    <div ref={top}>
      <style>{RV_CSS}</style>
      <h3 style={{ fontSize: 17, margin: "4px 0 6px", color: C.text }}>{T("問いに答える", "Answer the question")}</h3>
      <p style={{ fontSize: 13, color: C.muted, lineHeight: 1.8, margin: "0 0 12px", maxWidth: 780 }}>{T("提案や審査の場で聞かれる77の問いです。声に出して30秒で答えてから、答えを開いて比べます。結論、判断の目安、残す文書まで言えたら「答えられた」です。", "These are 77 questions you meet in proposals and reviews. Answer aloud in 30 seconds, then open the answer and compare. You have it when you can give the answer, how to decide, and what to keep on file.")}</p>
      <div className="as-row" role="group" aria-label={T("出す範囲", "Which questions")}>{chips.map(([k, t, n]) => <button key={k} type="button" className="as-opt" aria-pressed={f === k} disabled={!n} style={!n ? { opacity: 0.5 } : undefined} onClick={() => setF(k)}>{t}（{n}）</button>)}</div>
      {!cur ? <button type="button" className="gh-btn gh-btn-primary" onClick={next}>{T("1問始める", "Start")}</button> : (
        <div style={{ ...AS_BOX, padding: "18px 18px 16px" }}>
          <div style={{ fontSize: 12, color: C.muted }}>{cur.x.id}　{L(cur.x.t)}</div>
          <div style={{ fontSize: 17, fontWeight: 800, lineHeight: 1.65, margin: "5px 0 12px" }}>{L(cur.q)}</div>
          <textarea className="rv-ta" style={{ minHeight: 92 }} value={tx} onChange={(e) => setTx(e.target.value)} aria-label={T("自分の答え", "Your answer")} placeholder={T("声に出すだけでもかまいません。書くと、あとで見比べられます。", "Speaking aloud is fine. Writing it down lets you compare.")} />
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 10 }}>
            {!show && <button type="button" className="gh-btn gh-btn-primary" onClick={() => setShow(true)}>{T("答えを開く", "Show the answer")}</button>}
            <button type="button" className="gh-btn" onClick={next}>{T("別の問いにする", "Another question")}</button>
            {show && tx.trim() && <button type="button" className="gh-btn" disabled={ai.busy} onClick={askAi}>{ai.busy ? T("講評を待っています…", "Waiting for feedback…") : T("AIの講評を受ける", "Get AI feedback")}</button>}
          </div>
          {ai.err && <div style={{ fontSize: 13, color: C.wineInk, marginTop: 8 }}>{T("講評を受け取れませんでした。もう一度押すか、下の答えと比べてください。", "No feedback came back. Try again, or compare with the answer below.")}</div>}
          {ai.out && <div style={{ whiteSpace: "pre-wrap", fontSize: 13.5, lineHeight: 1.85, marginTop: 10, borderTop: `1px solid ${C.line}`, paddingTop: 10 }}>{ai.out}</div>}
          {show && <div style={{ borderTop: `1px solid ${C.line}`, marginTop: 14, paddingTop: 14 }}><TaxAnswer id={id} en={en} go={go} />
            <div style={{ fontSize: 13, fontWeight: 800, margin: "16px 0 7px" }}>{T("自分の答えはどうでしたか", "How did you do?")}</div>
            <div className="as-row" style={{ margin: 0 }}>{TQ_RATE.map((r, i) => <button key={i} type="button" className="as-opt" aria-pressed={!!st[id] && st[id].r === i} onClick={() => rate(id, i)}>{L(r)}</button>)}{st[id] && <button type="button" className="gh-btn gh-btn-primary" onClick={next}>{T("次の問いへ", "Next question")} →</button>}</div></div>}
        </div>)}
      <h4 style={{ fontSize: 13.5, fontWeight: 800, color: C.gold, margin: "20px 0 4px" }}>{T("77の問いの進み具合", "Progress on the 77 questions")}</h4>
      <div style={{ fontSize: 12.5, color: C.muted, marginBottom: 8 }}>{T(`答えられた ${cnt[2]}・一部 ${cnt[1]}・まだ ${cnt[0]}・未挑戦 ${all.length - cnt[0] - cnt[1] - cnt[2]}`, `${cnt[2]} answered, ${cnt[1]} partly, ${cnt[0]} not yet, ${all.length - cnt[0] - cnt[1] - cnt[2]} untried`)}</div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(min(100%,300px),1fr))", gap: "0 22px" }}>{[...GTX_SEC, ...GTX_GOV].map((x) => (
        <div key={x.id} style={{ display: "grid", gridTemplateColumns: "2.4em minmax(0,1fr) auto", gap: 8, alignItems: "center", borderTop: `1px solid ${C.line}`, padding: "7px 0", fontSize: 12.5 }}>
          <span style={{ color: C.muted, fontWeight: 700 }}>{x.id}</span><span>{L(x.t)}</span>
          <span style={{ display: "flex", gap: 4 }}>{x.q.map((q, i) => { const k = `${x.id}-${i + 1}`, r = st[k] ? st[k].r : undefined; return <button key={k} type="button" title={L(q)} aria-label={`${k} ${L(q)}${r === undefined ? "" : `（${L(TQ_RATE[r])}）`}`} onClick={() => open(k)} style={{ width: 24, height: 24, borderRadius: 6, border: `1.5px solid ${id === k ? C.gold : r === undefined ? C.line : dot(r)}`, background: dot(r), color: r === undefined ? C.muted : C.bg, fontSize: 11.5, fontWeight: 800, cursor: "pointer", padding: 0, fontFamily: "inherit" }}>{i + 1}</button>; })}</span>
        </div>))}</div>
    </div>
  );
}
