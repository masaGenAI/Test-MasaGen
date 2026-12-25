// @@nova-part 87-plan.jsx
// ================================================================
// Project-Nova : Portal Shell — Daily Plan（4週間の学習計画。Daily Others・Daily Review・Daily-info と並ぶ）
// 計画の中身は 86-PLAN_DATA.jsx（data/plan/build.py が、教材の実測の分量から作る）。ここは表示と記録だけ。
// 記録は端末の nova_plan_v1：{ id, shift: 開始を遅らせた週数, m: { "日:項目": 1＝できた / 0＝自動の印を外した }, o: { 日付: { 分類: 1 } }, b: { "日:項目": [[行, 区分]] }, open, all }
//   ・クイズと本は、Daily Others の自動計上（nova_daily_v1）が目安の数に届くと自動で「できた」になる
//   ・今日の項目に印を付けると、Daily Others の同じ項目にも印が付く（o は、ここから付けた印の控え。外すときに使う）
//   ・「できた」になると、Mastery Track の対応する区分にも印が付く（b は、ここから付けた印の控え。前から付いていた印は外さない）
// ================================================================
const NOVA_PLAN_KEY = "nova_plan_v1";
const NOVA_PLAN_COL = { TH: ["megatech", "TechHub"], CO: ["consulting", "Consulting Hub"], FN: ["finance", "Finance Hub"], CT: ["certification", "Certification"], R: ["booksummary", "Book Summary"], "": ["accent", "復習・調整", "Review"] };
function novaPlanRead() {
  try {
    const o = JSON.parse(window.localStorage.getItem(NOVA_PLAN_KEY) || "null");
    if (o && typeof o === "object" && o.id === NOVA_PLAN.id) return { ...o, m: o.m || {}, o: o.o || {}, b: o.b || {}, shift: +o.shift || 0 };
  } catch (e) {}
  return { id: NOVA_PLAN.id, shift: 0, m: {}, o: {}, b: {}, open: true, all: false };
}
// 計画の i 日目（0から）の日付（YYYY-MM-DD）
function novaPlanDate(i, shift) {
  const p = NOVA_PLAN.start.split("-").map(Number), d = new Date(p[0], p[1] - 1, p[2] + i + (shift || 0) * 7);
  return novaLocalDay(d);
}
// 自動計上の数。クイズは問数、本は既読の件数。同じ日に同じ分類のクイズが2つあるときは、上の項目の分を先に引く
function novaPlanAuto(s, rec, S) {
  const a = (s.c && rec && rec.a && rec.a[s.c]) || {}, all = s.q ? a.q || 0 : s.n ? a.sum || 0 : 0;
  let before = 0;
  for (const x of S || []) { if (x.k === s.k) break; if (x.c === s.c && s.q && x.q) before += x.q; }
  return Math.max(0, all - before);
}
function novaPlanDone(st, i, s, rec) {
  const v = st.m[i + ":" + s.k];
  if (v === 1) return true;
  if (v === 0) return false;
  const need = s.q || s.n || 0;
  return need > 0 && novaPlanAuto(s, rec, NOVA_PLAN.days[i]) >= need;
}
// 今日の Daily Plan に入っている分類（TH・CO・CT・FN・R）。Daily Others は、ここにある分類を重ねて出さない
function novaPlanCats() {
  const st = novaPlanRead(), a = new Date(novaPlanDate(0, st.shift) + "T00:00:00"), b = new Date(novaLocalDay() + "T00:00:00"), i = Math.round((b - a) / 86400000);
  return i >= 0 && i < NOVA_PLAN.days.length ? [...new Set(NOVA_PLAN.days[i].map((x) => x.c).filter(Boolean))] : [];
}
// Mastery Track（nova_bootcamp_v2）の区分に印を付ける・外す。on のときは、新しく付けた分だけを返す
async function novaPlanMark(list, on) {
  let o = null;
  try { const r = await window.storage.get("nova_bootcamp_v2"); o = r && r.value ? JSON.parse(r.value) : null; } catch (e) {}
  o = o && typeof o === "object" ? o : {};
  const tasks = { ...(o.tasks || { _mqLayout: MQ_LAYOUT }) }, put = [];
  if (tasks._mqLayout !== MQ_LAYOUT) return null; // 並びの移し替えの前。次に見たときに付ける
  list.forEach(([row, at]) => {
    const R = MQ_ROW_BY_ID[row], ks = at === "*" ? ((R && R.cats) || []).map((_, k) => k) : [].concat(at);
    ks.forEach((k) => { const cur = { ...(tasks[row] || {}) }; if (on ? cur["c" + k] : !cur["c" + k]) return; cur["c" + k] = on; tasks[row] = cur; put.push([row, k]); });
  });
  if (put.length) { try { await window.storage.set("nova_bootcamp_v2", JSON.stringify({ ...o, tasks, start: o.start || "" })); window.dispatchEvent(new Event("nova-bootcamp")); } catch (e) {} }
  return put;
}
// Daily Plan・Daily Review・Daily Others の見出し（同じ形にそろえる）
function NovaDailyHead({ open, onToggle, icon, bg, title, badge, sub, right }) {
  return (
    <>
      <div role="button" tabIndex={0} aria-expanded={open} aria-label={title} onClick={onToggle} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onToggle(); } }}
        style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer", padding: "2px 0" }}>
        <span aria-hidden="true" style={{ color: NOVA.sub, fontSize: 10, width: 10, flexShrink: 0 }}>{open ? "▾" : "▸"}</span>
        <span aria-hidden="true" style={{ width: 26, height: 26, borderRadius: 8, flexShrink: 0, display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: 13, color: "#fff", background: bg }}>{icon}</span>
        <div style={{ display: "flex", flexDirection: "column", lineHeight: 1.2, minWidth: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ fontFamily: NOVA_SERIF, fontSize: 15.5, fontWeight: 700, color: NOVA.ink, letterSpacing: 0.2, whiteSpace: "nowrap" }}>{title}</span>
            <span style={{ fontSize: 8.5, fontWeight: 800, letterSpacing: 1.2, color: "#fff", background: NOVA.accent, borderRadius: 999, padding: "2px 8px", whiteSpace: "nowrap" }}>{badge}</span>
          </div>
          <span style={{ fontSize: 10.5, color: NOVA.sub, letterSpacing: 0.3 }}>{sub}</span>
        </div>
        <span style={{ flex: 1 }} />
        <span style={{ fontSize: 11.5, color: NOVA.sub, flexShrink: 0, textAlign: "right" }}>{right}</span>
      </div>
      <NovaRule margin="6px 0 10px" />
    </>
  );
}

