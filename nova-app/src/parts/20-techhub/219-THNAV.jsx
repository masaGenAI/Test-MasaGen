// @@nova-part 20-techhub/219-THNAV.jsx
// ============ TechHub の地図（図解）とタブ一覧 ============
// タブを足したら3か所にそろえて足す：TH_GROUPS（一覧の分類）・TH_ROOMS（図解の部屋。1タブは1部屋だけ）・TH_TAB（やり方と1行の説明）。
// そろっているかは nova-app/scripts/validate-thnav.mjs がビルドの前に確かめる。
const TH_GROUPS = [
  { g: ["基礎", "CORE"], col: C.gold, ids: ["strategy", "issues", "consult", "aistack", "devbasics", "tacit", "factbook", "checkcore"] },
  { g: ["AX実務", "AX PRACTICE"], col: C.teal, ids: ["value", "assess", "toolbox", "xform", "bpr", "gfirm", "slalom", "sglobal", "proposal", "salesdojo", "casework", "wdrill", "livedojo", "industry", "agentshelf", "agi", "checkax"] },
  { g: ["道場・リサーチ", "DOJO & RESEARCH"], col: C.wineInk, ids: ["dojo", "aidd", "architect", "archcase", "frontier", "govdojo", "itsec", "postmortem", "aiquality", "companies", "noteissues", "lexicon"] },
  { g: ["AIフォーサイト", "AI FORESIGHT"], col: C.fore, ids: ["fs_macro", "fs_market", "fs_client", "fs_craft", "fs_library", "fs_refresh", "fs_collection"] },
  { g: ["AIツール・エージェント", "AI TOOLS & AGENTS"], col: C.muted, ids: ["aitools", "aiagents", "airelated", "aisecurity"] },
];
// band：home＝出発点、flow＝案件の流れ（左から右へ）、drill＝練習、base＝土台
const TH_ROOMS = [
  { id: "home", band: "home", n: ["出発点", "Start"], q: ["今日やることと、9つの能力の現在地", "What to do today and where you stand on the nine abilities"], tabs: ["strategy"] },
  { id: "frame", band: "flow", n: ["論点を立てる", "Frame the issue"], q: ["何に答えが出れば、顧客の意思決定が変わるか", "Which question, once answered, changes the client's decision?"], tabs: ["issues", "noteissues", "agi"] },
  { id: "read", band: "flow", n: ["現状を診る", "Read the client"], q: ["顧客はいまどこにいて、どこから始めるか", "Where does the client stand, and where should they start?"], tabs: ["consult", "assess", "toolbox", "industry"] },
  { id: "offer", band: "flow", n: ["提案を組む", "Build the offer"], q: ["いくらの価値になり、どう約束するか", "What is it worth, and what do you commit to?"], tabs: ["value", "proposal", "agentshelf"] },
  { id: "design", band: "flow", n: ["技術を設計する", "Design the system"], q: ["どの方式を選び、なぜほかを捨てるか", "Which approach do you choose, and why reject the others?"], tabs: ["aistack", "dojo", "architect", "archcase", "devbasics", "aidd"] },
  { id: "guard", band: "flow", n: ["守りを固める", "Set the controls"], q: ["何が起きたら止め、誰が責任を持つか", "What stops the system, and who is accountable?"], tabs: ["govdojo", "itsec", "aisecurity", "aiquality", "postmortem"] },
  { id: "change", band: "flow", n: ["業務を変える", "Change the work"], q: ["現場が使い続け、成果が数字に出るか", "Will people keep using it, and will it show in the numbers?"], tabs: ["bpr", "tacit", "xform", "sglobal"] },
  { id: "drill", band: "drill", n: ["練習する", "Practise"], q: ["解く、書く、話すの順に負荷を上げる", "Step up from solving to writing to talking"], tabs: ["checkcore", "checkax", "salesdojo", "casework", "wdrill", "livedojo"],
    seg: [["quiz", ["checkcore", "checkax", "salesdojo"]], ["write", ["casework", "wdrill"]], ["talk", ["livedojo"]]] },
  { id: "ahead", band: "base", n: ["先を読む", "Look ahead"], q: ["次に何が変わり、顧客の議題になるか", "What changes next and lands on the client's agenda?"], tabs: ["fs_macro", "fs_market", "fs_client", "fs_craft", "fs_library", "fs_refresh", "fs_collection"] },
  { id: "tools", band: "base", n: ["道具を知る", "Know the tools"], q: ["いま使えるモデル・ツール・技術は何か", "Which models, tools and techniques can you use now?"], tabs: ["aitools", "aiagents", "airelated", "frontier"] },
  { id: "lookup", band: "base", n: ["調べる", "Look it up"], q: ["用語の意味と、根拠にする数字を引く", "Find what a term means and a number you can cite"], tabs: ["lexicon", "factbook"] },
  { id: "firm", band: "base", n: ["会社を知る", "Know the firms"], q: ["会社ごとに、仕事の進め方と評価がどう違うか", "How do work and evaluation differ from firm to firm?"], tabs: ["companies", "gfirm", "slalom"] },
];
const TH_MODE = { read: ["読む", "Read", "読んで学ぶタブ", "Tabs to read"], quiz: ["解く", "Solve", "問題を解くタブ", "Tabs with questions to solve"], write: ["書く", "Write", "自分で書くタブ", "Tabs where you write"], talk: ["話す", "Talk", "対話で練習するタブ", "Tabs where you practise talking"], use: ["使う", "Use", "仕事や学習の道具として使うタブ", "Tabs to use as working tools"] };
// m＝その画面でできること、d＝1行の説明。件数は古くなるので書かない
const TH_TAB = {
  strategy: { m: ["use", "write"], d: ["学習ホーム。9つの能力の自己評価と、今日の復習・次の一手", "Learning home: rate the nine abilities, today's reviews and next steps"] },
  issues: { m: ["read", "write"], d: ["大きな問いを小さな論点に分け、仮説を言い切る型", "Break a big question into small issues and commit to a hypothesis"] },
  noteissues: { m: ["read", "quiz"], d: ["note や YouTube から集めた、実務で出る論点と根拠", "Issues and evidence from practice, gathered from note, YouTube and more"] },
  agi: { m: ["read", "write"], d: ["近い将来の仮説を立て、何が起きたら覆るかまで書く", "State hypotheses about the near future and what would overturn them"] },
  consult: { m: ["read"], d: ["診断から定着までの全体の流れと、段階ごとの出口の判定", "The whole path from diagnosis to adoption, with an exit check at each phase"] },
  assess: { m: ["use"], d: ["質問に答えて、顧客の成熟度と最初の論点を決める", "Answer questions to place the client's maturity and pick the first issue"] },
  toolbox: { m: ["read", "quiz"], d: ["発掘・優先順位・PoC設計・評価設計の手法集", "Methods for discovery, prioritisation, PoC design and evaluation"] },
  industry: { m: ["read"], d: ["業種ごとの入り方、バリューチェーン、効くユースケース", "How to enter each sector, its value chain and the use cases that work"] },
  value: { m: ["read"], d: ["企業価値を分解し、AIで動かせるレバーに結び付ける", "Break down enterprise value and tie it to levers AI can move"] },
  proposal: { m: ["read", "use"], d: ["骨子・計算・競合対策・想定問答をそろえた提案の組み立て", "Assemble a proposal: outline, numbers, competitors and objections"] },
  agentshelf: { m: ["read"], d: ["業種と層の棚から「御社ならこれ」と指させるエージェント例", "Agent examples on a shelf by sector and layer, to point at in a meeting"] },
  aistack: { m: ["read", "quiz"], d: ["AIを層で捉え、責任分界とお金の流れを説明する", "See AI in layers and explain responsibility splits and money flows"] },
  dojo: { m: ["quiz", "read"], d: ["クイズ、図面、概算、面接まで。構成を口で説明できるまで鍛える", "Quizzes, diagrams, estimates and interviews until you can explain an architecture"] },
  architect: { m: ["read", "quiz"], d: ["AIアーキテクトの役割、設計の手順、考え方と実測ドリル", "The architect's role, design process, mindset and measured-result drills"] },
  archcase: { m: ["read"], d: ["公開事例の構成図、使ったツール、選んだ理由", "Published architectures: diagrams, tools used and why they were chosen"] },
  devbasics: { m: ["read"], d: ["自分で作って公開するまでに出てくる用語を、作業の順に", "The terms you meet on the way to building and publishing, in working order"] },
  aidd: { m: ["read"], d: ["AIと一緒に開発する進め方の、公開スライドとPDF", "Public slides and PDFs on developing software together with AI"] },
  govdojo: { m: ["read", "quiz", "use"], d: ["学習の順路、エージェントの考え方、判定演習、規制マップ、ひな形", "Learning path, agent principles, drills, regulation map and templates"] },
  itsec: { m: ["read", "quiz"], d: ["認証・ネットワーク・データ保護・監視など、AIの手前の土台", "The layer beneath AI: identity, networks, data protection, monitoring"] },
  aisecurity: { m: ["read"], d: ["AIツールごとの統制の比較と、安全に使う型", "Controls compared tool by tool, and patterns for safe use"] },
  aiquality: { m: ["read"], d: ["AIの出力が「AIっぽい」と見られる原因と、管理のしかた", "Why output reads as AI-made, and how to manage it"] },
  postmortem: { m: ["read"], d: ["報道されたAIの失敗を、根本原因と教訓に分ける", "Reported AI failures broken into root cause and lesson"] },
  bpr: { m: ["read"], d: ["AIを入れる前に、業務そのものを組み直す手順", "Steps for redesigning the work itself before adding AI"] },
  tacit: { m: ["read"], d: ["熟達者の暗黙の判断を、言葉と手順に移す方法", "Turning an expert's tacit judgement into words and procedures"] },
  xform: { m: ["read"], d: ["変革を束ねて実行させ、組織に残すまでの型", "Connect and deliver a change, and leave the capability behind"] },
  sglobal: { m: ["read"], d: ["海外と日本で公表された導入事例を、型として読む", "Published cases from abroad and Japan, read as patterns"] },
  checkcore: { m: ["quiz"], d: ["論点・全体像・数字・統制・事例の確認問題", "Check questions on issues, the service map, numbers, controls and cases"] },
  checkax: { m: ["quiz"], d: ["価値・提案・競合・業界・AGIの確認問題", "Check questions on value, proposals, competitors, sectors and AGI"] },
  salesdojo: { m: ["quiz"], d: ["顧客の発言に、次の一手を選んで返す", "Choose your next move in response to what the client says"] },
  casework: { m: ["write"], d: ["架空の顧客の状況を読み、白紙から骨子を書く", "Read a fictional client's situation and write the outline from blank"] },
  wdrill: { m: ["write"], d: ["ビジネスケース・評価セット・統制設計・見解・事例を書く", "Write a business case, evaluation set, controls design, point of view and case"] },
  livedojo: { m: ["talk"], d: ["AIが顧客役になり、商談のあとに講評する", "AI plays the client, then reviews how you did"] },
  fs_macro: { m: ["read"], d: ["能力・コスト・資本・規制など、技術と経済の変化", "Shifts in capability, cost, capital and rules"] },
  fs_market: { m: ["read"], d: ["クラウド大手、モデル開発企業、投資家などの動き", "Moves by cloud majors, model developers, investors and others"] },
  fs_client: { m: ["read"], d: ["外の変化を、顧客の経営の議題に言い換える", "Translate outside change into the client's management agenda"] },
  fs_craft: { m: ["read"], d: ["兆しを確率とシナリオで読み、示唆に変える技法", "Read signals with probabilities and scenarios, and turn them into implications"] },
  fs_library: { m: ["read"], d: ["層や種類で情報源を探す", "Find sources by layer and kind"] },
  fs_refresh: { m: ["use"], d: ["情報源の確認状況と、毎月の手入れの記録", "The check status of sources and the monthly upkeep record"] },
  fs_collection: { m: ["use"], d: ["自分で集めた保存・動画・メモの置き場所", "Where your own saves, videos and notes live"] },
  aitools: { m: ["read"], d: ["主なモデルの版の動きと、生成ツールの現在", "Version history of the main models, and generative tools today"] },
  aiagents: { m: ["read"], d: ["エージェントの種類の地図と、周りの道具", "A map of agent types and the tools around them"] },
  airelated: { m: ["read"], d: ["公開モデルや周辺ツールと、新しい情報の追い方", "Open-weight models, surrounding tools and how to keep up"] },
  frontier: { m: ["read"], d: ["先端技術ごとの、なぜ今か・成熟度・商談での一言", "For each frontier technology: why now, maturity and a line for meetings"] },
  lexicon: { m: ["read"], d: ["AIの用語を、判断に使える言い方で引く", "Look up AI terms in wording you can use for decisions"] },
  factbook: { m: ["read"], d: ["出典と中立度つきの数字を、テーマと論点で引く", "Figures with source and neutrality, by theme and issue"] },
  companies: { m: ["read"], d: ["組織・職種・面接・実装事例を会社ごとに", "Organisation, roles, interviews and cases, firm by firm"] },
  gfirm: { m: ["read"], d: ["案件の生まれ方、評価のされ方、最初の90日", "Where work comes from, how you are judged, the first 90 days"] },
  slalom: { m: ["read", "quiz"], d: ["変革の仕事のスキルを、事例と場面演習で磨く", "Build transformation skills through cases and situation drills"] },
};
const thRoomOf = (id) => TH_ROOMS.find((r) => r.tabs.includes(id)) || TH_ROOMS[0];
const TH_CSS = `.thn-bar{display:flex;align-items:center;gap:8px 10px;flex-wrap:wrap;background:${C.surface};border:1px solid ${C.line};border-radius:12px;padding:9px 12px}
.thn-sib{display:flex;gap:2px 16px;flex-wrap:wrap;align-items:center;padding:9px 13px 0;margin-bottom:20px}
.thn-sib button{background:none;border:0;border-bottom:2px solid transparent;color:${C.muted};font:inherit;font-size:12.5px;padding:5px 0;cursor:pointer;white-space:nowrap}
.thn-sib button:hover{color:${C.text};border-bottom-color:${C.line}}.thn-sib button[aria-current]{color:${C.text};font-weight:700;border-bottom-color:${C.gold}}
.thn-pane{background:${C.surface};border:1px solid ${C.line};border-radius:14px;padding:14px 16px 16px;margin:10px 0 22px}
.thn-top{display:flex;flex-wrap:wrap;gap:8px 18px;align-items:center}
.thn-seg{display:inline-flex;border:1px solid ${C.line};border-radius:9px;overflow:hidden}.thn-seg button{background:none;border:0;color:${C.muted};font:inherit;font-size:12.5px;font-weight:700;padding:7px 14px;cursor:pointer}
.thn-seg button[aria-pressed=true]{background:${C.text};color:${C.bg}}
.thn-how{display:flex;flex-wrap:wrap;gap:6px;align-items:center;font-size:12px;color:${C.dim}}
.thn-how button{background:none;border:1px solid ${C.line};border-radius:99px;color:${C.text};font:inherit;font-size:12.5px;padding:4px 13px;cursor:pointer}
.thn-how button[aria-pressed=true]{background:${C.gold};border-color:${C.gold};color:${C.bg};font-weight:700}
.thn-lab{font-size:11.5px;font-weight:700;color:${C.dim};margin:15px 0 6px}
.thn-flow{display:grid;grid-template-columns:98px repeat(6,minmax(0,1fr));gap:0 3px}
.thn-r{position:relative;border:0;background:none;color:${C.text};font:inherit;text-align:left;cursor:pointer;min-width:0;isolation:isolate;--a:${C.gold}}
.thn-r::before,.thn-r::after{content:"";position:absolute;inset:0;z-index:-1;clip-path:var(--p,none);border-radius:var(--rad,0);background:${C.line}}
.thn-r::after{inset:1.5px;background:${C.surface2}}
.thn-r:hover::before{background:var(--a)}
.thn-r[aria-pressed=true]::before,.thn-r[aria-pressed=true]::after{background:var(--a)}.thn-r[aria-pressed=true]{color:${C.bg}}
.thn-r:focus-visible{outline:none}.thn-r:focus-visible::before{background:${C.text}}.thn-r:focus-visible::after{inset:3px}
.thn-r b{display:block;font-size:13.5px;line-height:1.35}
.thn-chev{padding:13px 16px 12px 25px;min-height:74px;margin-right:-10px;--p:polygon(0 0,calc(100% - 13px) 0,100% 50%,calc(100% - 13px) 100%,0 100%,13px 50%)}
.thn-chev:last-child{margin-right:0}
.thn-box{padding:12px 14px;--rad:10px}
.thn-base{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}
.thn-drill{width:100%;display:grid;grid-template-columns:minmax(0,1.1fr) repeat(3,minmax(0,1fr));gap:4px 14px;align-items:center;--a:${C.teal}}
.thn-drill>span{display:flex;align-items:center;gap:9px;font-size:12.5px}.thn-drill>span+span+span::before{content:"→";color:${C.dim};margin-right:4px}.thn-drill[aria-pressed=true]>span::before{color:inherit}
.thn-base .thn-r{--a:${C.fore}}
.thn-dots{display:flex;flex-wrap:wrap;gap:5px;margin-top:8px;align-items:center;min-height:9px}.thn-drill .thn-dots{margin:0}
.thn-dots i{width:8px;height:8px;border-radius:50%;background:${C.dim};font-style:normal;flex:none}
.thn-r[aria-pressed=true] .thn-dots i{background:${C.bg};opacity:.55}
.thn-dots i.cur{background:var(--a);box-shadow:0 0 0 2px ${C.surface2},0 0 0 3.5px var(--a)}.thn-r[aria-pressed=true] .thn-dots i.cur{background:${C.bg};opacity:1;box-shadow:0 0 0 2px var(--a),0 0 0 3.5px ${C.bg}}
.thn-lit .thn-dots i{opacity:.3}.thn-lit .thn-dots i.hit{opacity:1;background:${C.gold};width:12px;height:12px;box-shadow:none}
.thn-lit .thn-dots i.num{width:17px;height:17px;color:${C.bg};font-size:10.5px;font-weight:800;line-height:17px;text-align:center}
.thn-r.off b,.thn-r.off em{opacity:.5}
.thn-r em{font-style:normal}
.thn-panel{margin-top:14px;border-top:1px solid ${C.line};padding-top:13px}
.thn-panel h3{font-size:15px;margin:0;display:inline}.thn-panel h3+span{font-size:12.5px;color:${C.muted};margin-left:12px}
.thn-tabs{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,290px),1fr));gap:4px 14px;margin-top:9px}
.thn-t{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:1px 9px;align-items:baseline;align-content:start;text-align:left;background:none;border:0;border-radius:9px;padding:8px 10px;color:${C.text};font:inherit;cursor:pointer}
.thn-t:hover{background:${C.surface2}}.thn-t:focus-visible,.thn-sib button:focus-visible,.thn-seg button:focus-visible,.thn-how button:focus-visible,.thn-gh:focus-visible{outline:2px solid ${C.gold};outline-offset:2px}
.thn-t.n{grid-template-columns:auto minmax(0,1fr) auto}.thn-t b{font-size:13.5px}.thn-t small{font-size:11px;color:${C.dim};white-space:nowrap}.thn-t p{grid-column:1/-1;margin:0;font-size:12px;line-height:1.6;color:${C.muted}}
.thn-t.n p{grid-column:2/-1}.thn-t u{text-decoration:none;font-size:12px;font-weight:800;color:${C.gold};min-width:14px}
.thn-t[aria-current]{background:${C.surface2}}.thn-t[aria-current] b{color:${C.gold}}
.thn-g{border-top:1px solid ${C.line}}.thn-gh{display:flex;align-items:center;gap:10px;width:100%;background:none;border:0;color:${C.text};font:inherit;font-size:13.5px;font-weight:700;padding:11px 2px;cursor:pointer;text-align:left}
.thn-gh i{width:9px;height:9px;border-radius:50%;flex:none}.thn-gh span{color:${C.dim};font-size:12px;font-weight:400}.thn-gh em{margin-left:auto;font-style:normal;color:${C.dim};font-size:12px}
.thn-gl{display:flex;flex-wrap:wrap;gap:8px;padding:0 0 14px 21px}
@media (max-width:759px){
.thn-pane{padding:12px}.thn-flow{grid-template-columns:repeat(2,minmax(0,1fr));gap:7px}.thn-flow .thn-home{grid-column:1/-1}
.thn-chev{margin:0;min-height:66px;padding:11px 18px 11px 14px;--p:polygon(0 0,calc(100% - 10px) 0,100% 50%,calc(100% - 10px) 100%,0 100%)}
.thn-base{grid-template-columns:repeat(2,minmax(0,1fr))}.thn-drill{grid-template-columns:repeat(3,auto);justify-content:space-between}.thn-drill>span:first-child{grid-column:1/-1}
.thn-sib{flex-wrap:nowrap;overflow-x:auto;padding:7px 4px 0;scrollbar-width:none}.thn-sib button{padding:9px 0}.thn-panel h3+span{display:block;margin:3px 0 0}
.thn-how button{padding:7px 13px}.thn-seg button{padding:9px 14px}.thn-gl{padding-left:0}}`;

