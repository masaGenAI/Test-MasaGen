// ============ 書く演習（能力表で「まだ演習が無い」とした4か所を埋める） ============
// 価値と財務＝ビジネスケース／評価と運用＝評価セット／統制とリスク＝統制設計／指名される力＝見解（POV）・自分の事例。
// どれも「白紙から書く → 模範と比べる → ルーブリックで自己採点 → AI添削（任意）」。入力はこの端末に保存する（wdrill_*_v1）。
// 題材はすべて架空。実在の数字は使わない（POV の模範だけは AIスタックの台帳で確かめた数字を出典と時点つきで引く）。
// 原稿は data/wdrill/（JSON と この component.jsx）。部品は emit.py で作る。部品を手で直さない。

const WD_KINDS = [
  { id: "bc", cap: ["価値と財務", "Value and finance"], n: ["ビジネスケース", "Business case"], s: ["白紙から組み、前提を動かして守る", "Build it from a blank page and defend it as assumptions move"] },
  { id: "eval", cap: ["評価と運用", "Evaluation and operations"], n: ["評価セット", "Evaluation set"], s: ["作って、採点のぶれを測る", "Build one and measure how consistently it is scored"] },
  { id: "gov", cap: ["統制とリスク", "Governance and risk"], n: ["統制設計", "Controls design"], s: ["白紙から7項目で書く", "Write the seven parts from a blank page"] },
  { id: "pov", cap: ["指名される力", "Being asked for"], n: ["見解（POV）", "Point of view"], s: ["1枚で言い切り、反証条件まで書く", "Commit on one page, including what would prove it wrong"] },
  { id: "case", cap: ["指名される力", "Being asked for"], n: ["自分の導入事例", "Your own case study"], s: ["守秘を守って、動いた指標で書く", "Write it around the metric that moved, keeping confidences"] },
];

// 端末に保存する入力（キーごと）。読み込み前に書いた値で上書きしないよう、読み込み後にだけ保存する
function useWdStore(key, init) {
  const [v, setV] = useState(init);
  const ready = useRef(false);
  useEffect(() => {
    let live = true;
    ready.current = false;
    setV(init);
    (async () => {
      try { const r = await window.storage.get(key); if (live && r && r.value) setV(JSON.parse(r.value)); } catch (e) { /* 保存が使えない環境では入力だけ保つ */ }
      ready.current = true;
    })();
    return () => { live = false; };
  }, [key]);
  const save = (nv) => { setV(nv); try { window.storage.set(key, JSON.stringify(nv)); } catch (e) { /* 何もしない */ } };
  return [v, save];
}

const WD_TA = { width: "100%", minHeight: 96, background: C.surface2, border: `1px solid ${C.line}`, borderRadius: 9, padding: "10px 12px", color: C.text, fontSize: 13, lineHeight: 1.65, fontFamily: "inherit", resize: "vertical", boxSizing: "border-box" };
const WD_IN = { width: "100%", background: C.surface2, border: `1px solid ${C.line}`, borderRadius: 7, padding: "6px 8px", color: C.text, fontSize: 13, fontFamily: "inherit", boxSizing: "border-box" };

function WdField({ label, value, onChange, rows, ph }) {
  return (
    <div style={{ marginBottom: 10 }}>
      <div style={{ fontSize: 11.5, fontWeight: 800, color: C.teal, marginBottom: 4 }}>{label}</div>
      <textarea style={{ ...WD_TA, minHeight: rows ? rows * 24 : 96 }} value={value || ""} onChange={(e) => onChange(e.target.value)} placeholder={ph || ""} aria-label={label} />
    </div>
  );
}

