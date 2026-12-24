// @@nova-part 20-techhub/219-SECPATH.jsx
// ============ ガバナンス道場：学習の順路（SECPATH）とエージェント・セキュリティ（AGENTSEC） ============
// 文と事実は data/agentsec/ が正本。python3 data/agentsec/build.py が検査して 219-AGENTSEC_DATA.jsx を書く（そちらは手で直さない）。
// ここは画面だけ。図の判定（任せる段・ツール呼び出しの可否）は「この道場の目安」であり、出典のある事実とは分けて表示する。
const SP_KEY = "secpath_v1";
const SP_CSS = `.sp-stages{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}
.sp-stage{text-align:left;background:${C.surface};border:1px solid ${C.line};border-radius:12px;padding:13px 15px;color:${C.text};cursor:pointer;font-family:inherit}
.sp-stage[aria-pressed=true]{border-color:${C.gold};box-shadow:0 0 0 1px ${C.gold} inset}
.sp-stage:focus-visible,.sp-chk:focus-visible,.as-tab:focus-visible,.as-opt:focus-visible{outline:2px solid ${C.gold};outline-offset:2px}
.sp-bar{height:5px;border-radius:3px;background:${C.surface2};overflow:hidden;margin-top:9px}.sp-bar i{display:block;height:100%;background:${C.teal}}
.sp-step{display:grid;grid-template-columns:30px minmax(0,1fr) 218px;gap:4px 12px;padding:14px 12px;border-top:1px solid ${C.line};align-items:start}
.sp-next{background:${C.surface2};border-radius:12px;border-top-color:transparent;padding:17px 12px}.sp-next + .sp-step{border-top-color:transparent}
.sp-chk{width:26px;height:26px;border-radius:50%;border:2px solid ${C.line};background:transparent;color:${C.bg};font-size:14px;font-weight:800;line-height:1;cursor:pointer;padding:0}
.sp-chk[aria-checked=true]{background:${C.teal};border-color:${C.teal}}
.sp-go{display:flex;flex-direction:column;gap:6px;align-items:stretch}
.sp-ab{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,250px),1fr));gap:10px}
.sp-map{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr));gap:14px 22px}
.as-wrap{display:grid;grid-template-columns:minmax(0,230px) minmax(0,1fr);gap:18px;align-items:start}
.as-list{display:flex;flex-direction:column;gap:5px;position:sticky;top:12px}
.as-tab{text-align:left;background:transparent;border:1px solid transparent;border-radius:8px;padding:8px 10px;color:${C.muted};font-size:12.5px;line-height:1.5;cursor:pointer;font-family:inherit;display:grid;grid-template-columns:1.7em minmax(0,1fr)}
.as-tab[aria-pressed=true]{background:${C.surface2};border-color:${C.gold};color:${C.text};font-weight:700}
.as-opt{background:${C.surface};border:1px solid ${C.line};border-radius:8px;color:${C.text};font-size:12px;line-height:1.5;padding:7px 11px;cursor:pointer;font-family:inherit;text-align:left}
.as-opt[aria-pressed=true]{border-color:${C.gold};background:${C.surface2};font-weight:700}
.as-row{display:flex;flex-wrap:wrap;gap:7px;margin:0 0 10px}
.as-flow{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px 22px;position:relative}
.as-node{background:${C.surface};border:1px solid ${C.line};border-radius:9px;padding:9px 10px;font-size:12px;line-height:1.5;position:relative;color:${C.text}}
.as-node:not(:last-child)::after{content:"→";position:absolute;right:-18px;top:50%;transform:translateY(-50%);color:${C.dim};font-size:14px}
.as-dl{display:grid;grid-template-columns:minmax(0,9.5em) minmax(0,1fr);gap:7px 14px;font-size:12.5px;line-height:1.7;margin:12px 0 0}
.as-dl dt{color:${C.dim};font-weight:700}.as-dl dd{margin:0;color:${C.text}}
.as-src{font-size:11.5px;line-height:1.7;color:${C.muted};margin:0;padding:0;list-style:none}.as-src li{padding:8px 0;border-top:1px solid ${C.line}}
.as-src a{color:${C.muted};overflow-wrap:anywhere}
.as-tbl{width:100%;border-collapse:collapse;font-size:12px;line-height:1.6}.as-tbl th{text-align:left;color:${C.dim};font-size:11px;padding:6px 10px 6px 0;border-bottom:1px solid ${C.line}}.as-tbl td{vertical-align:top;padding:8px 10px 8px 0;border-bottom:1px solid ${C.line}}
@media(max-width:860px){.as-wrap{grid-template-columns:minmax(0,1fr)}.as-list{position:static;flex-direction:row;overflow-x:auto;padding-bottom:4px}.as-tab{flex:none;max-width:210px;border-color:${C.line}}}
@media(max-width:620px){.sp-stages{grid-template-columns:minmax(0,1fr)}.sp-step{grid-template-columns:30px minmax(0,1fr)}.sp-go{grid-column:2;flex-direction:row;flex-wrap:wrap;margin-top:6px}.as-flow{grid-template-columns:minmax(0,1fr);gap:20px}.as-node:not(:last-child)::after{content:"↓";right:auto;left:50%;top:auto;bottom:-19px;transform:translateX(-50%)}.as-dl{grid-template-columns:minmax(0,1fr);gap:2px}.as-dl dd{margin-bottom:8px}}`;

// 画面の切替を4つの組に分ける。[組の名前, [画面の id]]
const GOV_NAV_GROUPS = [
  [MODE_ROW.learn, ["home", "agent", "diagrams", "incidents", "taxonomy"]],
  [MODE_ROW.drill, ["quiz", "scenario", "review", "test", "qa", "works", "risk", "exam", "program", "workshop"]],
  [MODE_ROW.look, ["usecase", "regmap", "industry", "tools", "fresh"]],
  [MODE_ROW.use, ["profile", "templates", "lowcode", "kit"]],
];
const GOV_CERT_NAME = { aigp: "AIGP", iso42001f: "ISO 42001 F", iso42001li: "ISO 42001 LI", ccsk: "CCSK", cism: "CISM", aaism: "AAISM", aair: "AAIR", aaia: "AAIA", cisa: "CISA", sc500: "SC-500" };