// 図解：部屋を押す／やり方で選ぶ／場面で選ぶ、の3つの入り方。どれも下の一覧からタブへ移る
function ThMap({ en, lang, tab, pick, recent, narrow, sel, setSel }) {
  const L = (x) => (x ? x[en ? 1 : 0] : "");
  const name = (id) => { const tb = TABS.find((x) => x.id === id); return tb ? t(lang, tb.k) : id; };
  const panel = useRef(null);
  const first = useRef(true);
  // 狭い画面では、押したあとに出る一覧が画面の外なら見える位置まで送る
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    if (!sel) return;
    const tm = setTimeout(() => { try { const r = panel.current.getBoundingClientRect(); if (r.top > window.innerHeight - 170) panel.current.scrollIntoView({ block: "center", behavior: "smooth" }); } catch (e) {} }, 40);
    return () => clearTimeout(tm);
  }, [sel && sel.k, sel && sel.v]);
  const scene = sel && sel.k === "scene" ? NOVA_GUIDES[sel.v] : null;
  const how = sel && sel.k === "how" ? sel.v : null;
  const lit = !!(scene || how);
  const num = (id) => (scene ? scene.steps.findIndex((s) => s[0] === id) + 1 : 0);
  const hit = (id) => (scene ? num(id) > 0 : how ? TH_TAB[id] && TH_TAB[id].m.includes(how) : false);
  const dots = (ids) => <span className="thn-dots" aria-hidden="true">{ids.map((id) => <i key={id} title={name(id)} className={(id === tab && !lit ? "cur " : "") + (hit(id) ? "hit " + (scene ? "num" : "") : "")}>{scene && hit(id) ? num(id) : null}</i>)}</span>;
  const roomBtn = (r, cls) => (
    <button key={r.id} type="button" className={"thn-r " + cls + (lit && !r.tabs.some(hit) ? " off" : "")} aria-pressed={!!(sel && sel.k === "room" && sel.v === r.id)} title={r.tabs.map(name).join(en ? ", " : "・")} aria-label={en ? `${L(r.n)}, ${r.tabs.length} tabs` : `${L(r.n)}（${r.tabs.length}タブ）`}
      onClick={() => (r.band === "home" ? pick(r.tabs[0]) : setSel(sel && sel.k === "room" && sel.v === r.id ? null : { k: "room", v: r.id }))}>
      {r.seg ? <><span><b>{L(r.n)}</b></span>{r.seg.map(([m, ids]) => <span key={m}><em>{L(TH_MODE[m])}</em>{dots(ids)}</span>)}</>
        : <><b>{L(r.n)}</b>{r.band === "home" ? <em style={{ fontSize: 12 }}>{name(r.tabs[0])}</em> : null}{dots(r.tabs)}</>}
    </button>
  );
  const row = (id, { n, note, room, k } = {}) => {
    const x = TH_TAB[id] || { m: [], d: ["", ""] };
    return (
      <button key={k == null ? id : k} type="button" className={"thn-t" + (n ? " n" : "")} aria-current={id === tab ? "page" : undefined} onClick={() => pick(id)}>
        {n ? <u>{n}</u> : null}<b>{name(id)}</b><small>{room ? L(thRoomOf(id).n) : x.m.map((m) => L(TH_MODE[m])).join(en ? " · " : "・")}</small>
        <p>{note || L(x.d)}</p>
      </button>
    );
  };
  const by = (band) => TH_ROOMS.filter((r) => r.band === band);
  const room = sel && sel.k === "room" ? TH_ROOMS.find((r) => r.id === sel.v) : null;
  const rec = recent.filter((id) => id !== tab && TH_TAB[id]).slice(0, 6);
  const showPanel = () => (
    <div className="thn-panel" ref={panel}>
      {room ? <><h3>{L(room.n)}</h3><span>{L(room.q)}</span><div className="thn-tabs">{room.tabs.map((id) => row(id))}</div></>
        : scene ? <><h3>{en ? scene.en : scene.ja.split(" — ")[0]}</h3><span>{en ? "Follow the numbers in order." : scene.ja.split(" — ")[1]}</span><div className="thn-tabs">{scene.steps.map((s, i) => row(s[0], { n: i + 1, note: en ? s[3] : s[2], room: true, k: i }))}</div></>
        : how ? <><h3>{TH_MODE[how][en ? 3 : 2]}</h3><span>{en ? "They are the gold dots on the map." : "図では、金色の点がそのタブです。"}</span><div className="thn-tabs">{TH_ROOMS.flatMap((r) => r.tabs).filter(hit).map((id) => row(id, { room: true }))}</div></>
        : <><span style={{ fontSize: 12.5, color: C.muted }}>{en ? "Press a room to see the tabs inside. One dot is one tab." : "押すと、中のタブと説明が出ます。点1つがタブ1つです。"}</span>
            {rec.length ? <><h3 style={{ display: "block", marginTop: 12, fontSize: 13 }}>{en ? "Recently opened" : "最近ひらいたタブ"}</h3><div className="thn-tabs">{rec.map((id) => row(id, { room: true }))}</div></> : null}</>}
    </div>
  );
  const at = room && narrow ? room.band : "end"; // 狭い画面では、押した段のすぐ下に出す
  return (
    <div className={lit ? "thn-lit" : ""}>
      <div className="thn-lab">{en ? "How an engagement flows" : "案件の流れ"}</div>
      <div className="thn-flow">{by("home").map((r) => roomBtn(r, "thn-box thn-home"))}{by("flow").map((r) => roomBtn(r, "thn-chev"))}</div>
      {at === "flow" ? showPanel() : null}
      <div className="thn-lab">{en ? "Get hands-on" : "手を動かす"}</div>
      {by("drill").map((r) => roomBtn(r, "thn-box thn-drill"))}
      {at === "drill" ? showPanel() : null}
      <div className="thn-lab">{en ? "Foundations you can draw on at any stage" : "どの段階でも使う土台"}</div>
      <div className="thn-base">{by("base").map((r) => roomBtn(r, "thn-box"))}</div>
      {at === "base" || at === "end" ? showPanel() : null}
    </div>
  );
}