function WdRubric({ items, state, onToggle, title }) {
  const lang = useLang(); const en = lang === "en";
  const n = Object.keys(state || {}).length;
  return (
    <div style={{ background: C.surface, border: `1px solid ${C.line}`, borderRadius: 12, padding: 14, marginBottom: 12 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
        <span style={{ fontSize: 11.5, fontWeight: 800, color: C.teal }}>{title || (en ? "SELF-SCORING RUBRIC" : "自己採点ルーブリック")}</span>
        <span style={{ fontSize: 12.5, color: n >= items.length - 1 ? "#72BA88" : C.muted, fontWeight: 700, fontVariantNumeric: "tabular-nums" }}>{n} / {items.length}</span>
      </div>
      {items.map((r, i) => (
        <div key={i} role="checkbox" aria-checked={!!(state || {})[i]} tabIndex={0} onClick={() => onToggle(i)} onKeyDown={(e) => { if (e.key === " " || e.key === "Enter") { e.preventDefault(); onToggle(i); } }}
          style={{ display: "flex", gap: 9, alignItems: "flex-start", padding: "5px 4px", cursor: "pointer", borderRadius: 6 }}>
          <span style={{ fontSize: 14, lineHeight: 1.3, color: (state || {})[i] ? "#16A34A" : "#94a3b8", flexShrink: 0 }}>{(state || {})[i] ? "☑" : "☐"}</span>
          <span style={{ fontSize: 12.5, color: (state || {})[i] ? C.text : C.muted, lineHeight: 1.6 }}>{r.c[en ? 1 : 0]}</span>
        </div>
      ))}
    </div>
  );
}

function WdModel({ secs, note }) {
  const lang = useLang(); const en = lang === "en";
  const [open, setOpen] = useState(false);
  return (
    <div style={{ marginBottom: 12 }}>
      <button className="gh-btn" onClick={() => setOpen(!open)} style={{ borderColor: C.gold, color: C.gold, fontWeight: 700 }}>
        {open ? (en ? "▲ Hide model answer" : "▲ 模範解答を隠す") : (en ? "▼ Model answer (write first)" : "▼ 模範解答（先に自分で書く）")}
      </button>
      {open ? (
        <Card style={{ borderColor: C.gold, marginTop: 8 }}>
          {secs.map(([h, body], i) => (
            <div key={i} style={{ marginBottom: 10 }}>
              <div style={{ fontSize: 11, fontWeight: 800, color: C.gold, marginBottom: 3 }}>{h}</div>
              {typeof body === "string" ? <div style={{ fontSize: 12.5, color: C.muted, lineHeight: 1.75, whiteSpace: "pre-wrap" }}>{body}</div> : body}
            </div>
          ))}
          <div style={{ fontSize: 11, color: C.dim, lineHeight: 1.6 }}>{note || (en ? "One strong line, not the only one. The rubric is the standard." : "唯一の正解ではなく、筋の良い一例。基準はルーブリック。")}</div>
        </Card>
      ) : null}
    </div>
  );
}

// AI添削：ルーブリックを唯一の基準に、厳しめに一次添削する（接続が無いときは貼り付け用の文面を出す）
function WdAI({ make, disabled }) {
  const lang = useLang(); const en = lang === "en";
  const [busy, setBusy] = useState(false);
  const [out, setOut] = useState("");
  const [err, setErr] = useState("");
  const run = async () => {
    setBusy(true); setErr(""); setOut("");
    try { const { sys, usr } = make(en); const g = await callClaude(sys, [{ role: "user", content: usr }]); setOut(g || ""); }
    catch (e) { setErr((en ? "Review failed: " : "添削に失敗: ") + ((e && e.message) || e)); }
    setBusy(false);
  };
  return (
    <div style={{ marginBottom: 12 }}>
      <button className="gh-btn" disabled={busy || disabled} onClick={run} style={{ borderColor: C.teal, color: C.teal, fontWeight: 700, opacity: busy || disabled ? 0.5 : 1 }}>
        {busy ? (en ? "Reviewing…" : "添削中…") : (en ? "🤖 AI review against the rubric" : "🤖 ルーブリックでAI添削")}
      </button>
      {err ? <div style={{ fontSize: 12, color: C.wineInk, marginTop: 6 }}>{err}</div> : null}
      {out ? (
        <Card style={{ borderColor: C.teal, marginTop: 8 }}>
          <div style={{ fontSize: 12.5, color: C.muted, lineHeight: 1.75, whiteSpace: "pre-wrap" }}>{out}</div>
          <div style={{ fontSize: 10.5, color: C.dim, marginTop: 8 }}>{en ? "AI feedback is a first pass. The rubric self-check remains the standard." : "AI添削は一次添削。最終の基準は自己採点ルーブリック。"}</div>
        </Card>
      ) : null}
    </div>
  );
}

const wdSys = (en, role) => en
  ? `You are ${role}, reviewing a junior consultant's written exercise. Grade strictly against the rubric. Output plain English text: 1) overall X/10 with a one-line verdict 2) each rubric item: met / partly / not met, with a one-line reason quoting the answer 3) the three most important fixes, concrete 4) one sentence the learner should rewrite, with your rewrite. Do not praise what is not in the answer.`
  : `あなたは${role}として、部下の書く演習を添削する。ルーブリックを唯一の基準に、厳しめに採点する。出力は日本語のプレーンテキスト：1) 総合 X/10 と一行の講評 2) ルーブリックの各項目：満たす／一部／満たさない と、答案から引いた一行の理由 3) 最も大事な直し3つ（具体的に）4) 書き直すべき一文と、あなたの書き直し例。答案に書いていないことを褒めない。`;
const wdRub = (en, rubric) => rubric.map((r, i) => `${i + 1}. ${r.c[en ? 1 : 0]}`).join("\n");
const wdBlank = (en, s) => (s && s.trim()) ? s : (en ? "(blank)" : "（未記入）");

// ---------- 1. ビジネスケース ----------
const WD_BC_FIELDS = [
  ["vol", ["月間件数", "Volume per month"], ["件/月", "/month"]],
  ["tNow", ["1件の時間（現在）", "Minutes per item now"], ["分", "min"]],
  ["tAfter", ["1件の時間（導入後）", "Minutes per item after"], ["分", "min"]],
  ["rate", ["人件費単価", "Labour cost"], ["円/時", "yen/h"]],
  ["realize", ["浮いた時間のうちお金になる割合", "Share of saved time that becomes money"], ["%", "%"]],
  ["adopt1", ["利用率 1年目", "Adoption year 1"], ["%", "%"]],
  ["adopt2", ["利用率 2年目", "Adoption year 2"], ["%", "%"]],
  ["adopt3", ["利用率 3年目", "Adoption year 3"], ["%", "%"]],
  ["rev", ["売上の上乗せ（粗利）・回避できる損失", "Added gross profit or avoided loss"], ["円/年", "yen/yr"]],
  ["build", ["初期費用", "Up-front cost"], ["円", "yen"]],
  ["runUnit", ["1件あたりの運用費", "Run cost per item"], ["円", "yen"]],
  ["runFixed", ["年間の固定運用費（評価の維持・運用人件費）", "Fixed run cost per year (evals, ops staff)"], ["円/年", "yen/yr"]],
  ["disc", ["割引率", "Discount rate"], ["%", "%"]],
];
function wdBcCalc(p) {
  const n = (k) => Number(p[k]) || 0;
  const years = [1, 2, 3].map((y) => {
    const items = n("vol") * 12 * n("adopt" + y) / 100;
    const hours = items * Math.max(0, n("tNow") - n("tAfter")) / 60;
    const cost = hours * n("rate") * n("realize") / 100;
    const ben = cost + n("rev");
    const run = items * n("runUnit") + n("runFixed");
    return { y, items, hours, cost, rev: n("rev"), ben, run, net: ben - run };
  });
  let cum = -n("build"), npv = -n("build"), pay = null;
  const r = n("disc") / 100;
  years.forEach((x) => {
    const before = cum; cum += x.net; x.cum = cum; npv += x.net / Math.pow(1 + r, x.y);
    if (pay == null && before < 0 && cum >= 0 && x.net > 0) pay = Math.round((x.y - 1) * 12 + (-before / x.net) * 12);
  });
  if (pay == null && n("build") <= 0 && years[0].net > 0) pay = 0;
  return { years, npv, pay };
}
const wdYen = (v) => { const a = Math.abs(v), sg = v < 0 ? "−" : ""; return a >= 1e8 ? `${sg}${(a / 1e8).toFixed(2)}億円` : `${sg}${Math.round(a / 1e4).toLocaleString()}万円`; };
const wdYenX = (v, en) => en ? `${v < 0 ? "−" : ""}¥${(Math.abs(v) / 1e6).toFixed(1)}M` : wdYen(v);
// 感度：前提を±30%動かしたときの3年NPV。結論（NPVの正負）が変わるものに印を付ける
function wdBcSens(p) {
  const base = wdBcCalc(p).npv;
  const keys = [["vol", ["件数", "volume"]], ["saved", ["1件で浮く時間", "minutes saved per item"]], ["rate", ["人件費単価", "labour cost"]], ["realize", ["お金になる割合", "share that becomes money"]], ["adopt", ["利用率（3年とも）", "adoption (all years)"]], ["rev", ["売上の上乗せ・回避できる損失", "added profit or avoided loss"]], ["build", ["初期費用", "up-front cost"]], ["runUnit", ["1件あたりの運用費", "run cost per item"]], ["runFixed", ["固定運用費", "fixed run cost"]]];
  const mv = (k, f) => {
    const q = { ...p };
    if (k === "saved") { const s = (Number(p.tNow) || 0) - (Number(p.tAfter) || 0); q.tAfter = (Number(p.tNow) || 0) - s * f; }
    else if (k === "adopt") { ["adopt1", "adopt2", "adopt3"].forEach((a) => { q[a] = Math.min(100, (Number(p[a]) || 0) * f); }); }
    else if (k === "realize") q.realize = Math.min(100, (Number(p.realize) || 0) * f);
    else q[k] = (Number(p[k]) || 0) * f;
    return wdBcCalc(q).npv;
  };
  return keys.map(([k, l]) => { const lo = mv(k, 0.7), hi = mv(k, 1.3); return { k, l, lo, hi, swing: Math.abs(hi - lo), flip: (lo < 0) !== (base < 0) || (hi < 0) !== (base < 0) }; })
    .filter((x) => x.swing > 0).sort((a, b) => b.swing - a.swing);
}

function WdCalc({ p, set, ro }) {
  const lang = useLang(); const en = lang === "en";
  const L = (x) => x[en ? 1 : 0];
  const res = wdBcCalc(p);
  const sens = wdBcSens(p);
  const maxSw = sens.length ? sens[0].swing : 1;
  const filled = WD_BC_FIELDS.every(([k]) => p[k] !== "" && p[k] != null);
  return (
    <div>
      {!ro ? (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,210px),1fr))", gap: 8, marginBottom: 10 }}>
          {WD_BC_FIELDS.map(([k, l, u]) => (
            <label key={k} style={{ fontSize: 11.5, color: C.muted, lineHeight: 1.4 }}>
              {L(l)}<span style={{ color: C.dim }}>（{L(u)}）</span>
              <input type="number" inputMode="decimal" style={{ ...WD_IN, marginTop: 3 }} value={p[k] == null ? "" : p[k]} onChange={(e) => set({ ...p, [k]: e.target.value === "" ? "" : Number(e.target.value) })} />
            </label>
          ))}
        </div>
      ) : null}
      {filled ? (
        <div>
          <div className="gh-figscroll" style={{ marginBottom: 8 }}>
            <table style={{ borderCollapse: "collapse", fontSize: 12, minWidth: 520, width: "100%" }}>
              <thead><tr>{[en ? "Year" : "年", en ? "Cost benefit" : "コストの効果", en ? "Added profit / avoided loss" : "上乗せ・損失回避", en ? "Run cost" : "運用費", en ? "Net" : "純額", en ? "Cumulative (after up-front)" : "累積（初期費用後）"].map((h) => <th key={h} style={{ textAlign: "right", padding: "5px 6px", color: C.dim, borderBottom: `1px solid ${C.line}`, fontWeight: 700 }}>{h}</th>)}</tr></thead>
              <tbody>{res.years.map((x) => (
                <tr key={x.y}>{[`${x.y}`, wdYenX(x.cost, en), wdYenX(x.rev, en), wdYenX(-x.run, en), wdYenX(x.net, en), wdYenX(x.cum, en)].map((v, i) => <td key={i} style={{ textAlign: "right", padding: "5px 6px", color: i === 5 && x.cum < 0 ? C.wineInk : C.text, fontVariantNumeric: "tabular-nums", borderBottom: `1px solid ${C.line}` }}>{v}</td>)}</tr>
              ))}</tbody>
            </table>
          </div>
          <div style={{ fontSize: 13, color: C.text, marginBottom: 10 }}>
            {en ? "3-year NPV " : "3年NPV "}<b style={{ color: res.npv >= 0 ? "#72BA88" : C.wineInk }}>{wdYenX(res.npv, en)}</b>
            <span style={{ color: C.dim }}>　{en ? "Payback: " : "回収："}{res.pay == null ? (en ? "not within 3 years" : "3年以内に回収できない") : (en ? `month ${res.pay}` : `${res.pay}か月目`)}</span>
          </div>
          <div style={{ fontSize: 11.5, fontWeight: 800, color: C.gold, marginBottom: 4 }}>{en ? "SENSITIVITY — each assumption moved ±30% (3-year NPV)" : "感度 — 前提を±30%動かしたときの3年NPV"}</div>
          {sens.map((s) => (
            <div key={s.k} style={{ display: "grid", gridTemplateColumns: "minmax(0,150px) minmax(0,1fr) minmax(0,170px)", gap: 8, alignItems: "center", fontSize: 11.5, marginBottom: 3 }}>
              <span style={{ color: s.flip ? C.wineInk : C.muted, fontWeight: s.flip ? 800 : 400 }}>{L(s.l)}{s.flip ? (en ? " ⚠ flips" : " ⚠結論が変わる") : ""}</span>
              <span style={{ display: "block", height: 8, background: C.surface2, borderRadius: 4, overflow: "hidden" }}><span style={{ display: "block", height: 8, width: `${Math.max(4, s.swing / maxSw * 100)}%`, background: s.flip ? C.wine : C.teal }} /></span>
              <span style={{ color: C.dim, fontVariantNumeric: "tabular-nums" }}>{wdYenX(Math.min(s.lo, s.hi), en)} 〜 {wdYenX(Math.max(s.lo, s.hi), en)}</span>
            </div>
          ))}
        </div>
      ) : <div style={{ fontSize: 12, color: C.dim }}>{en ? "Fill in every assumption to see the result. Put 0 where it does not apply." : "すべての前提を入れると結果が出る。当てはまらない欄は0を入れる。"}</div>}
    </div>
  );
}