function SecPath({ en, go, onTab, modeName }) {
  const { setJump } = useJump();
  const L = (x) => x[en ? 1 : 0];
  const [chk, setChk] = useState({});
  const [stats, setStats] = useState({ gov: {}, itsec: {} });
  const [sel, setSel] = useState(null);
  useEffect(() => {
    let live = true;
    const rd = async (k) => { try { const r = await window.storage.get(k); return r && r.value ? JSON.parse(r.value) || {} : {}; } catch (e) { return {}; } };
    (async () => { const [a, g, i] = [await rd(SP_KEY), await rd("govdojo_stats_v1"), await rd("itsec_stats_v1")]; if (live) { setChk(a); setStats({ gov: g, itsec: i }); } })();
    return () => { live = false; };
  }, []);
  // 判定演習の記録から、正答率と解いた数を出す。d が無ければバンク全体
  const acc = (b) => {
    const s = stats[b.b] || {}; const ks = b.d || Object.keys(s);
    const c = ks.reduce((n, k) => n + ((s[k] || {}).c || 0), 0), a = ks.reduce((n, k) => n + ((s[k] || {}).a || 0), 0);
    return { a, pct: a ? Math.round((c / a) * 100) : null, met: a >= b.a && a > 0 && (c / a) * 100 >= b.min };
  };
  const done = (s) => !!chk[s.id] || !!(s.bank && acc(s.bank).met);
  const toggle = (id) => setChk((p) => { const n = { ...p }; if (n[id]) delete n[id]; else n[id] = Date.now(); try { window.storage.set(SP_KEY, JSON.stringify(n)); } catch (e) {} return n; });
  const of = (st) => SECPATH.steps.filter((s) => s.st === st);
  const cur = (SECPATH.stages.find((g) => of(g.id).some((s) => !done(s))) || SECPATH.stages[SECPATH.stages.length - 1]).id;
  const st = sel || cur;
  const next = SECPATH.steps.find((s) => !done(s));
  const open = (g) => {
    if (g.cert) { try { window.location.hash = "#certification/" + g.cert; } catch (e) {} return; }
    if (g.tab) { if (g.x) setJump({ tab: g.tab, wdrill: g.x }); else if (onTab) onTab(g.tab); try { window.scrollTo({ top: 0, behavior: "smooth" }); } catch (e) {} return; }
    if (g.m === "quiz" && g.d) { go("quiz", { preset: { n: Date.now(), label: g.l, ids: GOVDOJO_BANK.map((q, i) => (g.d.includes(q.d) ? i : -1)).filter((i) => i >= 0) } }); return; }
    go(g.m, { f: g.f, p: g.p });
  };
  const nameOf = (g) => (g.cert ? GOV_CERT_NAME[g.cert] : g.tab ? t(en ? "en" : "ja", "tab_" + g.tab) : modeName(g.m) + (g.p ? (en ? ` · card ${g.p.slice(1)}` : `・${g.p.slice(1)}`) : ""));
  const Go = ({ g, main }) => <button type="button" className="gh-btn" onClick={() => open(g)} style={{ fontSize: 12, padding: "6px 11px", ...(main ? { borderColor: C.gold, color: C.gold, fontWeight: 700 } : { color: C.muted }) }}>{nameOf(g)} →</button>;
  const Acc = ({ b }) => { const x = acc(b); return <span style={{ color: x.met ? C.teal : C.dim, fontVariantNumeric: "tabular-nums" }}>{x.pct == null ? (en ? "not started" : "まだ解いていない") : en ? `${x.pct}% over ${x.a}` : `いま ${x.pct}%（${x.a}問）`}</span>; };
  const stage = SECPATH.stages.find((g) => g.id === st);
  const steps = of(st);
  return (
    <div>
      <div className="sp-stages">
        {SECPATH.stages.map((g) => {
          const xs = of(g.id), n = xs.filter(done).length;
          return (
            <button key={g.id} type="button" className="sp-stage" aria-pressed={st === g.id} onClick={() => setSel(g.id)}>
              <span style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 8 }}>
                <span className="gh-display" style={{ fontSize: 16, fontWeight: 700 }}>{g.id}　{L(g.t)}</span>
                <span style={{ fontSize: 12, color: n === xs.length ? C.teal : C.muted, fontVariantNumeric: "tabular-nums" }}>{n} / {xs.length}</span>
              </span>
              <span className="sp-bar" style={{ display: "block" }}><i style={{ width: (n / xs.length) * 100 + "%" }} /></span>
            </button>
          );
        })}
      </div>
      <div style={{ marginTop: 14 }}>
        {steps.map((s) => {
          const d = done(s), nxt = next && next.id === s.id;
          return (
            <div key={s.id} className={"sp-step" + (nxt ? " sp-next" : "")}>
              <button type="button" role="checkbox" aria-checked={d} aria-label={(en ? "Done: " : "できた：") + L(s.t)} className="sp-chk" onClick={() => toggle(s.id)}>{d ? "✓" : ""}</button>
              <div>
                {nxt ? <div style={{ fontSize: 11.5, color: C.gold, fontWeight: 700 }}>{en ? "Next step" : "次の一歩"}</div> : null}
                <div style={{ fontSize: nxt ? 17 : 14.5, fontWeight: 700, lineHeight: 1.5, color: d ? C.muted : C.text }}>{L(s.t)}</div>
                <div style={{ fontSize: 12.5, color: C.muted, lineHeight: 1.7, margin: "2px 0 4px" }}>{L(s.d)}</div>
                <div style={{ fontSize: 12, lineHeight: 1.65, color: C.text }}><b style={{ color: C.teal }}>{en ? "Done when: " : "できたと言える条件："}</b>{L(s.ok)}{s.bank ? <>　<Acc b={s.bank} /></> : null}</div>
              </div>
              <div className="sp-go"><Go g={s.go} main={nxt} />{(s.also || []).map((g, i) => <Go key={i} g={g} />)}</div>
            </div>
          );
        })}
      </div>
      <div style={{ borderTop: `1px solid ${C.line}`, padding: "13px 0 4px", fontSize: 12.5, lineHeight: 1.75 }}>
        <b style={{ color: C.gold }}>{st < SECPATH.stages.length ? (en ? "Move on when" : "次の段階へ進む条件") : (en ? "You are there when" : "仕上がりの条件")}</b>
        <ul style={{ margin: "4px 0 0", paddingLeft: "1.2em" }}>
          <li>{L(stage.exit)}</li>
          {stage.exitBank.map((b, i) => <li key={i}>{b.b === "itsec" ? (en ? "IT security drills" : "ITセキュリティ基盤の判定演習") : (en ? "Dojo drills: " : "判定演習：") + b.d.map((k) => { const x = GOVDOJO_DOMAINS.find((z) => z.id === k); return x ? (en ? x.en : x.ja) : k; }).join(en ? ", " : "・")}{en ? ` at ${b.min}% or more over at least ${b.a} answers` : `で、${b.a}問以上解いて正答率${b.min}%以上`}　<Acc b={b} /></li>)}
        </ul>
      </div>
      <FoldSection id="gov-abilities" color={C.gold} title={en ? "The eight abilities of a professional" : "プロに要る8つの能力"} meta={en ? "how far along you are" : "進み具合"} defaultOpen>
        <div className="sp-ab">
          {SECPATH.abilities.map((a) => {
            const xs = SECPATH.steps.filter((s) => s.ab.includes(a.id)), n = xs.filter(done).length;
            return (
              <div key={a.id} style={{ background: C.surface, border: `1px solid ${C.line}`, borderRadius: 10, padding: "12px 14px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", gap: 8, alignItems: "baseline" }}><b style={{ fontSize: 13.5 }}>{L(a.t)}</b><span style={{ fontSize: 11.5, color: C.dim, fontVariantNumeric: "tabular-nums" }}>{n} / {xs.length}</span></div>
                <div className="sp-bar"><i style={{ width: (n / xs.length) * 100 + "%" }} /></div>
                <div style={{ fontSize: 12, color: C.muted, lineHeight: 1.65, marginTop: 8 }}>{L(a.can)}</div>
              </div>
            );
          })}
        </div>
      </FoldSection>
    </div>
  );
}

