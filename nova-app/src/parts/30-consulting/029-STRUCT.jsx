// @@nova-part 30-consulting/029-STRUCT.jsx
// ============ 構造化・言語化ドリル（鍛える › 構造化ドリル） ============
// 原稿は data/consulting/struct/drills.json。python3 data/consulting/struct/build.py が検査して src/data/struct-drills.json を書く（JSON を手で直さない）。
// 技法は YouTube「コンサルTV」の動画タイトルに表れる型から抜き出したもの。動画の中身は使っていない。お題と模範解答はすべてオリジナル。
const SD_KEY = "cons_struct_v1";
const SD_TAG_COL = { "構造化": C.blue, "言語化": C.crimson, "抽象と具体": C.teal };
function StructDrillTab({ lang }) {
  const en = lang === "en";
  const D = STRUCT_DRILLS;
  const [tag, setTag] = useState("");
  const [cur, setCur] = useState(null);   // 選んだドリルの id
  const [ti, setTi] = useState(0);        // お題の番号
  const [open, setOpen] = useState({});   // {hint, ans, ex}
  const [st, setSt] = useState({ ans: {}, ok: {} }); // ans: "id:i" -> 自分の答え, ok: "id:i" -> 1 できた / 0 もう一度
  const __opBack = useLocalHistory([[cur, setCur], [ti, setTi]]);
  useRegisterBack(__opBack.back, __opBack.canBack);
  useEffect(() => { (async () => { try { const r = await window.storage.get(SD_KEY); if (r && r.value) { const v = JSON.parse(r.value); setSt({ ans: v.ans || {}, ok: v.ok || {} }); } } catch (e) {} })(); }, []);
  const save = (nx) => { setSt(nx); try { window.storage.set(SD_KEY, JSON.stringify(nx)); } catch (e) {} };
  const doneN = (d) => d.tasks.filter((_, i) => st.ok[d.id + ":" + i] === 1).length;
  const allDone = D.drills.reduce((s, d) => s + doneN(d), 0), allN = D.drills.reduce((s, d) => s + d.tasks.length, 0);
  const tagChip = (t) => <span style={{ fontSize: 11, fontWeight: 800, color: "#fff", background: SD_TAG_COL[t] || C.sub, borderRadius: 99, padding: "2px 9px" }}>{t}</span>;
  const box = { background: "#fff", border: `1px solid ${C.line}`, borderRadius: 14, padding: "16px 18px" };
  const lab = { fontSize: 11.5, fontWeight: 800, letterSpacing: ".06em", color: C.sub, margin: "0 0 6px" };
  const btn = (on) => ({ border: `1px solid ${on ? C.ink : C.line}`, background: on ? C.ink : "#fff", color: on ? "#fff" : C.txt, borderRadius: 99, padding: "6px 14px", fontSize: 13, fontWeight: 700, cursor: "pointer", fontFamily: sans });
  const pre = (s) => <div style={{ whiteSpace: "pre-wrap", lineHeight: 1.85, fontSize: 14 }}>{s}</div>;
  const d = cur ? D.drills.find((x) => x.id === cur) : null;

  if (!d) {
    const list = D.drills.filter((x) => !tag || x.tag === tag);
    return (
      <div>
        <CcStyle />
        <div style={{ background: `linear-gradient(135deg, ${C.ink} 0%, ${C.inkSoft} 100%)`, color: "#fff", borderRadius: 16, padding: "24px 22px", marginBottom: 16 }}>
          <div style={{ fontSize: 11.5, fontWeight: 800, letterSpacing: 1.4, color: C.gold }}>STRUCTURING DRILLS</div>
          <h2 style={{ fontFamily: serif, fontSize: 26, lineHeight: 1.4, margin: "6px 0 8px" }}>構造化・言語化ドリル</h2>
          <p style={{ fontSize: 14, lineHeight: 1.85, color: "#C9D3E3", margin: 0, maxWidth: 700 }}>
            {en ? "Nine techniques for structuring, putting things into words, and moving between abstract and concrete. Each has steps, a worked example, six exercises with model answers, and the established idea behind it."
              : "構造化・言語化・抽象と具体の行き来を、9つの技法で鍛える。技法ごとに手順と解いて見せる例、模範解答つきのお題6問、背景にある確立した考え方（出典つき）をそろえた。自分の答えを書き、模範解答と観点で見直す。"}
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 14 }}>
            {[[String(D.drills.length), "技法"], [String(allN), "お題"], [`${allDone} / ${allN}`, "できた"]].map(([n, l]) => <div key={l} style={{ background: "rgba(255,255,255,.07)", border: "1px solid rgba(255,255,255,.14)", borderRadius: 10, padding: "8px 14px", minWidth: 96 }}><div style={{ fontFamily: serif, fontSize: 21, fontWeight: 700 }}>{n}</div><div style={{ fontSize: 11.5, color: "#C9D3E3" }}>{l}</div></div>)}
          </div>
        </div>
        <div style={{ ...box, background: "#FBFAF5", marginBottom: 14, fontSize: 13, lineHeight: 1.8, color: C.txt }}>
          <b>この型の出どころ</b>：YouTube「<a href="https://www.youtube.com/@%E3%82%B3%E3%83%B3%E3%82%B5%E3%83%ABTV" target="_blank" rel="noopener noreferrer" style={{ color: C.blue }}>コンサルTV</a>」の動画タイトルに繰り返し表れる考え方の型（対になる型に名前を付ける、2軸で切る、現象を「〜理論」にする、など）を抜き出した。動画の中身は使っていない。お題と模範解答はすべてこのアプリのオリジナル。各技法の「確立した考え方」の欄に、裏づけになる文献を載せた。
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 12 }}>
          {["", "構造化", "言語化", "抽象と具体"].map((t) => <button key={t || "all"} type="button" onClick={() => setTag(t)} style={btn(tag === t)}>{t || "すべて"}</button>)}
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(min(100%,290px),1fr))", gap: 12 }}>
          {list.map((x, i) => {
            const n = doneN(x);
            return (
              <button key={x.id} type="button" className="cc-card" onClick={() => { setCur(x.id); setTi(0); setOpen({}); try { window.scrollTo({ top: 0 }); } catch (e) {} }}
                style={{ ...box, textAlign: "left", cursor: "pointer", fontFamily: sans, borderTop: `3px solid ${SD_TAG_COL[x.tag] || C.sub}` }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>{tagChip(x.tag)}<span style={{ fontSize: 12, color: n === x.tasks.length ? C.green : C.sub, fontWeight: 700 }}>{n} / {x.tasks.length}</span></div>
                <div style={{ fontFamily: serif, fontSize: 18, fontWeight: 700, color: C.ink, margin: "8px 0 4px" }}>{D.drills.indexOf(x) + 1}. {x.n}</div>
                <div style={{ fontSize: 13, color: C.sub, lineHeight: 1.7 }}>{x.lead}</div>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  const t = d.tasks[ti], k = d.id + ":" + ti;
  return (
    <div>
      <CcStyle />
      <button type="button" onClick={() => setCur(null)} style={{ ...btn(false), marginBottom: 12 }}>← 技法の一覧</button>
      <div style={{ ...box, borderTop: `3px solid ${SD_TAG_COL[d.tag] || C.sub}`, marginBottom: 12 }}>
        <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>{tagChip(d.tag)}<span style={{ fontSize: 12, color: C.sub }}>{d.en}</span></div>
        <h2 style={{ fontFamily: serif, fontSize: 24, margin: "6px 0 6px", color: C.ink }}>{d.n}</h2>
        <p style={{ margin: "0 0 10px", fontSize: 14.5, lineHeight: 1.85 }}>{d.lead}</p>
        <div style={lab}>実務で効くところ</div>
        <p style={{ margin: "0 0 12px", fontSize: 13.5, lineHeight: 1.8 }}>{d.use}</p>
        <div style={lab}>手順</div>
        <ol style={{ margin: 0, paddingLeft: 20, fontSize: 14, lineHeight: 1.85 }}>{d.steps.map((s) => <li key={s}>{s}</li>)}</ol>
      </div>
      <div style={{ ...box, marginBottom: 12 }}>
        <button type="button" onClick={() => setOpen({ ...open, ex: !open.ex })} style={{ background: "none", border: "none", padding: 0, cursor: "pointer", fontSize: 14, fontWeight: 800, color: C.ink, fontFamily: sans }}>{open.ex ? "▾" : "▸"} 解いて見せる例</button>
        {open.ex ? (
          <div style={{ marginTop: 10 }}>
            <div style={lab}>お題</div>{pre(d.ex.q)}
            <div style={{ ...lab, marginTop: 10 }}>答え</div><div style={{ background: C.paper, borderRadius: 10, padding: "10px 14px" }}>{pre(d.ex.a)}</div>
            <div style={{ fontSize: 13, color: C.sub, marginTop: 8, lineHeight: 1.75 }}>良いところ：{d.ex.why}</div>
          </div>
        ) : null}
      </div>
      <div style={{ ...box, marginBottom: 12 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8, flexWrap: "wrap", marginBottom: 8 }}>
          <div style={{ fontSize: 14, fontWeight: 800, color: C.ink }}>お題 {ti + 1} / {d.tasks.length}</div>
          <div style={{ display: "flex", gap: 4 }}>{d.tasks.map((_, i) => { const v = st.ok[d.id + ":" + i]; return <button key={i} type="button" aria-label={`お題 ${i + 1}`} onClick={() => { setTi(i); setOpen({ ex: open.ex }); }} style={{ width: 26, height: 26, borderRadius: 13, border: `1px solid ${i === ti ? C.ink : C.line}`, background: v === 1 ? C.green : v === 0 ? C.amber : "#fff", color: v != null ? "#fff" : C.txt, fontSize: 12, fontWeight: 700, cursor: "pointer" }}>{i + 1}</button>; })}</div>
        </div>
        <div style={{ fontSize: 15.5, fontWeight: 600, lineHeight: 1.85, marginBottom: 10 }}>{t.q}</div>
        <textarea value={st.ans[k] || ""} onChange={(e) => save({ ...st, ans: { ...st.ans, [k]: e.target.value } })} rows={6} placeholder="自分の答えを書く（端末にだけ保存）" aria-label="自分の答え"
          style={{ width: "100%", boxSizing: "border-box", border: `1px solid ${C.line}`, borderRadius: 10, padding: "10px 12px", fontSize: 14, lineHeight: 1.75, fontFamily: sans, resize: "vertical" }} />
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 8 }}>
          <button type="button" onClick={() => setOpen({ ...open, hint: !open.hint })} style={btn(open.hint)}>ヒント</button>
          <button type="button" onClick={() => setOpen({ ...open, ans: !open.ans })} style={btn(open.ans)}>模範解答と観点</button>
        </div>
        {open.hint ? <div style={{ marginTop: 10, fontSize: 13.5, color: C.txt, background: "#FFF8E6", borderRadius: 10, padding: "8px 12px" }}>ヒント：{t.hint}</div> : null}
        {open.ans ? (
          <div style={{ marginTop: 10 }}>
            <div style={{ background: C.paper, borderRadius: 10, padding: "10px 14px" }}>{pre(t.a)}</div>
            <div style={{ ...lab, marginTop: 10 }}>見直す観点</div>
            <ul style={{ margin: 0, paddingLeft: 20, fontSize: 13.5, lineHeight: 1.8 }}>{t.pts.map((p) => <li key={p}>{p}</li>)}</ul>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 10 }}>
              <button type="button" onClick={() => save({ ...st, ok: { ...st.ok, [k]: 1 } })} style={{ ...btn(st.ok[k] === 1), ...(st.ok[k] === 1 ? { background: C.green, borderColor: C.green } : {}) }}>できた</button>
              <button type="button" onClick={() => save({ ...st, ok: { ...st.ok, [k]: 0 } })} style={{ ...btn(st.ok[k] === 0), ...(st.ok[k] === 0 ? { background: C.amber, borderColor: C.amber } : {}) }}>もう一度</button>
              {ti < d.tasks.length - 1 ? <button type="button" onClick={() => { setTi(ti + 1); setOpen({ ex: open.ex }); }} style={btn(false)}>次のお題 →</button> : null}
            </div>
          </div>
        ) : null}
      </div>
      <div style={{ ...box, marginBottom: 12 }}>
        <div style={lab}>自分の答えを見直す問い</div>
        <ul style={{ margin: 0, paddingLeft: 20, fontSize: 13.5, lineHeight: 1.8 }}>{d.check.map((c) => <li key={c}>{c}</li>)}</ul>
      </div>
      <div style={{ ...box, background: "#FBFAF5" }}>
        <div style={lab}>背景にある確立した考え方</div>
        <p style={{ margin: "0 0 6px", fontSize: 13.5, lineHeight: 1.8 }}>{d.basis.t}</p>
        {d.basis.src.length ? <ul style={{ margin: "0 0 8px", paddingLeft: 20, fontSize: 12.5, lineHeight: 1.7 }}>{d.basis.src.map((s) => <li key={s.u}><a href={s.u} target="_blank" rel="noopener noreferrer" style={{ color: C.blue }}>{s.t}</a></li>)}</ul> : null}
        {d.seen.length ? (
          <div style={{ fontSize: 12.5, color: C.sub, lineHeight: 1.75 }}>コンサルTVで、この型が題名（一部は概要欄）に表れている回：
            {d.seen.map((v, i) => <React.Fragment key={v.id}>{i ? "／" : ""}<a href={"https://www.youtube.com/watch?v=" + v.id} target="_blank" rel="noopener noreferrer" style={{ color: C.blue }}>{v.t}</a></React.Fragment>)}
          </div>
        ) : null}
      </div>
    </div>
  );
}