function WdBusinessCase({ it, idx }) {
  const lang = useLang(); const en = lang === "en";
  const L = (x) => x[en ? 1 : 0];
  const blankP = Object.fromEntries(WD_BC_FIELDS.map(([k]) => [k, ""]));
  const [p, setP] = useWdStore(`wdrill_bc_calc_v1_${it.id}`, blankP);
  const [w, setW] = useWdStore(`wdrill_bc_text_v1_${it.id}`, {});
  const [rub, setRub] = useWdStore(`wdrill_bc_rub_v1_${it.id}`, {});
  const [hint, setHint] = useState(false);
  const up = (k) => (v) => setW({ ...w, [k]: v });
  const any = ["where", "assume", "sens", "kill", "cfo"].some((k) => (w[k] || "").trim());
  return (
    <div>
      <Card style={{ marginBottom: 12 }}>
        <div style={{ fontSize: 11.5, fontWeight: 800, color: C.gold, marginBottom: 5 }}>{en ? "THE SITUATION (fictional)" : "企業状況（架空）"}</div>
        <div style={{ fontSize: 13, color: C.text, lineHeight: 1.8 }}>{L(it.brief)}</div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,240px),1fr))", gap: 6, marginTop: 10 }}>
          {it.given.map((g, i) => <div key={i} style={{ fontSize: 12, color: C.muted, background: C.surface2, borderRadius: 7, padding: "5px 9px" }}><b style={{ color: C.text, fontWeight: 700 }}>{L(g.k)}</b>：{L(g.v)}</div>)}
        </div>
        <div style={{ fontSize: 12, color: C.wineInk, lineHeight: 1.65, marginTop: 10 }}>{en ? "Not given — you must set these yourself: " : "書かれていない前提（自分で置く）："}{it.missing.map((m) => L(m)).join(en ? "; " : "／")}</div>
        <button className="gh-btn" onClick={() => setHint(!hint)} style={{ marginTop: 8, fontSize: 11.5 }}>{hint ? (en ? "▲ Hide hints" : "▲ 観点を隠す") : (en ? "▼ Thinking hints" : "▼ 考える観点")}</button>
        {hint ? it.hints.map((h, i) => <div key={i} style={{ fontSize: 12, color: C.muted, lineHeight: 1.6, marginTop: 4 }}>・{L(h)}</div>) : null}
      </Card>
      <Card style={{ marginBottom: 12 }}>
        <div style={{ fontSize: 11.5, fontWeight: 800, color: C.teal, marginBottom: 8 }}>{en ? "1. BUILD THE NUMBERS — your assumptions (saved on this device)" : "1. 数字を組む — 自分の前提で（この端末に保存）"}</div>
        <WdCalc p={p} set={setP} />
      </Card>
      <WdField label={en ? "2. WHERE THE BENEFIT LANDS — whose P&L, which line, when, how much (separate hours saved from cost actually removed)" : "2. 効果が出る場所 — 誰のPLのどの科目に、いつ、いくら（浮いた時間と実際に減る費用を分ける）"} value={w.where} onChange={up("where")} />
      <WdField label={en ? "3. ASSUMPTIONS YOU SET AND WHY (answer each 'not given' item)" : "3. 置いた前提と理由（「書かれていない前提」に1つずつ答える）"} value={w.assume} onChange={up("assume")} />
      <WdField label={en ? "4. SENSITIVITY — which assumption flips the decision, and how you will check it before committing" : "4. 感度 — どの前提が外れると結論が変わるか、決める前にどう確かめるか"} value={w.sens} onChange={up("sens")} />
      <WdField label={en ? "5. STAGED INVESTMENT AND KILL CRITERIA — what you look at at each gate (PoC → pilot → rollout) and when you stop" : "5. 段階投資と撤退基準 — PoC→パイロット→展開の各ゲートで何を見て、どうなったら止めるか"} value={w.kill} onChange={up("kill")} />
      <div style={{ fontSize: 11.5, fontWeight: 800, color: C.teal, marginBottom: 4 }}>{en ? "6. THE CFO ASKS — answer each with a number" : "6. CFOの質問 — 数字で答える"}</div>
      <div style={{ fontSize: 12, color: C.muted, lineHeight: 1.7, marginBottom: 6 }}>{it.cfoQs.map((q, i) => <div key={i}>Q{i + 1}. {L(q)}</div>)}</div>
      <WdField label={en ? "Your answers (Q1–Q5)" : "答え（Q1〜Q5）"} value={w.cfo} onChange={up("cfo")} rows={6} ph="Q1: …" />
      <WdModel secs={[
        [en ? "WHERE THE BENEFIT LANDS" : "効果が出る場所", L(it.model.where)],
        [en ? "THE MODEL'S NUMBERS (same calculator)" : "模範の数字（同じ計算機）", <WdCalc p={it.model.inputs} set={() => {}} ro />],
        [en ? "ASSUMPTIONS" : "置いた前提", L(it.model.assume)],
        [en ? "SENSITIVITY" : "感度", L(it.model.sensitivity)],
        [en ? "STAGES AND KILL CRITERIA" : "段階投資と撤退基準", L(it.model.kill)],
        [en ? "ANSWERS TO THE CFO" : "CFOへの答え", it.model.cfoA.map((a, i) => `Q${i + 1}. ${L(a)}`).join("\n")],
      ]} />
      <WdRubric items={it.rubric} state={rub} onToggle={(i) => { const n = { ...rub }; if (n[i]) delete n[i]; else n[i] = true; setRub(n); }} />
      <WdAI disabled={!any} make={(en2) => {
        const calc = wdBcCalc(p);
        const usr = [
          (en2 ? "CASE:\n" : "ケース：\n") + L(it.brief) + "\n" + it.given.map((g) => `- ${L(g.k)}: ${L(g.v)}`).join("\n"),
          (en2 ? "LEARNER'S ASSUMPTIONS: " : "受講者の前提：") + JSON.stringify(p) + (en2 ? `\n3-year NPV: ${Math.round(calc.npv)} yen, payback month: ${calc.pay}` : `\n3年NPV：${Math.round(calc.npv)}円、回収：${calc.pay == null ? "3年以内に回収できない" : calc.pay + "か月目"}`),
          (en2 ? "WHERE IT LANDS:\n" : "効果が出る場所：\n") + wdBlank(en2, w.where),
          (en2 ? "ASSUMPTIONS:\n" : "置いた前提：\n") + wdBlank(en2, w.assume),
          (en2 ? "SENSITIVITY:\n" : "感度：\n") + wdBlank(en2, w.sens),
          (en2 ? "KILL CRITERIA:\n" : "撤退基準：\n") + wdBlank(en2, w.kill),
          (en2 ? "CFO QUESTIONS:\n" : "CFOの質問：\n") + it.cfoQs.map((q, i) => `Q${i + 1}. ${L(q)}`).join("\n") + "\n" + wdBlank(en2, w.cfo),
          (en2 ? "RUBRIC:\n" : "ルーブリック：\n") + wdRub(en2, it.rubric),
        ].join("\n\n");
        return { sys: wdSys(en2, en2 ? "a CFO who approves AI investments" : "AI投資を承認するCFO"), usr };
      }} />
    </div>
  );
}