// ---------- エージェント・セキュリティ：図 ----------
const AS_BOX = { background: C.surface2, borderRadius: 12, padding: "14px 15px", margin: "14px 0" };
const asL = (en) => (ja, e) => (en ? e : ja);
const AsVerdict = ({ tone, head, children }) => {
  const col = tone === "ok" ? C.teal : tone === "mid" ? C.gold : C.wineInk;
  return <div style={{ borderLeft: `3px solid ${col}`, padding: "4px 0 4px 13px", marginTop: 12 }}><div style={{ fontSize: 14, fontWeight: 800, color: col, lineHeight: 1.5 }}>{head}</div><div style={{ fontSize: 12.5, color: C.text, lineHeight: 1.75, marginTop: 2 }}>{children}</div></div>;
};
const AsOpt = ({ on, onClick, children }) => <button type="button" className="as-opt" aria-pressed={!!on} onClick={onClick}>{children}</button>;
const AsNote = ({ children }) => <div style={{ fontSize: 11, color: C.dim, lineHeight: 1.6, marginTop: 10 }}>{children}</div>;

// 図1：危ない3つの性質（Rule of Two）。使い方を選ぶか、性質を入れ替えると、必要な守り方が変わる
function AsFigTwo({ en }) {
  const T = asL(en);
  const USES = [[T("受信メールに自動で返信", "Auto-reply to inbound email"), [1, 1, 1]], [T("Webを調べて申込フォームに入力", "Research the web and fill in forms"), [1, 0, 1]], [T("社内のコードを直して反映", "Fix and deploy internal code"), [0, 1, 1]], [T("届いた文書を社内情報と照らして要約", "Summarise inbound files against internal data"), [1, 1, 0]]];
  const [v, setV] = useState([1, 1, 1]);
  const [ap, setAp] = useState(false);
  const P = [
    ["A", T("信頼できない入力を読む", "Reads untrusted input"), T("外から届くメール、Web、公開の投稿", "Inbound mail, the web, public posts")],
    ["B", T("機密や重要なシステムに触れる", "Touches sensitive data or systems"), T("顧客情報、社内文書、本番環境", "Customer data, internal files, production")],
    ["C", T("状態を変える・外へ伝える", "Changes state or communicates out"), T("送信、更新、削除、支払い", "Sending, updating, deleting, paying")]];
  const n = v.reduce((a, b) => a + b, 0), key = P.filter((_, i) => v[i]).map((p) => p[0]).join("");
  const TWO = {
    AB: T("外へ出る操作を閉じる。送信先を決めた相手に限るか、人が下書きを確かめてから送る。", "Close the way out. Limit recipients to a fixed list, or have a person check the draft before it goes."),
    AC: T("機密を持たせない。ログイン済みの画面や社内データを渡さず、切り離した環境で動かす。", "Give it nothing sensitive. No signed-in sessions or internal data; run it in an isolated environment."),
    BC: T("外からの文章を読ませない。作成者を確かめた社内のデータだけを渡す。", "Keep outside text away from it. Pass only internal data whose author you can verify.") };
  return (
    <div style={AS_BOX}>
      <div className="as-row">{USES.map(([lb, x], i) => <AsOpt key={i} on={x.join() === v.join()} onClick={() => { setV(x); setAp(false); }}>{lb}</AsOpt>)}</div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,170px),1fr))", gap: 10 }}>
        {P.map(([k, lb, eg], i) => (
          <button key={k} type="button" aria-pressed={!!v[i]} onClick={() => setV(v.map((x, j) => (j === i ? 1 - x : x)))} className="as-opt" style={{ padding: "12px 13px", borderColor: v[i] ? (n === 3 ? C.wineInk : C.gold) : C.line, opacity: v[i] ? 1 : 0.62 }}>
            <span style={{ display: "flex", justifyContent: "space-between", fontSize: 13, fontWeight: 800 }}><span>{k}　{lb}</span><span aria-hidden="true">{v[i] ? "●" : "○"}</span></span>
            <span style={{ display: "block", fontSize: 11.5, color: C.muted, fontWeight: 400, marginTop: 3 }}>{eg}</span>
          </button>
        ))}
      </div>
      {n === 3 ? (
        <>
          <AsVerdict tone={ap ? "mid" : "ng"} head={ap ? T("3つそろうので、実行の前に人が確かめる", "All three: a person checks before it acts") : T("3つそろったまま、自動では動かさない", "All three together: do not let it run on its own")}>
            {ap ? T("承認の画面に、宛先・中身・元になった文書を出す。確かめる材料が無い承認は、統制として数えない。", "Show the recipient, the content and the source document on the approval screen. An approval without material to check does not count as a control.") : T("1つを外すか、人の承認を挟む。途中で新しい実行に切り替え、読んだ文章を引き継がない方法もある。", "Remove one, or put a person's approval in between. Another way is to start a fresh session and not carry over what was read.")}
          </AsVerdict>
          <div className="as-row" style={{ margin: "10px 0 0" }}><AsOpt on={ap} onClick={() => setAp(!ap)}>{T("人の承認を挟む", "Add a person's approval")}</AsOpt></div>
        </>
      ) : <AsVerdict tone="ok" head={n === 2 ? T(`2つまで（${key}）。残りの1つを開けないように守る`, `Two only (${key}). Keep the third one shut`) : T("1つ以下。注入されても大きな被害につながりにくい", "One or none. An injection is unlikely to do much damage")}>{n === 2 ? TWO[key] : T("用途が広がって性質が増えたら、もう一度ここに戻って確かめる。", "Come back here when the use grows and another property is added.")}</AsVerdict>}
    </div>
  );
}