function NovaPlan({ lang }) {
  const en = lang === "en", T = (ja, e) => (en ? e : ja), L = (x) => x[en ? 1 : 0];
  const N = NOVA_PLAN.days.length;
  const [st, setSt] = useState(novaPlanRead);
  const [daily, setDaily] = useState(novaDailyRead);
  const [today, setToday] = useState(() => novaLocalDay());
  const idxToday = useMemo(() => {
    const a = new Date(novaPlanDate(0, st.shift) + "T00:00:00"), b = new Date(today + "T00:00:00");
    return Math.round((b - a) / 86400000);
  }, [today, st.shift]);
  const clamp = (i) => Math.min(N - 1, Math.max(0, i));
  const [sel, setSel] = useState(null); // 見ている日。null は「今日」に追従
  const cur = sel == null ? clamp(idxToday) : sel;
  useEffect(() => {
    const re = () => { setDaily(novaDailyRead()); setSt(novaPlanRead()); setToday(novaLocalDay()); };
    const vis = () => { if (!document.hidden) re(); };
    ["nova-daily", "storage", "focus"].forEach((e) => window.addEventListener(e, re));
    document.addEventListener("visibilitychange", vis);
    const iv = setInterval(re, 60000);
    return () => { ["nova-daily", "storage", "focus"].forEach((e) => window.removeEventListener(e, re)); document.removeEventListener("visibilitychange", vis); clearInterval(iv); };
  }, []);
  const save = (fn) => { const o = fn(novaPlanRead()); try { window.localStorage.setItem(NOVA_PLAN_KEY, JSON.stringify(o)); } catch (e) {} setSt(o); };
  const recOf = (i) => (daily.days && daily.days[novaPlanDate(i, st.shift)]) || null;
  const isDone = (i, s) => novaPlanDone(st, i, s, recOf(i));
  const tap = (i, s) => {
    const on = !isDone(i, s), day = novaPlanDate(i, st.shift), need = s.q || s.n || 0, auto = need > 0 && novaPlanAuto(s, recOf(i), NOVA_PLAN.days[i]) >= need;
    save((o) => {
      const m = { ...o.m }, k = i + ":" + s.k;
      if (on) { if (auto) delete m[k]; else m[k] = 1; } else if (auto) m[k] = 0; else delete m[k];
      const next = { ...o, m, o: { ...o.o } };
      if (s.c && day === today) {
        const x = novaDailyRead(), d = x.days[day] || (x.days[day] = {}), dm = d.m || (d.m = {}), mine = { ...(next.o[day] || {}) };
        const left = NOVA_PLAN.days[i].some((y) => y.c === s.c && novaPlanDone(next, i, y, d));
        if (on && novaDailyStatus(d, s.c) === "none") { dm[s.c] = 1; mine[s.c] = 1; novaDailySave(x); }
        else if (!on && !left && mine[s.c] && dm[s.c] === 1) { delete dm[s.c]; delete mine[s.c]; novaDailySave(x); }
        next.o[day] = mine;
      }
      return next;
    });
  };
  // Mastery Track へ反映。タップでも自動の計上でも、「できた」になった項目の区分に印を付け、外れたら、ここから付けた分だけを外す
  const syncing = useRef(false);
  useEffect(() => {
    if (syncing.current) return;
    const jobs = [];
    for (let i = 0; i <= Math.min(N - 1, idxToday < 0 ? N - 1 : idxToday); i++) NOVA_PLAN.days[i].forEach((s) => { if (!s.mt) return; const k = i + ":" + s.k, d = isDone(i, s); if (d && !st.b[k]) jobs.push([k, s.mt, true]); else if (!d && st.b[k]) jobs.push([k, st.b[k], false]); });
    if (!jobs.length) return;
    syncing.current = true;
    (async () => {
      const got = {};
      for (const [k, list, on] of jobs) { const r = await novaPlanMark(list, on); if (r) got[k] = on ? r : null; }
      syncing.current = false;
      if (Object.keys(got).length) save((o) => { const b = { ...o.b }; Object.keys(got).forEach((k) => { if (got[k]) b[k] = got[k]; else delete b[k]; }); return { ...o, b }; });
    })();
  }, [st, daily, idxToday]);
  const go = (to) => {
    if (!to) return;
    if (to === "@review") { try { window.dispatchEvent(new Event("nova-review-open")); } catch (e) {} return; }
    try { window.location.hash = "#" + to; } catch (e) {}
  };
  const wd = (i) => { const w = new Date(novaPlanDate(i, st.shift) + "T00:00:00").getDay(); return en ? ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][w] : "日月火水木金土"[w]; };
  const md = (i) => { const p = novaPlanDate(i, st.shift).split("-"); return Number(p[1]) + "/" + Number(p[2]); };
  const S = NOVA_PLAN.days[cur], wk = Math.floor(cur / 7), W = NOVA_PLAN.weeks[wk];
  const sum = (a, i) => a.reduce((x, s) => x + (i == null || isDone(i, s) ? s.m : 0), 0);
  const tot = sum(S), did = sum(S, cur);
  // きのうまでの残り。振り返りと予備の時間は数えない
  const left = [];
  for (let i = 0; i < Math.min(N, Math.max(0, idxToday)); i++) NOVA_PLAN.days[i].forEach((s) => { if (s.k !== "wk" && s.k !== "sp" && s.k !== "rv" && !isDone(i, s)) left.push([i, s]); });
  const leftMin = left.reduce((a, [, s]) => a + s.m, 0);
  const hm = (m) => { const h = Math.floor(m / 60), r = m % 60; return en ? (h ? h + "h" : "") + (r || !h ? (h ? " " : "") + r + "m" : "") : (h ? h + "時間" : "") + (r || !h ? r + "分" : ""); };
  const before = idxToday < 0, after = idxToday >= N, open = st.open !== false;
  const btn = { fontSize: 11.5, fontWeight: 700, color: NOVA.sub, background: "transparent", border: `1px solid ${NOVA.line}`, borderRadius: 999, padding: "4px 12px", minHeight: 30, cursor: "pointer" };
  const colOf = (c) => NOVA[NOVA_PLAN_COL[c][0]], tagOf = (c) => { const x = NOVA_PLAN_COL[c]; return en ? x[2] || x[1] : x[1]; };
  const bar = (p, c) => <div style={{ height: 6, background: NOVA.panelSoft, borderRadius: 4, overflow: "hidden" }}><div style={{ width: Math.min(100, p * 100) + "%", height: "100%", background: c || NOVA.accent }} /></div>;

  const row = (i, s, date) => {
    const on = isDone(i, s), c = colOf(s.c), n = novaPlanAuto(s, recOf(i), NOVA_PLAN.days[i]), need = s.q || s.n || 0;
    return (
      <div key={i + s.k} style={{ display: "flex", alignItems: "flex-start", gap: 10, padding: "9px 0", borderTop: `1px solid ${NOVA.line}` }}>
        <button type="button" onClick={() => tap(i, s)} aria-pressed={on} aria-label={(on ? T("できた：", "Done: ") : T("まだ：", "Not yet: ")) + L(s.t)}
          style={{ width: 30, height: 30, flexShrink: 0, borderRadius: 999, border: `2px solid ${on ? NOVA.accent : NOVA.faint}`, background: on ? NOVA.accent : "#fff", color: "#fff", fontSize: 14, fontWeight: 800, cursor: "pointer", lineHeight: 1, padding: 0 }}>{on ? "✓" : ""}</button>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: "flex", alignItems: "baseline", gap: 8, flexWrap: "wrap" }}>
            <span style={{ fontSize: 10.5, fontWeight: 800, color: nvInk(c, "#FFFFFF"), flexShrink: 0 }}>{date ? md(i) + " " : ""}{tagOf(s.c)}</span>
            <span style={{ fontSize: 13.5, fontWeight: 700, color: on ? NOVA.sub : NOVA.ink, textDecoration: on ? "line-through" : "none", textDecorationColor: NOVA.faint, lineHeight: 1.5 }}>{L(s.t)}</span>
          </div>
          <div style={{ fontSize: 12, color: NOVA.ink, lineHeight: 1.6, marginTop: 1 }}>{L(s.r)}</div>
          {!date ? <div style={{ fontSize: 11.5, color: NOVA.sub, lineHeight: 1.6 }}>{L(s.e)}{s.d ? T("。", ". ") + L(s.d) : ""}</div> : null}
          {!date && need && n ? <div style={{ fontSize: 11, color: n >= need ? nvInk(NOVA.accent, "#FFFFFF") : NOVA.sub, marginTop: 1 }}>{s.q ? T(`自動の記録：${n}／${need}問`, `Recorded: ${n} of ${need} questions`) : T(`自動の記録：${n}／${need}冊`, `Recorded: ${n} of ${need} books`)}</div> : null}
        </div>
        <span style={{ fontSize: 12, color: NOVA.sub, flexShrink: 0, paddingTop: 2, fontVariantNumeric: "tabular-nums" }}>{s.m}{T("分", " min")}</span>
        {s.to ? <button type="button" onClick={() => go(s.to)} aria-label={T("開く：", "Open: ") + L(s.t)} style={{ ...btn, color: nvInk(NOVA.accent, "#FFFFFF"), flexShrink: 0 }}>{T("開く", "Open")}</button> : null}
      </div>
    );
  };

  return (
    <div style={{ margin: "18px 0 4px" }} data-nova-plan="">
      <NovaDailyHead open={open} onToggle={() => save((o) => ({ ...o, open: !open }))} icon="▤" bg={"linear-gradient(135deg,#12304F,#1B4B8C)"} title="Daily Plan" badge={T("4週間の計画", "4-WEEK PLAN")}
        sub={T("今日やることを、範囲と分数つきで上から順に。印は Daily Others と Mastery Track にも付く", "What to do today, with range and minutes. Checks also go to Daily Others and the Mastery Track")}
        right={before ? T(`${md(0)} から`, `From ${md(0)}`) : after ? T("終了", "Finished") : <>{T("今日 ", "Today ")}<b style={{ color: NOVA.accent }}>{NOVA_PLAN.days[idxToday].filter((s) => isDone(idxToday, s)).length}</b>/{NOVA_PLAN.days[idxToday].length}</>} />
      {open && (
        <div style={{ padding: "0 0 8px" }}>
          {/* 週の帯：7日分。押すとその日の中身 */}
          <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 10 }}>
            <button type="button" aria-label={T("前の週", "Previous week")} disabled={wk === 0} onClick={() => setSel(clamp((wk - 1) * 7))} style={{ ...btn, padding: "4px 9px", opacity: wk === 0 ? 0.35 : 1 }}>‹</button>
            <div style={{ flex: 1, minWidth: 0, display: "grid", gridTemplateColumns: "repeat(7, minmax(0, 1fr))", gap: 4 }}>
              {[0, 1, 2, 3, 4, 5, 6].map((k) => {
                const i = wk * 7 + k, D = NOVA_PLAN.days[i], p = sum(D, i) / sum(D), on = i === cur, now = i === idxToday;
                return (
                  <button key={i} type="button" onClick={() => setSel(i === idxToday ? null : i)} aria-pressed={on} aria-label={`${md(i)} ${wd(i)} ${Math.round(p * 100)}%`}
                    style={{ minWidth: 0, minHeight: 46, padding: "5px 2px 6px", borderRadius: 9, cursor: "pointer", border: `1.5px solid ${on ? NOVA.accent : now ? "#7FA3D3" : NOVA.line}`, background: on ? "#E3ECF8" : "#fff", color: NOVA.ink }}>
                    <span style={{ display: "block", fontSize: 10, color: k < 2 ? nvInk(NOVA.accent, "#FFFFFF") : NOVA.sub }}>{now ? T("今日", "Today") : wd(i)}</span>
                    <span style={{ display: "block", fontSize: 12.5, fontWeight: 700, margin: "1px 0 4px", fontVariantNumeric: "tabular-nums" }}>{md(i)}</span>
                    <span style={{ display: "block", padding: "0 5px" }}>{bar(p)}</span>
                  </button>
                );
              })}
            </div>
            <button type="button" aria-label={T("次の週", "Next week")} disabled={wk === 3} onClick={() => setSel(clamp((wk + 1) * 7))} style={{ ...btn, padding: "4px 9px", opacity: wk === 3 ? 0.35 : 1 }}>›</button>
          </div>

          <div style={{ display: "flex", alignItems: "baseline", gap: 8, flexWrap: "wrap" }}>
            <b style={{ fontSize: 15, color: NOVA.ink }}>{T(`${md(cur)}（${wd(cur)}）`, `${wd(cur)} ${md(cur)}`)}</b>
            <span style={{ fontSize: 12, color: NOVA.sub }}>{T(`${cur + 1}日目／${N}日・第${wk + 1}週「${L(W.t)}」`, `Day ${cur + 1} of ${N}, week ${wk + 1}: ${L(W.t)}`)}</span>
            <span style={{ flex: 1 }} />
            <span style={{ fontSize: 12.5, color: NOVA.sub, fontVariantNumeric: "tabular-nums" }}><b style={{ color: NOVA.ink }}>{hm(did)}</b> ／ {hm(tot)}</span>
            {sel != null ? <button type="button" onClick={() => setSel(null)} style={btn}>{before ? T("初日へ", "First day") : after ? T("最終日へ", "Last day") : T("今日へ戻る", "Back to today")}</button> : null}
          </div>
          <div style={{ marginTop: 6 }}>{bar(did / tot)}</div>
          {after && sel == null ? <div style={{ fontSize: 12.5, color: NOVA.ink, background: NOVA.panelSoft, borderRadius: 9, padding: "10px 13px", marginTop: 10, lineHeight: 1.7 }}>{T("4週間の計画が終わりました。下の一覧で達成率を確かめ、次の4週間の計画を Claude に頼んでください。", "The four-week plan is over. Check your progress in the overview below, then ask Claude for the next four weeks.")}</div> : null}
          <div style={{ marginTop: 10 }}>{S.map((s) => row(cur, s))}</div>

          {left.length ? (
            <details style={{ marginTop: 14, borderTop: `1px solid ${NOVA.line}`, paddingTop: 10 }}>
              <summary style={{ fontSize: 12.5, fontWeight: 700, color: NOVA.ink, cursor: "pointer" }}>{T(`きのうまでの残り ${left.length}件・${hm(leftMin)}`, `Left over from earlier: ${left.length} (${hm(leftMin)})`)}</summary>
              <div style={{ fontSize: 11.5, color: NOVA.sub, lineHeight: 1.7, margin: "4px 0 6px" }}>{T("土曜の「予備の時間」で片付けます。古い順に並んでいます。", "Clear these in Saturday's spare time. Oldest first.")}</div>
              {left.slice(0, 40).map(([i, s]) => row(i, s, true))}
              {left.length > 40 ? <div style={{ fontSize: 11.5, color: NOVA.sub, paddingTop: 8 }}>{T(`ほか ${left.length - 40}件。多いときは、下の一覧で開始を1週間遅らせてください。`, `${left.length - 40} more. If this grows, push the plan back a week in the overview below.`)}</div> : null}
            </details>
          ) : null}

          <details open={!!st.all} onToggle={(e) => { const v = e.currentTarget.open; if (v !== !!st.all) save((o) => ({ ...o, all: v })); }} style={{ marginTop: 12, borderTop: `1px solid ${NOVA.line}`, paddingTop: 10 }}>
            <summary style={{ fontSize: 12.5, fontWeight: 700, color: NOVA.ink, cursor: "pointer" }}>{T("4週間の一覧と到達点", "Four-week overview and goals")}</summary>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 250px), 1fr))", gap: 10, marginTop: 10 }}>
              {NOVA_PLAN.weeks.map((w, x) => {
                const ds = [0, 1, 2, 3, 4, 5, 6].map((k) => x * 7 + k), a = ds.reduce((y, i) => y + sum(NOVA_PLAN.days[i], i), 0), b = ds.reduce((y, i) => y + sum(NOVA_PLAN.days[i]), 0);
                return (
                  <div key={x} style={{ border: `1px solid ${x === wk ? NOVA.accent : NOVA.line}`, borderRadius: 10, padding: "11px 13px" }}>
                    <button type="button" onClick={() => setSel(x * 7)} style={{ display: "block", width: "100%", textAlign: "left", background: "none", border: "none", padding: 0, cursor: "pointer", color: NOVA.ink }}>
                      <span style={{ fontSize: 11, color: NOVA.sub }}>{T(`第${x + 1}週・`, `Week ${x + 1}, `)}{md(x * 7)}–{md(x * 7 + 6)}</span>
                      <span style={{ display: "block", fontSize: 14, fontWeight: 700, margin: "1px 0 6px" }}>{L(w.t)}</span>
                    </button>
                    {bar(a / b)}
                    <div style={{ fontSize: 11, color: NOVA.sub, margin: "3px 0 6px" }}>{hm(a)} ／ {hm(b)}</div>
                    <ul style={{ margin: 0, paddingLeft: "1.1em", fontSize: 12, color: NOVA.ink, lineHeight: 1.65 }}>{w.out.map((o, j) => <li key={j}>{L(o)}</li>)}</ul>
                  </div>
                );
              })}
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap", marginTop: 12 }}>
              <button type="button" onClick={() => { save((o) => ({ ...o, shift: (o.shift || 0) + 1 })); setSel(null); }} style={btn}>{T("開始を1週間遅らせる", "Push back one week")}</button>
              {st.shift > 0 ? <button type="button" onClick={() => { save((o) => ({ ...o, shift: Math.max(0, (o.shift || 0) - 1) })); setSel(null); }} style={btn}>{T("1週間戻す", "Pull forward one week")}</button> : null}
              <span style={{ fontSize: 11.5, color: NOVA.sub }}>{md(0)}{T("〜", " to ")}{md(N - 1)}{T("。付けた印はそのまま残ります。", ". Your checks stay as they are.")}</span>
            </div>
            <div style={{ fontSize: 11.5, color: NOVA.sub, lineHeight: 1.7, marginTop: 8 }}>{T(`分数は、教材の実際の字数と問題数から計算しています。読むのは1分${NOVA_PLAN.cpm}字、クイズは問題文・選択肢・解説を読む時間に、1問${NOVA_PLAN.think}秒の考える時間を足し、5分単位に切り上げました。平日は合計2時間半〜3時間、休日は4時間〜4時間20分。語学と ④ 心身・生活 は含めていません。クイズと本は、解いた数が目安に届くと自動で印が付きます。`, `Minutes are calculated from the real length of the material: ${NOVA_PLAN.cpm} Japanese characters a minute for reading, and for quizzes the time to read question, options and explanation plus ${NOVA_PLAN.think} seconds to think, rounded up to five minutes. Weekdays total two and a half to three hours, weekends four to four hours twenty. Languages and ④ Mind & body are not included. Quizzes and books are checked automatically once you reach the target.`)}</div>
          </details>
        </div>
      )}
    </div>
  );
}