// 一覧：分類ごとに開閉する。最初は今いるタブの分類だけ開く
function ThList({ en, lang, tab, pick, openG, setOpenG }) {
  const cur = TH_GROUPS.findIndex((g) => g.ids.includes(tab));
  const op = openG || [cur];
  return (
    <div>
      <div style={{ height: 12 }} />
      {TH_GROUPS.map((g, i) => {
        const o = op.includes(i);
        return (
          <div className="thn-g" key={i}>
            <button type="button" className="thn-gh" aria-expanded={o} onClick={() => setOpenG(o ? op.filter((x) => x !== i) : [...op, i])}>
              <i style={{ background: g.col }} />{en ? g.g[1] : g.g[0]}<span>{en ? `${g.ids.length} tabs` : `${g.ids.length}タブ`}</span>{!o && i === cur ? <span style={{ color: C.gold }}>{en ? "You are here" : "いまここ"}</span> : null}<em>{o ? (en ? "Close ▲" : "閉じる ▲") : (en ? "Open ▼" : "開く ▼")}</em>
            </button>
            {o ? <div className="thn-gl">{g.ids.map((id) => { const tb = TABS.find((x) => x.id === id); return tb ? (
              <button key={id} type="button" className="gh-btn" onClick={() => pick(id)} aria-current={tab === id ? "page" : undefined} style={{ fontSize: 13, ...(tab === id ? { borderColor: g.col, background: g.col, color: C.bg, fontWeight: 700 } : {}) }}>{t(lang, tb.k)}</button>) : null; })}</div> : null}
          </div>
        );
      })}
      <div style={{ borderTop: `1px solid ${C.line}`, paddingTop: 14 }}><GuideStrip setTab={pick} /></div>
    </div>
  );
}