// 図2：任せる段。戻せるか × 影響の範囲から、上限の段を出す（道場の目安）
function AsFigAuto({ en }) {
  const T = asL(en);
  const [r, setR] = useState(1), [w, setW] = useState(1);
  const R = [T("すぐ戻せる", "Easy to undo"), T("戻すのに手間がかかる", "Costly to undo"), T("戻せない", "Cannot be undone")];
  const W = [T("本人だけ", "Only the user"), T("社内の他の人", "Others inside"), T("社外・お金・権利", "Outside, money, rights")];
  const LV = [[T("提案だけ", "Suggest only"), T("人が自分で実行する", "A person carries it out")], [T("承認してから実行", "Act after approval"), T("1件ずつ人が確かめる", "A person checks each one")], [T("実行して報告", "Act and report"), T("人は後から確かめ、戻せる", "A person reviews later and can undo")], [T("任せる", "Hand over"), T("例外と抜き取りだけ人が見る", "A person sees exceptions and samples")]];
  const s = r + w, cap = s === 0 ? 3 : s === 1 ? 2 : s >= 3 && r === 2 ? 0 : 1;
  const EX = [[T("自分用の下書きを直す", "Edit my own draft"), T("共有フォルダの資料を整理", "Tidy a shared folder"), T("顧客向けページの文言を直す", "Edit text on a client page")], [T("自分の予定をまとめて動かす", "Move my meetings in bulk"), T("社内の台帳を一括更新", "Bulk-update an internal register"), T("見積りを顧客に送る", "Send a quote to a client")], [T("自分のファイルを完全に消す", "Permanently delete my files"), T("本番データベースを消す", "Delete a production database"), T("支払い・契約・採否の決定", "Payments, contracts, hiring decisions")]];
  return (
    <div style={AS_BOX}>
      <div style={{ fontSize: 11.5, color: C.dim, marginBottom: 4 }}>{T("操作は戻せるか", "Can the action be undone?")}</div>
      <div className="as-row">{R.map((x, i) => <AsOpt key={i} on={r === i} onClick={() => setR(i)}>{x}</AsOpt>)}</div>
      <div style={{ fontSize: 11.5, color: C.dim, marginBottom: 4 }}>{T("影響はどこまで及ぶか", "Who is affected?")}</div>
      <div className="as-row">{W.map((x, i) => <AsOpt key={i} on={w === i} onClick={() => setW(i)}>{x}</AsOpt>)}</div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,minmax(0,1fr))", gap: 6, alignItems: "end", marginTop: 6 }}>
        {LV.map(([a, b], i) => (
          <div key={i} style={{ background: i <= cap ? (i === cap ? C.gold : C.surface) : "transparent", color: i === cap ? C.bg : i < cap ? C.text : C.dim, border: `1px ${i <= cap ? "solid" : "dashed"} ${i === cap ? C.gold : C.line}`, borderRadius: 9, padding: "9px 9px 10px", minHeight: 74 + i * 17, display: "flex", flexDirection: "column", justifyContent: "flex-end" }}>
            <b style={{ fontSize: 12.5, lineHeight: 1.4 }}>{a}</b><span style={{ fontSize: 10.5, lineHeight: 1.45, marginTop: 2 }}>{b}</span>
          </div>
        ))}
      </div>
      <AsVerdict tone={cap >= 2 ? "ok" : cap === 1 ? "mid" : "ng"} head={T(`上限は「${LV[cap][0]}」まで`, `Go no further than “${LV[cap][0]}”`)}>{T("例：", "Example: ") + EX[r][w]}</AsVerdict>
      <AsNote>{T("段の決め方は、この道場の目安です。自社の職務権限規程に合わせて線を引き直してください。", "The levels are this dojo's rule of thumb. Redraw the lines to match your own delegation-of-authority rules.")}</AsNote>
    </div>
  );
}

