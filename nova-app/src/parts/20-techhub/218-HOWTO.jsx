// @@nova-part 20-techhub/218-HOWTO.jsx
// ============ AIツール活用方法（目的から選ぶ／ツール別／頼み方の型／動画生成AI） ============
// 中身は data/aitools-howto/*.json が正本。python3 -I data/aitools-howto/build.py が検査して 218-HOWTO_DATA.jsx を書く（そちらは手で直さない）。
// 活用例は動画の発信者の説明、「公開情報との照合」は出典を開いて確かめたもの。2つを混ぜて書かない。
// 動画の要点は実務論点マップの記事（NOTE_ARTICLES）をそのまま出す。同じ文を2か所に持たない。
const HOWTO_KEY = "howto_done_v1", HOWTO_CALC_KEY = "howto_calc_v1";
// id は data の g と同じ。並びを変えると Mastery Track の印（並び順で保存）がずれるので、足すときは末尾に足す
const HOWTO_GROUPS = [
  { id: "office", t: ["会社の標準（Office・Google）", "Office suites"] },
  { id: "build", t: ["作る・自動化する", "Build and automate"] },
  { id: "always", t: ["先に気づいて動く", "Always-on assistants"] },
  { id: "voice", t: ["声・画面・会議", "Voice, screen, meetings"] },
  { id: "visual", t: ["資料と画像", "Slides and images"] },
  { id: "motion", t: ["動画・3D・音・地図", "Video, 3D, sound, maps"] },
  { id: "local", t: ["手元で動かす・守る", "Run locally, protect"] },
];
const HOWTO_CH = { keito: "KEITO", iketomo: "いけともch", mirudake: "AI検証チャンネル" };
const HOWTO_KIND = { official: ["公式", "Official"], public: ["公的機関", "Public body"], press: ["報道", "Press"], article: ["解説記事", "Article"], video: ["動画", "Video"] };
const htTime = (s) => { const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), x = String(s % 60).padStart(2, "0"); return h ? `${h}:${String(m).padStart(2, "0")}:${x}` : `${m}:${x}`; };
const htWatch = (v, s) => `https://www.youtube.com/watch?v=${v}${s ? `&t=${s}s` : ""}`;
const htArt = (() => { let m = null; return (id) => { if (!m) { m = {}; NOTE_ARTICLES.forEach((a) => { if (HOWTO_CH[a.k] || a.k === "subs") m[a.id] = a; }); } return m[id]; }; })();
const HT_CSS = `.ht-seg{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 18px}
.ht-seg .gh-btn[aria-pressed=true]{border-color:${C.gold};color:${C.gold};font-weight:700}
.ht-h{font-size:14.5px;font-weight:800;color:${C.text};margin:26px 0 4px;line-height:1.5}.ht-two .ht-h:first-child{margin-top:0}.ht-m{display:none}
.ht-p{font-size:12.5px;line-height:1.8;color:${C.muted};margin:0 0 8px;max-width:820px}
.ht-pick{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,1fr) minmax(0,1fr);gap:4px 18px;padding:9px 0;border-top:1px solid ${C.line};align-items:baseline;font-size:13px;line-height:1.6}
.ht-pick.hd{color:${C.dim};font-size:11.5px;border-top:0;padding:6px 0 4px}
.ht-lk{background:none;border:0;padding:1px 0;margin:0 12px 0 0;font:inherit;color:${C.teal};cursor:pointer;text-align:left;text-decoration:underline;text-decoration-color:${C.line};text-underline-offset:3px}.ht-lk:hover{text-decoration-color:${C.teal}}
.ht-lk.b{font-weight:700;color:${C.text}}.ht-lk:focus-visible,.ht-it:focus-visible,.ht-case summary:focus-visible{outline:2px solid ${C.gold};outline-offset:2px;border-radius:4px}
.ht-two{display:grid;grid-template-columns:236px minmax(0,1fr);gap:0 28px;align-items:start}
.ht-list h4{margin:14px 0 3px;font-size:11.5px;font-weight:600;color:${C.dim}}.ht-list h4:first-of-type{margin-top:8px}
.ht-it{display:flex;gap:8px;width:100%;text-align:left;background:none;border:0;border-radius:7px;padding:5px 9px;margin:0 -9px;color:${C.text};font:inherit;font-size:13px;line-height:1.5;cursor:pointer}.ht-it:hover{background:${C.surface2}}
.ht-it[aria-current]{background:${C.gold};color:${C.bg};font-weight:700}.ht-it i{margin-left:auto;font-style:normal;color:${C.teal};font-size:12px}.ht-it[aria-current] i{color:${C.bg}}
.ht-in{width:100%;box-sizing:border-box;background:${C.surface2};border:1px solid ${C.line};border-radius:8px;color:${C.text};font:inherit;font-size:13px;padding:7px 10px}
.ht-start{border-left:3px solid ${C.gold};padding:2px 0 2px 13px;margin:12px 0 4px;font-size:13px;line-height:1.75;color:${C.text}}
.ht-case{border-top:1px solid ${C.line}}.ht-row{display:grid;grid-template-columns:52px minmax(0,1fr) auto;gap:2px 10px;align-items:baseline;padding:8px 0;font-size:13px;line-height:1.6}
.ht-case a{color:${C.teal};text-decoration:none;font-variant-numeric:tabular-nums}.ht-case a:hover{text-decoration:underline}.ht-case a.t{color:${C.text}}.ht-case small{color:${C.dim};font-size:11.5px}
.ht-sum{margin:0 0 10px 62px;padding:9px 13px;background:${C.surface2};border-radius:9px;font-size:12.5px;line-height:1.8;color:${C.text}}.ht-sum b{color:${C.gold};font-weight:700;margin-right:7px}.ht-sum p{margin:0 0 5px}
.ht-ul{margin:4px 0 0;padding:0;list-style:none}.ht-ul li{position:relative;padding:3px 0 3px 15px;font-size:13px;line-height:1.75;color:${C.text}}.ht-ul li::before{content:"";position:absolute;left:2px;top:12px;width:5px;height:5px;border-radius:50%;background:var(--a,${C.teal})}
.ht-ck{display:grid;grid-template-columns:76px minmax(0,1fr);gap:0 10px;padding:7px 0;border-top:1px solid ${C.line};font-size:12.5px;line-height:1.7}.ht-ck span{font-size:11.5px;font-weight:700}.ht-ck a{color:${C.text};text-decoration-color:${C.line};text-underline-offset:3px}
.ht-pr{display:grid;grid-template-columns:minmax(0,150px) minmax(0,1fr) auto;gap:4px 16px;padding:12px 0;border-top:1px solid ${C.line};align-items:start}.ht-pr b{font-size:13px;line-height:1.6}.ht-pr pre{margin:0;white-space:pre-wrap;font:inherit;font-size:13px;line-height:1.8;color:${C.text}}
.ht-tbl{width:100%;border-collapse:collapse;font-size:12.5px;line-height:1.65}.ht-tbl th{text-align:left;font-size:11.5px;color:${C.dim};font-weight:600;padding:6px 14px 6px 0;vertical-align:bottom}.ht-tbl td{padding:9px 14px 9px 0;border-top:1px solid ${C.line};vertical-align:top;color:${C.text}}.ht-tbl td:first-child{font-weight:700;min-width:7.6em}
.ht-sc{overflow-x:auto}.ht-sc .ht-tbl{min-width:760px}
.ht-ol{margin:4px 0 0;padding:0;list-style:none;counter-reset:n}.ht-ol li{counter-increment:n;display:grid;grid-template-columns:26px minmax(0,1fr);padding:6px 0;font-size:13px;line-height:1.75}.ht-ol li::before{content:counter(n);color:${C.gold};font-weight:800}
.ht-calc{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,150px),1fr));gap:10px 14px;margin:10px 0}.ht-calc label{display:block;font-size:11.5px;color:${C.dim}}.ht-calc label>*{display:block;margin-top:3px}
.ht-out{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,150px),1fr));gap:1px;background:${C.line};border:1px solid ${C.line};border-radius:10px;overflow:hidden;margin-top:6px}.ht-out div{background:${C.surface};padding:10px 13px;font-size:11.5px;color:${C.dim}}.ht-out b{display:block;font-size:17px;color:${C.text};font-variant-numeric:tabular-nums}.ht-out .m b{color:${C.gold};font-size:21px}
.ht-only{display:none}
.ht-ref{font-size:11.5px;color:${C.dim}}.ht-ref a{color:${C.dim}}
@media (max-width:759px){.ht-only{display:block;margin:8px 0 14px;font-size:14px;padding:10px}.ht-names{display:none}.ht-two{grid-template-columns:minmax(0,1fr)}.ht-pick{grid-template-columns:minmax(0,1fr);gap:1px}.ht-pick.hd{display:none}.ht-pick>div:first-child{color:${C.muted}}.ht-m{display:inline;font-style:normal;font-size:11.5px;color:${C.dim};margin-right:7px}
.ht-row{grid-template-columns:46px minmax(0,1fr)}.ht-case .ht-lk{grid-column:2}.ht-sum{margin-left:0}.ht-pr{grid-template-columns:minmax(0,1fr)}.ht-ck{grid-template-columns:minmax(0,1fr)}.ht-it{padding:9px}}`;