// 上の帯：今いる部屋とタブ・開閉・検索。閉じているときは、同じ部屋のタブを1行で出す
function ThNav({ lang, tab, setTab, setJump }) {
  const en = lang === "en";
  const L = (x) => (x ? x[en ? 1 : 0] : "");
  const [narrow, setNarrow] = useState(() => typeof window !== "undefined" && window.innerWidth < 760);
  const [open, setOpen] = useState(null); // null＝任せる（出発点では開き、ほかのタブでは閉じる。狭い画面では閉じる）
  const [homeOpen, setHomeOpen] = useState(true); // 出発点で閉じた人には、次も閉じたまま出す
  const [view, setView] = useState("map");
  const [openG, setOpenG] = useState(null);
  const [sel, setSel] = useState(null);
  const [recent, setRecent] = useState([]);
  const [loaded, setLoaded] = useState(false);
  const bar = useRef(null);
  useEffect(() => { const f = () => setNarrow(window.innerWidth < 760); window.addEventListener("resize", f); return () => window.removeEventListener("resize", f); }, []);
  useEffect(() => {
    (async () => {
      try { const r = await window.storage.get("techhub_nav_v1"); if (r && r.value) { const v = JSON.parse(r.value); if (Array.isArray(v.recent)) setRecent((c) => [...c, ...v.recent.filter((x) => !c.includes(x))].slice(0, 8)); if (v.view === "list") setView("list"); if (Array.isArray(v.groups)) setOpenG(v.groups); if (v.homeOpen === false) setHomeOpen(false); } } catch (e) {}
      setLoaded(true);
    })();
  }, []);
  useEffect(() => { setRecent((r) => [tab, ...r.filter((x) => x !== tab)].slice(0, 8)); const rm = thRoomOf(tab); setSel(rm.band === "home" ? null : { k: "room", v: rm.id }); setOpen(null); }, [tab]);
  useEffect(() => { if (loaded) { try { window.storage.set("techhub_nav_v1", JSON.stringify({ recent, view, groups: openG, homeOpen })); } catch (e) {} } }, [recent, view, openG, homeOpen, loaded]);
  const isOpen = open == null ? !narrow && tab === "strategy" && homeOpen : open;
  const toggle = () => { setOpen(!isOpen); if (tab === "strategy" && !narrow) setHomeOpen(!isOpen); };
  const allOpen = !!openG && openG.length === TH_GROUPS.length;
  const room = thRoomOf(tab);
  const curT = TABS.find((x) => x.id === tab);
  // 選んだら閉じて、帯の位置へ戻す（開いたままだと本文が見えない）
  const pick = (id) => { setTab(id); setOpen(id === tab ? false : null); setTimeout(() => { try { const y = bar.current.getBoundingClientRect().top; if (y < 0 || y > 260) window.scrollTo({ top: Math.max(0, y + window.scrollY - 56), behavior: "smooth" }); } catch (e) {} }, 30); };
  return (
    <>
      <style>{TH_CSS}</style>
      <div ref={bar} className="thn-bar">
        <span style={{ fontSize: 12, color: C.gold, fontWeight: 700 }}>{L(room.n)}</span>
        <span style={{ fontSize: 15, fontWeight: 800 }}>{curT ? t(lang, curT.k) : ""}</span>
        <button type="button" className="gh-btn" onClick={toggle} aria-expanded={isOpen} aria-controls="techhub-tabs" style={{ fontSize: 12.5, padding: "6px 13px", ...(isOpen ? {} : { borderColor: C.gold, color: C.gold, fontWeight: 700 }) }}>
          {isOpen ? (en ? "Close ▲" : "閉じる ▲") : view === "map" ? (en ? "Open the map ▼" : "地図をひらく ▼") : (en ? "Open the list ▼" : "一覧をひらく ▼")}
        </button>
        <TechHubSearch lang={lang} setTab={pick} setJump={setJump} narrow={narrow} />
        <GovShare en={en} url={(typeof window !== "undefined" ? window.location.href.split("#")[0] : "") + "#megatech/" + tab} />
      </div>
      {isOpen ? (
        <nav id="techhub-tabs" className="thn-pane" aria-label={en ? "TechHub tabs" : "TechHub のタブ"}>
          <div className="thn-top">
            <span className="thn-seg">{[["map", ["図解", "Map"]], ["list", ["一覧", "List"]]].map(([k, l]) => <button key={k} type="button" aria-pressed={view === k} onClick={() => setView(k)}>{L(l)}</button>)}</span>
            {view === "map" ? <>
              <span className="thn-how">{en ? "What you want to do" : "やりたいこと"}{Object.keys(TH_MODE).map((m) => { const on = !!(sel && sel.k === "how" && sel.v === m); return <button key={m} type="button" aria-pressed={on} onClick={() => setSel(on ? null : { k: "how", v: m })}>{L(TH_MODE[m])}</button>; })}</span>
              <select className="gh-select" aria-label={en ? "Choose by situation" : "場面から選ぶ"} value={sel && sel.k === "scene" ? sel.v : ""} onChange={(e) => setSel(e.target.value === "" ? null : { k: "scene", v: +e.target.value })} style={{ fontSize: 12.5, padding: "6px 10px", maxWidth: "100%" }}>
                <option value="">{en ? "Choose by situation" : "場面から選ぶ"}</option>
                {NOVA_GUIDES.map((g, i) => <option key={i} value={i}>{en ? g.en : g.ja.split(" — ")[0]}</option>)}
              </select>
            </> : <button type="button" className="gh-btn" style={{ fontSize: 12.5, padding: "6px 13px", marginLeft: "auto" }} onClick={() => setOpenG(allOpen ? [] : TH_GROUPS.map((g, i) => i))}>{allOpen ? (en ? "Close all" : "すべて閉じる") : (en ? "Open all" : "すべて開く")}</button>}
          </div>
          {view === "map" ? <ThMap en={en} lang={lang} tab={tab} pick={pick} recent={recent} narrow={narrow} sel={sel} setSel={setSel} /> : <ThList en={en} lang={lang} tab={tab} pick={pick} openG={openG} setOpenG={setOpenG} />}
        </nav>
      ) : room.tabs.length > 1 ? (
        <div className="thn-sib" role="group" aria-label={en ? "Tabs in the same room" : "同じ部屋のタブ"}>
          {room.tabs.map((id) => { const tb = TABS.find((x) => x.id === id); return tb ? <button key={id} type="button" aria-current={id === tab ? "page" : undefined} onClick={() => pick(id)}>{t(lang, tb.k)}</button> : null; })}
        </div>
      ) : <div style={{ height: 20 }} />}
    </>
  );
}