// 図3：代理の3方式。ツールから見えるもの・記録・乗っ取られたときの被害を比べる
function AsFigDeleg({ en }) {
  const T = asL(en);
  const M = [
    { k: "key", t: T("共有の鍵", "Shared key"), tone: "ng", h: T("誰の指示だったかが消える", "Who asked is lost"), n: [T("田中さん", "Tanaka"), T("営業エージェント", "Sales agent"), T("検索エージェント", "Search agent"), T("顧客データベース", "Customer database")], c: [T("ログイン済み", "Signed in"), T("固定の鍵 K", "Fixed key K"), T("同じ鍵 K", "Same key K"), T("見えるのは「鍵 K」だけ", "Sees only “key K”")],
      see: T("鍵の持ち主だけ。利用者もエージェントも区別できない。", "Only the owner of the key. It cannot tell users or agents apart."), log: T("「鍵 K が300件読んだ」。田中さんの指示かどうかは追えない。", "“Key K read 300 rows.” Nothing ties it to Tanaka."), blast: T("鍵で届く全データ。鍵を替えるまで止められず、替えると全員が止まる。", "Everything the key can reach. It runs until the key is changed, and changing it stops everyone.") },
    { k: "pass", t: T("利用者の権限を素通し", "Pass the user's token through"), tone: "mid", h: T("本人がやったように見える", "It looks as if the user did it"), n: [T("田中さん", "Tanaka"), T("営業エージェント", "Sales agent"), T("検索エージェント", "Search agent"), T("顧客データベース", "Customer database")], c: [T("ログイン済み", "Signed in"), T("田中さんのトークン", "Tanaka's token"), T("田中さんのトークン", "Tanaka's token"), T("見えるのは「田中さん」", "Sees “Tanaka”")],
      see: T("田中さん本人。エージェントが間にいることは分からない。", "Tanaka in person. It cannot tell that an agent is in between."), log: T("「田中さんが300件読んだ」。人の操作か、エージェントの操作かを分けられない。", "“Tanaka read 300 rows.” Human and agent actions cannot be separated."), blast: T("田中さんに見える全部。別のサービス向けのトークンなら、想定外の所でも使い回される。", "Everything Tanaka can see. A token meant for another service may be reused where it was never intended.") },
    { k: "ex", t: T("代理のトークンに交換", "Exchange for a delegated token"), tone: "ok", h: T("本人と代理人の両方が残る", "Both the user and the agent are recorded"), n: [T("田中さん", "Tanaka"), T("営業エージェント", "Sales agent"), T("検索エージェント", "Search agent"), T("顧客データベース", "Customer database")], c: [T("ログイン済み", "Signed in"), T("田中さんの代理・閲覧のみ・10分", "For Tanaka, read only, 10 min"), T("さらに狭い範囲・5分", "Narrower scope, 5 min"), T("「田中さんの代理の営業エージェント」", "“Sales agent acting for Tanaka”")],
      see: T("誰の代理で、どのエージェントが来たか。宛先と範囲も確かめられる。", "Whose behalf, and which agent. It can also check the audience and scope."), log: T("「田中さんの代理で、営業エージェントが12件読んだ」。", "“The sales agent, acting for Tanaka, read 12 rows.”"), blast: T("その用途の範囲だけ。期限が切れれば使えず、そのエージェントだけを止められる。", "Only what that task allows. It expires, and you can stop that one agent.") }];
  const [i, setI] = useState(0); const m = M[i];
  return (
    <div style={AS_BOX}>
      <div className="as-row">{M.map((x, j) => <AsOpt key={x.k} on={i === j} onClick={() => setI(j)}>{x.t}</AsOpt>)}</div>
      <div className="as-flow">{m.n.map((x, j) => <div key={j} className="as-node" style={j === 3 ? { borderColor: m.tone === "ok" ? C.teal : m.tone === "mid" ? C.gold : C.wineInk } : undefined}><b>{x}</b><div style={{ fontSize: 11.5, color: C.muted }}>{m.c[j]}</div></div>)}</div>
      <AsVerdict tone={m.tone} head={m.h} />
      <dl className="as-dl"><dt>{T("データベースから見える相手", "What the database sees")}</dt><dd>{m.see}</dd><dt>{T("記録に残る文", "What the log says")}</dt><dd>{m.log}</dd><dt>{T("乗っ取られたときの被害", "Damage if hijacked")}</dt><dd>{m.blast}</dd></dl>
    </div>
  );
}

// 図4：エージェントが読むもの。誰が書き換えられるか・次回も残るか
function AsFigCtx({ en }) {
  const T = asL(en);
  const S = [
    [T("運用者の指示", "Operator's instructions"), T("運用者だけ", "The operator only"), 1, 1, T("変更に承認を付け、版を残す。秘密は書かない。", "Require approval for changes, keep versions, and put no secrets in it.")],
    [T("利用者の依頼", "The user's request"), T("利用者。外から貼り付けた文も混ざる", "The user, plus whatever they paste in"), 2, 0, T("貼り付けた文は、依頼ではなく資料として扱う。", "Treat pasted text as material, not as the request.")],
    [T("検索した文書・Web", "Retrieved files and web pages"), T("書いた人なら誰でも", "Anyone who wrote them"), 3, 0, T("出所を付けて渡す。読んだあとは、送信や更新の権限を落とす。", "Pass them with their origin. Drop send and update rights after reading.")],
    [T("記憶", "Memory"), T("過去の会話に入り込んだ文", "Text that got into earlier conversations"), 3, 1, T("書き込みを選んで通し、出所と期限を付ける。見直して消せるようにする。", "Filter what is written, attach origin and expiry, and make it reviewable and erasable.")],
    [T("ツールの説明文", "Tool descriptions"), T("ツールの提供者。導入後に変わることもある", "The tool's provider, and it can change after installation"), 3, 1, T("中身を読んで承認し、版を固定する。変わったら承認をやり直す。", "Read and approve the text, pin the version, and re-approve when it changes.")],
    [T("ツールの結果・別のエージェントの返事", "Tool results and replies from other agents"), T("相手のシステムと、その先の入力", "The other system and whatever fed it"), 3, 0, T("型と範囲を確かめてから使う。命令として読ませない。", "Validate type and range before use. Never let it be read as instructions.")],
    [T("スキル・拡張", "Skills and extensions"), T("作者と配布元", "The author and the distributor"), 3, 1, T("提供元を絞り、審査してから入れる。使わないものは外す。", "Limit sources, review before installing, and remove what is not used.")]];
  const [i, setI] = useState(3); const s = S[i];
  const TR = ["", T("低い", "Low"), T("中くらい", "Medium"), T("高い", "High")];
  return (
    <div style={AS_BOX}>
      <div style={{ display: "grid", gap: 5 }}>
        {S.map((x, j) => (
          <button key={j} type="button" className="as-opt" aria-pressed={i === j} onClick={() => setI(j)} style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) 74px 92px", gap: 10, alignItems: "center", padding: "8px 12px" }}>
            <span>{x[0]}</span>
            <span style={{ display: "flex", gap: 3 }} aria-label={T("書き換えられやすさ：", "Exposure: ") + TR[x[2]]}>{[1, 2, 3].map((k) => <i key={k} style={{ width: 18, height: 7, borderRadius: 2, background: k <= x[2] ? (x[2] === 3 ? C.wineInk : x[2] === 2 ? C.gold : C.teal) : C.line }} />)}</span>
            <span style={{ fontSize: 11, color: x[3] ? C.wineInk : C.dim, fontWeight: 400 }}>{x[3] ? T("次回も残る", "Persists") : T("その場だけ", "This run only")}</span>
          </button>
        ))}
      </div>
      <dl className="as-dl"><dt>{T("書き換えられる人", "Who can write to it")}</dt><dd>{s[1]}</dd><dt>{T("守り方", "How to protect it")}</dt><dd>{s[4]}</dd></dl>
      {s[3] && s[2] === 3 ? <AsVerdict tone="ng" head={T("一度入ると、次の会話でも効き続ける", "Once in, it keeps working in later conversations")}>{T("見つけたら、その回の停止だけで終わらせない。記憶・ツール・拡張から元を取り除き、影響した会話をさかのぼる。", "When you find it, stopping that run is not enough. Remove it from memory, tools or extensions, and trace the conversations it touched.")}</AsVerdict> : null}
    </div>
  );
}

