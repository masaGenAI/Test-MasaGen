// @@nova-part 20-techhub/219-THNAV.jsx
// ============ TechHub のタブ一覧 ============
// TechHub の分類は TH_ROOMS（目的ごとの行）だけ。一覧・上の帯・Mastery Track（90-portal.jsx。MASTERY_COUNTS.tabs で受け取る）は、ここの並びと名前をそのまま使う。
// タブを足したら3か所にそろえて足す：TH_ROOMS（1タブは1か所だけ）・TH_TAB（やり方と1行の説明）・90-portal.jsx の MQ_TAB_ROWS（Mastery Track の行）。
// 名前は全部いつも見せる。点や折りたたみに隠さない（2026-12-24 に点の図解へ替えたところ、どこに何があるか分からなくなった）。
// そろっているかは nova-app/scripts/validate-thnav.mjs がビルドの前に確かめる。

const thName = (lang, id) => t(lang, "tab_" + id);
// 2026-12-24 の数時間だけ使った、まとめた画面の番地。中の最初のタブへ読み替える
const TH_ALIAS = {
  cases: "sglobal", check: "checkcore", foresight: "fs_macro", devref: "devbasics", aimap: "aitools",
};
const thResolve = (id) => { const k = TH_ALIAS[id] || id; return TABS.some((x) => x.id === k) ? k : null; };
// 道場の中へ移したタブ。一覧には残し、開くと新しい番地へ移る。古い番地で来たときも読み替える
const TH_MOVED = "aisecurity", TH_MOVED_TO = "#megatech/govdojo/tools";
const thOldHash = () => { try { if (/^#\/?megatech\/aisecurity(?:[/?]|$)/.test(window.location.hash)) window.history.replaceState(null, "", TH_MOVED_TO); } catch (e) {} return null; };

// q＝その行が答える問い、tabs＝行の中の段（段が変わると改行する）。1段は4つまでにすると、広い画面で1行に収まる
const TH_ROOMS = [
  { id: "home", col: C.gold, n: ["出発点", "Start"], q: ["今日やることと、9つの能力の現在地", "What to do today and where you stand on the nine abilities"], tabs: [["strategy"]] },
  { id: "frame", col: C.gold, n: ["論点を立てる", "Frame the issue"], q: ["何に答えが出れば、顧客の意思決定が変わるか", "Which question, once answered, changes the client's decision?"], tabs: [["issues", "noteissues", "agi"]] },
  { id: "read", col: C.gold, n: ["現状を診る", "Read the client"], q: ["顧客はいまどこにいて、どこから始めるか", "Where does the client stand, and where should they start?"], tabs: [["consult", "assess", "toolbox", "industry"]] },
  { id: "offer", col: C.gold, n: ["提案を組む", "Build the offer"], q: ["いくらの価値になり、どう約束するか", "What is it worth, and what do you commit to?"], tabs: [["value", "proposal", "agentshelf"]] },
  { id: "design", col: C.gold, n: ["技術を設計する", "Design the system"], q: ["どの方式を選び、なぜほかを捨てるか", "Which approach do you choose, and why reject the others?"], tabs: [["aistack", "dojo", "architect"], ["devbasics", "aidd"]] },
  { id: "guard", col: C.gold, n: ["守りを固める", "Set the controls"], q: ["何が起きたら止め、誰が責任を持つか", "What stops the system, and who is accountable?"], tabs: [["govdojo", "itsec", "aisecurity", "aiquality"]] },
  { id: "change", col: C.gold, n: ["業務を変える", "Change the work"], q: ["現場が使い続け、成果が数字に出るか", "Will people keep using it, and will it show in the numbers?"], tabs: [["bpr", "tacit", "xform"]] },
  { id: "drill", col: C.teal, n: ["練習する", "Practise"], q: ["解く、書く、話すの順に負荷を上げる", "Step up from solving to writing to talking"], tabs: [["checkcore", "checkax", "salesdojo"], ["casework", "wdrill", "livedojo"]] },
  { id: "watch", col: C.fore, n: ["動きを追う", "Follow what's new"], q: ["何が変わり、いま何が使えるか", "What is changing, and what can you use now?"], tabs: [["fs_macro", "fs_market", "fs_client", "frontier"], ["fs_craft", "fs_library", "fs_refresh", "fs_collection"], ["howto", "aitools", "aiagents", "airelated"]] },
  { id: "lookup", col: C.fore, n: ["調べる", "Look it up"], q: ["用語の意味、根拠にする数字、似た事例を引く", "Find what a term means, a number to cite, or a similar case"], tabs: [["lexicon", "factbook"], ["sglobal", "archcase", "postmortem"]] },
  { id: "firm", col: C.fore, n: ["会社を知る", "Know the firms"], q: ["会社ごとに、仕事の進め方と評価がどう違うか", "How do work and evaluation differ from firm to firm?"], tabs: [["companies", "gfirm", "slalom"]] },
];
const TH_MODE = { read: ["読む", "Read"], quiz: ["解く", "Solve"], write: ["書く", "Write"], talk: ["話す", "Talk"], use: ["道具として使う", "Use as a tool"] };
// m＝そのタブでできること、d＝1行の説明。件数は古くなるので書かない
const TH_TAB = {
  strategy: { m: ["use", "write"], d: ["学習ホーム。9つの能力の自己評価と、今日の復習・次の一手", "Learning home: rate the nine abilities, today's reviews and next steps"] },
  issues: { m: ["read", "write"], d: ["大きな問いを小さな論点に分け、仮説を言い切る型", "Break a big question into small issues and commit to a hypothesis"] },
  consult: { m: ["read"], d: ["診断から定着までの全体の流れと、段階ごとの出口の判定", "The whole path from diagnosis to adoption, with an exit check at each phase"] },
  aistack: { m: ["read", "quiz"], d: ["AIを層で捉え、責任分界とお金の流れを説明する", "See AI in layers and explain responsibility splits and money flows"] },
  devbasics: { m: ["read"], d: ["自分で作って公開するまでに出てくる用語を、作業の順に", "The terms you meet on the way to building and publishing, in working order"] },
  tacit: { m: ["read"], d: ["熟達者の暗黙の判断を、言葉と手順に移す方法", "Turning an expert's tacit judgement into words and procedures"] },
  factbook: { m: ["read"], d: ["出典と中立度つきの数字を、テーマと論点で引く", "Figures with source and neutrality, by theme and issue"] },
  checkcore: { m: ["quiz"], d: ["論点・全体像・数字・統制・事例の確認問題", "Check questions on issues, the service map, numbers, controls and cases"] },
  value: { m: ["read"], d: ["企業価値を分解し、AIで動かせるレバーに結び付ける", "Break down enterprise value and tie it to levers AI can move"] },
  assess: { m: ["use"], d: ["質問に答えて、顧客の成熟度と最初の論点を決める", "Answer questions to place the client's maturity and pick the first issue"] },
  toolbox: { m: ["read", "quiz"], d: ["発掘・優先順位・PoC設計・評価設計の手法集", "Methods for discovery, prioritisation, PoC design and evaluation"] },
  industry: { m: ["read"], d: ["業種ごとの入り方、バリューチェーン、効くユースケース", "How to enter each sector, its value chain and the use cases that work"] },
  proposal: { m: ["read", "use"], d: ["骨子・計算・競合対策・想定問答をそろえた提案の組み立て", "Assemble a proposal: outline, numbers, competitors and objections"] },
  agentshelf: { m: ["read"], d: ["業種と層の棚から「御社ならこれ」と指させるエージェント例", "Agent examples on a shelf by sector and layer, to point at in a meeting"] },
  agi: { m: ["read", "write"], d: ["近い将来の仮説を立て、何が起きたら覆るかまで書く", "State hypotheses about the near future and what would overturn them"] },
  xform: { m: ["read"], d: ["変革を束ねて実行させ、組織に残すまでの型", "Connect and deliver a change, and leave the capability behind"] },
  bpr: { m: ["read"], d: ["AIを入れる前に、業務そのものを組み直す手順", "Steps for redesigning the work itself before adding AI"] },
  sglobal: { m: ["read"], d: ["海外と日本で公表された導入事例を、型として読む", "Published cases from abroad and Japan, read as patterns"] },
  salesdojo: { m: ["quiz"], d: ["顧客の発言に、次の一手を選んで返す", "Choose your next move in response to what the client says"] },
  casework: { m: ["write"], d: ["架空の顧客の状況を読み、白紙から骨子を書く", "Read a fictional client's situation and write the outline from blank"] },
  wdrill: { m: ["write"], d: ["ビジネスケース・評価セット・統制設計・見解・事例を書く", "Write a business case, evaluation set, controls design, point of view and case"] },
  livedojo: { m: ["talk"], d: ["AIが顧客役になり、商談のあとに講評する", "AI plays the client, then reviews how you did"] },
  checkax: { m: ["quiz"], d: ["価値・提案・競合・業界・AGIの確認問題", "Check questions on value, proposals, competitors, sectors and AGI"] },
  gfirm: { m: ["read"], d: ["案件の生まれ方、評価のされ方、最初の90日", "Where work comes from, how you are judged, the first 90 days"] },
  slalom: { m: ["read", "quiz"], d: ["変革の仕事のスキルを、事例と場面演習で磨く", "Build transformation skills through cases and situation drills"] },
  dojo: { m: ["quiz", "read"], d: ["クイズ、図面、概算、面接まで。構成を口で説明できるまで鍛える", "Quizzes, diagrams, estimates and interviews until you can explain an architecture"] },
  architect: { m: ["read", "quiz"], d: ["AIアーキテクトの役割、設計の手順、考え方と実測ドリル", "The architect's role, design process, mindset and measured-result drills"] },
  govdojo: { m: ["read", "quiz", "use"], d: ["学習の順路、エージェントの考え方、判定演習、設計レビュー、攻撃試験、77の問いの答え、規制マップ", "Learning path, agent principles, drills, design review, attack tests, answers to 77 questions, regulation map"] },
  itsec: { m: ["read", "quiz"], d: ["認証・ネットワーク・データ保護・監視など、AIの手前の土台", "The layer beneath AI: identity, networks, data protection, monitoring"] },
  archcase: { m: ["read"], d: ["公開事例の構成図、使ったツール、選んだ理由", "Published architectures: diagrams, tools used and why they were chosen"] },
  postmortem: { m: ["read"], d: ["報道されたAIの失敗を、根本原因と教訓に分ける", "Reported AI failures broken into root cause and lesson"] },
  aidd: { m: ["read"], d: ["AIと一緒に開発する進め方の、公開スライドとPDF", "Public slides and PDFs on developing software together with AI"] },
  companies: { m: ["read"], d: ["組織・職種・面接・実装事例を会社ごとに", "Organisation, roles, interviews and cases, firm by firm"] },
  noteissues: { m: ["read", "quiz"], d: ["note や YouTube から集めた、実務で出る論点と根拠", "Issues and evidence from practice, gathered from note, YouTube and more"] },
  lexicon: { m: ["read"], d: ["AIの用語を、判断に使える言い方で引く", "Look up AI terms in wording you can use for decisions"] },
  frontier: { m: ["read"], d: ["先端技術ごとの、なぜ今か・成熟度・商談での一言", "For each frontier technology: why now, maturity and a line for meetings"] },
  aiquality: { m: ["read"], d: ["AIの出力が「AIっぽい」と見られる原因と、管理のしかた", "Why output reads as AI-made, and how to manage it"] },
  fs_macro: { m: ["read"], d: ["能力・コスト・資本・規制など、技術と経済の変化", "Shifts in capability, cost, capital and rules"] },
  fs_market: { m: ["read"], d: ["クラウド大手、モデル開発企業、投資家などの動き", "Moves by cloud majors, model developers, investors and others"] },
  fs_client: { m: ["read"], d: ["外の変化を、顧客の経営の議題に言い換える", "Translate outside change into the client's management agenda"] },
  fs_craft: { m: ["read"], d: ["兆しを確率とシナリオで読み、示唆に変える技法", "Read signals with probabilities and scenarios, and turn them into implications"] },
  fs_library: { m: ["read"], d: ["層や種類で情報源を探す", "Find sources by layer and kind"] },
  fs_refresh: { m: ["use"], d: ["情報源の確認状況と、毎月の手入れの記録", "The check status of sources and the monthly upkeep record"] },
  fs_collection: { m: ["use"], d: ["自分で集めた保存・動画・メモの置き場所", "Where your own saves, videos and notes live"] },
  howto: { m: ["use", "read"], d: ["目的からツールを選び、始め方と真似る動画、頼み方の型、動画生成AIの費用まで見る", "Choose a tool by purpose, then see how to start, demos to copy, prompt patterns and what video AI costs"] },
  aitools: { m: ["read"], d: ["主なモデルの版の動きと、生成ツールの現在", "Version history of the main models, and generative tools today"] },
  aiagents: { m: ["read"], d: ["エージェントの種類の地図と、周りの道具", "A map of agent types and the tools around them"] },
  airelated: { m: ["read"], d: ["公開モデルや周辺ツールと、新しい情報の追い方", "Open-weight models, surrounding tools and how to keep up"] },
  aisecurity: { m: ["read"], d: ["AIツールごとの統制の比較と、安全に使う型", "Controls compared tool by tool, and patterns for safe use"] },
};
const thRoomOf = (id) => TH_ROOMS.find((r) => r.tabs.some((x) => x.includes(id))) || TH_ROOMS[0];
const TH_CSS = `.thn-bar{display:flex;align-items:center;gap:8px 10px;flex-wrap:wrap;background:${C.surface};border:1px solid ${C.line};border-radius:12px;padding:9px 12px}
.thn-sib{display:flex;gap:2px 16px;flex-wrap:wrap;align-items:center;padding:9px 13px 0;margin-bottom:20px}
.thn-sib button{background:none;border:0;border-bottom:2px solid transparent;color:${C.muted};font:inherit;font-size:12.5px;padding:5px 0;cursor:pointer;white-space:nowrap}
.thn-sib button:hover{color:${C.text};border-bottom-color:${C.line}}.thn-sib button[aria-current]{color:${C.text};font-weight:700;border-bottom-color:var(--a)}
.thb{background:${C.surface};border:1px solid ${C.line};border-radius:14px;padding:12px 18px 8px;margin:10px 0 22px}
.thb-top{display:flex;gap:6px 14px;align-items:center;min-height:34px;margin-bottom:10px;font-size:12.5px;line-height:1.6;color:${C.muted}}.thb-top b{color:${C.text};margin-right:10px}
.thb-top .gh-btn{font-size:12.5px;padding:6px 13px;margin-left:auto;flex:none}
.thb-r{display:grid;grid-template-columns:262px minmax(0,1fr);gap:6px 14px;border-top:1px solid ${C.line};padding:8px 0}
.thb-h{position:relative;padding-left:13px}.thb-h::before{content:"";position:absolute;left:0;top:3px;bottom:3px;width:3px;border-radius:2px;background:var(--a)}
.thb-h h3{margin:0;font-size:14px;line-height:1.55;font-weight:800;color:${C.text}}.thb-h p{margin:0;font-size:11.5px;line-height:1.55;color:${C.muted}}
.thb-ls{min-width:0;align-self:center;display:grid;gap:5px}.thb-l{display:grid;grid-template-columns:minmax(0,1.36fr) repeat(3,minmax(0,1fr));gap:5px 6px}.thb-l.five{grid-template-columns:repeat(5,minmax(0,1fr))}
.thb-t{display:block;width:100%;box-sizing:border-box;padding:4.5px 10px;border:0;border-radius:7px;background:${C.surface2}8C;color:${C.text};font:inherit;font-size:13.5px;line-height:1.5;text-align:left;cursor:pointer}
.thb-t:hover{background:${C.line}}.thb-t[aria-current]{background:var(--a);color:${C.bg};font-weight:700}.thb-t[aria-pressed=true]{color:${C.gold};font-weight:700}
.thb-t:focus-visible,.thn-sib button:focus-visible{outline:2px solid ${C.gold};outline-offset:1px}
.thb-t small{display:block;font-size:11.5px;line-height:1.6;color:${C.muted};font-weight:400}.thb-t[aria-current] small{color:${C.bg}}
.thb-t u{display:inline-block;text-decoration:none;min-width:17px;height:17px;box-sizing:border-box;padding:0 4px;margin-right:6px;border-radius:9px;background:${C.gold};color:${C.bg};font-size:10.5px;font-weight:800;line-height:17px;text-align:center;vertical-align:1px}
.thb-lit .thb-tabs:not(.hit){color:${C.dim};opacity:.55}.thb-lit .thb-tabs:not(.hit)[aria-current]{background:none;box-shadow:inset 0 0 0 1px var(--a)}.thb-lit .thb-tabs.hit:not([aria-current]){background:${C.surface2};box-shadow:inset 0 0 0 1px ${C.gold};font-weight:700}
.thb-find{margin-top:8px}.thb-find .thb-r{--a:${C.line}}.thb-find .thb-h h3{font-size:12.5px;color:${C.muted}}.thb-find .thb-t{font-size:12.5px;color:${C.muted};background:none}.thb-find .thb-t:hover{color:${C.text}}.thb-find .thb-t[aria-pressed=true]{color:${C.gold}}
.thb-steps{list-style:none;margin:6px 0 4px;padding:9px 0 0;border-top:1px dashed ${C.line};font-size:12.5px;line-height:1.7;color:${C.muted}}.thb-steps li{display:grid;grid-template-columns:20px minmax(0,1fr);align-items:baseline}.thb-steps li i{font-style:normal;font-weight:800;color:${C.gold}}
.thb-steps button{background:none;border:0;padding:2px 0;color:${C.text};font:inherit;font-weight:700;cursor:pointer;text-decoration:underline;text-decoration-color:${C.line};text-underline-offset:3px;margin-right:10px}.thb-steps button:hover{text-decoration-color:${C.gold}}
.gov-nav{display:grid;grid-template-columns:auto minmax(0,1fr);gap:7px 12px;margin-bottom:18px;align-items:center}.gov-nav>span{font-size:11.5px;color:${C.dim};font-weight:700}.gov-nav>div{display:flex;flex-wrap:wrap;gap:6px}
.gov-nav .mode-i{display:inline-flex;align-items:stretch;flex:none}.gov-nav .mode-i .gh-btn{border-radius:0 8px 8px 0;border-left:0}.gov-nav .mode-i .mode-c{background:${C.surface2};border:1px solid ${C.line};border-right:0;border-radius:8px 0 0 8px;color:${C.dim};font-size:14px;line-height:1;padding:0 4px 0 9px;cursor:pointer}.gov-nav .mode-i .mode-c[aria-checked=true]{color:${C.teal}}.gov-nav .mode-i.on .mode-c,.gov-nav .mode-i.on .gh-btn{border-color:${C.gold}}.gov-nav .mode-i .mode-c:focus-visible{outline:2px solid ${C.gold};outline-offset:2px}
.mode-link{background:none;border:0;border-bottom:1px solid ${C.teal};color:${C.teal};font:inherit;padding:0;cursor:pointer}.mode-link:focus-visible{outline:2px solid ${C.gold};outline-offset:2px}
@media (max-width:1000px){.thb-r{grid-template-columns:200px minmax(0,1fr)}.thb-l,.thb-l.five{grid-template-columns:repeat(3,minmax(0,1fr))}}
@media (max-width:759px){
.thb{padding:10px 14px 6px}.thb-r{grid-template-columns:minmax(0,1fr);padding:11px 0}.thb-ls{grid-template-columns:repeat(2,minmax(0,1fr));gap:6px}.thb-l,.thb-l.five{display:contents}.thb-t{padding:8px 10px}.thb-steps{grid-column:1/-1}
.thb-top .gh-btn{padding:8px 13px}.thb-steps button{padding:6px 0}
.thn-sib{flex-wrap:nowrap;overflow-x:auto;padding:7px 4px 0;scrollbar-width:none}.thn-sib button{padding:9px 0}}
@media(max-width:620px){.gov-nav>div{flex-wrap:nowrap;overflow-x:auto;padding-bottom:3px}.gov-nav .gh-btn{flex:none}}`;

// 画面の中の切り替え（4行の型。行の名前は 010-head.jsx の MODE_ROW）
// done・onDone を渡すと、画面ごとの「完了」の印を付けられる（技術道場・育成プログラム）
function ModeNav({ en, groups, cur, onPick, name, aria, done, onDone, navRef }) {
  return (
    <nav ref={navRef} className="gov-nav" aria-label={aria}>
      {groups.map(([g, ks]) => (
        <React.Fragment key={g[0]}>
          <span>{en ? g[1] : g[0]}</span>
          <div>
            {ks.map((k) => {
              const b = <button key={k} type="button" className="gh-btn" aria-pressed={cur === k} onClick={() => onPick(k)} style={{ padding: "6px 11px", fontSize: 12.5, ...(cur === k ? { borderColor: C.gold, color: C.gold, fontWeight: 700 } : {}) }}>{name(k)}</button>;
              return onDone ? <span key={k} className={"mode-i" + (cur === k ? " on" : "")}><button type="button" role="checkbox" className="mode-c" aria-checked={!!done[k]} aria-label={en ? `Mark ${name(k)} done` : `${name(k)}を完了にする`} title={en ? "Toggle done" : "完了にする / 解除"} onClick={() => onDone(k)}>{done[k] ? "☑" : "☐"}</button>{b}</span> : b;
            })}
          </div>
        </React.Fragment>
      ))}
    </nav>
  );
}
// 技術道場と育成プログラムの「完了」の印（端末に保存。鍵は以前から同じ）
function useDojoDone() {
  const [done, setDone] = useState({});
  useEffect(() => { (async () => { try { const r = await window.storage.get("megatech_dojo_done_v1"); if (r && r.value) setDone(JSON.parse(r.value)); } catch (e) {} })(); }, []);
  const toggle = (id) => setDone((prev) => { const next = { ...prev }; if (next[id]) delete next[id]; else next[id] = true; try { window.storage.set("megatech_dojo_done_v1", JSON.stringify(next)); } catch (e) {} return next; });
  return [done, toggle];
}
// 技術道場の画面（名前は辞書の d_<id>）
const DOJO_ROWS = [
  [MODE_ROW.learn, ["diagrams", "versus"]],
  [MODE_ROW.drill, ["mcq", "archquiz", "drills", "mock", "devlang", "cloud"]],
  [MODE_ROW.look, ["industry"]],
];

// 一覧：目的ごとの行に、タブの名前を全部並べる。下の「やりたいこと」「場面」は、並びを変えずに当てはまる名前だけを光らせる
function ThBoard({ en, lang, tab, pick, recent, narrow, desc, setDesc }) {
  const L = (x) => (x ? x[en ? 1 : 0] : "");
  const name = (id) => thName(lang, id);
  const [sel, setSel] = useState(null); // { k: "how" | "scene", v }
  const [hov, setHov] = useState(null);
  const on = (k, v) => !!(sel && sel.k === k && (v === undefined || sel.v === v));
  const scene = on("scene") ? NOVA_GUIDES[sel.v] : null;
  const nums = (id) => (scene ? scene.steps.map((s, i) => (thResolve(s[0]) === id ? i + 1 : 0)).filter(Boolean) : []); // 同じタブを2度使う手順は「1·2」と出す
  const hit = (id) => (scene ? nums(id).length > 0 : on("how") ? TH_TAB[id].m.includes(sel.v) : false);
  const row = (key, h, q, col, lines, extra) => (
    <section key={key} className="thb-r" style={col ? { "--a": col } : undefined}>
      <div className="thb-h"><h3>{h}</h3>{q ? <p>{q}</p> : null}</div>
      <div className="thb-ls">{lines.map((x, i) => <div className={"thb-l" + (x.length === 5 ? " five" : "")} key={i}>{x}</div>)}{extra}</div>
    </section>
  );
  const lamp = (k, v, l) => <button key={v} type="button" className="thb-t" aria-pressed={on(k, v)} onClick={() => setSel(on(k, v) ? null : { k, v })}>{l}</button>;
  const rec = recent.filter((id) => id !== tab && thResolve(id)).slice(0, 4);
  return (
    <nav id="techhub-tabs" className={"thb" + (sel ? " thb-lit" : "")} aria-label={en ? "TechHub tabs" : "TechHub のタブ"}>
      <div className="thb-top">
        <span>{hov && !desc && !narrow ? <><b>{name(hov)}</b>{L(TH_TAB[hov].d)}</> : narrow || desc ? (en ? "All tabs, by purpose" : "目的ごとの、すべてのタブ") : (en ? "Point at a name to see what it is." : "名前に触れると、中身の説明がここに出ます。")}</span>
        <button type="button" className="gh-btn" aria-pressed={desc} onClick={() => setDesc(!desc)} style={desc ? { borderColor: C.gold, color: C.gold, fontWeight: 700 } : undefined}>{desc ? (en ? "Hide descriptions" : "説明をしまう") : (en ? "Show descriptions" : "説明も並べる")}</button>
      </div>
      <div onMouseLeave={() => setHov(null)}>
        {TH_ROOMS.map((r) => row(r.id, L(r.n), L(r.q), r.col, r.tabs.map((ids) => ids.map((id) => (
          <button key={id} type="button" className={"thb-t thb-tabs" + (hit(id) ? " hit" : "")} aria-current={id === tab ? "page" : undefined} onClick={() => pick(id)} onMouseEnter={() => setHov(id)} onFocus={() => setHov(id)}>
            {scene && hit(id) ? <u>{nums(id).join("·")}</u> : null}{name(id)}{desc ? <small>{L(TH_TAB[id].d)}</small> : null}
          </button>
        )))))}
      </div>
      <div className="thb-find">
        {row("how", en ? "By what you want to do" : "やりたいことから探す", "", null, [Object.keys(TH_MODE).map((m) => lamp("how", m, L(TH_MODE[m])))])}
        {row("scene", en ? "By situation" : "場面から探す", en ? "Numbers show the order to use them" : "押すと、使う順に番号が付きます", null, [NOVA_GUIDES.map((g, i) => lamp("scene", i, en ? g.en : g.ja.split(" — ")[0]))],
          scene ? <ol className="thb-steps">{scene.steps.map((s, i) => <li key={i}><i>{i + 1}</i><span><button type="button" onClick={() => pick(s[0])}>{name(thResolve(s[0]) || s[0])}</button>{en ? s[3] : s[2]}</span></li>)}</ol> : null)}
        {rec.length ? row("rec", en ? "Recently opened" : "最近ひらいたタブ", "", null, [rec.map((id) => <button key={id} type="button" className="thb-t" onClick={() => pick(id)}>{name(id)}</button>)]) : null}
      </div>
    </nav>
  );
}

// 上の帯：今いる行とタブ・開閉・検索。閉じているときは、同じ行のタブを1行で出す
function ThNav({ lang, tab, setTab, setJump }) {
  const en = lang === "en";
  const L = (x) => (x ? x[en ? 1 : 0] : "");
  const [narrow, setNarrow] = useState(() => typeof window !== "undefined" && window.innerWidth < 760);
  const [open, setOpen] = useState(null); // null＝任せる（最初のタブでは開き、ほかのタブでは閉じる。狭い画面では閉じる）
  const [homeOpen, setHomeOpen] = useState(true); // 最初のタブで閉じた人には、次も閉じたまま出す
  const [desc, setDesc] = useState(false);
  const [recent, setRecent] = useState([]);
  const [loaded, setLoaded] = useState(false);
  const bar = useRef(null);
  useEffect(() => { const f = () => setNarrow(window.innerWidth < 760); window.addEventListener("resize", f); return () => window.removeEventListener("resize", f); }, []);
  useEffect(() => {
    (async () => {
      try { const r = await window.storage.get("techhub_nav_v1"); if (r && r.value) { const v = JSON.parse(r.value); if (Array.isArray(v.recent)) setRecent((c) => [...c, ...v.recent.filter((x) => !c.includes(x))].slice(0, 8)); if (v.desc) setDesc(true); if (v.homeOpen === false) setHomeOpen(false); } } catch (e) {}
      setLoaded(true);
    })();
  }, []);
  useEffect(() => { setRecent((r) => [tab, ...r.filter((x) => x !== tab)].slice(0, 8)); setOpen(null); }, [tab]);
  useEffect(() => { if (loaded) { try { window.storage.set("techhub_nav_v1", JSON.stringify({ recent, desc, homeOpen })); } catch (e) {} } }, [recent, desc, homeOpen, loaded]);
  const isOpen = open == null ? !narrow && tab === "strategy" && homeOpen : open;
  const toggle = () => { setOpen(!isOpen); if (tab === "strategy" && !narrow) setHomeOpen(!isOpen); };
  const room = thRoomOf(tab), near = room.tabs.flat();
  // 選んだら閉じて、帯の位置へ戻す（開いたままだと本文が見えない）
  const pick = (id) => { setTab(id); setOpen(thResolve(id) === tab || id === TH_MOVED ? false : null); setTimeout(() => { try { const y = bar.current.getBoundingClientRect().top; if (y < 0 || y > 260) window.scrollTo({ top: Math.max(0, y + window.scrollY - 56), behavior: "smooth" }); } catch (e) {} }, 30); };
  return (
    <>
      <style>{TH_CSS}</style>
      <div ref={bar} className="thn-bar">
        <span style={{ fontSize: 12, color: room.col, fontWeight: 700 }}>{L(room.n)}</span>
        <span style={{ fontSize: 15, fontWeight: 800 }}>{thName(lang, tab)}</span>
        <button type="button" className="gh-btn" onClick={toggle} aria-expanded={isOpen} aria-controls="techhub-tabs" style={{ fontSize: 12.5, padding: "6px 13px", ...(isOpen ? {} : { borderColor: C.gold, color: C.gold, fontWeight: 700 }) }}>
          {isOpen ? (en ? "Close ▲" : "閉じる ▲") : (en ? "All tabs ▼" : "タブ一覧 ▼")}
        </button>
        <TechHubSearch lang={lang} setTab={pick} setJump={setJump} narrow={narrow} />
        <GovShare en={en} url={(typeof window !== "undefined" ? window.location.href.split("#")[0] : "") + "#megatech/" + tab} />
      </div>
      {isOpen ? <ThBoard en={en} lang={lang} tab={tab} pick={pick} recent={recent} narrow={narrow} desc={desc} setDesc={setDesc} /> : near.length > 1 ? (
        <div className="thn-sib" role="group" aria-label={en ? "Tabs in the same row" : "同じ行のタブ"} style={{ "--a": room.col }}>
          {near.map((id) => <button key={id} type="button" aria-current={id === tab ? "page" : undefined} onClick={() => pick(id)}>{thName(lang, id)}</button>)}
        </div>
      ) : <div style={{ height: 20 }} />}
    </>
  );
}