// ---------- 2. 評価セット ----------
// 一致の度合い：完全一致率と、偶然の一致を除いた κ（3段階・重みなし）
function wdKappa(a, b) {
  const n = a.length; if (!n) return { agree: 0, kappa: 0 };
  let same = 0; const ca = [0, 0, 0], cb = [0, 0, 0];
  for (let i = 0; i < n; i++) { if (a[i] === b[i]) same++; ca[a[i]]++; cb[b[i]]++; }
  const po = same / n, pe = [0, 1, 2].reduce((s, k) => s + (ca[k] / n) * (cb[k] / n), 0);
  return { agree: po, kappa: pe >= 1 ? 1 : (po - pe) / (1 - pe) };
}
const WD_ORDER2 = [5, 2, 7, 0, 3, 6, 1, 4]; // 2回目は順番を変えて出す（前の点を見ないで付けるため）

function WdEvalSet({ it }) {
  const lang = useLang(); const en = lang === "en";
  const L = (x) => x[en ? 1 : 0];
  const [w, setW] = useWdStore(`wdrill_ev_text_v1_${it.id}`, {});
  const [rows, setRows] = useWdStore(`wdrill_ev_rows_v1_${it.id}`, []);
  const [sc, setSc] = useWdStore(`wdrill_ev_score_v1_${it.id}`, { r1: {}, r2: {}, ai: null, showKey: false });
  const [cost, setCost] = useWdStore(`wdrill_ev_cost_v1_${it.id}`, {});
  const [rub, setRub] = useWdStore(`wdrill_ev_rub_v1_${it.id}`, {});
  const [round, setRound] = useState(1);
  const [hint, setHint] = useState(false);
  const [aiBusy, setAiBusy] = useState(false);
  const [aiErr, setAiErr] = useState("");
  const up = (k) => (v) => setW({ ...w, [k]: v });
  const N = it.samples.length;
  const done1 = Object.keys(sc.r1 || {}).length === N, done2 = Object.keys(sc.r2 || {}).length === N;
  const arr = (o) => it.samples.map((_, i) => o[i]);
  const cats = [["typ", ["典型", "typical"]], ["edge", ["境界", "edge"]], ["adv", ["意地悪・攻撃", "adversarial"]]];
  const catN = (c) => rows.filter((r) => r.cat === c).length;
  const setScore = (r, i, v) => setSc({ ...sc, [r]: { ...(sc[r] || {}), [i]: v } });
  const order = round === 1 ? it.samples.map((_, i) => i) : WD_ORDER2.filter((i) => i < N);
  const aiRate = async () => {
    setAiBusy(true); setAiErr("");
    try {
      const sys = en ? "You are an evaluator. Score each system output 0, 1 or 2 strictly by the scoring rubric given. Reply with JSON only: {\"scores\":[…]} in the same order." : "あなたは評価担当。与えられた採点基準だけに従い、各出力を0・1・2点で採点する。JSONだけを返す：{\"scores\":[…]}（同じ順番）。";
      const usr = (en ? "SCORING RUBRIC:\n" : "採点基準：\n") + wdBlank(en, w.scoring) + "\n\n" + it.samples.map((s, i) => `#${i + 1}\n${en ? "Input" : "入力"}: ${L(s.in)}\n${en ? "Reference" : "根拠・正解の要素"}: ${L(s.ref)}\n${en ? "Output" : "出力"}: ${L(s.out)}`).join("\n\n");
      const raw = await callClaude(sys, [{ role: "user", content: usr }]);
      const j = extractJSON(raw);
      if (!Array.isArray(j.scores) || j.scores.length !== N) throw new Error(en ? "unexpected reply" : "返答の形が違う");
      setSc({ ...sc, ai: j.scores.map((x) => Math.max(0, Math.min(2, Math.round(Number(x) || 0)))) });
    } catch (e) { setAiErr((en ? "AI scoring failed: " : "AI採点に失敗: ") + ((e && e.message) || e)); }
    setAiBusy(false);
  };
  const cn = (k) => Number(cost[k]) || 0;
  const perReq = (cn("tin") * cn("pin") + cn("tout") * cn("pout")) / 1e6 * (cn("calls") || 1);
  const any = ["pass", "scoring", "ops"].some((k) => (w[k] || "").trim()) || rows.length;
  const pct = (x) => `${Math.round(x * 100)}%`;
  return (
    <div>
      <Card style={{ marginBottom: 12 }}>
        <div style={{ fontSize: 11.5, fontWeight: 800, color: C.gold, marginBottom: 5 }}>{en ? "THE AI FEATURE (fictional)" : "AI機能（架空）"}</div>
        <div style={{ fontSize: 13, color: C.text, lineHeight: 1.8 }}>{L(it.uc)}</div>
        <button className="gh-btn" onClick={() => setHint(!hint)} style={{ marginTop: 8, fontSize: 11.5 }}>{hint ? (en ? "▲ Hide hints" : "▲ 観点を隠す") : (en ? "▼ Thinking hints" : "▼ 考える観点")}</button>
        {hint ? it.hints.map((h, i) => <div key={i} style={{ fontSize: 12, color: C.muted, lineHeight: 1.6, marginTop: 4 }}>・{L(h)}</div>) : null}
      </Card>
      <WdField label={en ? "1. PASS CRITERIA IN NUMBERS — accuracy, ceiling on critical errors, citation rate, latency…" : "1. 合格の基準を数字で — 正答率・致命的な誤りの上限・引用の付与率・応答時間など"} value={w.pass} onChange={up("pass")} />
      <Card style={{ marginBottom: 12 }}>
        <div style={{ fontSize: 11.5, fontWeight: 800, color: C.teal, marginBottom: 4 }}>{en ? "2. BUILD THE EVALUATION SET — at least 10 here (20–50 in real work)" : "2. 評価セットを作る — ここでは10件以上（実務では20〜50件から）"}</div>
        <div style={{ fontSize: 12, color: C.muted, marginBottom: 8 }}>
          {en ? `${rows.length} items — ` : `${rows.length}件 — `}{cats.map(([c, l]) => `${L(l)} ${catN(c)}`).join(" ・ ")}
          {rows.length >= 10 && catN("adv") === 0 ? <span style={{ color: C.wineInk }}>{en ? " — no adversarial items yet" : " — 意地悪・攻撃の例がまだ無い"}</span> : null}
        </div>
        {rows.map((r, i) => (
          <div key={i} style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) minmax(0,1fr) 120px 34px", gap: 6, marginBottom: 6, alignItems: "start" }}>
            <textarea style={{ ...WD_TA, minHeight: 48 }} value={r.in} placeholder={en ? "Input" : "入力"} onChange={(e) => setRows(rows.map((x, j) => j === i ? { ...x, in: e.target.value } : x))} aria-label={en ? "Input" : "入力"} />
            <textarea style={{ ...WD_TA, minHeight: 48 }} value={r.exp} placeholder={en ? "What a pass must contain" : "合格に必要な要素"} onChange={(e) => setRows(rows.map((x, j) => j === i ? { ...x, exp: e.target.value } : x))} aria-label={en ? "Expected" : "合格に必要な要素"} />
            <select style={WD_IN} value={r.cat} onChange={(e) => setRows(rows.map((x, j) => j === i ? { ...x, cat: e.target.value } : x))} aria-label={en ? "Category" : "種類"}>{cats.map(([c, l]) => <option key={c} value={c}>{L(l)}</option>)}</select>
            <button className="gh-btn" onClick={() => setRows(rows.filter((_, j) => j !== i))} aria-label={en ? "Remove" : "削除"} style={{ padding: "4px 0" }}>×</button>
          </div>
        ))}
        <button className="gh-btn" onClick={() => setRows([...rows, { in: "", exp: "", cat: "typ" }])} style={{ fontSize: 12 }}>{en ? "+ Add an item" : "＋ 1件足す"}</button>
      </Card>
      <WdField label={en ? "3. SCORING RUBRIC — define 2 / 1 / 0 points and how to decide borderline cases" : "3. 採点基準 — 2点・1点・0点の定義と、迷ったときの決め方"} value={w.scoring} onChange={up("scoring")} rows={5} ph={en ? "2: … 1: … 0: … Borderline: …" : "2点：… 1点：… 0点：… 迷ったとき：…"} />
      <Card style={{ marginBottom: 12 }}>
        <div style={{ fontSize: 11.5, fontWeight: 800, color: C.teal, marginBottom: 4 }}>{en ? "4. SCORE EIGHT OUTPUTS TWICE — then check how consistent you were" : "4. 8件の出力を2回採点する — 採点のぶれを確かめる"}</div>
        <div style={{ fontSize: 12, color: C.muted, lineHeight: 1.65, marginBottom: 8 }}>{en ? "Score by your rubric in step 3. The second round shows the same outputs in another order without your first scores. Leave time between rounds if you can." : "手順3の自分の採点基準で付ける。2回目は同じ出力を別の順番で出し、1回目の点は見せない。できれば時間をあけて2回目を付ける。"}</div>
        <div style={{ display: "flex", gap: 6, marginBottom: 8 }}>
          <button className="gh-btn" onClick={() => setRound(1)} style={round === 1 ? { borderColor: C.teal, color: C.teal, fontWeight: 700 } : {}}>{en ? `Round 1 (${Object.keys(sc.r1 || {}).length}/${N})` : `1回目（${Object.keys(sc.r1 || {}).length}/${N}）`}</button>
          <button className="gh-btn" disabled={!done1} onClick={() => setRound(2)} style={{ ...(round === 2 ? { borderColor: C.teal, color: C.teal, fontWeight: 700 } : {}), opacity: done1 ? 1 : 0.5 }}>{en ? `Round 2 (${Object.keys(sc.r2 || {}).length}/${N})` : `2回目（${Object.keys(sc.r2 || {}).length}/${N}）`}</button>
        </div>
        {order.map((i, k) => { const s = it.samples[i]; const cur = (round === 1 ? sc.r1 : sc.r2) || {}; return (
          <div key={i} style={{ background: C.surface2, borderRadius: 9, padding: "9px 11px", marginBottom: 7 }}>
            <div style={{ fontSize: 11, color: C.dim, marginBottom: 3 }}>#{k + 1}</div>
            <div style={{ fontSize: 12.5, color: C.text, lineHeight: 1.65 }}><b>{en ? "Input: " : "入力："}</b>{L(s.in)}</div>
            <div style={{ fontSize: 12, color: C.muted, lineHeight: 1.65 }}><b>{en ? "Reference: " : "根拠・正解の要素："}</b>{L(s.ref)}</div>
            <div style={{ fontSize: 12.5, color: C.text, lineHeight: 1.65, marginTop: 3 }}><b>{en ? "Output: " : "出力："}</b>{L(s.out)}</div>
            <div style={{ display: "flex", gap: 6, marginTop: 6 }}>{[2, 1, 0].map((v) => (
              <button key={v} className="gh-btn" aria-pressed={cur[i] === v} onClick={() => setScore(round === 1 ? "r1" : "r2", i, v)} style={{ fontSize: 12, padding: "3px 12px", ...(cur[i] === v ? { borderColor: C.gold, background: C.gold, color: C.bg, fontWeight: 800 } : {}) }}>{v}{en ? " pt" : "点"}</button>
            ))}</div>
          </div>
        ); })}
        {done1 && done2 ? (() => { const k = wdKappa(arr(sc.r1), arr(sc.r2)); const diff = it.samples.map((_, i) => i).filter((i) => sc.r1[i] !== sc.r2[i]); return (
          <div style={{ fontSize: 12.5, color: C.text, lineHeight: 1.7, marginTop: 6 }}>
            {en ? "Your two rounds agree on " : "2回の採点の一致："}<b>{pct(k.agree)}</b>{en ? ", kappa " : "・κ "}<b>{k.kappa.toFixed(2)}</b>
            <span style={{ color: C.dim }}>{en ? " (above 0.8 is consistent; below 0.6 means the rubric needs sharper wording)" : "（0.8以上なら安定。0.6未満なら採点基準の言葉を詰める）"}</span>
            {diff.length ? <div style={{ color: C.wineInk }}>{en ? "Scored differently: " : "点が変わった出力："}{diff.map((i) => `#${i + 1}`).join(", ")}{en ? " — rewrite the rubric so these have one answer." : " — これらに答えが1つに決まるよう、採点基準を書き直す。"}</div> : null}
          </div>
        ); })() : null}
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 10 }}>
          <button className="gh-btn" disabled={aiBusy || !(w.scoring || "").trim() || !done1} onClick={aiRate} style={{ borderColor: C.teal, color: C.teal, opacity: aiBusy || !(w.scoring || "").trim() || !done1 ? 0.5 : 1 }}>{aiBusy ? (en ? "Scoring…" : "採点中…") : (en ? "🤖 Let AI score with your rubric (judge calibration)" : "🤖 自分の採点基準でAIにも採点させる（AI採点の校正）")}</button>
          <button className="gh-btn" disabled={!done1} onClick={() => setSc({ ...sc, showKey: !sc.showKey })} style={{ borderColor: C.gold, color: C.gold, opacity: done1 ? 1 : 0.5 }}>{sc.showKey ? (en ? "▲ Hide model scores" : "▲ 模範の点を隠す") : (en ? "▼ Compare with model scores" : "▼ 模範の点と比べる")}</button>
        </div>
        {aiErr ? <div style={{ fontSize: 12, color: C.wineInk, marginTop: 6 }}>{aiErr}</div> : null}
        {sc.ai && done1 ? (() => { const k = wdKappa(arr(sc.r1), sc.ai); return <div style={{ fontSize: 12.5, color: C.text, marginTop: 6 }}>{en ? "You vs AI (round 1): " : "自分（1回目）とAIの一致："}<b>{pct(k.agree)}</b>{en ? ", kappa " : "・κ "}<b>{k.kappa.toFixed(2)}</b><span style={{ color: C.dim }}>{en ? " — disagreements show where the rubric is not yet machine-readable." : " — 食い違う出力は、採点基準がまだAIに伝わらない箇所。"}</span></div>; })() : null}
        {sc.showKey && done1 ? (
          <div style={{ marginTop: 8 }}>
            {(() => { const k = wdKappa(arr(sc.r1), it.samples.map((s) => s.key)); return <div style={{ fontSize: 12.5, color: C.text, marginBottom: 4 }}>{en ? "You (round 1) vs model: " : "自分（1回目）と模範の一致："}<b>{pct(k.agree)}</b></div>; })()}
            {it.samples.map((s, i) => <div key={i} style={{ fontSize: 12, color: sc.r1[i] === s.key ? C.muted : C.wineInk, lineHeight: 1.6 }}>#{i + 1} {en ? "model" : "模範"} {s.key}{en ? " pt" : "点"} / {en ? "you" : "自分"} {sc.r1[i]} — {L(s.why)}</div>)}
          </div>
        ) : null}
      </Card>
      <Card style={{ marginBottom: 12 }}>
        <div style={{ fontSize: 11.5, fontWeight: 800, color: C.teal, marginBottom: 4 }}>{en ? "5. COST AND LATENCY PER REQUEST" : "5. 1件あたりの費用と応答時間"}</div>
        <div style={{ fontSize: 11.5, color: C.dim, marginBottom: 8 }}>{en ? "Enter prices from the provider's current price list — none are filled in here because they change." : "単価は提供元の最新の価格表で確かめて入れる（変わるので、ここには入れていない）。"}</div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,190px),1fr))", gap: 8 }}>
          {[["tin", ["入力トークン/回", "Input tokens per call"]], ["tout", ["出力トークン/回", "Output tokens per call"]], ["pin", ["入力単価（円/100万トークン）", "Input price (yen per 1M tokens)"]], ["pout", ["出力単価（円/100万トークン）", "Output price (yen per 1M tokens)"]], ["calls", ["1件あたりの呼び出し回数", "Calls per request"]], ["sec", ["1回の応答時間（秒）", "Seconds per call"]], ["mon", ["月間件数", "Requests per month"]]].map(([k, l]) => (
            <label key={k} style={{ fontSize: 11.5, color: C.muted }}>{L(l)}<input type="number" inputMode="decimal" style={{ ...WD_IN, marginTop: 3 }} value={cost[k] == null ? "" : cost[k]} onChange={(e) => setCost({ ...cost, [k]: e.target.value === "" ? "" : Number(e.target.value) })} /></label>
          ))}
        </div>
        {cn("pin") || cn("pout") ? <div style={{ fontSize: 12.5, color: C.text, marginTop: 8 }}>{en ? "Per request " : "1件あたり "}<b>{perReq.toFixed(2)}{en ? " yen" : "円"}</b>{en ? " · per month " : "・月 "}<b>{Math.round(perReq * cn("mon")).toLocaleString()}{en ? " yen" : "円"}</b>{en ? " · latency about " : "・応答時間 約"}<b>{(cn("sec") * (cn("calls") || 1)).toFixed(1)}{en ? " s" : "秒"}</b><span style={{ color: C.dim }}>{en ? " (calls in series; add evaluation and retries to the monthly figure)" : "（呼び出しを順に行う場合。月の費用には評価の実行と再試行も足す）"}</span></div> : null}
      </Card>
      <WdField label={en ? "6. WHAT YOU HAND TO OPERATIONS — how failures are collected, added to the set, and what is checked before each release" : "6. 運用に渡すもの — 本番の失敗の集め方、評価セットへの足し方、リリース前に確かめること"} value={w.ops} onChange={up("ops")} />
      <WdModel secs={[
        [en ? "PASS CRITERIA" : "合格の基準", L(it.model.pass)], [en ? "BUILDING THE SET" : "評価セットの作り方", L(it.model.set)],
        [en ? "SCORING" : "採点基準", L(it.model.scoring)], [en ? "COST AND LATENCY" : "費用と応答時間", L(it.model.cost)], [en ? "HAND-OVER TO OPERATIONS" : "運用に渡すもの", L(it.model.ops)],
      ]} />
      <WdRubric items={it.rubric} state={rub} onToggle={(i) => { const n = { ...rub }; if (n[i]) delete n[i]; else n[i] = true; setRub(n); }} />
      <WdAI disabled={!any} make={(en2) => {
        const k12 = done1 && done2 ? wdKappa(arr(sc.r1), arr(sc.r2)) : null;
        const usr = [
          (en2 ? "AI FEATURE:\n" : "AI機能：\n") + L(it.uc),
          (en2 ? "PASS CRITERIA:\n" : "合格の基準：\n") + wdBlank(en2, w.pass),
          (en2 ? "EVALUATION SET:\n" : "評価セット：\n") + (rows.length ? rows.map((r, i) => `${i + 1}. [${r.cat}] ${r.in} → ${r.exp}`).join("\n") : wdBlank(en2, "")),
          (en2 ? "SCORING RUBRIC:\n" : "採点基準：\n") + wdBlank(en2, w.scoring),
          k12 ? (en2 ? `SCORING CONSISTENCY: agreement ${pct(k12.agree)}, kappa ${k12.kappa.toFixed(2)}` : `採点のぶれ：一致 ${pct(k12.agree)}・κ ${k12.kappa.toFixed(2)}`) : "",
          (en2 ? "HAND-OVER:\n" : "運用に渡すもの：\n") + wdBlank(en2, w.ops),
          (en2 ? "RUBRIC:\n" : "ルーブリック：\n") + wdRub(en2, it.rubric),
        ].filter(Boolean).join("\n\n");
        return { sys: wdSys(en2, en2 ? "an AI engineering lead who owns evaluation" : "評価を預かるAIエンジニアリングの責任者"), usr };
      }} />
    </div>
  );
}