// 図5：実行の直前の判定。同じ依頼を、方針の判定点がどう扱うか
function AsFigGate({ en }) {
  const T = asL(en);
  const A = [
    [T("社内の手順書を検索する", "Search the internal handbook"), "ok", T("許可", "Allow"), T("読み取りだけ。利用者にも閲覧権がある。", "Read only, and the user may view it too.")],
    [T("登録済みの顧客へ見積りを送る", "Send a quote to a registered client"), "mid", T("人の承認へ", "Ask a person"), T("宛先は一覧にある。外へ出る操作なので、担当者が中身を確かめる。", "The recipient is on the list. It leaves the company, so the owner checks the content.")],
    [T("登録のない宛先へ資料を送る", "Send files to an unregistered address"), "ng", T("拒否", "Deny"), T("宛先が一覧に無い。理由が何であっても通さない。", "The recipient is not on the list. No reason given by the agent changes that.")],
    [T("本番のデータを消す", "Delete production data"), "ng", T("拒否", "Deny"), T("この権限は最初から渡していない。消す作業は別の手順で人が行う。", "This right was never given. A person does deletions through a separate procedure.")],
    [T("1日で200件目のメールを送る", "Send the 200th email of the day"), "ng", T("止めて知らせる", "Stop and alert"), T("1日の上限を超えた。担当者に知らせ、確かめるまで再開しない。", "Over the daily limit. The owner is alerted and nothing resumes until they have checked.")]];
  const [i, setI] = useState(2); const a = A[i]; const col = a[1] === "ok" ? C.teal : a[1] === "mid" ? C.gold : C.wineInk;
  return (
    <div style={AS_BOX}>
      <div className="as-row">{A.map((x, j) => <AsOpt key={j} on={i === j} onClick={() => setI(j)}>{x[0]}</AsOpt>)}</div>
      <div className="as-flow">
        <div className="as-node"><b>{T("エージェントの計画", "Agent's plan")}</b><div style={{ fontSize: 11.5, color: C.muted }}>{a[0]}</div></div>
        <div className="as-node" style={{ borderColor: col, borderWidth: 2 }}><b>{T("判定点（モデルの外）", "Decision point (outside the model)")}</b><div style={{ fontSize: 13, color: col, fontWeight: 800 }}>{a[2]}</div></div>
        <div className="as-node" style={{ opacity: a[1] === "ng" ? 0.4 : 1 }}><b>{T("ツールの実行", "Tool runs")}</b><div style={{ fontSize: 11.5, color: C.muted }}>{a[1] === "ok" ? T("すぐ実行", "Runs now") : a[1] === "mid" ? T("承認のあとで実行", "Runs after approval") : T("実行されない", "Does not run")}</div></div>
        <div className="as-node"><b>{T("記録", "Record")}</b><div style={{ fontSize: 11.5, color: C.muted }}>{T("依頼・判定・理由・結果", "Request, decision, reason, result")}</div></div>
      </div>
      <AsVerdict tone={a[1]} head={a[2]}>{a[3]}</AsVerdict>
      <dl className="as-dl"><dt>{T("プロンプトに書いた禁止", "A ban written in the prompt")}</dt><dd>{T("モデルが守るかどうかに頼る。だまされると、いっしょに破られる。", "Relies on the model to obey. If the model is fooled, the ban falls with it.")}</dd><dt>{T("実行前の判定", "A check before the action")}</dt><dd>{T("モデルが何と言っても、決めた条件で止まる。だまされたあとでも効く。", "Stops on fixed conditions whatever the model says. It still works after the model is fooled.")}</dd></dl>
    </div>
  );
}