function HtCopy({ text, en }) {
  const [ok, setOk] = useState(false);
  return <button type="button" className="gh-btn" style={{ fontSize: 11.5, padding: "4px 11px", whiteSpace: "nowrap" }} onClick={async () => { try { await navigator.clipboard.writeText(text); setOk(true); setTimeout(() => setOk(false), 1600); } catch (e) {} }}>{ok ? (en ? "Copied" : "コピーしました") : (en ? "Copy" : "コピー")}</button>;
}
function HtCase({ c, en }) {
  const L = (x) => x[en ? 1 : 0];
  const [open, setOpen] = useState(false);
  const v = HOWTO_VIDEOS[c.v], a = open ? htArt(v.a) : null, ae = a && en ? NOTE_ART_EN[a.id] || a : a;
  return (
    <div className="ht-case">
      <div className="ht-row">
        <a href={htWatch(c.v, c.s)} target="_blank" rel="noopener noreferrer" aria-label={en ? `Play from ${htTime(c.s)}` : `${htTime(c.s)} から再生`}>▶ {htTime(c.s)}</a>
        <span><a className="t" href={htWatch(c.v, c.s)} target="_blank" rel="noopener noreferrer">{L(c.t)}</a>　<small>{v.sp || HOWTO_CH[v.ch]}・{v.d}</small></span>
        <button type="button" className="ht-lk" style={{ fontSize: 12, margin: 0 }} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? (en ? "Hide digest" : "要点をしまう") : (en ? "Digest" : "動画の要点")}</button>
      </div>
      {ae ? <div className="ht-sum">
        <p><b>{en ? "Claim" : "主張"}</b>{ae.c}</p><p><b>{en ? "Evidence" : "根拠"}</b>{ae.e}</p><p style={{ margin: 0 }}><b>{en ? "Next step" : "使い方"}</b>{ae.a}</p>
        <p style={{ margin: "5px 0 0", color: C.dim, fontSize: 11.5 }}>{en ? `From the video “${ae.t}”. The speaker's own account; evidence strength ${a.s}.` : `「${a.t}」より。発信者の説明で、根拠の強さは${a.s}。`}</p>
      </div> : null}
    </div>
  );
}
function HtTool({ t, en, done, toggle }) {
  const L = (x) => x[en ? 1 : 0];
  return (
    <div>
      <div style={{ display: "flex", gap: 10, alignItems: "baseline", flexWrap: "wrap" }}>
        <h3 style={{ fontSize: 18, margin: 0, lineHeight: 1.4, color: C.text }}>{L(t.n)}</h3><span style={{ fontSize: 12, color: C.dim }}>{t.mk}</span>
        <label style={{ marginLeft: "auto", fontSize: 12.5, color: done ? C.teal : C.muted, cursor: "pointer" }}><input type="checkbox" checked={!!done} onChange={toggle} style={{ accentColor: C.teal, marginRight: 6, verticalAlign: -2 }} />{en ? "I tried it" : "自分で試した"}</label>
      </div>
      <p style={{ fontSize: 14, lineHeight: 1.8, margin: "6px 0 0", color: C.text }}>{L(t.use)}</p>
      <div className="ht-start"><b style={{ color: C.gold, marginRight: 8 }}>{en ? "First step" : "始め方"}</b>{L(t.start)}</div>
      <h4 className="ht-h">{en ? `Copy these demos (${t.cases.length})` : `真似る動画（${t.cases.length}か所）`}</h4>
      {t.cases.map((c, i) => <HtCase key={t.id + i} c={c} en={en} />)}
      {t.tips.length ? <><h4 className="ht-h">{en ? "Tips" : "コツ"}</h4><ul className="ht-ul">{t.tips.map((x, i) => <li key={i}>{L(x)}</li>)}</ul></> : null}
      {t.cautions.length ? <><h4 className="ht-h">{en ? "Watch out" : "注意"}</h4><ul className="ht-ul" style={{ "--a": C.wineInk }}>{t.cautions.map((x, i) => <li key={i}>{L(x)}</li>)}</ul></> : null}
      <h4 className="ht-h">{en ? "Checked against public sources" : "公開情報との照合"}</h4>
      {t.checks.length ? t.checks.map((x, i) => <div className="ht-ck" key={i}><span style={{ color: x.ok === "page" ? C.teal : C.gold }}>{x.ok === "page" ? (en ? "✓ Read" : "✓ 確かめた") : (en ? "? Not read" : "？ 未確認")}</span><a href={x.u} target="_blank" rel="noopener noreferrer">{L(x.t)}</a></div>)
        : <p className="ht-p">{en ? "Nothing checked yet: everything above is what the speakers say in the videos." : "まだ照合していない。上の内容はすべて、動画の発信者の説明。"}</p>}
    </div>
  );
}
function HtPick({ en, open }) {
  const L = (x) => x[en ? 1 : 0];
  const by = (id) => HOWTO_TOOLS.find((t) => t.id === id);
  const names = (xs, b) => (xs.length ? xs.map((x, i) => (Array.isArray(x) ? <span key={i} style={{ marginRight: 12, color: C.muted }}>{L(x)}</span> : <button key={i} type="button" className={"ht-lk" + (b ? " b" : "")} onClick={() => open(x)}>{L(by(x).n)}</button>)) : <span style={{ color: C.dim }}>—</span>);
  return (
    <div>
      <p className="ht-p">{en ? "Find what you want to do, then press a tool to see how to start and which demo to copy. The first choices follow the video creators and differ by plan and company rules." : "やりたいことを探し、ツールの名前を押すと、始め方と真似る動画が出る。第一候補は動画の発信者の選び方に沿ったもので、契約中のプランや会社の決まりで変わる。"}</p>
      {HOWTO_PICKS.groups.map((g) => (
        <section key={g.id}>
          <h4 className="ht-h">{L(g.t)}</h4>
          <div className="ht-pick hd"><div>{en ? "What you want to do" : "やりたいこと"}</div><div>{en ? "First choice" : "第一候補"}</div><div>{en ? "Also" : "補助"}</div></div>
          {HOWTO_PICKS.rows.filter((r) => r.g === g.id).map((r, i) => <div className="ht-pick" key={i}><div>{L(r.need)}</div><div>{names(r.first, true)}</div><div><i className="ht-m">{en ? "Also" : "補助"}</i>{names(r.alt)}</div></div>)}
        </section>
      ))}
    </div>
  );
}
function HtPrompts({ en }) {
  const L = (x) => x[en ? 1 : 0];
  const list = (g) => HOWTO_PROMPTS.patterns.filter((x) => x.g === g).map((x, i) => (
    <div className="ht-pr" key={i}><b>{L(x.use)}</b><div><pre>{L(x.p)}</pre>{x.v ? <a className="ht-ref" style={{ color: C.dim }} href={htWatch(x.v)} target="_blank" rel="noopener noreferrer">{en ? "Source video" : "元の動画"}</a> : null}</div><HtCopy text={L(x.p)} en={en} /></div>));
  return (
    <div>
      <p className="ht-p">{en ? "Copy a pattern and change only the parts in brackets or the subject. Fix one thing at a time." : "型をコピーし、（　）の中や主役だけを自分の物に変える。直しは1つずつ頼む。"}</p>
      <h4 className="ht-h">{en ? "Photos, effects, design, spreadsheets" : "写真・効果・デザイン・表計算"}</h4>{list("make")}
      <h4 className="ht-h">{en ? "Video generation" : "動画の生成"}</h4>{list("video")}
      <h4 className="ht-h">{en ? "Camera words worth knowing" : "覚えておくと便利な撮影の言葉"}</h4>
      <div className="ht-sc"><table className="ht-tbl" style={{ minWidth: 520 }}><thead><tr>{(en ? ["Words", "How it looks", "Good for"] : ["言葉", "どう見えるか", "使いどころ"]).map((x) => <th key={x}>{x}</th>)}</tr></thead><tbody>{HOWTO_PROMPTS.camera.map((x, i) => <tr key={i}><td>{L(x.w)}</td><td>{L(x.see)}</td><td>{L(x.use)}</td></tr>)}</tbody></table></div>
    </div>
  );
}
// 採算の計算：受注額・手数料・生成費・固定費から、手残りと時給を出す（元は利用者の Excel「採算計算」）
const htFee = (route, p) => { const f = HOWTO_VIDEO.calc.fees.find((x) => x.id === route) || { tiers: [] }; let lo = 0, s = 0; f.tiers.forEach(([hi, r]) => { const top = hi == null ? p : Math.min(p, hi); if (top > lo) { s += (top - lo) * r; lo = top; } }); return s; };
function htCalc(c, g) {
  const m = HOWTO_VIDEO.calc.models.find((x) => x.id === c.model) || HOWTO_VIDEO.calc.models[0], num = (x) => Math.max(0, +x || 0);
  const gen = num(c.sec) * num(c.retry) * m.usd * num(g.fx), fee = htFee(c.route, num(c.price)), fix = num(g.n) ? num(g.fixed) / num(g.n) : 0, net = num(c.price) - gen - fee - fix;
  const need = num(g.goal) * num(c.hours) + gen + fix; let lo = 0, hi = Math.max(1000, need * 2); for (let i = 0; i < 40; i++) { const mid = (lo + hi) / 2; if (mid - htFee(c.route, mid) < need) lo = mid; else hi = mid; }
  return { gen, fee, fix, net, hour: num(c.hours) ? net / num(c.hours) : 0, ratio: num(c.price) ? gen / num(c.price) : 0, need: hi };
}
function HtCalc({ en }) {
  const L = (x) => x[en ? 1 : 0], K = HOWTO_VIDEO.calc;
  const init = () => ({ g: { fx: K.fx, fixed: K.fixed, n: K.n, goal: 2000 }, c: K.cases.map((x) => ({ ...x })) });
  const [d, setD] = useState(init);
  const [i, setI] = useState(0);
  useEffect(() => { (async () => { try { const r = await window.storage.get(HOWTO_CALC_KEY); if (r && r.value) { const o = JSON.parse(r.value), b = init(); setD({ g: { ...b.g, ...o.g }, c: b.c.map((x, k) => ({ ...x, ...((o.c || [])[k] || {}), id: x.id, n: x.n })) }); } } catch (e) {} })(); }, []);
  const put = (n) => { setD(n); try { window.storage.set(HOWTO_CALC_KEY, JSON.stringify(n)); } catch (e) {} };
  const c = d.c[i], r = htCalc(c, d.g), yen = (x) => (en ? "¥" : "") + Math.round(x).toLocaleString() + (en ? "" : "円");
  const setC = (k, v) => put({ ...d, c: d.c.map((x, n) => (n === i ? { ...x, [k]: v } : x)) }), setG = (k, v) => put({ ...d, g: { ...d.g, [k]: v } });
  const inp = (lab, v, on, step) => <label>{lab}<input className="ht-in" type="number" min="0" step={step || 1} value={v} onChange={(e) => on(e.target.value)} /></label>;
  return (
    <div>
      <div className="ht-seg" style={{ margin: "8px 0" }} role="group" aria-label={en ? "Job" : "案件"}>{d.c.map((x, k) => <button key={x.id} type="button" className="gh-btn" aria-pressed={i === k} onClick={() => setI(k)} style={{ fontSize: 12.5 }}>{L(x.n)}</button>)}</div>
      <div className="ht-calc">
        {inp(en ? "Fee you receive (yen)" : "受注額（円）", c.price, (v) => setC("price", v), 1000)}
        <label>{en ? "How you get the job" : "受注の経路"}<select className="ht-in" value={c.route} onChange={(e) => setC("route", e.target.value)}>{K.fees.map((f) => <option key={f.id} value={f.id}>{L(f.n)}</option>)}</select></label>
        <label>{en ? "Model and $/sec" : "使うモデルと1秒の単価"}<select className="ht-in" value={c.model} onChange={(e) => setC("model", e.target.value)}>{K.models.map((m) => <option key={m.id} value={m.id}>{m.n}・${m.usd}</option>)}</select></label>
        {inp(en ? "Finished length (sec)" : "完成の長さ（秒）", c.sec, (v) => setC("sec", v))}
        {inp(en ? "Retry factor" : "やり直しの倍率", c.retry, (v) => setC("retry", v), 0.5)}
        {inp(en ? "Hours of work" : "作業時間", c.hours, (v) => setC("hours", v), 0.5)}
      </div>
      <div className="ht-out" aria-live="polite">
        <div className="m">{en ? "Left for you (before tax)" : "手残り（税引前）"}<b style={r.net < 0 ? { color: C.wineInk } : undefined}>{yen(r.net)}</b></div>
        <div className="m">{en ? "Per hour" : "時給に直すと"}<b style={r.hour < 0 ? { color: C.wineInk } : undefined}>{yen(r.hour)}</b></div>
        <div>{en ? "Generation cost" : "生成費"}<b>{yen(r.gen)}</b>{en ? `${Math.round(r.ratio * 100)}% of the fee` : `受注額の${Math.round(r.ratio * 100)}%`}</div>
        <div>{en ? "Platform fee" : "手数料"}<b>{yen(r.fee)}</b></div>
        <div>{en ? "Share of fixed cost" : "固定費の1本分"}<b>{yen(r.fix)}</b></div>
        <div>{en ? `Fee needed for ¥${(+d.g.goal || 0).toLocaleString()}/hour` : `時給${(+d.g.goal || 0).toLocaleString()}円に必要な受注額`}<b>{yen(r.need)}</b>{en ? "platform fee included" : "手数料こみ"}</div>
      </div>
      <details style={{ marginTop: 10 }}><summary style={{ fontSize: 12.5, color: C.muted, cursor: "pointer" }}>{en ? "Assumptions for every job" : "全部の案件に共通の前提"}</summary>
        <div className="ht-calc">{inp(en ? "Yen per dollar" : "為替（円／ドル）", d.g.fx, (v) => setG("fx", v))}{inp(en ? "Fixed cost per month (yen)" : "毎月の固定費（円）", d.g.fixed, (v) => setG("fixed", v), 500)}{inp(en ? "Videos per month" : "毎月の制作本数", d.g.n, (v) => setG("n", v))}{inp(en ? "Target hourly pay (yen)" : "目標の時給（円）", d.g.goal, (v) => setG("goal", v), 100)}</div></details>
      <p className="ht-p" style={{ marginTop: 8 }}>{L(K.note)} <button type="button" className="ht-lk" onClick={() => put(init())}>{en ? "Reset" : "初めの値に戻す"}</button></p>
    </div>
  );
}
const HT_VTABS = [["pick", ["選ぶ", "Choose"]], ["make", ["作る", "Make"]], ["cost", ["費用を計算する", "Work out the cost"]], ["work", ["仕事にする", "Turn it into work"]], ["rule", ["守る", "Rules"]]];
function HtVideo({ en, go }) {
  const L = (x) => x[en ? 1 : 0], D = HOWTO_VIDEO;
  const [v, setV] = useState("pick");
  const refs = (ids) => (ids && ids.length ? <span className="ht-ref">{ids.map((id) => { const r = D.refs.find((x) => x.id === id); return r ? <a key={id} href={r.u} target="_blank" rel="noopener noreferrer" style={{ marginRight: 8 }} title={L(r.t)}>{L(HOWTO_KIND[r.kind])}{r.ok === "page" ? "" : en ? " (not read)" : "（未確認）"}</a> : null; })}</span> : null);
  const H = ({ children }) => <h4 className="ht-h">{children}</h4>;
  const table = (heads, rows, min) => <div className="ht-sc"><table className="ht-tbl" style={min ? { minWidth: min } : undefined}><thead><tr>{heads.map((h) => <th key={L(h)}>{L(h)}</th>)}</tr></thead><tbody>{rows.map((r, i) => <tr key={i}>{r.map((x, k) => <td key={k}>{x}</td>)}</tr>)}</tbody></table></div>;
  const VC = { ok: C.teal, cond: C.gold, no: C.wineInk };
  return (
    <div>
      <p className="ht-p">{en ? "What each video AI is for, how to cut retries, what one video costs, and the rules when you take paid work. Prices and terms are as of December 2026; check the official page before you sign or deliver." : "動画生成AIの選び方、やり直しを減らす作り方、1本の費用、仕事で使うときの決まりをまとめた。料金と規約は2026年12月時点。契約と納品の前に公式ページで確かめる。"}</p>
      <div className="ht-seg" role="group" aria-label={en ? "Parts" : "区分"}>{HT_VTABS.map(([k, l]) => <button key={k} type="button" className="gh-btn" aria-pressed={v === k} onClick={() => setV(k)} style={{ fontSize: 12.5 }}>{L(l)}</button>)}</div>
      {v === "pick" && <>
        <H>{en ? "Three kinds of video AI" : "動画生成AIは3種類ある"}</H>
        {table([["種類", "Kind"], ["できること", "What it does"], ["代表例", "Examples"], ["苦手なこと", "Weak at"]], D.kinds.map((x) => [L(x.t), <>{L(x.can)} {refs(x.ref)}</>, L(x.eg), L(x.weak)]), 640)}
        <H>{en ? "First choice by purpose" : "目的別の第一候補"}</H>
        {table([["やりたいこと", "What you want"], ["第一候補", "First choice"], ["理由", "Why"], ["出典", "Source"]], D.choose.map((x) => [L(x.need), <b key="p">{L(x.pick)}</b>, L(x.why), refs(x.ref)]), 640)}
        <H>{en ? "Eleven tools side by side" : "11ツールの比較"}</H>
        {table([["ツール", "Tool"], ["仕事で使えるか", "For paid work"], ["利用条件", "Terms"], ["向いていること", "Good for"], ["1回の長さ", "Length"], ["無料枠", "Free"], ["最安の有料", "Cheapest paid"], ["出典", "Source"]], D.tools.map((x) => [L(x.n), <span key="v" style={{ color: VC[x.v], fontWeight: 700 }}>{L(x.vt)}</span>, L(x.terms), L(x.fit), L(x.len), L(x.free), L(x.paid), refs(x.ref)]), 1180)}
        <H>{en ? "Three easy mistakes" : "間違えやすい3点"}</H>
        <ul className="ht-ul">{D.traps.map((x, i) => <li key={i}><b>{L(x.t)}</b>：{L(x.d)} {refs(x.ref)}</li>)}</ul>
      </>}
      {v === "make" && <>
        <H>{en ? "Your first 30 minutes" : "はじめの30分"}</H><ol className="ht-ol">{D.first30.map((x, i) => <li key={i}><span>{L(x)}</span></li>)}</ol>
        <p className="ht-p">{en ? "Ready-made requests are under " : "そのまま使える頼み文は"}<button type="button" className="ht-lk" onClick={() => go("prompt")}>{en ? "Prompt patterns" : "「頼み方の型」"}</button>{en ? "." : "にある。"}</p>
        <H>{en ? "Eight steps that cut retries" : "失敗を減らす8つの工程"}</H><p className="ht-p">{en ? "Decide everything in the cheap steps first, then pay for video generation." : "安い工程で決め切ってから、費用の高い動画生成に進む。"}</p><ol className="ht-ol">{D.steps.map((x, i) => <li key={i}><span><b>{L(x.t)}</b>　{L(x.d)}</span></li>)}</ol>
        <H>{en ? "What two real videos cost" : "実際の費用の例"}</H>{table([["作例", "Video"], ["やり方", "How"], ["費用", "Cost"], ["出典", "Source"]], D.examples.map((x) => [L(x.t), L(x.how), L(x.cost), refs(x.ref)]), 560)}
      </>}
      {v === "cost" && <><H>{en ? "What one video leaves you" : "動画1本の採算"}</H><p className="ht-p">{en ? "Change the numbers to your own. Your entries stay on this device." : "数字を自分の物に書き換える。入力はこの端末に残る。"}</p><HtCalc en={en} />
        <H>{en ? "Price per second (720p, for developers)" : "1秒の単価（720p・開発者向け）"}</H>{table([["モデル", "Model"], ["1秒", "Per second"], ["出典", "Source"]], D.calc.models.map((m) => [m.n, "$" + m.usd, refs(m.ref)]), 360)}</>}
      {v === "work" && <>
        <H>{en ? "Five routes" : "5つの道"}</H>{table([["道", "Route"], ["単価", "Rate"], ["始めやすさ・壁", "Ease and barrier"], ["位置づけ", "Role"]], D.routes.map((x) => [L(x.t), L(x.p), L(x.wall), <>{L(x.pos)} {refs(x.ref)}</>]), 640)}
        <H>{en ? "Going rates by job" : "案件ごとの単価の目安"}</H>{table([["案件", "Job"], ["1本の単価", "Per video"], ["狙い目", "Where you fit"]], D.prices.map((x) => [L(x.t), <>{L(x.p)} {refs(x.ref)}</>, L(x.fit)]), 480)}
        <H>{en ? "Sell the outcome, not the clip" : "売り物は「動画」でなく「成果までの一式」"}</H><ul className="ht-ul">{D.bundle.map((x, i) => <li key={i}>{L(x)}</li>)}</ul>
        <H>{en ? "A 90-day plan" : "90日の進め方"}</H>{table([["時期", "When"], ["やること", "What to do"], ["次に進む目安", "Move on when"]], D.plan90.map((x) => [L(x.t), L(x.do), L(x.next)]), 560)}
        <H>{en ? "Settle these before you accept" : "受注前に決めること"}</H><ul className="ht-ul">{D.before.map((x, i) => <li key={i}>{L(x)}</li>)}</ul>
        <H>{en ? "Sample application" : "応募文の例"}</H><div className="ht-pr" style={{ gridTemplateColumns: "minmax(0,1fr) auto" }}><pre>{L(D.apply)}</pre><HtCopy text={L(D.apply)} en={en} /></div>
        <H>{en ? "YouTube ad income gets harder" : "YouTubeの広告収入は厳しくなる"}</H>{table([["条件", "Condition"], ["2027年1月31日まで", "Until 31 Jan 2027"], ["2027年2月1日から", "From 1 Feb 2027"]], D.ypp.map((x) => [L(x.t), L(x.now), <>{L(x.next)} {refs(x.ref)}</>]), 480)}<p className="ht-p" style={{ marginTop: 8 }}>{L(D.yppNote)}</p>
      </>}
      {v === "rule" && <>
        <H>{en ? "Rules to keep" : "守るルール"}</H>{table([["場面", "Where"], ["気をつけること", "Risk"], ["行動", "What to do"], ["出典", "Source"]], D.rules.map((x) => [L(x.t), L(x.risk), L(x.act), refs(x.ref)]), 760)}
        <H>{en ? "Before you deliver" : "納品前の確認表"}</H><ul className="ht-ul">{D.check.map((x, i) => <li key={i}>{L(x)}</li>)}</ul>
        <H>{en ? "Walk away from these offers" : "避けたい誘い"}</H><ul className="ht-ul" style={{ "--a": C.wineInk }}>{D.scams.map((x, i) => <li key={i}>{L(x)}</li>)}</ul><p className="ht-p" style={{ marginTop: 6 }}>{L(D.scamNote)}</p>
        <H>{en ? "Limits of this guide" : "この資料の限界"}</H><ul className="ht-ul" style={{ "--a": C.dim }}>{D.limits.map((x, i) => <li key={i}>{L(x)}</li>)}</ul>
        <details style={{ marginTop: 18 }}><summary style={{ fontSize: 13, fontWeight: 700, color: C.muted, cursor: "pointer" }}>{en ? `Sources (${D.refs.length})` : `出典（${D.refs.length}件）`}</summary>{D.refs.map((r) => <div className="ht-ck" key={r.id}><span style={{ color: r.ok === "page" ? C.teal : C.gold }}>{r.ok === "page" ? (en ? "✓ Read" : "✓ 確かめた") : (en ? "? Not read" : "？ 未確認")}</span><a href={r.u} target="_blank" rel="noopener noreferrer">{L(HOWTO_KIND[r.kind])}｜{L(r.t)}</a></div>)}</details>
      </>}
    </div>
  );
}
const HT_VIEWS = [["pick", ["目的から選ぶ", "Choose by purpose"]], ["tool", ["ツール別", "By tool"]], ["prompt", ["頼み方の型", "Prompt patterns"]], ["video", ["動画生成AI", "Video AI"]]];
function TabHowto({ onTab }) {
  const lang = useLang(), en = lang === "en";
  const L = (x) => x[en ? 1 : 0];
  const { jump } = useJump();
  const [view, setView] = useState("pick");
  const [id, setId] = useState(null);
  const [q, setQ] = useState("");
  const [done, setDone] = useState({});
  const top = useRef(null), det = useRef(null);
  const hist = useLocalHistory([[view, setView], [id, setId]]); useRegisterBack(hist.back, hist.canBack);
  useEffect(() => { (async () => { try { const r = await window.storage.get(HOWTO_KEY); if (r && r.value) setDone(JSON.parse(r.value) || {}); } catch (e) {} })(); }, []);
  const open = (k) => { setId(k); setView("tool"); setTimeout(() => { try { const el = window.innerWidth < 760 ? det.current : top.current; window.scrollTo({ top: Math.max(0, el.getBoundingClientRect().top + window.scrollY - 60), behavior: "smooth" }); } catch (e) {} }, 40); };
  useEffect(() => { if (jump && jump.tab === "howto" && jump.tool) open(jump.tool); }, [jump && jump.nonce]);
  const toggle = (k) => setDone((p) => { const n = { ...p }; if (n[k]) delete n[k]; else n[k] = 1; try { window.storage.set(HOWTO_KEY, JSON.stringify(n)); } catch (e) {} return n; });
  const s = q.trim().toLowerCase();
  const hit = (t) => !s || [t.n[0], t.n[1], t.mk, t.use[0], t.use[1], ...t.cases.flatMap((c) => c.t), ...t.tips.flat()].join(" ").toLowerCase().includes(s);
  const tools = HOWTO_TOOLS.filter(hit), cur = tools.find((t) => t.id === id) || tools[0], nd = HOWTO_TOOLS.filter((t) => done[t.id]).length;
  return (
    <div ref={top}>
      <style>{HT_CSS}</style>
      <SectionTitle jp="AIツール活用方法 — 目的から選び、実演の動画を真似て使い始める" en="How to use AI tools — choose by purpose, then copy a real demo" />
      <p className="ht-p">{en ? `${HOWTO_TOOLS.length} tools, with demos cued to the right second in ${Object.keys(HOWTO_VIDEOS).length} videos. Demos, tips and cautions are what the creators say; items marked “Read” were checked on the source page (${HOWTO_META.asof}).` : `${HOWTO_TOOLS.length}ツールの始め方と、動画${Object.keys(HOWTO_VIDEOS).length}本の見どころ（該当の時刻から再生）。活用例・コツ・注意は動画の発信者の説明で、「確かめた」の印は出典のページを開いて確認した点（${HOWTO_META.asof}）。`}</p>
      <div className="ht-seg" role="group" aria-label={en ? "Views" : "見方"}>{HT_VIEWS.map(([k, l]) => <button key={k} type="button" className="gh-btn" aria-pressed={view === k} onClick={() => setView(k)}>{L(l)}</button>)}</div>
      {view === "pick" && <HtPick en={en} open={open} />}
      {view === "tool" && (
        <div className="ht-two">
          <div className="ht-list">
            <input className="ht-in" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={en ? "Search tools and demos" : "ツールや活用例を探す"} aria-label={en ? "Search tools and demos" : "ツールや活用例を探す"} />
            <div style={{ fontSize: 11.5, color: C.dim, margin: "8px 0 0" }}>{en ? `Tried ${nd} of ${HOWTO_TOOLS.length}` : `試した ${nd} / ${HOWTO_TOOLS.length}`}</div>
            <select className="ht-in ht-only" aria-label={en ? "Choose a tool" : "ツールを選ぶ"} value={cur ? cur.id : ""} onChange={(e) => open(e.target.value)}>{HOWTO_GROUPS.map((g) => { const xs = tools.filter((t) => t.g === g.id); return xs.length ? <optgroup key={g.id} label={L(g.t)}>{xs.map((t) => <option key={t.id} value={t.id}>{L(t.n)}{done[t.id] ? " ✓" : ""}</option>)}</optgroup> : null; })}</select>
            <div className="ht-names">{HOWTO_GROUPS.map((g) => { const xs = tools.filter((t) => t.g === g.id); return xs.length ? <React.Fragment key={g.id}><h4>{L(g.t)}</h4>{xs.map((t) => <button key={t.id} type="button" className="ht-it" aria-current={cur && cur.id === t.id ? "true" : undefined} onClick={() => open(t.id)}>{L(t.n)}{done[t.id] ? <i aria-label={en ? "tried" : "試した"}>✓</i> : null}</button>)}</React.Fragment> : null; })}</div>
            {!tools.length ? <p className="ht-p" style={{ marginTop: 10 }}>{en ? "Nothing matches. Try a shorter word." : "当てはまるものが無い。短い言葉で探し直す。"}</p> : null}
          </div>
          <div ref={det} style={{ minWidth: 0, paddingTop: 4 }}>{cur ? <HtTool key={cur.id} t={cur} en={en} done={done[cur.id]} toggle={() => toggle(cur.id)} /> : null}</div>
        </div>
      )}
      {view === "prompt" && <HtPrompts en={en} />}
      {view === "video" && <HtVideo en={en} go={setView} />}
      {onTab ? <p className="ht-p" style={{ marginTop: 26, borderTop: `1px solid ${C.line}`, paddingTop: 12 }}>{en ? "Model versions and news: " : "モデルの版や新しい動き："}<button type="button" className="ht-lk" onClick={() => onTab("aitools")}>{en ? "AI Tools" : "AIツール"}</button><button type="button" className="ht-lk" onClick={() => onTab("aiagents")}>{en ? "AI Agents" : "AIエージェント"}</button>{en ? "Data handling and controls: " : "データの扱いと統制："}<button type="button" className="ht-lk" onClick={() => onTab("aisecurity")}>{en ? "Controls by AI tool" : "AIツールの統制"}</button></p> : null}
    </div>
  );
}