// ---------- 3. 統制設計 ----------
const WD_GOV_SECS = [
  ["data", ["① データの分類と流れ — 何が・どこへ・誰の管理下で（最高の機密区分と、その経路に流してよい根拠）", "① Data classes and flows — what goes where, under whose control (highest class, and why it may travel this route)"]],
  ["rules", ["② 当てはまるルールの棚卸し — 法令・契約・社内規程（断定せず、確かめる先も書く）", "② Rules that may apply — law, contracts, internal policy (say where you will confirm them)"]],
  ["tier", ["③ リスクの大きさと根拠 — どの区分に置き、統制の強さをどう決めるか", "③ Size of the risk and why — which tier, and how strong the controls should be"]],
  ["human", ["④ 人の関与 — どこで誰が何を承認・確認するか", "④ Human involvement — who approves or checks what, and where"]],
  ["stop", ["⑤ 止める条件 — 停止の基準と止め方（誰が、何秒で）", "⑤ Stop conditions — when to stop and how (who, how fast)"]],
  ["log", ["⑥ 記録と説明責任 — 何を残し、誰が事後に説明できるか", "⑥ Records and accountability — what is kept and who can explain it afterwards"]],
  ["ops", ["⑦ 現場で回る運用 — 守れるルールにし、守られていないことを検知する（再審査の時期も）", "⑦ Running it on the ground — rules people can follow, detecting when they do not, and when to re-review"]],
];
function WdGov({ it }) {
  const lang = useLang(); const en = lang === "en";
  const L = (x) => x[en ? 1 : 0];
  const [w, setW] = useWdStore(`wdrill_gv_text_v1_${it.id}`, {});
  const [rub, setRub] = useWdStore(`wdrill_gv_rub_v1_${it.id}`, {});
  const [hint, setHint] = useState(false);
  const any = WD_GOV_SECS.some(([k]) => (w[k] || "").trim());
  return (
    <div>
      <Card style={{ marginBottom: 12 }}>
        <div style={{ fontSize: 11.5, fontWeight: 800, color: C.gold, marginBottom: 5 }}>{en ? "THE ENGAGEMENT (fictional)" : "案件の状況（架空）"}</div>
        <div style={{ fontSize: 13, color: C.text, lineHeight: 1.8 }}>{L(it.brief)}</div>
        <button className="gh-btn" onClick={() => setHint(!hint)} style={{ marginTop: 8, fontSize: 11.5 }}>{hint ? (en ? "▲ Hide hints" : "▲ 観点を隠す") : (en ? "▼ Thinking hints" : "▼ 考える観点")}</button>
        {hint ? it.hints.map((h, i) => <div key={i} style={{ fontSize: 12, color: C.muted, lineHeight: 1.6, marginTop: 4 }}>・{L(h)}</div>) : null}
      </Card>
      <div style={{ fontSize: 12, color: C.muted, lineHeight: 1.65, marginBottom: 8 }}>{en ? "Write all seven before opening the model answer. For rules, do not assert specific legal duties — name what may apply and confirm it in the Governance Dojo regulation map." : "7項目を書いてから模範解答を開く。ルールは特定の法的義務を断定せず、当たりうるものを挙げて、ガバナンス道場の規制マップで確かめる。"}</div>
      {WD_GOV_SECS.map(([k, l]) => <WdField key={k} label={L(l)} value={w[k]} onChange={(v) => setW({ ...w, [k]: v })} rows={4} />)}
      <WdModel secs={WD_GOV_SECS.map(([k, l]) => [L(l).split(" — ")[0], L(it.model[k])])} />
      <WdRubric items={it.rubric} state={rub} onToggle={(i) => { const n = { ...rub }; if (n[i]) delete n[i]; else n[i] = true; setRub(n); }} />
      <WdAI disabled={!any} make={(en2) => ({
        sys: wdSys(en2, en2 ? "a head of AI governance who must let the business move fast and safely" : "事業を安全に速く走らせる責任を持つAIガバナンスの責任者"),
        usr: [(en2 ? "ENGAGEMENT:\n" : "案件：\n") + L(it.brief), ...WD_GOV_SECS.map(([k, l]) => L(l).split(" — ")[0] + "\n" + wdBlank(en2, w[k])), (en2 ? "RUBRIC:\n" : "ルーブリック：\n") + wdRub(en2, it.rubric)].join("\n\n"),
      })} />
    </div>
  );
}