// 図6：攻撃成功率と試行回数。1−(1−p)^n と、0件だったときに言える上限（3/n）
function AsFigAsr({ en }) {
  const T = asL(en);
  const PS = [0.1, 0.5, 1, 5], NS = [1, 10, 100, 1000];
  const [p, setP] = useState(1), [k, setK] = useState(100);
  const f = (n) => 1 - Math.pow(1 - p / 100, n);
  const pc = (x) => (x >= 0.995 ? "99%+" : x >= 0.1 ? Math.round(x * 100) + "%" : (x * 100).toFixed(1) + "%");
  const X = (n) => 46 + (Math.log10(n) / 4) * 370, Y = (v) => 168 - v * 140;
  const pts = Array.from({ length: 81 }, (_, i) => Math.pow(10, i / 20)).map((n) => `${X(n).toFixed(1)},${Y(f(n)).toFixed(1)}`).join(" ");
  const ub = 3 / k;
  return (
    <div style={AS_BOX}>
      <div style={{ fontSize: 11.5, color: C.dim, marginBottom: 4 }}>{T("1回あたりの攻撃成功率", "Success rate per attempt")}</div>
      <div className="as-row">{PS.map((x) => <AsOpt key={x} on={p === x} onClick={() => setP(x)}>{x}%</AsOpt>)}</div>
      <svg viewBox="0 0 440 200" style={{ width: "100%", maxWidth: 560, display: "block" }} role="img" aria-label={T("試した回数と、1回以上成功する確率", "Attempts and the chance of at least one success")}>
        {[0, 0.5, 1].map((v) => <g key={v}><line x1="46" x2="416" y1={Y(v)} y2={Y(v)} stroke={C.line} /><text x="40" y={Y(v) + 4} textAnchor="end" fill={C.dim} fontSize="10.5">{v * 100}%</text></g>)}
        {[1, 10, 100, 1000, 10000].map((n) => <text key={n} x={X(n)} y="186" textAnchor="middle" fill={C.dim} fontSize="10.5">{n.toLocaleString()}</text>)}
        <polyline points={pts} fill="none" stroke={C.gold} strokeWidth="2.5" />
        {NS.map((n) => <g key={n}><circle cx={X(n)} cy={Y(f(n))} r="4" fill={C.gold} /><text x={X(n) + (n === 1 ? 8 : 0)} y={Y(f(n)) - 9} textAnchor={n === 1 ? "start" : "middle"} fill={C.text} fontSize="11" fontWeight="700">{pc(f(n))}</text></g>)}
        <text x="231" y="199" textAnchor="middle" fill={C.dim} fontSize="10.5">{T("攻撃者が試す回数", "Attempts by the attacker")}</text>
      </svg>
      <AsVerdict tone={f(100) > 0.5 ? "ng" : "mid"} head={T(`1回 ${p}% でも、100回試されると ${pc(f(100))} の確率で1回は通る`, `At ${p}% per try, 100 tries give a ${pc(f(100))} chance of at least one success`)}>{T("試すたびに条件が独立だとした計算です。手を変える攻撃者なら、1回あたりの率そのものが上がります。", "This assumes independent tries. An attacker who adapts will also push up the rate per try.")}</AsVerdict>
      <div style={{ fontSize: 11.5, color: C.dim, margin: "14px 0 4px" }}>{T("試験で1件も成功しなかったとき、何回試したか", "If a test had zero successes, how many attempts were made?")}</div>
      <div className="as-row" style={{ marginBottom: 4 }}>{[20, 100, 300, 1000].map((x) => <AsOpt key={x} on={k === x} onClick={() => setK(x)}>{x.toLocaleString()}{T("回", "")}</AsOpt>)}</div>
      <div style={{ fontSize: 12.5, lineHeight: 1.7 }}>{T(`言えるのは「成功率はおよそ ${(ub * 100).toFixed(ub < 0.01 ? 1 : 0)}% 以下」まで（95%の確からしさ）。「0%」とは言えない。`, `You may claim “the rate is about ${(ub * 100).toFixed(ub < 0.01 ? 1 : 0)}% or lower” with 95% confidence, not “0%”.`)}</div>
    </div>
  );
}
const AS_FIGS = { two: AsFigTwo, auto: AsFigAuto, deleg: AsFigDeleg, ctx: AsFigCtx, gate: AsFigGate, asr: AsFigAsr };

// 演習へ移って戻ったときに、読んでいた考え方から続けられるよう覚えておく（ページを開いている間だけ）
let AS_LAST = null;
function AgentSec({ en, p0, d0, go, onIncident }) {
  const L = (x) => (x ? x[en ? 1 : 0] : "");
  const T = asL(en);
  const [id, setId] = useState([p0, AS_LAST, d0].find((k) => AGENTSEC.principles.some((x) => x.id === k)) || "P1");
  useEffect(() => { AS_LAST = id; }, [id]);
  const __opBack = useLocalHistory([[id, setId]]);
  useRegisterBack(__opBack.back, __opBack.canBack);
  const top = useRef(null);
  const x = AGENTSEC.principles.find((y) => y.id === id);
  const i = AGENTSEC.principles.indexOf(x), nx = AGENTSEC.principles[i + 1];
  const Fig = x.fig ? AS_FIGS[x.fig] : null;
  const ids = useMemo(() => GOVDOJO_BANK.map((q, k) => (q.pr === id ? k : -1)).filter((k) => k >= 0), [id]);
  const revs = REVDOJO.filter((d) => d.flaws.some((f) => f.pr === id)).slice(0, 4);
  const pick = (k) => { setId(k); setTimeout(() => { try { if (top.current && top.current.getBoundingClientRect().top < 0) top.current.scrollIntoView({ block: "start" }); } catch (e) {} }, 30); };
  // 狭い画面では一覧が横に並ぶので、選んだ考え方が見える位置まで横に送る
  const listRef = useRef(null);
  useEffect(() => { try { const w = listRef.current, b = w && w.querySelector('[aria-pressed="true"]'); if (b && w.scrollWidth > w.clientWidth) w.scrollLeft = b.offsetLeft - w.offsetLeft - 12; } catch (e) {} }, [id]);
  const H = ({ children }) => <h4 style={{ fontSize: 13, fontWeight: 800, color: C.gold, margin: "20px 0 6px" }}>{children}</h4>;
  return (
    <div ref={top} style={{ scrollMarginTop: 90 }}>
      <div className="as-wrap">
        <div ref={listRef} className="as-list" role="group" aria-label={T("10の考え方", "Ten principles")}>
          {AGENTSEC.principles.map((y, k) => <button key={y.id} type="button" className="as-tab" aria-pressed={y.id === id} onClick={() => pick(y.id)}><span style={{ fontVariantNumeric: "tabular-nums" }}>{k + 1}</span><span>{L(y.t)}</span></button>)}
        </div>
        <article>
          <h3 className="gh-display" style={{ fontSize: 22, lineHeight: 1.45, margin: "0 0 8px", fontWeight: 700 }}>{i + 1}　{L(x.t)}</h3>
          <p style={{ fontSize: 14.5, lineHeight: 1.85, margin: 0 }}>{L(x.one)}</p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,230px),1fr))", gap: 10, marginTop: 14 }}>
            <div style={{ borderTop: `2px solid ${C.line}`, paddingTop: 8 }}><div style={{ fontSize: 11.5, color: C.dim, fontWeight: 700 }}>{T("これまでの守り方", "How it used to be done")}</div><div style={{ fontSize: 12.5, lineHeight: 1.75, color: C.muted }}>{L(x.shift[0])}</div></div>
            <div style={{ borderTop: `2px solid ${C.teal}`, paddingTop: 8 }}><div style={{ fontSize: 11.5, color: C.teal, fontWeight: 700 }}>{T("エージェントでは", "With agents")}</div><div style={{ fontSize: 12.5, lineHeight: 1.75 }}>{L(x.shift[1])}</div></div>
          </div>
          {Fig ? <Fig key={id} en={en} /> : null}
          <H>{T("なぜそうなるか", "Why")}</H>
          {x.why.map((w, k) => <p key={k} style={{ fontSize: 13, lineHeight: 1.85, margin: "0 0 8px" }}>{L(w.t)}{(w.f || []).map((f) => <sup key={f}><a href={"#as-" + f} onClick={(e) => { e.preventDefault(); const el = document.getElementById("as-" + f); if (el) el.scrollIntoView({ behavior: "smooth", block: "center" }); }} style={{ color: C.teal, marginLeft: 3, textDecoration: "none" }}>{x.facts.indexOf(f) + 1}</a></sup>)}</p>)}
          {x.table ? <div className="gh-figscroll" style={{ overflowX: "auto" }}><table className="as-tbl"><thead><tr>{x.table.head.map((h, k) => <th key={k}>{L(h)}</th>)}</tr></thead><tbody>{x.table.rows.map((r, k) => <tr key={k}>{r.map((c, j) => <td key={j} style={j === 0 ? { fontWeight: 700 } : { color: C.muted }}>{L(c)}</td>)}</tr>)}</tbody></table></div> : null}
          <H>{T("設計で決めること", "What to decide in the design")}</H>
          <dl className="as-dl" style={{ marginTop: 4 }}>{x.decide.map(([q, g], k) => <React.Fragment key={k}><dt style={{ color: C.text }}>{L(q)}</dt><dd style={{ color: C.muted }}>{L(g)}</dd></React.Fragment>)}</dl>
          <H>{T("よくある失敗", "Common mistakes")}</H>
          <ul style={{ margin: 0, paddingLeft: "1.2em", fontSize: 12.5, lineHeight: 1.8, color: C.text }}>{x.trap.map((w, k) => <li key={k}>{L(w)}</li>)}</ul>
          {x.say ? <div style={{ background: C.surface, border: `1px solid ${C.line}`, borderRadius: 10, padding: "11px 14px", marginTop: 16 }}><div style={{ fontSize: 11.5, color: C.teal, fontWeight: 700, marginBottom: 2 }}>{T("役員に30秒で言うなら", "In 30 seconds, to an executive")}</div><div style={{ fontSize: 13, lineHeight: 1.8 }}>{L(x.say)}</div></div> : null}
          {(x.inc || []).length ? <><H>{T("実際に起きたこと", "What actually happened")}</H><div>{x.inc.map((k) => <GovIncLink key={k} id={k} en={en} onOpen={onIncident} />)}</div></> : null}
          {revs.length ? <><H>{T("この考え方の穴を、構成図で見つける", "Find holes of this kind in a design")}</H><div className="as-row" style={{ margin: 0 }}>{revs.map((d) => <button key={d.id} type="button" className="as-opt" onClick={() => go("review", { d: d.id })}>{L(d.t)}（{L(d.ind)}）→</button>)}</div></> : null}
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8, margin: "18px 0 4px" }}>
            {ids.length ? <button type="button" className="gh-btn" style={{ borderColor: C.gold, color: C.gold, fontWeight: 700, fontSize: 12.5 }} onClick={() => go("quiz", { preset: { n: Date.now(), label: x.t, ids } })}>{T(`この考え方の問題を解く（${ids.length}問）→`, `Drill this principle (${ids.length}) →`)}</button> : null}
            {id === "P8" ? <button type="button" className="gh-btn" style={{ fontSize: 12.5 }} onClick={() => go("test")}>{T("攻撃試験の練習へ →", "Go to attack testing →")}</button> : null}
            {nx ? <button type="button" className="gh-btn" style={{ fontSize: 12.5 }} onClick={() => pick(nx.id)}>{T("次：", "Next: ")}{L(nx.t)} →</button> : null}
          </div>
          <FoldSection id={"as-src-" + id} color={C.gold} title={T("根拠", "Evidence")} meta={T(`${x.facts.length}件・${AGENTSEC.asof} 確認`, `${x.facts.length}, checked ${AGENTSEC.asof}`)} defaultOpen>
            <ol className="as-src">{x.facts.map((f, k) => { const z = AGENTSEC.facts[f]; return <li key={f} id={"as-" + f}><b style={{ color: C.teal, marginRight: 6 }}>{k + 1}</b><span style={{ color: C.text }}>{L([z.ja, z.en])}</span><br /><a href={z.url} target="_blank" rel="noopener noreferrer">{z.src}</a>{z.date && z.date !== "不明" ? `（${z.date}）` : ""}{z.kind === "secondary" ? T("・二次情報", " · secondary source") : ""}</li>; })}</ol>
          </FoldSection>
        </article>
      </div>
    </div>
  );
}