// ---------- 4. 見解（POV） ----------
const WD_POV_SECS = [
  ["common", ["① 通説 — いま多くの人がどう考えているか（1〜2文）", "① The received view — what most people think now (1–2 sentences)"]],
  ["claim", ["② 自分の見解 — 通説のどこが違うか、一文で言い切る", "② Your view — where the received view is wrong, in one sentence"]],
  ["grounds", ["③ 根拠3つ — 各根拠に出典と時点（例：（NVIDIA、2026年2月））。事実と推計を書き分ける", "③ Three grounds — each with source and date, e.g. (NVIDIA, Feb 2026); separate facts from estimates"]],
  ["ask", ["④ 経営への問い — 答えが出れば意思決定が変わる問い", "④ The question for management — one whose answer changes a decision"]],
  ["first", ["⑤ 最初の一歩 — 来週できること", "⑤ The first step — something that can start next week"]],
  ["falsify", ["⑥ 反証条件 — この見解が外れたと認める条件（数字と時期で）", "⑥ What would prove it wrong — in numbers and dates"]],
];
function WdPov({ it }) {
  const lang = useLang(); const en = lang === "en";
  const L = (x) => x[en ? 1 : 0];
  const { setJump } = useJump();
  const [w, setW] = useWdStore(`wdrill_pov_text_v1_${it.id}`, {});
  const [rub, setRub] = useWdStore(`wdrill_pov_rub_v1_${it.id}`, {});
  const all = WD_POV_SECS.map(([k]) => w[k] || "").join("");
  const nSrc = (w.grounds || "").match(/[（(][^（）()]*20[0-9]{2}[^（）()]*[）)]/g) || [];
  const any = all.trim().length > 0;
  return (
    <div>
      <Card style={{ marginBottom: 12 }}>
        <div style={{ fontSize: 11.5, fontWeight: 800, color: C.gold, marginBottom: 5 }}>{en ? "THE QUESTION" : "問い"}</div>
        <div style={{ fontSize: 14, color: C.text, lineHeight: 1.7, fontWeight: 700 }}>{L(it.q)}</div>
        <div style={{ fontSize: 12, color: C.muted, lineHeight: 1.65, marginTop: 6 }}>{L(it.where)}</div>
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginTop: 8 }}>
          {it.tabs.map((tb) => <button key={tb} className="gh-btn" onClick={() => setJump({ tab: tb })} style={{ fontSize: 11.5 }}>{en ? "Material: " : "材料："}{t(lang, "tab_" + tb)} →</button>)}
        </div>
      </Card>
      {WD_POV_SECS.map(([k, l]) => <WdField key={k} label={L(l)} value={w[k]} onChange={(v) => setW({ ...w, [k]: v })} rows={k === "grounds" ? 6 : 3} />)}
      <div style={{ fontSize: 12, color: C.muted, lineHeight: 1.7, marginBottom: 10 }}>
        {en ? "Length " : "長さ "}<b style={{ color: all.length > 1200 ? C.wineInk : C.text }}>{all.length}</b>{en ? " / 1,200 characters (one page)" : " / 1,200字（1枚）"}
        {en ? " · sources with a year in the grounds " : "・根拠に付いた出典と年 "}<b style={{ color: nSrc.length >= 3 ? "#72BA88" : C.wineInk }}>{nSrc.length}</b>{en ? " / 3" : " / 3"}
        {!(w.falsify || "").trim() && any ? <span style={{ color: C.wineInk }}>{en ? " · no condition that would prove it wrong" : "・反証条件が無い"}</span> : null}
      </div>
      <WdModel secs={it.model ? WD_POV_SECS.map(([k, l]) => [L(l).split(" — ")[0], L(it.model[k])]) : [[en ? "MODEL" : "模範", en ? "This question has no model answer. Read the model under 'Which layer makes the money?' for the shape, and use the rubric." : "この問いには模範を付けていない。形は「どの層が儲かるか」の模範を見て、基準はルーブリックで確かめる。"]]} note={en ? "Figures in the model come from the AI Stack source ledger (checked Dec 2026). One strong line, not the only one." : "模範の数字は AIスタックの出典台帳で確かめたもの（2026年12月）。唯一の正解ではなく、筋の良い一例。"} />
      <WdRubric items={WD_POV_RUBRIC} state={rub} onToggle={(i) => { const n = { ...rub }; if (n[i]) delete n[i]; else n[i] = true; setRub(n); }} />
      <WdAI disabled={!any} make={(en2) => ({
        sys: wdSys(en2, en2 ? "a partner who decides which points of view the firm publishes" : "どの見解を外に出すかを決めるパートナー"),
        usr: [(en2 ? "QUESTION:\n" : "問い：\n") + L(it.q), ...WD_POV_SECS.map(([k, l]) => L(l).split(" — ")[0] + "\n" + wdBlank(en2, w[k])), (en2 ? "Also flag any figure without a source and date, and any claim stated as fact that is an estimate." : "出典と時点の無い数字、推計なのに事実として書いた箇所も指摘する。"), (en2 ? "RUBRIC:\n" : "ルーブリック：\n") + wdRub(en2, WD_POV_RUBRIC)].join("\n\n"),
      })} />
    </div>
  );
}

// ---------- 5. 自分の導入事例 ----------
const WD_CASE_SECS = [
  ["head", ["① 見出し — 誰の・何が・どれだけ変わったかを1行で", "① Headline — whose what changed by how much, in one line"]],
  ["ctx", ["② 顧客と状況 — 業種と規模で抽象化（社名・人名・固有の金額は書かない）", "② Client and context — abstracted to industry and size (no names or exact amounts)"]],
  ["before", ["③ 課題とBefore — 数字と、その測り方", "③ The problem and the Before — numbers and how they were measured"]],
  ["action", ["④ 打ち手と自分の役割 — 何を決め、何をしたか（チームの成果と自分の貢献を分ける）", "④ What was done and your role — what you decided and did (separate the team's result from your part)"]],
  ["after", ["⑤ 結果 — Before→After、期間、測り方、因果の限界（ほかの要因）", "⑤ Result — Before → After, period, method, limits of attribution"]],
  ["learn", ["⑥ 効かなかったことと学び — 次にやり方を変える点", "⑥ What did not work and what you learned — what you would change"]],
  ["line", ["⑦ この事例で言える自分の一文 — 「誰のどんな課題なら自分か」につなぐ", "⑦ The one sentence this case lets you say — tie it to whose problem you are the person for"]],
];
// 守秘の自動点検：社名・人名・連絡先・細かい金額や日付らしき表記を拾う（拾えないものもあるので、最後は自分で読む）
const WD_CASE_FLAGS = [
  [/(株式会社|㈱|有限会社|合同会社|ホールディングス|Inc\.|Corp\.|Co\.,? Ltd)/, ["会社の正式名らしき表記", "what looks like a company name"]],
  [/[一-龥ァ-ヶ]{1,6}(様|さん|氏|部長|課長|社長)/, ["人名・役職つきの呼び方らしき表記", "what looks like a person's name or title"]],
  [/[\w.+-]+@[\w-]+\.[\w.]+|https?:\/\//, ["メールアドレス・URL", "an email address or URL"]],
  [/[0-9０-９]{1,3}([,，][0-9０-９]{3}){2,}円|[0-9]{7,}円/, ["一の位まで書いた金額（幅や比率にする）", "an exact amount (use a range or ratio)"]],
  [/20[0-9]{2}年[0-9]{1,2}月[0-9]{1,2}日/, ["日付まで特定できる表記", "an exact date"]],
];
function WdCase({ slot }) {
  const lang = useLang(); const en = lang === "en";
  const L = (x) => x[en ? 1 : 0];
  const [w, setW] = useWdStore(`wdrill_case_text_v1_${slot}`, {});
  const [rub, setRub] = useWdStore(`wdrill_case_rub_v1_${slot}`, {});
  const [conf, setConf] = useWdStore(`wdrill_case_conf_v1_${slot}`, {});
  const all = WD_CASE_SECS.map(([k]) => w[k] || "").join("\n");
  const flags = WD_CASE_FLAGS.filter(([re]) => re.test(all));
  const any = all.trim().length > 0;
  return (
    <div>
      <div style={{ fontSize: 12, color: C.muted, lineHeight: 1.7, marginBottom: 10 }}>{en ? "Write up one of your own adoptions. The goal is a case a client would want to hear, told around the metric that moved, without breaking any confidence. Two cases is the Q4 target on the roadmap." : "自分の導入経験を1本の事例にする。守秘を破らずに、動いた指標を軸に、顧客が聞きたくなる形にする。ロードマップのQ4の目標は2本。"}</div>
      {WD_CASE_SECS.map(([k, l]) => <WdField key={k} label={L(l)} value={w[k]} onChange={(v) => setW({ ...w, [k]: v })} rows={k === "head" || k === "line" ? 2 : 4} />)}
      <Card style={{ marginBottom: 12, borderColor: flags.length ? C.wine : C.line }}>
        <div style={{ fontSize: 11.5, fontWeight: 800, color: flags.length ? C.wineInk : C.teal, marginBottom: 6 }}>{en ? "CONFIDENTIALITY CHECK" : "守秘の点検"}</div>
        {any ? (flags.length ? flags.map(([, l], i) => <div key={i} style={{ fontSize: 12, color: C.wineInk, lineHeight: 1.6 }}>⚠ {L(l)}{en ? " — rewrite it" : " — 書き換える"}</div>)
          : <div style={{ fontSize: 12, color: C.muted }}>{en ? "No obvious names, contacts, exact amounts or dates found. The scan cannot catch everything — read it once as the client would." : "社名・人名・連絡先・細かい金額や日付らしき表記は見つからない。機械では拾えないものもあるので、顧客の立場で一度読む。"}</div>) : null}
        {[["ok", ["公開の範囲を、顧客との契約（守秘義務）と自社の規程で確かめた", "I checked what may be published against the client contract (NDA) and our own policy"]], ["id", ["業種・規模・地域の組み合わせから顧客が特定されない", "The mix of industry, size and region does not identify the client"]], ["num", ["数字は幅か比率にし、元の値が逆算できない", "Figures are ranges or ratios and the originals cannot be worked back"]]].map(([k, l]) => (
          <div key={k} role="checkbox" aria-checked={!!conf[k]} tabIndex={0} onClick={() => setConf({ ...conf, [k]: !conf[k] })} onKeyDown={(e) => { if (e.key === " " || e.key === "Enter") { e.preventDefault(); setConf({ ...conf, [k]: !conf[k] }); } }} style={{ display: "flex", gap: 8, cursor: "pointer", marginTop: 5 }}>
            <span style={{ color: conf[k] ? "#16A34A" : "#94a3b8" }}>{conf[k] ? "☑" : "☐"}</span><span style={{ fontSize: 12, color: conf[k] ? C.text : C.muted, lineHeight: 1.6 }}>{L(l)}</span>
          </div>
        ))}
      </Card>
      <WdModel secs={WD_CASE_SECS.map(([k, l]) => [L(l).split(" — ")[0], L(WD_CASE_MODEL[k])])} note={en ? "A fictional example to show the shape. Your own figures replace it." : "形を示すための架空の例。数字は自分の経験に置き換える。"} />
      <WdRubric items={WD_CASE_RUBRIC} state={rub} onToggle={(i) => { const n = { ...rub }; if (n[i]) delete n[i]; else n[i] = true; setRub(n); }} />
      <WdAI disabled={!any} make={(en2) => ({
        sys: wdSys(en2, en2 ? "a marketing lead who turns consultants' cases into published references" : "コンサルタントの事例を公開できる形に整えるマーケティングの責任者"),
        usr: [...WD_CASE_SECS.map(([k, l]) => L(l).split(" — ")[0] + "\n" + wdBlank(en2, w[k])), (en2 ? "Also list anything that could identify the client or breach confidentiality." : "顧客が特定されうる表記や、守秘を破りうる箇所も挙げる。"), (en2 ? "RUBRIC:\n" : "ルーブリック：\n") + wdRub(en2, WD_CASE_RUBRIC)].join("\n\n"),
      })} />
    </div>
  );
}

// ---------- タブ本体 ----------
function TabWDrill() {
  const lang = useLang(); const en = lang === "en";
  const L = (x) => x[en ? 1 : 0];
  const { jump } = useJump();
  const [kind, setKind] = useState("bc");
  const [pick, setPick] = useState(0);
  useEffect(() => { if (jump && jump.tab === "wdrill" && jump.wdrill) { setKind(jump.wdrill); setPick(0); } }, [jump && jump.nonce]);
  const lists = { bc: WD_BC, eval: WD_EVAL, gov: WD_GOV, pov: WD_POV };
  const list = lists[kind];
  const cur = list ? list[Math.min(pick, list.length - 1)] : null;
  const k = WD_KINDS.find((x) => x.id === kind);
  return (
    <div>
      <SectionTitle jp="書く演習 — 白紙から書いて守る" en="Writing Drills — Write It From Blank and Defend It" />
      <div style={{ fontSize: 12.5, color: C.muted, lineHeight: 1.75, marginBottom: 12 }}>
        {en ? "Five drills for the abilities that had no place to practise: a business case you defend as assumptions move, an evaluation set whose scoring you test for consistency, controls designed from a blank page, a one-page point of view, and your own case study. Write first, then open the model, score yourself on the rubric, and ask for an AI review if you like. Everything you type stays on this device."
          : "能力表で「まだ演習が無い」としていた力の練習場。前提を動かして守るビジネスケース、採点のぶれまで測る評価セット、白紙からの統制設計、1枚の見解（POV）、自分の導入事例、の5つ。先に書いてから模範を開き、ルーブリックで自己採点し、必要ならAIに添削させる。入力はこの端末に保存する。"}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,180px),1fr))", gap: 8, marginBottom: 14 }}>
        {WD_KINDS.map((x) => (
          <button key={x.id} className="gh-btn" aria-pressed={kind === x.id} onClick={() => { setKind(x.id); setPick(0); }}
            style={{ textAlign: "left", padding: "8px 11px", lineHeight: 1.5, ...(kind === x.id ? { borderColor: C.teal, background: C.surface2 } : {}) }}>
            <div style={{ fontSize: 10.5, color: C.gold, fontWeight: 800 }}>{L(x.cap)}</div>
            <div style={{ fontSize: 13, color: C.text, fontWeight: 800 }}>{L(x.n)}</div>
            <div style={{ fontSize: 11, color: C.dim }}>{L(x.s)}</div>
          </button>
        ))}
      </div>
      {list ? (
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 12 }}>
          {list.map((x, i) => (
            <button key={x.id} className="gh-btn" aria-pressed={pick === i} onClick={() => setPick(i)} style={{ fontSize: 12, ...(pick === i ? { borderColor: C.gold, color: C.gold, fontWeight: 700 } : {}) }}>
              {i + 1}. {L(x.t || x.q).length > 34 ? L(x.t || x.q).slice(0, 33) + "…" : L(x.t || x.q)}
            </button>
          ))}
        </div>
      ) : (
        <div style={{ display: "flex", gap: 6, marginBottom: 12 }}>
          {[0, 1].map((i) => <button key={i} className="gh-btn" aria-pressed={pick === i} onClick={() => setPick(i)} style={{ fontSize: 12, ...(pick === i ? { borderColor: C.gold, color: C.gold, fontWeight: 700 } : {}) }}>{en ? `Case ${i + 1}` : `事例${i + 1}`}</button>)}
        </div>
      )}
      {cur && cur.t ? <div className="gh-display" style={{ fontSize: 15, fontWeight: 800, marginBottom: 10 }}>{cur.ind ? <span style={{ fontSize: 11, color: C.teal, marginRight: 8 }}>{L(cur.ind)}</span> : null}{L(cur.t)}</div> : null}
      {kind === "bc" && cur ? <WdBusinessCase key={cur.id} it={cur} /> : null}
      {kind === "eval" && cur ? <WdEvalSet key={cur.id} it={cur} /> : null}
      {kind === "gov" && cur ? <WdGov key={cur.id} it={cur} /> : null}
      {kind === "pov" && cur ? <WdPov key={cur.id} it={cur} /> : null}
      {kind === "case" ? <WdCase key={"case" + pick} slot={pick + 1} /> : null}
      <div style={{ fontSize: 11, color: C.dim, marginTop: 8 }}>{k ? (en ? `Trains: ${L(k.cap)}` : `鍛える能力：${L(k.cap)}`) : null}</div>
    </div>
  );
}