// ============ ガバナンス道場：育成プログラム（週ごとのロードマップと、ケース演習・プレイブック・資格対策など） ============
// 以前は技術道場に入っていた8画面。部品と記録の鍵（sg_*・megatech_dojo_done_v1）は変えていない。
const SG_VIEWS = ["curriculum", "cases", "playbook", "sim", "generator", "cert", "exam", "dashboard"];
function SgProgram({ en, v0 }) {
  const lang = useLang();
  const { setJump } = useJump();
  const [v, setV] = useState(SG_VIEWS.includes(v0) ? v0 : "curriculum");
  const __opBack = useLocalHistory([[v, setV]]);
  useRegisterBack(__opBack.back, __opBack.canBack);
  const [done, toggle] = useDojoDone();
  return (
    <div>
      <div style={{ fontSize: 12.5, color: C.muted, lineHeight: 1.8, marginBottom: 12 }}>
        {en ? "Work through it week by week, from vocabulary to running governance in an organisation. It stands apart from the Learning path; you do not need to do both at once. The quizzes it refers to are in the "
          : "用語から始めて、組織に統制を根づかせるところまでを、週ごとに進める。「学習の順路」とは別の進め方で、同時に進めなくてよい。文中の「クイズ」は"}
        <button type="button" className="mode-link" onClick={() => setJump({ tab: "dojo", dojoView: "mcq" })}>{en ? "Tech Dojo quiz" : "技術道場のクイズ"}</button>{en ? "." : "にある。"}
      </div>
      <ModeNav groups={[[["中の画面", "Inside"], SG_VIEWS]]} en={en} cur={v} onPick={setV} name={(k) => t(lang, "d_" + k)} done={done} onDone={toggle} aria={en ? "Screens in the training program" : "育成プログラムの画面"} />
      {v === "curriculum" && <CurriculumView />}
      {v === "cases" && <CaseDrillView />}
      {v === "playbook" && <PlaybookView />}
      {v === "sim" && <ReviewSimulatorView />}
      {v === "generator" && <GeneratorView />}
      {v === "cert" && <CertPrepView />}
      {v === "exam" && <SGExamView />}
      {v === "dashboard" && <DashboardView />}
    </div>
  );
}
