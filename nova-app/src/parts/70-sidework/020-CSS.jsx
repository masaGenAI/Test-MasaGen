// @@nova-part 70-sidework/020-CSS.jsx
  const CHECK_KEY = "sw:checked:v1";
  const GATE_KEY = "sw:gate:v1";
  const load = (k) => { try { return JSON.parse(localStorage.getItem(k) || "{}") || {}; } catch (e) { return {}; } };
  const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  const SANS = 'Inter, -apple-system, "Hiragino Kaku Gothic ProN", "Noto Sans JP", sans-serif';

  // ---------- 画面の言語（ポータルの言語で開き、メニューの EN／日本語 で切り替える） ----------
  // 訳すのは画面の部品（見出し・ボタン・案内・凡例）と、データに入っている短い決まった名前（分類・地域・段階・役割・シリーズ名など）だけ。
  // 調査データ・企画・台本・出典など、日本語で発信するための中身は訳さない。値そのもの（絞り込み・保存・CSS のキー）も日本語のまま。
  // ハブの根（SideWorkHub）が描画のたびに UI_EN を入れ直すので、部品と補助関数は tx(日本語, 英語) で今の言語の文言を選ぶ。
  let UI_EN = false;
  const tx = (ja, en) => (UI_EN ? en : ja);
  const useUiLang = () => {
    const [ui, setUi] = useState(() => (typeof window !== "undefined" && window.__novaLang) || "ja"); // ポータルの言語で開く
    useEffect(() => {
      // ポータルが保存済みの言語を読み込んだとき・切り替えたとき（nova-lang）にも合わせる
      const f = () => { const l = window.__novaLang; if (l === "ja" || l === "en") setUi(l); };
      window.addEventListener("nova-lang", f);
      return () => window.removeEventListener("nova-lang", f);
    }, []);
    return [ui, setUi];
  };
  const EN_LABEL = {
    // 市場の分類・地域・題材
    "主要市場": "Major markets", "学び・お金": "Learning & money", "悩み系": "Personal worries", "趣味・教養": "Hobbies & culture", "クリエイター・AI": "Creators & AI",
    "世界": "World", "中国": "China", "米国": "US", "英国": "UK", "韓国": "South Korea", "日本": "Japan", "東アジア": "East Asia", "ワイン": "Wine", "歴史": "History",
    // 海外の事例・媒体の段階と種類
    "手本": "Role model", "反面教師": "Cautionary tale", "プラットフォームの動き": "Platform move", "AI量産": "AI mass production", "教養": "General knowledge",
    "急成長": "Surging", "伸び始め": "Rising", "定着": "Established",
    "コミュニティ": "Community", "テキスト・ニュースレター": "Text & newsletters", "画像・発見": "Images & discovery", "短尺動画": "Short video", "長尺・音声": "Long-form & audio",
    // 参考アカウントの役割・テーマ
    "ノウハウ": "Know-how", "協業候補": "Potential partner", "情報源": "Source",
    "AI・制作": "AI & production", "SNS運用": "Social media ops", "お酒全般": "Drinks in general", "その他": "Other", "歴史・文化": "History & culture",
    // ツールの分類・連携の工程と種類・自動化の度合い
    "リサーチ・台本": "Research & scripts", "音声": "Audio", "画像": "Images", "動画生成": "Video generation", "編集・字幕": "Editing & captions", "アバター": "Avatars", "投稿の自動化": "Posting automation", "分析": "Analytics",
    "調べる": "Research", "作る": "Make", "投稿": "Post", "管理": "Manage", "全体": "Overall",
    "台本": "Script", "編集": "Editing", "調査": "Research", "収録・編集": "Recording & editing", "切り出し": "Clipping",
    "コネクタ（MCP）": "Connector (MCP)", "プラグイン": "Plugin", "外部エージェント": "External agent", "企画する": "Plan", "確かめる": "Check",
    "自動": "Auto", "半自動": "Semi-auto", "人": "Human",
    // 媒体とテーマの相性の段階
    "非常に高い": "Very high", "高い": "High", "中〜高": "Medium–high", "中": "Medium", "低〜中": "Low–medium", "低": "Low",
    // 発信プランの層
    "ライト": "Casual", "ミドル": "Middle", "コア": "Core",
    // 「その時」の型・時代
    "決断の瞬間": "Moment of decision", "出来事の瞬間": "Moment of event", "解説型": "Explainer",
    "古代": "Ancient", "中世": "Medieval", "近世": "Early modern", "近代": "Modern", "現代": "Contemporary",
    // シリーズ
    "ワイン：制度と格付け": "Wine: rules & classifications", "ワイン：人物とメゾン": "Wine: people & houses", "ワイン：事件・取引・戦争": "Wine: scandals, trade & war",
    "ワイン：産地と世界遺産": "Wine: regions & World Heritage", "ワイン：技術と品種": "Wine: techniques & grapes", "ワイン：文化・作品・評論": "Wine: culture, works & criticism",
    "世界：古代・中世": "World: ancient & medieval", "世界：近世": "World: early modern", "世界：近代": "World: modern", "世界：20世紀以降": "World: 20th century on",
    "日本：古代〜戦国": "Japan: ancient to Sengoku", "日本：江戸": "Japan: Edo", "日本：近代": "Japan: modern", "日本：戦後": "Japan: postwar",
    // 発信の型（名前と短い名前）
    "二人の対談で深掘り": "Two-person deep-dive talk", "地図と図解で戦況を追う": "Following events on maps & diagrams", "ユーモアのあるアニメ解説": "Humorous animated explainer",
    "超長尺の語りドキュメンタリー": "Very long narrated documentary", "図解インフォグラフィック": "Infographic explainer", "60秒の一問一答・逸話": "60-second Q&A or anecdote",
    "今と過去をつなぐ連載ニュースレター": "Serial newsletter linking past & present", "現地とモノから語る": "Told through places & objects",
    "対談": "Talk", "地図": "Maps", "アニメ": "Animation", "長尺語り": "Long narration", "図解": "Infographic", "ショート": "Short", "連載": "Serial", "現地": "On location",
    // 第1か月の台本の形
    "記念日ショート（60秒）": "Anniversary short (60 s)", "カルーセル5枚": "5-slide carousel", "長尺": "Long-form", "3分版": "3-minute version", "60秒「その時」版": "60-second \"moment\" version", "15〜30秒ショート": "15–30 s short",
  };
  const lbl = (s) => (UI_EN && EN_LABEL[s]) || s;
  const MONTH_EN = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const DOW_EN = { "日": "Sun", "月": "Mon", "火": "Tue", "水": "Wed", "木": "Thu", "金": "Fri", "土": "Sat", "土・日": "Sat–Sun" };
  const dowL = (d) => tx(d, DOW_EN[d] || d);
  const LangToggle = ({ ui, setUi }) => (
    <span className="sw-lang" role="group" aria-label="Language">
      {[["ja", "日本語"], ["en", "EN"]].map(([k, l]) => <button key={k} type="button" className={ui === k ? "on" : ""} aria-pressed={ui === k} onClick={() => setUi(k)}>{l}</button>)}
    </span>
  );

  const CSS = `
.sw{--bg:#F2F5FA;--panel:#fff;--ink:#0B1A33;--ink2:#22324D;--sub:#44526A;--faint:#526074;--line:#E2E8F1;--line2:#EEF2F7;
  --nav:#0A1730;--nav2:#10284D;--blue:#1D4ED8;--blue-d:#1D4ED8;--blue-dd:#1E3A8A;--blue-soft:#EAF1FE;--sky:#38BDF8;
  --ok:#047857;--ok-soft:#E6F6EF;--warn:#92400E;--warn-soft:#FEF3E2;--ng:#B91C1C;--ng-soft:#FDEDED;
  --wine:#9D174D;--wine-soft:#FCEEF4;--hist:#0E7490;--hist-soft:#E4F3F6;
  display:grid;grid-template-columns:252px minmax(0,1fr);min-height:100vh;background:var(--bg);color:var(--ink);font-family:${SANS};font-size:15px;line-height:1.7}
.sw *{box-sizing:border-box}
.sw a{color:var(--blue-d);text-decoration:none;font-weight:600}
.sw a:hover{text-decoration:underline}
.sw button{font-family:inherit}
.sw-side{background:linear-gradient(180deg,var(--nav),var(--nav2));color:#B8C6DE;padding:22px 14px 72px;position:sticky;top:0;align-self:start;height:100vh;overflow-y:auto;overscroll-behavior:contain;scrollbar-width:thin;scrollbar-color:rgba(255,255,255,.28) transparent}
.sw-side::-webkit-scrollbar{width:8px}.sw-side::-webkit-scrollbar-thumb{background:rgba(255,255,255,.28);border-radius:8px}.sw-side::-webkit-scrollbar-track{background:transparent}
@media (max-height:820px){.sw-side{padding-top:16px}.sw-logo{padding-bottom:12px}.sw-meter{padding:9px 12px;margin-bottom:12px}.sw-grp{margin-bottom:8px}.sw-grp-h{margin-bottom:2px}.sw-nav{padding:6px 10px;font-size:14px}}
.sw-logo{display:flex;align-items:center;gap:10px;padding:0 8px 18px}
.sw-logo-m{width:34px;height:34px;border-radius:10px;background:linear-gradient(135deg,#3B82F6,#1E3A8A);display:flex;align-items:center;justify-content:center;box-shadow:0 4px 12px rgba(37,99,235,.45);flex-shrink:0}
.sw-logo-t{color:#fff;font-weight:800;font-size:14px;letter-spacing:-.01em;line-height:1.2;white-space:nowrap}
.sw-logo-s{font-size:10.5px;letter-spacing:.16em;color:#7F93B5;font-weight:700}
.sw-meter{background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.08);border-radius:12px;padding:12px;margin:0 4px 20px}
.sw-meter-l{display:flex;justify-content:space-between;font-size:11.5px;margin-bottom:8px}
.sw-meter-l b{color:#fff;font-variant-numeric:tabular-nums}
.sw-bar{height:6px;border-radius:99px;background:var(--line2);overflow:hidden}
.sw-side .sw-bar{background:rgba(255,255,255,.1)}
.sw-bar>i{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,#34D399,#047857);transition:width .3s}
.sw-grp{margin-bottom:14px}
.sw-grp-h{font-size:11px;letter-spacing:.16em;color:#8FA3C7;font-weight:700;padding:0 10px;margin-bottom:4px}
.sw-nav{display:flex;align-items:center;gap:10px;width:100%;text-align:left;border:0;background:none;padding:8px 10px;border-radius:9px;color:#C9D5EA;font-size:14.5px;cursor:pointer}
.sw-nav:hover{background:rgba(255,255,255,.06);color:#fff}
.sw-nav.on{background:linear-gradient(90deg,rgba(59,130,246,.95),rgba(37,99,235,.85));color:#fff;font-weight:700;box-shadow:0 4px 14px rgba(37,99,235,.35)}
.sw-nav svg{flex-shrink:0;opacity:.85}
.sw-mnav{display:none}
.sw-lang{display:inline-flex;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.1);border-radius:99px;padding:2px;gap:2px}
.sw-lang button{border:0;background:none;color:#B8C6DE;font-size:11.5px;font-weight:700;padding:3px 10px;border-radius:99px;cursor:pointer;white-space:nowrap}
.sw-lang button.on{background:#fff;color:var(--nav)}
.sw-side .sw-lang{margin:0 8px 16px}
.sw-mnav-top{display:flex;justify-content:flex-end;margin-bottom:6px}
.sw-main{min-width:0;padding:26px 32px 80px;max-width:1320px;width:100%}
.sw-top{display:flex;justify-content:space-between;align-items:flex-end;gap:16px;flex-wrap:wrap;margin-bottom:22px}
.sw-kick{font-size:11px;letter-spacing:.16em;font-weight:800;color:var(--blue)}
.sw-h1{font-size:28px;line-height:1.25;font-weight:800;margin:4px 0 6px;letter-spacing:-.02em}
.sw-lede{color:var(--sub);font-size:14.5px;max-width:820px;margin:0}
.sw-stamp{font-size:12px;color:var(--sub);background:var(--panel);border:1px solid var(--line);border-radius:99px;padding:6px 12px;white-space:nowrap}
.sw-sm{font-size:13.5px;color:var(--sub);line-height:1.65}
.sw-card{background:var(--panel);border:1px solid var(--line);border-radius:16px;padding:18px 20px;box-shadow:0 1px 2px rgba(11,26,51,.04);overflow-wrap:anywhere;min-width:0}
.sw-ch{display:flex;justify-content:space-between;align-items:baseline;gap:10px;flex-wrap:wrap;margin-bottom:12px}
.sw-ct{font-size:16px;font-weight:800;margin:0;letter-spacing:-.01em}
.sw-sec{margin-bottom:16px}
.sw-g{display:grid;gap:16px;margin-bottom:16px}
.sw-g2{grid-template-columns:repeat(2,minmax(0,1fr))}
.sw-g3{grid-template-columns:repeat(3,minmax(0,1fr))}
.sw-g4{grid-template-columns:repeat(4,minmax(0,1fr))}
.sw-g5{grid-template-columns:repeat(5,minmax(0,1fr))}
.sw-g-7-5{grid-template-columns:minmax(0,7fr) minmax(0,5fr)}
.sw-kpi{display:flex;flex-direction:column;align-items:flex-start;gap:6px;text-align:left;cursor:pointer;color:inherit;font:inherit}
.sw-kpi:hover{border-color:#BFD3F6;box-shadow:0 6px 20px rgba(37,99,235,.08)}
.sw-kpi-i{width:32px;height:32px;border-radius:10px;display:flex;align-items:center;justify-content:center;background:var(--blue-soft);color:var(--blue)}
.sw-kpi-n{font-size:28px;font-weight:800;letter-spacing:-.02em;line-height:1.1;font-variant-numeric:tabular-nums}
.sw-kpi-n small{font-size:13px;color:var(--faint);font-weight:600;margin-left:3px}
.sw-kpi-l{font-size:13.5px;color:var(--sub);font-weight:600}
.sw-kpi-s{font-size:12.5px;color:var(--sub)}
.sw-hb{display:grid;grid-template-columns:minmax(0,180px) minmax(0,1fr) auto;gap:10px;align-items:center;padding:5px 0;font-size:13.5px}
.sw-hb-l{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:var(--ink2)}
.sw-hb-t{height:12px;background:var(--line2);border-radius:0 4px 4px 0;position:relative}
.sw-hb-t i{position:absolute;left:0;top:0;bottom:0;border-radius:0 4px 4px 0}
.sw-hb-v{font-variant-numeric:tabular-nums;font-weight:700;color:var(--ink2);white-space:nowrap;font-size:12px}
.sw-tip{position:fixed;z-index:50;pointer-events:none;background:var(--ink);color:#fff;font-size:12px;padding:6px 10px;border-radius:8px;box-shadow:0 6px 18px rgba(0,0,0,.2);max-width:320px;white-space:normal}
.sw-donut{display:flex;align-items:center;gap:18px;flex-wrap:wrap}
.sw-em-r{display:grid;grid-template-columns:minmax(0,1fr) 72px 130px;gap:10px;align-items:center;padding:8px 0;border-top:1px solid var(--line2);font-size:13px}
.sw-em-h{border-top:0;font-size:11px;color:var(--faint);font-weight:800;padding-top:0}
.sw-flow{display:grid;grid-template-columns:repeat(var(--cols,7),minmax(0,1fr));gap:10px 14px}
.sw-node{position:relative;text-align:left;border:1px solid var(--line);background:var(--panel);border-radius:12px;padding:10px;cursor:pointer;color:inherit;min-width:0;font:inherit}
.sw-node:not(:last-child)::after{content:"";position:absolute;right:-12px;top:50%;width:10px;height:2px;border-radius:2px;background:#C8D3E3}
.sw-flow.c4 .sw-node:nth-child(4n)::after{display:none}
.sw-node:hover{border-color:var(--blue)}
.sw-node.gate{border-color:#F3B4B4;background:var(--ng-soft)}
.sw-node-n{font-size:11px;font-weight:800;color:var(--blue)}
.sw-node.gate .sw-node-n{color:var(--ng)}
.sw-node-t{font-weight:700;font-size:12.5px;line-height:1.35;margin:2px 0 6px}
.sw-pill{display:inline-flex;align-items:center;gap:4px;font-size:11.5px;font-weight:800;padding:2px 8px;border-radius:99px;white-space:nowrap}
.sw-auto-自動{background:var(--ok-soft);color:var(--ok)}
.sw-auto-半自動{background:var(--warn-soft);color:var(--warn)}
.sw-auto-人{background:var(--ng-soft);color:var(--ng)}
.sw-st-急成長{background:#E0EAFF;color:#1D4ED8}
.sw-st-伸び始め{background:#E0F2FE;color:#0369A1}
.sw-st-定着{background:#EEF2F7;color:#475569}
.sw-badge{display:inline-flex;align-items:center;gap:4px;font-size:11.5px;font-weight:700;white-space:nowrap;margin-left:6px;vertical-align:1px}
.sw-badge::before{content:"";width:6px;height:6px;border-radius:50%;background:currentColor}
.sw-badge.ok{color:var(--ok)}.sw-badge.no{color:var(--warn)}
.sw-btn{border:1px solid var(--line);background:var(--panel);border-radius:9px;padding:7px 13px;font-size:13.5px;font-weight:700;color:var(--ink);cursor:pointer;white-space:nowrap}
.sw-btn:hover{border-color:var(--blue);color:var(--blue-d)}
.sw-btn.pri{background:var(--blue);border-color:var(--blue);color:#fff}
.sw-btn.pri:hover{background:var(--blue-d);color:#fff}
.sw-todo{display:grid;grid-template-columns:26px 1fr auto;gap:12px;align-items:center;padding:11px 0;border-top:1px solid var(--line2)}
.sw-ch+.sw-todo{border-top:0}
.sw-todo-n{width:26px;height:26px;border-radius:8px;background:var(--blue-soft);color:var(--blue);font-weight:800;font-size:12px;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0}
.sw-vow{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:14px}
.sw-vow>div{display:flex;flex-direction:column;gap:4px;padding:12px 14px;border-radius:12px;background:#F7F9FD;border:1px solid var(--line2)}
.sw-vow b{font-size:13px;line-height:1.4}
.sw-seg{display:inline-flex;background:#E7ECF4;border-radius:10px;padding:3px;gap:2px;flex-wrap:wrap}
.sw-seg button{border:0;background:none;padding:7px 13px;border-radius:8px;font-size:13.5px;font-weight:700;color:var(--sub);cursor:pointer;white-space:nowrap}
.sw-seg button.on{background:var(--panel);color:var(--blue-d);box-shadow:0 1px 3px rgba(11,26,51,.12)}
.sw-tabs{display:flex;gap:22px;border-bottom:1px solid var(--line);margin-bottom:18px;overflow-x:auto;scrollbar-width:none}
.sw-tabs button{border:0;background:none;padding:8px 0 10px;font-size:14.5px;font-weight:700;color:var(--sub);cursor:pointer;border-bottom:2px solid transparent;margin-bottom:-1px;white-space:nowrap}
.sw-tabs button.on{color:var(--blue-d);border-bottom-color:var(--blue)}
.sw-tabs button span{font-size:12px;color:var(--sub);margin-left:4px;font-weight:600}
.sw-input{padding:8px 12px;border:1px solid var(--line);border-radius:10px;font-size:13px;background:var(--panel);color:var(--ink);flex:1 1 220px;min-width:0}
.sw-input:focus{outline:2px solid #BFD3F6;border-color:var(--blue)}
.sw-tbar{display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-bottom:12px}
.sw-chk{display:inline-flex;gap:6px;align-items:center;font-size:12.5px;color:var(--sub);cursor:pointer}
.sw-tbl{background:var(--panel);border:1px solid var(--line);border-radius:16px;overflow:hidden}
.sw-row{display:grid;grid-template-columns:var(--tc,92px minmax(0,1.3fr) minmax(0,1fr) 20px);gap:14px;align-items:center;padding:11px 16px;border:0;border-top:1px solid var(--line2);cursor:pointer;background:none;width:100%;text-align:left;color:inherit;font:inherit}
.sw-row:first-child{border-top:0}
.sw-row:hover{background:#F7F9FD}
.sw-row-h{cursor:default;background:#F7F9FD;font-size:12px;letter-spacing:.06em;color:var(--faint);font-weight:800;padding:9px 16px}
.sw-tag{display:inline-block;font-size:11.5px;font-weight:800;padding:2px 8px;border-radius:6px;background:var(--blue-soft);color:var(--blue-d);white-space:nowrap}
.sw-size{font-weight:800;font-size:13.5px;line-height:1.4;font-variant-numeric:tabular-nums}
.sw-size.muted{font-weight:500;font-size:12.5px;color:var(--faint)}
.sw-chev{color:var(--faint);font-size:15px;text-align:right}
.sw-rowx{padding:6px 16px 16px 122px;background:#FBFCFE;border-top:1px dashed var(--line)}
.sw-kv{display:grid;grid-template-columns:84px 1fr;gap:4px 12px;font-size:13.5px;line-height:1.6;margin:0}
.sw-kv dt{color:var(--sub);font-weight:800}
.sw-kv dd{margin:0;color:var(--ink2)}
.sw-big{font-size:32px;font-weight:800;letter-spacing:-.02em;color:var(--blue-dd);line-height:1.1;font-variant-numeric:tabular-nums}
.sw-field{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:8px 0;border-top:1px solid var(--line2);font-size:13px}
.sw-field input{width:132px;padding:6px 8px;border:1px solid var(--line);border-radius:8px;text-align:right;font-variant-numeric:tabular-nums}
.sw-dots{display:inline-flex;gap:4px;flex-shrink:0}
.sw-dots button{width:26px;height:26px;border-radius:7px;border:1px solid var(--line);background:var(--panel);font-size:12px;font-weight:700;color:var(--faint);cursor:pointer}
.sw-dots button.on{background:var(--blue);border-color:var(--blue);color:#fff}
.sw-heat{width:100%;border-collapse:separate;border-spacing:3px;font-variant-numeric:tabular-nums}
.sw-heat th{font-size:11px;color:var(--sub);font-weight:700;padding:4px 6px;text-align:center;white-space:nowrap}
.sw-heat th.r{text-align:left;font-size:12.5px;color:var(--ink);padding-left:0}
.sw-heat td{height:36px;min-width:40px;text-align:center;font-size:12px;font-weight:700;border-radius:7px;cursor:default}
.sw-heat td.all{box-shadow:inset 0 0 0 2px var(--ink)}
.sw-legend{display:flex;align-items:center;gap:8px;font-size:12px;color:var(--sub);margin-top:10px;flex-wrap:wrap}
.sw-legend i{display:block;width:140px;height:8px;border-radius:99px;background:linear-gradient(90deg,#EFF6FF,#93C5FD,#1D4ED8,#172554)}
.sw-fit{display:flex;align-items:center;gap:8px;font-size:12px;color:var(--sub)}
.sw-fit-b{display:inline-flex;gap:2px;flex-shrink:0}
.sw-fit-b i{width:14px;height:6px;border-radius:2px;background:var(--line)}
.sw-det{padding-top:12px;border-top:1px dashed var(--line);display:grid;gap:10px}
.sw-det h4{font-size:12px;letter-spacing:.06em;color:var(--sub);margin:0 0 2px;font-weight:800}
.sw-det p,.sw-det li{font-size:14px;margin:0;line-height:1.7;color:var(--ink2)}
.sw-det ul{margin:0;padding-left:18px}
.sw-mcard{display:flex;flex-direction:column;gap:10px}
.sw-mrate{font-size:24px;font-weight:800;letter-spacing:-.02em;line-height:1;font-variant-numeric:tabular-nums}
.sw-acc{display:flex;flex-direction:column;gap:6px;padding:14px 16px 14px 18px;border-radius:14px;background:var(--panel);border:1px solid var(--line);overflow-wrap:anywhere;position:relative}
.sw-acc::before{content:"";position:absolute;left:0;top:14px;bottom:14px;width:3px;border-radius:0 3px 3px 0;background:var(--c)}
.sw-acc-h{display:flex;justify-content:space-between;gap:8px;align-items:baseline}
.sw-acc-u{font-weight:800;font-size:13.5px;color:var(--ink)!important}
.sw-score{display:inline-flex;gap:2px;flex-shrink:0}
.sw-score i{width:9px;height:9px;border-radius:2px;background:var(--line)}
.sw-score i.on{background:var(--c)}
.sw-role{font-size:11px;font-weight:800;color:var(--c)}
.sw-plans{display:grid;grid-template-columns:minmax(0,340px) minmax(0,1fr);gap:16px;align-items:start}
.sw-eplist{background:var(--panel);border:1px solid var(--line);border-radius:16px;overflow:hidden}
.sw-ep{display:grid;grid-template-columns:56px 1fr;gap:10px;width:100%;text-align:left;border:0;border-top:1px solid var(--line2);background:none;padding:11px 14px;cursor:pointer;color:inherit;font:inherit;border-left:3px solid transparent}
.sw-ep:first-child{border-top:0}
.sw-ep:hover{background:#F7F9FD}
.sw-ep.on{background:var(--k-soft);border-left-color:var(--k)}
.sw-ep-y{font-size:14px;font-weight:800;color:var(--k);line-height:1.4;font-variant-numeric:tabular-nums}
.sw-ep-t{font-weight:700;font-size:14.5px;line-height:1.45;display:block;color:var(--ink)}
.sw-ep-p{font-size:12.5px;color:var(--sub);margin-top:3px;display:block}
.sw-epdetail{position:sticky;top:16px}
.sw-eplist-bar{display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;padding:10px 14px;border-bottom:1px solid var(--line)}
.sw-back{display:none}
.sw-hook{font-size:18px;font-weight:700;line-height:1.6;border-left:3px solid var(--k);padding:2px 0 2px 14px;margin:14px 0 16px;color:var(--ink)}
.sw-tl{display:grid;grid-template-columns:1fr 1.15fr 1fr;margin:0 0 16px;border:1px solid var(--line);border-radius:12px;overflow:hidden}
.sw-tl>div{padding:12px 14px;border-right:1px solid var(--line)}
.sw-tl>div:last-child{border-right:0}
.sw-tl>div.m{background:var(--k-soft)}
.sw-tl h5{font-size:12px;letter-spacing:.1em;color:var(--sub);margin:0 0 4px}
.sw-tl>div.m h5{color:var(--k)}
.sw-tl p{margin:0;font-size:14.5px;line-height:1.75}
.sw-fact{display:grid;grid-template-columns:20px 1fr;gap:8px;padding:10px 0;border-top:1px solid var(--line2);font-size:14.5px;line-height:1.75;cursor:pointer}
.sw-fact input{margin-top:6px;accent-color:var(--ok);width:16px;height:16px}
.sw-fnum{display:inline-block;min-width:20px;font-size:12.5px;color:var(--sub);font-variant-numeric:tabular-nums}
.sw-note{border-radius:10px;padding:11px 15px;font-size:14px;line-height:1.75}
.sw-note.warn{background:var(--warn-soft);color:#7A3E06}
.sw-note.ng{background:var(--ng-soft);color:#7F1D1D}
.sw-note.info{background:var(--blue-soft);color:#1E3A8A}
.sw-note b{font-weight:800}
.sw-story>div{display:grid;grid-template-columns:120px 1fr;gap:12px;padding:10px 0;border-top:1px solid var(--line2);font-size:14.5px;line-height:1.75}
.sw-story>div>span:first-child{font-size:12.5px;font-weight:800;color:var(--k)}
.sw-steps{position:relative;padding-left:46px}
.sw-steps::before{content:"";position:absolute;left:15px;top:10px;bottom:10px;width:2px;background:var(--line)}
.sw-step{position:relative;margin-bottom:12px}
.sw-step-n{position:absolute;left:-46px;top:14px;width:32px;height:32px;border-radius:10px;background:var(--blue);color:#fff;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:13px;box-shadow:0 0 0 4px var(--bg)}
.sw-step-n.gate{background:var(--ng)}
.sw-chips{display:flex;flex-wrap:wrap;gap:6px}
.sw-chip{font-size:12.5px;padding:3px 10px;border-radius:99px;background:#EAEFF7;color:#26344F}
.sw-tool{display:grid;grid-template-columns:minmax(0,200px) 1fr;gap:4px 14px;padding:9px 0;border-top:1px solid var(--line2);font-size:14px;line-height:1.7}
.sw-gate-i{display:grid;grid-template-columns:22px 1fr;gap:10px;padding:11px 0;border-top:1px solid var(--line2)}
.sw-gate-i input{margin-top:4px;accent-color:var(--ok);width:16px;height:16px}
.sw-tier{display:inline-flex;align-items:center;justify-content:center;width:24px;height:24px;border-radius:7px;font-weight:800;font-size:12px;color:#fff;flex-shrink:0}
.sw-src{display:flex;gap:12px;padding:10px 0;border-top:1px solid var(--line2)}
.sw-src:first-child,.sw-rule:first-child{border-top:0}
.sw-rule{padding:11px 0;border-top:1px solid var(--line2)}
.sw-case{display:flex;flex-direction:column;gap:6px}
.sw-epchip{border:1px solid var(--line);background:#fff;border-left:3px solid var(--c);border-radius:8px;padding:3px 9px;font-size:12px;font-weight:700;color:var(--ink2);cursor:pointer;text-align:left;font-family:inherit}
.sw-epchip:hover{border-color:var(--c)}
.sw-select{padding:8px 10px;border:1px solid var(--line);border-radius:10px;font-size:13.5px;font-weight:700;background:var(--panel);color:var(--ink2);font-family:inherit;max-width:100%}
.sw-fmt-id{display:inline-block;font-size:11px;font-weight:800;color:#fff;background:var(--blue);border-radius:6px;padding:1px 6px;margin-right:8px;vertical-align:2px}
.sw-casemini{display:flex;flex-direction:column;gap:2px;padding:8px 0;border-top:1px solid var(--line2)}
.sw-fmtbox{border:1px solid var(--line);border-radius:12px;padding:10px 14px;margin-bottom:8px;background:#F7F9FD}
.sw-scores{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px 18px;padding:12px 14px;border:1px solid var(--line2);border-radius:12px;margin-bottom:6px}
.sw-scores>div{display:grid;grid-template-columns:110px 1fr 24px;gap:8px;align-items:center}
.sw-scores b{font-size:12.5px;text-align:right;font-variant-numeric:tabular-nums}
.sw-mx{display:grid;grid-template-columns:120px repeat(3,minmax(0,1fr));gap:4px}
.sw-mx-h{font-size:11.5px;font-weight:800;color:var(--sub);text-align:center;padding:4px}
.sw-mx-r{font-size:12px;font-weight:800;color:var(--ink2);display:flex;align-items:center;padding:6px 4px}
.sw-mx-c{border-radius:10px;padding:8px;min-height:64px}
.sw-mx-t{font-size:11px;font-weight:800;margin-bottom:6px}
.sw-script{border:1px solid var(--line);border-radius:12px;overflow:hidden}
.sw-script>div{display:grid;grid-template-columns:76px 1fr;gap:12px;padding:9px 14px;border-top:1px solid var(--line2);font-size:15px;line-height:1.8}
.sw-script>div:first-child{border-top:0}
.sw-script-t{font-size:12px;font-weight:800;color:var(--k);padding-top:3px}
.sw-fref{display:inline-flex;align-items:center;justify-content:center;min-width:18px;height:18px;padding:0 4px;margin-left:3px;border-radius:5px;font-size:11px;font-weight:800;background:var(--warn-soft);color:var(--warn);vertical-align:2px;cursor:help}
.sw-fref.ok{background:var(--ok-soft);color:var(--ok)}
.sw-aud{display:inline-block;margin-left:5px;padding:0 6px;border-radius:5px;font-size:11px;font-weight:700;background:var(--line2);color:var(--ink2);vertical-align:2px;cursor:help}
.sw-tier-s{display:inline-flex;align-items:center;justify-content:center;width:18px;height:18px;border-radius:4px;font-size:11px;font-weight:800;color:#fff;margin-right:6px;vertical-align:1px;cursor:help}
.sw-up{display:inline-block;font-size:11.5px;font-weight:700;color:var(--ok);background:var(--ok-soft);border-radius:5px;padding:0 6px;margin-left:6px}
.sw-up.warn{color:var(--warn);background:var(--warn-soft)}
.sw-stack{display:flex;height:14px;border-radius:4px;overflow:hidden;background:var(--line2);gap:2px}
.sw-stack i{display:block;height:100%}
.sw-stack-r{display:grid;grid-template-columns:84px 1fr;gap:8px;align-items:start;padding:6px 0;border-top:1px solid var(--line2)}
.sw-foot{margin-top:28px;padding-top:14px;border-top:1px solid var(--line);font-size:12px;color:var(--faint)}
.sw-fold{border:1px solid var(--line);border-radius:14px;background:var(--panel);margin-bottom:12px;overflow:hidden;min-width:0}
.sw-fold-h{display:flex;align-items:center;gap:10px;width:100%;border:0;background:#F6F8FC;padding:12px 16px;cursor:pointer;text-align:left;color:var(--ink);font:inherit}
.sw-fold-h:hover{background:#ECF2FB}
.sw-fold-h:focus-visible,.sw-grpl-h:focus-visible{outline:2px solid var(--blue);outline-offset:-2px}
.sw-fold.open>.sw-fold-h{border-bottom:1px solid var(--line2)}
.sw-fold-c{width:8px;height:8px;border-right:2px solid var(--sub);border-bottom:2px solid var(--sub);transform:rotate(-45deg);transition:transform .15s;flex-shrink:0;margin:0 3px 0 1px}
.sw-fold.open>.sw-fold-h .sw-fold-c,.sw-grpl.open>.sw-grpl-h .sw-fold-c{transform:rotate(45deg)}
.sw-fold-n{width:26px;height:26px;border-radius:8px;background:var(--k,var(--blue));color:#fff;font-size:13px;font-weight:800;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0}
.sw-fold-t{font-weight:800;font-size:16px;flex:1;min-width:0;line-height:1.4}
.sw-fold-m{font-size:13px;color:var(--sub);font-weight:700;text-align:right}
.sw-fold-b{padding:14px 16px 16px}
.sw-fold.gate{border-color:#F3B4B4}.sw-fold.gate>.sw-fold-h{background:var(--ng-soft)}
.sw-fold.wine>.sw-fold-h{box-shadow:inset 4px 0 0 var(--wine)}.sw-fold.hist>.sw-fold-h{box-shadow:inset 4px 0 0 var(--hist)}
.sw-foldall{display:inline-flex;gap:6px;flex-wrap:wrap}
.sw-foldall .sw-btn{padding:5px 11px;font-size:12.5px}
.sw-grpl-h{display:flex;align-items:center;gap:10px;width:100%;border:0;border-top:1px solid var(--line);background:#F3F6FB;padding:11px 14px;cursor:pointer;text-align:left;font:inherit;color:var(--ink);box-shadow:inset 4px 0 0 var(--gk)}
.sw-grpl:first-child>.sw-grpl-h{border-top:0}
.sw-grpl-h:hover{background:#E9EFF9}
.sw-grpl-t{flex:1;font-weight:800;font-size:14.5px;min-width:0}
.sw-grpl-m{font-size:12.5px;color:var(--sub);font-weight:700;white-space:nowrap}
.sw-epd{padding:22px 24px}
.sw-epsum{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0 2px}
.sw-epsum-i{display:flex;flex-direction:column;gap:1px;padding:7px 12px;border:1px solid var(--line);border-radius:10px;background:#F9FBFE;min-width:0}
.sw-epsum-i small{font-size:11.5px;color:var(--sub);font-weight:800;letter-spacing:.04em}
.sw-epsum-i b{font-size:14px;color:var(--ink);line-height:1.35}
.sw-dot{display:inline-block;width:9px;height:9px;border-radius:50%;margin-right:6px;vertical-align:1px;box-shadow:0 0 0 1px rgba(11,26,51,.15)}
.sw-epd-bar{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin:0 0 10px}
.sw-sub-h{font-size:13px;font-weight:800;color:var(--ink2);margin:14px 0 6px;letter-spacing:.02em}
.sw-sub-h:first-child{margin-top:0}
.sw-card>.sw-ch{cursor:pointer}
.sw-card>.sw-ch>.sw-ct::before{content:"";display:inline-block;width:7px;height:7px;border-right:2px solid var(--faint);border-bottom:2px solid var(--faint);transform:rotate(45deg);margin:0 10px 3px 2px;transition:transform .15s}
.sw-card.sw-shut>.sw-ch>.sw-ct::before{transform:rotate(-45deg);margin-bottom:1px}
.sw-card.sw-shut>:not(.sw-ch){display:none!important}
.sw-card.sw-shut>.sw-ch{margin-bottom:0}
.sw-neta{border:1px solid var(--line);border-radius:12px;padding:12px 14px;display:flex;flex-direction:column;gap:7px;background:var(--panel);min-width:0}
.sw-neta.on{border-color:var(--blue);box-shadow:0 0 0 2px var(--blue-soft)}
.sw-neta-h{display:flex;align-items:baseline;gap:10px}
.sw-neta-h b{flex:1;font-size:15.5px;line-height:1.4;min-width:0}
.sw-neta-h .sw-btn{flex-shrink:0;padding:4px 10px;font-size:12.5px}
.sw-neta-y{font-size:13.5px;font-weight:800;color:var(--blue-d);font-variant-numeric:tabular-nums;flex-shrink:0}
.sw-neta-q{font-weight:700;font-size:15px;color:var(--ink);border-left:3px solid var(--sky);padding-left:10px;line-height:1.6}
.sw-neta p{margin:0;font-size:14px;color:var(--ink2);line-height:1.7}
.sw-st{border-radius:16px;background:linear-gradient(135deg,#0B1A33,#1E3A8A);color:#fff;padding:18px 20px;margin:14px 0 14px;position:relative;overflow:hidden}
.sw-st::after{content:"";position:absolute;right:-40px;top:-40px;width:160px;height:160px;border-radius:50%;background:rgba(56,189,248,.12)}
.sw-st-top{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap}
.sw-st-when{font-size:13px;font-weight:800;letter-spacing:.06em;color:#BAE6FD}
.sw-st-type{font-size:12px;font-weight:800;padding:2px 9px;border-radius:99px;background:rgba(255,255,255,.14);color:#fff;white-space:nowrap}
.sw-st-hl{font-size:20px;font-weight:800;line-height:1.55;margin:8px 0 6px;letter-spacing:-.01em;position:relative;z-index:1}
.sw-st-who{font-size:13.5px;color:#DBEAFE}
.sw-st-who b{color:#fff}
.sw-st-flow{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-top:12px;position:relative;z-index:1}
.sw-st-flow>div{background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.12);border-radius:10px;padding:9px 11px}
.sw-st-flow>div.m{background:rgba(56,189,248,.22);border-color:rgba(125,211,252,.5)}
.sw-st-flow h5{margin:0 0 3px;font-size:11.5px;letter-spacing:.08em;color:#BAE6FD}
.sw-st-flow p{margin:0;font-size:13.5px;line-height:1.7;color:#F1F5F9}
.sw-st-if{margin-top:10px;font-size:14px;color:#E0F2FE;font-weight:700;position:relative;z-index:1}
.sw-st .sw-fref{background:rgba(255,255,255,.18);color:#fff}
.sw-st .sw-fref.ok{background:#34D399;color:#053B2C}
.sw-stars{color:#F59E0B;letter-spacing:1px;font-size:12px;white-space:nowrap}
.sw-ep-h{display:block;font-size:13px;color:var(--ink2);line-height:1.55;margin-top:3px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.sw-cal{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr));gap:12px}
.sw-cal-m{border:1px solid var(--line);border-radius:14px;background:var(--panel);overflow:hidden}
.sw-cal-m.now{border-color:var(--blue);box-shadow:0 0 0 2px var(--blue-soft)}
.sw-cal-h{display:flex;justify-content:space-between;align-items:baseline;padding:10px 14px;background:#F3F6FB;font-weight:800;font-size:15px}
.sw-cal-r{display:grid;grid-template-columns:44px minmax(0,1fr);gap:8px;width:100%;text-align:left;border:0;border-top:1px solid var(--line2);background:none;padding:8px 14px;cursor:pointer;font:inherit;color:inherit}
.sw-cal-r:hover{background:#F7F9FD}
.sw-cal-d{font-weight:800;color:var(--blue-d);font-variant-numeric:tabular-nums;font-size:14px}
.sw-cal-r.today .sw-cal-d{color:#fff;background:var(--blue);border-radius:6px;text-align:center}
.sw-neta-m{font-size:13.5px;color:var(--ink2);background:#F3F6FB;border-radius:8px;padding:6px 10px}
.sw-lyr{display:inline-flex;align-items:center;gap:4px;font-size:12px;font-weight:800;padding:2px 8px;border-radius:99px;white-space:nowrap}
.sw-lyr.l{background:#FEF3C7;color:#92400E}.sw-lyr.c{background:#E0E7FF;color:#3730A3}
.sw-slides{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:8px}
.sw-slide{border:1px solid var(--line);border-radius:10px;padding:10px;background:#FFFDF7;min-width:0;display:flex;flex-direction:column;gap:4px}
.sw-slide small{font-size:11px;font-weight:800;color:#92400E}
.sw-slide b{font-size:14px;line-height:1.45}
.sw-slide span{font-size:13px;line-height:1.6;color:var(--ink2)}
.sw-bighook{font-size:19px;font-weight:800;line-height:1.5;padding:12px 14px;border-radius:12px;background:#FFFBEB;border:1px solid #FDE68A;margin-bottom:10px}
.sw-one{font-size:15px;font-weight:700;color:#92400E;margin:0 0 12px}
.sw-outl>div{display:grid;grid-template-columns:96px minmax(0,1fr);gap:12px;padding:10px 0;border-top:1px solid var(--line2)}
.sw-outl>div:first-child{border-top:0}
.sw-outl-t{font-size:12.5px;font-weight:800;color:#3730A3;font-variant-numeric:tabular-nums}
.sw-outl ul{margin:4px 0 0;padding-left:18px;font-size:14px;line-height:1.7;color:var(--ink2)}
.sw-persona{border:1px solid var(--line);border-radius:14px;padding:14px 16px;background:var(--panel);border-top:4px solid var(--c);display:flex;flex-direction:column;gap:6px;min-width:0}
.sw-persona h4{margin:0;font-size:16px}
.sw-funnel{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}
.sw-funnel>div{border-radius:12px;padding:12px;background:#F3F6FB;position:relative;min-width:0}
.sw-funnel>div b{display:block;font-size:15px}
.sw-arc{border-left:4px solid var(--c);padding:4px 0 4px 12px;margin-bottom:14px}
.sw-arc-eps{display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin-top:8px}
.sw-arc-eps i{color:var(--faint);font-style:normal}
.sw-wk{display:grid;grid-template-columns:110px repeat(2,minmax(0,1fr)) minmax(0,.9fr);gap:10px;padding:10px 0;border-top:1px solid var(--line2);align-items:start}
.sw-wk:first-child{border-top:0}
.sw-wk-h{font-size:12px;color:var(--sub);font-weight:800}
.sw-wk .sw-epchip{display:inline-block;margin:2px 4px 2px 0}
.sw-ph{border:1px solid var(--line);border-radius:12px;padding:12px 14px;margin-bottom:10px;background:var(--panel)}
.sw-ph h4{margin:0 0 4px;font-size:15.5px}
.sw-ph ul{margin:6px 0;padding-left:18px;font-size:14px;line-height:1.7}
.sw-m1-sum{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin-bottom:12px}
.sw-m1-sum>div{border:1px solid var(--line);border-radius:12px;padding:10px 12px;background:var(--panel);min-width:0}
.sw-m1-sched>div{display:grid;grid-template-columns:96px 150px minmax(0,1fr) 28px;gap:10px;align-items:center;padding:8px 0;border-top:1px solid var(--line2);font-size:14px}
.sw-m1-sched>div:first-child{border-top:0}
.sw-m1-sched .d{font-weight:800;font-variant-numeric:tabular-nums}
.sw-m1-sched .o{opacity:.55}
.sw-m1-form{display:inline-block;font-size:12px;font-weight:800;padding:2px 8px;border-radius:99px;background:var(--k-soft,#EAEFF7);color:var(--k,#26344F);white-space:nowrap}
.sw-m1-rows{border:1px solid var(--line);border-radius:12px;overflow:hidden}
.sw-m1-rows>div{display:grid;grid-template-columns:86px minmax(0,1.7fr) minmax(0,.8fr) minmax(0,1fr);gap:12px;padding:9px 14px;border-top:1px solid var(--line2);font-size:14.5px;line-height:1.75}
.sw-m1-rows>div:first-child{border-top:0}
.sw-m1-rows>.hd{background:#F5F7FB;font-size:12px;font-weight:800;color:var(--sub);line-height:1.4}
.sw-m1-rows>.ch{display:block;background:#F8FAFD;font-size:13px;font-weight:800;color:var(--k,#26344F);padding:6px 14px}
.sw-m1-t{font-size:12px;font-weight:800;color:var(--k,#26344F);font-variant-numeric:tabular-nums;padding-top:3px}
.sw-m1-tel{display:inline-block;font-size:13px;font-weight:800;background:#FFFBEB;border:1px solid #FDE68A;border-radius:6px;padding:1px 7px;color:#78350F}
.sw-m1-vis{font-size:12.5px;color:var(--ink2);line-height:1.6}
.sw-m1-vis i{font-style:normal;color:var(--sub)}
.sw-m1-cap{white-space:pre-wrap;font-size:13px;line-height:1.7;background:#F8FAFD;border:1px solid var(--line);border-radius:10px;padding:10px 12px;margin:6px 0 0;font-family:inherit;overflow-wrap:anywhere}
.sw-m1-chk{display:grid;grid-template-columns:24px minmax(0,1fr);gap:8px;padding:7px 0;border-top:1px solid var(--line2);font-size:14px;line-height:1.65}
.sw-m1-chk:first-child{border-top:0}
.sw-vtag{display:inline-block;font-size:12px;font-weight:800;border-radius:6px;padding:0 6px;margin:2px 4px 0 0}.sw-vtag.ok{background:var(--ok-soft);color:var(--ok)}.sw-vtag.part{background:var(--warn-soft);color:#7A3E06}.sw-vtag.ng{background:var(--ng-soft);color:#7F1D1D}
.sw-vq{font-size:12.5px;color:var(--ink2);border-left:3px solid var(--line);padding:2px 0 2px 8px;margin:4px 0 0;overflow-wrap:anywhere}
.sw-m1-why{display:inline-block;font-size:12px;font-weight:800;color:#7A3E06;background:var(--warn-soft);border-radius:6px;padding:0 6px;margin:2px 4px 0 0}
@media (max-width:900px){.sw-m1-sum{grid-template-columns:1fr}.sw-m1-rows>div{grid-template-columns:1fr;gap:3px}.sw-m1-rows>.hd{display:none}.sw-m1-sched>div{grid-template-columns:76px minmax(0,1fr) 28px}.sw-m1-sched .f{grid-column:2}.sw-m1-sched .tt{grid-column:1/-1}}
@media (max-width:1180px){.sw-slides{grid-template-columns:repeat(2,minmax(0,1fr))}.sw-funnel{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media (max-width:1180px){.sw-g5{grid-template-columns:repeat(3,minmax(0,1fr))}.sw-g4{grid-template-columns:repeat(2,minmax(0,1fr))}.sw-g3{grid-template-columns:repeat(2,minmax(0,1fr))}.sw-g-7-5{grid-template-columns:1fr}.sw-vow{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media (max-width:900px){
  .sw-h1{font-size:22px}
  .sw-stamp{display:none}
  .sw-g2,.sw-g3,.sw-g4,.sw-vow{grid-template-columns:1fr}
  .sw-g5{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
  .sw-g5>:last-child{grid-column:1/-1}
  .sw-kpi-n{font-size:24px}
  .sw-hb{grid-template-columns:minmax(0,104px) minmax(0,1fr) auto;gap:8px}
  .sw-em-r{grid-template-columns:minmax(0,1fr) 64px;}
  .sw-em-r>:last-child{grid-column:1/-1}
  .sw-row{grid-template-columns:minmax(0,1fr) 18px!important;gap:2px 10px}
  .sw-row>:first-child{grid-column:1/-1}
  .sw-row .sw-chev{grid-row:2;grid-column:2}
  .sw-row-h{display:none}
  .sw-rowx{padding:6px 16px 16px}
  .sw-plans{grid-template-columns:1fr}
  .sw-plans.has-sel .sw-eplist{display:none}
  .sw-plans:not(.has-sel) .sw-epdetail{display:none}
  .sw-epdetail{position:static}
  .sw-back{display:inline-block;margin-bottom:12px}
  .sw-tl{grid-template-columns:1fr}
  .sw-tl>div{border-right:0;border-bottom:1px solid var(--line)}
  .sw-tl>div:last-child{border-bottom:0}
  .sw-story>div{grid-template-columns:1fr;gap:2px}
  .sw-tool,.sw-kv{grid-template-columns:1fr}
  .sw-heat{border-spacing:1.5px}
  .sw-heat td{height:32px;min-width:0;font-size:10.5px;border-radius:4px;padding:0}
  .sw-heat th{padding:4px 0;font-size:10px}
  .sw-heat th.r{font-size:11px;padding-right:4px}
  .sw-flow,.sw-flow.c4{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
  .sw-node::after{display:none}
  .sw-field{flex-wrap:wrap}
  .sw-scores{grid-template-columns:1fr}
  .sw-epd{padding:16px 14px}
  .sw-slides,.sw-funnel{grid-template-columns:1fr}
  .sw-outl>div{grid-template-columns:1fr;gap:2px}
  .sw-wk{grid-template-columns:1fr;gap:4px}
  .sw-st{padding:14px}
  .sw-st-hl{font-size:17px}
  .sw-st-flow{grid-template-columns:1fr}
  .sw-epsum-i{flex:1 1 40%}
  .sw-fold-h{padding:11px 12px}
  .sw-fold-b{padding:12px}
  .sw-fold-m{display:none}
  .sw-script>div{grid-template-columns:1fr;gap:2px}
  .sw-stack-r{grid-template-columns:1fr}
  .sw-scores>div{grid-template-columns:96px 1fr 24px}
  .sw-mx{grid-template-columns:64px repeat(3,minmax(0,1fr))}
  .sw-mx-r{font-size:10.5px}
  .sw-mx-c{padding:6px;min-height:56px}
  .sw-mx .sw-chip{font-size:10.5px;padding:1px 6px}
}
@media (min-width:701px) and (max-width:1100px){
  .sw{grid-template-columns:208px minmax(0,1fr)}
  .sw-side{padding-left:10px;padding-right:10px}
  .sw-logo{gap:8px;padding-left:4px;padding-right:4px}
  .sw-logo-t{font-size:12.5px}
  .sw-logo-s{font-size:9.5px;letter-spacing:.12em}
  .sw-meter{margin-left:2px;margin-right:2px;padding:9px 10px}
  .sw-meter-l{font-size:10.5px;gap:6px}
  .sw-meter-l b{white-space:nowrap}
  .sw-nav{gap:8px;padding-left:8px;padding-right:8px;font-size:13.5px}
  .sw-grp-h{padding:0 8px;letter-spacing:.12em}
  .sw-main{padding:22px 20px 72px}
}
/* 左メニューを上のタブに替えるのは 700px 以下だけ（拡大表示 125%〜150% のノートPCでは左メニューを出す） */
@media (max-width:700px){
  .sw{grid-template-columns:1fr}
  .sw-side{display:none}
  .sw-main{padding:0 16px 72px}
  .sw-mnav{display:block;position:sticky;top:0;z-index:5;background:var(--nav);margin:0 -16px 18px;padding:10px 12px 8px}
  .sw-mnav-s{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:4px}
  .sw-mnav-s button{border:0;background:rgba(255,255,255,.07);border-radius:8px;padding:7px 2px;font-size:12px;font-weight:700;color:#B8C6DE;cursor:pointer;white-space:nowrap}
  .sw-mnav-s button.on{background:var(--blue);color:#fff}
  .sw-mnav-i{display:flex;gap:16px;overflow-x:auto;scrollbar-width:none;padding-top:8px}
  .sw-mnav-i button{flex:0 0 auto;border:0;background:none;padding:2px 0 4px;font-size:12.5px;color:#93A6C6;border-bottom:2px solid transparent;cursor:pointer}
  .sw-mnav-i button.on{color:#fff;font-weight:800;border-bottom-color:var(--sky)}
}
/* Museで回す */
.sw-mu-chk{display:inline-block;font-size:11.5px;font-weight:800;padding:1px 7px;border-radius:6px;white-space:nowrap;cursor:help;line-height:1.5}
.sw-mu-who{display:inline-block;align-self:flex-start;font-size:11.5px;font-weight:800;padding:1px 9px;border-radius:99px;white-space:nowrap;line-height:1.5}
.sw-mu-src{display:flex;flex-wrap:wrap;gap:2px 10px;font-size:12px}
.sw-mu-legend{display:flex;flex-wrap:wrap;gap:6px 14px;align-items:center;margin-top:8px;font-size:12.5px;font-weight:800}
.sw-mu-legend>span{display:inline-flex;gap:6px;align-items:baseline;font-weight:400}
.sw-mu-legend .sw-sm{font-size:12px;color:inherit;opacity:.9}
.sw-mu-li{position:relative;padding-left:14px;font-size:14px;line-height:1.6}
.sw-mu-li::before{content:"";position:absolute;left:2px;top:.62em;width:5px;height:5px;border-radius:50%;background:var(--blue)}
.sw-mu-plan{display:grid;grid-template-columns:72px minmax(0,1fr);gap:10px;align-items:center;font-size:13.5px}
.sw-mu-plan>div{display:flex;flex-direction:column;gap:3px;min-width:0}
.sw-mu-plan .t{height:10px;background:var(--line2);border-radius:0 4px 4px 0;position:relative}
.sw-mu-plan .t i{position:absolute;left:0;top:0;bottom:0;background:var(--blue);border-radius:0 4px 4px 0}
.sw-mu-plan .t.unk{background:repeating-linear-gradient(90deg,#CBD5E1 0 5px,transparent 5px 9px)}
.sw-mu-ny{padding:8px 0;border-top:1px solid var(--line2)}
.sw-mu-ny:first-of-type{border-top:0;padding-top:0}
.sw-mu-feat{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,210px),1fr));gap:10px}
.sw-mu-feat>div,.sw-mu-cau>div{border:1px solid var(--line2);background:#F7F9FD;border-radius:12px;padding:10px 12px;display:flex;flex-direction:column;gap:4px;min-width:0}
.sw-mu-cau{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr));gap:10px}
.sw-mu-do{display:flex;gap:6px;align-items:flex-start;font-size:13.5px;font-weight:700;color:var(--ok)}
.sw-mu-do svg{flex-shrink:0;margin-top:4px}
.sw-mu-mx{display:grid;grid-template-columns:112px minmax(0,1fr);border:1px solid var(--line);border-radius:12px;overflow:hidden}
.sw-mu-mx>.st{background:#F5F7FB;font-weight:800;font-size:14px;padding:12px;border-top:1px solid var(--line);display:flex;flex-direction:column;gap:6px}
.sw-mu-mx>.cells{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,250px),1fr));gap:10px;padding:10px;border-top:1px solid var(--line)}
.sw-mu-mx>:nth-child(-n+2){border-top:0}
.sw-mu-dots{display:flex;gap:4px}
.sw-mu-dots i{width:10px;height:10px;border-radius:50%}
.sw-mu-cell{border:1px solid var(--line);border-left:4px solid var(--c);border-radius:10px;padding:9px 11px;background:var(--panel);display:flex;flex-direction:column;gap:4px;min-width:0}
.sw-mu-foot{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-top:auto;padding-top:2px}
.sw-mu-go{border:0;background:none;padding:0;font:inherit;font-size:12.5px;font-weight:700;color:var(--blue-d);cursor:pointer}
.sw-mu-go:hover{text-decoration:underline}
.sw-mu-p .sw-m1-cap{max-height:300px;overflow:auto;margin:0}
.sw-mu-uc{display:grid;grid-template-columns:96px minmax(0,1fr) auto;gap:12px;align-items:baseline;padding:9px 0;border-top:1px solid var(--line2)}
/* 参考アカウントのベンチマーク分析 */
.sw-bm-g{display:grid;grid-template-columns:minmax(0,132px) minmax(0,1fr) minmax(0,1fr);gap:12px;align-items:center;padding:4px 0;font-size:13.5px}
.sw-bm-m{display:grid;grid-template-columns:minmax(0,96px) minmax(0,1.3fr) minmax(0,1fr) 52px;gap:12px;align-items:center;padding:6px 0;font-size:13.5px;border-top:1px solid var(--line2)}
.sw-bm-g.h,.sw-bm-m.h{font-size:11px;color:var(--faint);font-weight:800;padding-top:0;border-top:0}
.sw-bm-b{display:flex;align-items:center;gap:8px;min-width:0}
.sw-bm-b .tr{flex:1 1 auto;height:12px;position:relative;min-width:24px}
.sw-bm-b .tr i{position:absolute;left:0;top:0;bottom:0;border-radius:0 4px 4px 0}
.sw-bm-b>span:last-child{font-variant-numeric:tabular-nums;font-weight:700;font-size:12px;color:var(--ink2);white-space:nowrap;min-width:28px}
.sw-bm-top{display:grid;grid-template-columns:22px minmax(0,1fr) auto;gap:10px;align-items:baseline;padding:7px 0;border-top:1px solid var(--line2);font-size:13.5px}
.sw-bm-top:first-of-type{border-top:0}
.sw-bm-ml{display:none}
@media (max-width:700px){
  .sw-mu-mx{grid-template-columns:1fr}
  .sw-mu-mx>.st{flex-direction:row;align-items:center;justify-content:space-between;padding:8px 12px}
  .sw-mu-mx>.cells{border-top:0}
  .sw-mu-mx>:nth-child(2){border-top:0}
  .sw-mu-uc{grid-template-columns:minmax(0,1fr) auto}
  .sw-mu-uc>:first-child{grid-column:1/-1}
  .sw-bm-g{grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:4px 10px}
  .sw-bm-g>:first-child{grid-column:1/-1}
  .sw-bm-g.h>:first-child{display:none}
  .sw-bm-m{grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:4px 10px}
  .sw-bm-m>:first-child{grid-column:1/-1}
  .sw-bm-m>:last-child{grid-column:1/-1}
  .sw-bm-m.h>:first-child,.sw-bm-m.h>:last-child{display:none}
  .sw-bm-ml{display:inline}
}
.sw-tc-hero{border-radius:18px;padding:26px 24px 22px;background:linear-gradient(135deg,#0A1730,#1E3A8A 70%,#1D4ED8);color:#fff;box-shadow:0 10px 30px rgba(11,26,51,.18)}
.sw-tc-brand{font-family:Georgia,"Times New Roman","Hiragino Mincho ProN",serif;font-size:36px;font-weight:700;letter-spacing:.01em;line-height:1.15}
.sw-tc-tag{font-size:15px;color:#C7D7F5;font-style:italic;margin-top:6px}
.sw-tc-tagj{font-size:13.5px;color:#9FB4DA;margin-bottom:18px}
.sw-tc-tree{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
.sw-tc-pl{background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.14);border-radius:14px;padding:14px 16px;min-width:0}
.sw-tc-pl .h{display:flex;align-items:baseline;gap:8px;flex-wrap:wrap}
.sw-tc-pl .h i{font-style:normal;font-family:Georgia,serif;font-size:13px;color:#93C5FD;font-weight:700}
.sw-tc-pl .h b{font-size:19px}
.sw-tc-pl .h span{font-size:12.5px;color:#B8C6DE}
.sw-tc-pl .d{font-size:13px;color:#D5DFF2;line-height:1.65;margin:6px 0 10px}
.sw-tc-pl .c{display:flex;flex-wrap:wrap;gap:6px}
.sw-tc-pl .c button{border:1px solid rgba(255,255,255,.28);background:rgba(255,255,255,.1);color:#fff;font-size:12.5px;font-weight:700;padding:4px 10px;border-radius:99px;cursor:pointer}
.sw-tc-pl .c button:hover{background:rgba(255,255,255,.22)}
.sw-tc-pf{grid-column:1/-1;display:flex;flex-direction:column;gap:2px;text-align:left;border:1px dashed rgba(255,255,255,.4);background:rgba(255,255,255,.05);border-radius:14px;padding:12px 16px;color:#fff;cursor:pointer}
.sw-tc-pf:hover{background:rgba(255,255,255,.12)}
.sw-tc-pf b{font-size:15px}.sw-tc-pf span{font-size:12.5px;color:#C7D7F5;line-height:1.6}
.sw-tc-first .sw-bighook{margin-bottom:10px}
.sw-tc-log{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}
.sw-tc-log label{display:flex;flex-direction:column;gap:3px;font-size:12px;font-weight:800;color:var(--sub);min-width:0}
.sw-tc-log input,.sw-tc-months input[type=number]{border:1.5px solid var(--line);border-radius:8px;padding:7px 9px;font:inherit;font-size:14px;color:var(--ink);background:#fff;width:100%;min-width:0}
.sw-tc-log input:focus,.sw-tc-months input:focus{outline:2px solid var(--blue);outline-offset:1px}
.sw-tc-ck{display:inline-flex;align-items:center;gap:6px;font-size:13px;font-weight:700;color:var(--sub);cursor:pointer;white-space:nowrap}
.sw-tc-ck.row{display:flex;align-items:flex-start;white-space:normal;font-weight:500;color:var(--ink2);padding:4px 0;font-size:14px;line-height:1.55}
.sw-tc-ck input{width:16px;height:16px;accent-color:var(--blue);flex-shrink:0;margin:0}
.sw-tc-ck.row input{margin-top:3px}
.sw-tc-q{font-style:italic;color:var(--blue-dd);font-weight:700;font-size:14px}
.sw-tc-hub{display:flex;justify-content:space-between;align-items:flex-end;gap:10px;flex-wrap:wrap;margin-top:auto}
.sw-tc-syn>div{display:grid;grid-template-columns:150px minmax(0,1fr);gap:10px;align-items:baseline;padding:7px 0;border-top:1px solid var(--line2);font-size:14px}
.sw-tc-syn>div:first-child{border-top:0}
.sw-tc-syn .sw-pill{justify-self:start}
.sw-tc-map>div{display:grid;grid-template-columns:minmax(0,220px) minmax(0,1fr) auto;gap:6px 14px;align-items:center;padding:8px 0;border-top:1px solid var(--line2)}
.sw-tc-map>div:first-child{border-top:0}
.sw-tc-map b{font-size:14px}
.sw-tc-ch{display:grid;grid-template-columns:76px minmax(0,150px) minmax(0,1fr);gap:8px;align-items:baseline;padding:7px 0;border-top:1px solid var(--line2);font-size:14px}
.sw-tc-ch:first-of-type{border-top:0}
.sw-tc-ch>.sw-pill{justify-self:start}
.sw-tc-ch>span:last-child:nth-child(2){grid-column:2/-1}
.sw-tc-acc{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px}
.sw-tc-acc span{border:1px solid var(--line);border-radius:10px;padding:7px 10px;font-size:12.5px;color:var(--sub);display:flex;flex-direction:column;line-height:1.45}
.sw-tc-acc b{color:var(--wine);font-size:13px}
.sw-tc-flow{display:flex;flex-wrap:wrap;gap:8px 6px;align-items:center}
.sw-tc-flow.c{justify-content:center}
.sw-tc-flow span{display:inline-flex;align-items:center;gap:6px;border:1px solid var(--line);background:#fff;border-radius:99px;padding:5px 12px 5px 6px;font-size:13.5px;font-weight:700}
.sw-tc-flow i{font-style:normal;width:20px;height:20px;border-radius:50%;background:var(--blue-soft);color:var(--blue);font-size:11px;font-weight:800;display:inline-flex;align-items:center;justify-content:center}
.sw-tc-tw{overflow-x:auto;-webkit-overflow-scrolling:touch}
.sw-tc-t{border-collapse:collapse;width:100%;font-size:14px}
.sw-tc-t th{text-align:left;font-size:12px;letter-spacing:.06em;color:var(--faint);font-weight:800;background:#F7F9FD;padding:8px 12px;white-space:nowrap}
.sw-tc-t td{padding:9px 12px;border-top:1px solid var(--line2);vertical-align:top;line-height:1.6}
.sw-tc-items{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,230px),1fr));gap:8px}
.sw-tc-items>div{border:1px solid var(--line);border-radius:10px;padding:9px 12px;display:flex;flex-direction:column;gap:2px}
.sw-tc-stack{display:flex;flex-direction:column;gap:5px}
.sw-tc-stack>div{display:grid;grid-template-columns:46px minmax(0,1fr) minmax(0,1fr);gap:10px;align-items:center;border-radius:10px;padding:8px 12px;background:rgba(29,78,216,calc(.05 + var(--o)*.11));border-left:4px solid rgba(29,78,216,var(--o))}
.sw-tc-stack>div.x{background:#F3E8FF;border-left-color:#6D28D9;margin-top:6px}
.sw-tc-stack i{font-style:normal;font-weight:800;font-size:13px;color:var(--blue-dd)}
.sw-tc-stack .x i{color:#6D28D9}
.sw-tc-stack b{display:block;font-size:14px;line-height:1.4}
.sw-tc-stack em{font-style:normal;font-size:12.5px;color:var(--ink2);line-height:1.5}
.sw-tc-art{display:flex;gap:10px;align-items:flex-start;padding:7px 0;border-top:1px solid var(--line2)}
.sw-tc-art:first-of-type{border-top:0}
.sw-tc-lg{display:inline-block;width:10px;height:10px;border-radius:3px;margin-right:4px;vertical-align:baseline}
.sw-tc-bars{display:grid;grid-template-columns:repeat(13,minmax(0,1fr));gap:6px;align-items:end}
.sw-tc-bars>div{display:flex;flex-direction:column;align-items:center;gap:3px;min-width:0;border-radius:8px;padding:4px 0}
.sw-tc-bars>div.now{background:var(--blue-soft)}
.sw-tc-bars .b{height:150px;width:100%;display:flex;align-items:flex-end;justify-content:center;gap:2px}
.sw-tc-bars .b i{display:block;width:42%;max-width:22px;border-radius:4px 4px 0 0;min-height:2px}
.sw-tc-bars .v{font-size:12px;font-weight:800;font-variant-numeric:tabular-nums}
.sw-tc-bars .l{font-size:11.5px;color:var(--sub)}
.sw-tc-months>div{display:grid;grid-template-columns:120px minmax(0,1fr) 74px 96px auto;gap:12px;align-items:center;padding:10px 8px;border-top:1px solid var(--line2);border-radius:8px}
.sw-tc-months>div:first-child{border-top:0}
.sw-tc-months>div.now{background:var(--blue-soft)}
.sw-tc-months>div.dn .f b{text-decoration:line-through;color:var(--faint)}
.sw-tc-months .m{display:flex;flex-direction:column;gap:3px;align-items:flex-start}
.sw-tc-months .f{display:flex;flex-direction:column;min-width:0}
.sw-tc-months .t,.sw-tc-months .a{display:flex;flex-direction:column;font-variant-numeric:tabular-nums}
.sw-tc-gate{padding:10px 0;border-top:1px solid var(--line2);display:flex;flex-direction:column;gap:8px}
.sw-tc-gate:first-of-type{border-top:0}
.sw-tc-gate>div:first-child{display:flex;gap:8px;align-items:baseline;flex-wrap:wrap;font-size:14px}
.sw-tc-mix{display:flex;height:22px;border-radius:8px;overflow:hidden;margin-bottom:10px}
.sw-tc-mix i{display:block;height:100%}
.sw-tc-mixr{display:grid;grid-template-columns:12px minmax(0,1fr) auto 40px;gap:8px;align-items:center;padding:4px 0;font-size:14px}
.sw-tc-mixr i{width:12px;height:12px;border-radius:3px}
.sw-tc-mixr .sw-sm{text-align:right}
.sw-tc-bud label{display:grid;grid-template-columns:20px minmax(0,150px) auto minmax(0,1fr) 84px 120px;gap:10px;align-items:center;padding:9px 4px;border-top:1px solid var(--line2);cursor:pointer}
.sw-tc-bud label:first-child{border-top:0}
.sw-tc-bud label.off b,.sw-tc-bud label.off .y{color:var(--faint);text-decoration:line-through}
.sw-tc-bud input{width:16px;height:16px;accent-color:var(--blue);margin:0}
.sw-tc-bud .y{text-align:right;font-weight:800;font-variant-numeric:tabular-nums}
.sw-tc-bud .bar{height:8px;border-radius:99px;background:var(--line2);overflow:hidden}
.sw-tc-bud .bar i{display:block;height:100%;border-radius:99px;max-width:100%}
.sw-tc-pfm{display:flex;flex-direction:column;align-items:center;gap:6px}
.sw-tc-pfm .sw-chips.c{justify-content:center}
.sw-tc-arrow{color:var(--faint);font-size:18px;line-height:1}
.sw-tc-pfm .box{border-radius:12px;padding:10px 18px;font-weight:800;text-align:center;max-width:100%}
.sw-tc-pfm .box.db{background:var(--blue-soft);color:var(--blue-dd);border:1px solid #BFD3F6}
.sw-tc-pfm .box.en{background:var(--nav);color:#fff}
.sw-tc-pfm .outs{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:8px;width:100%}
.sw-tc-pfm .outs button{border:1px solid var(--line);border-top:4px solid;border-radius:10px;background:#fff;padding:9px 10px;text-align:left;display:flex;flex-direction:column;gap:2px;cursor:pointer;min-width:0}
.sw-tc-pfm .outs button:hover{box-shadow:0 6px 18px rgba(11,26,51,.08)}
.sw-tc-home{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,1fr);gap:16px;align-items:stretch}
.sw-tc-home .sw-tc-hero{padding:20px 22px;display:flex;flex-direction:column;gap:2px}
.sw-tc-home .sw-tc-brand{font-size:28px}
.sw-tc-home .sw-tc-tagj{margin-bottom:10px}
.sw-tc-home .go{display:flex;flex-wrap:wrap;gap:6px;margin-top:auto}
.sw-tc-home .go button{border:1px solid rgba(255,255,255,.3);background:rgba(255,255,255,.12);color:#fff;font-size:13px;font-weight:700;padding:5px 12px;border-radius:99px;cursor:pointer}
.sw-tc-home .go button:hover{background:rgba(255,255,255,.24)}
@media (max-width:1180px){.sw-tc-pfm .outs{grid-template-columns:repeat(3,minmax(0,1fr))}.sw-tc-log{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media (max-width:900px){
  .sw-tc-brand{font-size:28px}.sw-tc-tree,.sw-tc-home{grid-template-columns:1fr}
  .sw-tc-syn>div{grid-template-columns:1fr;gap:3px}
  .sw-tc-map>div{grid-template-columns:1fr;gap:3px}
  .sw-tc-ch{grid-template-columns:70px minmax(0,1fr)}.sw-tc-ch>.sw-sm{grid-column:2}
  .sw-tc-stack>div{grid-template-columns:40px minmax(0,1fr)}.sw-tc-stack em{grid-column:2}
  .sw-tc-bars{gap:2px}.sw-tc-bars .b{height:110px}.sw-tc-bars .v{font-size:10.5px}.sw-tc-bars .l{font-size:10px}
  .sw-tc-months>div{grid-template-columns:minmax(0,1fr) 88px;gap:6px 10px}
  .sw-tc-months .m{flex-direction:row;align-items:center;grid-column:1/-1}.sw-tc-months .f{grid-column:1/-1}
  .sw-tc-months .t{flex-direction:row;gap:6px;align-items:baseline}
  .sw-tc-months .sw-tc-ck{grid-column:1/-1}
  .sw-tc-bud label{grid-template-columns:20px minmax(0,1fr) auto;gap:4px 8px}
  .sw-tc-bud label>.sw-sm{grid-column:2/-1}.sw-tc-bud .y{grid-column:2;text-align:left}.sw-tc-bud .bar{grid-column:3;width:90px}
  .sw-tc-pfm .outs{grid-template-columns:repeat(2,minmax(0,1fr))}
}
.sw-pt-step{display:grid;grid-template-columns:26px minmax(0,1fr) minmax(0,220px);gap:12px;align-items:center;padding:10px 0;border-top:1px solid var(--line2)}
.sw-pt-step .bars{display:flex;flex-direction:column;gap:4px}
.sw-pt-step .bars span{display:grid;grid-template-columns:minmax(0,1fr) 44px;gap:6px;align-items:center}
.sw-pt-step .bars i{display:block;height:9px;border-radius:99px;min-width:3px}
.sw-pt-step .bars b{font-size:12px;font-variant-numeric:tabular-nums;text-align:right}
.sw-pt-wk{display:grid;grid-template-columns:90px 80px minmax(0,1fr);gap:10px;padding:9px 0;border-top:1px solid var(--line2);align-items:start}
.sw-pt-cat{border:1px solid var(--line);background:#fff;border-radius:99px;padding:4px 11px;font-size:12.5px;font-weight:700;color:var(--ink2);cursor:pointer}
.sw-pt-cat.on{background:var(--nav);border-color:var(--nav);color:#fff}
.sw-pt-th{margin-top:10px}
.sw-pt-th label{display:grid;grid-template-columns:18px minmax(0,1fr) auto;gap:10px;align-items:center;padding:7px 4px;border-top:1px solid var(--line2);cursor:pointer}
.sw-pt-th label.on{background:#F7FAFF}
.sw-pt-th input{width:16px;height:16px;accent-color:var(--blue);margin:0}
.sw-pt-th .q{font-size:14.5px;line-height:1.5}
.sw-pt-th .tg{display:flex;flex-wrap:wrap;gap:4px;justify-content:flex-end;align-items:center}
@media (max-width:900px){.sw-pt-step{grid-template-columns:26px minmax(0,1fr)}.sw-pt-step .bars{grid-column:2}.sw-pt-wk{grid-template-columns:70px minmax(0,1fr)}.sw-pt-wk>:last-child{grid-column:1/-1}.sw-pt-th label{grid-template-columns:18px minmax(0,1fr)}.sw-pt-th .tg{grid-column:2;justify-content:flex-start}}
.sw-org-rows{border:1px solid var(--line);border-radius:12px;overflow:hidden}
.sw-org-rows>div{display:grid;grid-template-columns:minmax(0,1.6fr) minmax(0,.7fr) minmax(0,1fr);gap:12px;padding:9px 14px;border-top:1px solid var(--line2);font-size:14.5px;line-height:1.75}
.sw-org-rows.en>div{grid-template-columns:minmax(0,1.6fr) minmax(0,.7fr)}
.sw-org-rows>div:first-child{border-top:0}
.sw-org-rows>.hd{background:#F5F7FB;font-size:12px;font-weight:800;color:var(--sub);line-height:1.4}
.sw-org-ref{display:inline-block;font-size:11px;font-weight:800;color:var(--blue-d);background:var(--blue-soft);border-radius:5px;padding:0 5px;margin-left:6px;vertical-align:1px}
@media (max-width:900px){.sw-org-rows>div,.sw-org-rows.en>div{grid-template-columns:1fr;gap:3px}.sw-org-rows>.hd{display:none}}
`;

  // ---------- アイコン（線画） ----------
  const ICONS = {
    dash: "M3 3h7v9H3zM14 3h7v5h-7zM14 12h7v9h-7zM3 16h7v5H3z",
    market: "M4 20V10M10 20V4M16 20v-7M22 20H2",
    media: "M4 6h16v12H4zM10 9l5 3-5 3z",
    users: "M16 19v-1a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v1M9 10a3 3 0 1 0 0-6 3 3 0 0 0 0 6M22 19v-1a4 4 0 0 0-3-3.9M16 4.1a3 3 0 0 1 0 5.8",
    plan: "M4 4h12l4 4v12H4zM8 12h8M8 16h5",
    video: "M3 6h12v12H3zM15 10l6-3v10l-6-3",
    flow: "M5 4a2 2 0 1 0 0 4 2 2 0 0 0 0-4M19 16a2 2 0 1 0 0 4 2 2 0 0 0 0-4M5 8v4a4 4 0 0 0 4 4h8",
    shield: "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM8.5 12l2.5 2.5 4.5-5",
    book: "M4 5a2 2 0 0 1 2-2h14v16H6a2 2 0 0 0-2 2zM4 19V5",
    scale: "M12 3v18M5 7h14M5 7l-3 7a3 3 0 0 0 6 0zM19 7l-3 7a3 3 0 0 0 6 0z",
    check: "M4 12l5 5L20 6",
    tool: "M14 7l3-3 3 3-3 3M4 20l9-9M13 4l7 7M3 21l4-1-3-3z",
    plug: "M9 2v5M15 2v5M6 7h12v4a6 6 0 0 1-12 0zM12 17v5",
    bulb: "M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9V16h7v-2.1A6 6 0 0 0 12 3",
    target: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10M12 11a1 1 0 1 0 0 2 1 1 0 0 0 0-2",
  };
  const Icon = ({ n, s = 16 }) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={ICONS[n]} /></svg>
  );

  const NAV = [
    // 項目は [画面, 日本語, アイコン, 英語]
    { n: "00", label: "ダッシュボード", short: "ホーム", en: "Dashboard", shortEn: "Home", items: [["home", "ダッシュボード", "dash", "Dashboard"]] },
    { n: "TC", label: "事業構想", short: "構想", en: "The Chronicles", shortEn: "Vision", items: [["vision", "全体構想", "target", "Vision"], ["lines", "事業ライン", "flow", "Business lines"], ["roadmap", "ロードマップ", "market", "Roadmap"], ["budget", "ツール・費用", "tool", "Tools & budget"], ["platform", "共通AI基盤", "plug", "Shared AI platform"]] },
    { n: "01", label: "調べる", short: "調べる", en: "Research", shortEn: "Research", items: [["market", "市場", "market", "Markets"], ["media", "媒体", "media", "Platforms"], ["accounts", "参考アカウント", "users", "Reference accounts"]] },
    { n: "02", label: "企画する", short: "企画", en: "Plan", shortEn: "Plan", items: [["planx", "発信プラン", "target", "Publishing plan"], ["plans", "企画帳", "plan", "Episode plans"], ["neta", "ネタ帳", "bulb", "Idea bank"]] },
    { n: "03", label: "作る", short: "作る", en: "Make", shortEn: "Make", items: [["origins", "The Origins の台本", "plan", "The Origins scripts"], ["m1", "第1か月の台本", "plan", "Month 1 scripts"], ["video", "AI動画の手順", "video", "AI video steps"], ["pipeline", "自動化", "flow", "Automation"], ["muse", "Museで回す", "flow", "Run it with Muse"], ["tools", "ツール比較", "tool", "Tool comparison"], ["connect", "MCP・連携", "plug", "MCP & integrations"]] },
    { n: "04", label: "確かめる", short: "確かめる", en: "Check", shortEn: "Check", items: [["gate", "事実確認の関門", "shield", "Fact-check gate"], ["quality", "品質レポート", "check", "Quality report"], ["sources", "情報源", "book", "Sources"], ["rules", "規制・リスク", "scale", "Rules & risks"]] },
  ];
  const groupOf = (pg) => NAV.find((g) => g.items.some(([k]) => k === pg)) || NAV[0];

  // ---------- 小さな部品 ----------
  const Ext = ({ url, children }) => url ? <a href={url} target="_blank" rel="noopener noreferrer">{children || tx("出典", "Source")}</a> : null;
  const Badge = ({ v }) => (
    <span className={"sw-badge " + (v ? "ok" : "no")} title={v ? tx("出典の本文または公式ページで確認した", "Confirmed in the source text or on the official page") : tx("検索結果の要約でのみ確認。使う前に原文で確かめる", "Confirmed only from search-result summaries. Check the original before use")}>{v ? tx("確認済み", "Verified") : tx("要原文確認", "Check original")}</span>
  );
  const Auto = ({ a }) => <span className={"sw-pill sw-auto-" + a}>{a === "人" ? tx("人が行う", "By a person") : lbl(a)}</span>;
  const Seg = ({ value, onChange, options }) => (
    <div className="sw-seg" role="tablist">
      {options.map(([k, l]) => <button key={k} role="tab" aria-selected={value === k} className={value === k ? "on" : ""} onClick={() => onChange(k)}>{l}</button>)}
    </div>
  );
  const Tabs = ({ value, onChange, options }) => (
    <div className="sw-tabs" role="tablist">
      {options.map(([k, l, n]) => <button key={k} role="tab" aria-selected={value === k} className={value === k ? "on" : ""} onClick={() => onChange(k)}>{l}{n != null ? <span>{n}</span> : null}</button>)}
    </div>
  );
  const Head = ({ kick, title, lede, right }) => (
    <header className="sw-top">
      <div><div className="sw-kick">{kick}</div><h1 className="sw-h1">{title}</h1>{lede ? <p className="sw-lede">{lede}</p> : null}</div>
      {right || null}
    </header>
  );

  // ---------- 開閉できる区画 ----------
  // 開閉の状態は端末に覚える。「すべて開く／閉じる」は FoldSig で同じ画面の区画にまとめて伝える。
  const FOLD_KEY = "sw:fold:v1";
  const FoldSig = createContext(null);
  const useFoldSig = () => { const [sig, setSig] = useState({ open: true, n: 0 }); return [sig, (v) => setSig((x) => ({ open: v, n: x.n + 1 }))]; };
  const remember = (id, v) => { if (!id) return; const m = load(FOLD_KEY); m[id] = v ? 1 : 0; save(FOLD_KEY, m); };
  const recalled = (id, def) => { const m = load(FOLD_KEY); return id && Object.prototype.hasOwnProperty.call(m, id) ? !!m[id] : def; };
  function Fold({ id, n, title, meta, def = true, tone, open: cOpen, onToggle, children }) {
    const sig = useContext(FoldSig);
    const ctl = cOpen !== undefined;
    const [u, setU] = useState(() => recalled(id, def));
    useEffect(() => { if (!ctl && sig && sig.n) { setU(sig.open); remember(id, sig.open); } }, [sig && sig.n]);
    const open = ctl ? cOpen : u;
    const flip = () => { if (ctl) { if (onToggle) onToggle(!open); return; } setU(!open); remember(id, !open); };
    return (
      <section className={"sw-fold" + (open ? " open" : "") + (tone ? " " + tone : "")}>
        <button type="button" className="sw-fold-h" onClick={flip} aria-expanded={open}>
          <span className="sw-fold-c" aria-hidden="true" />
          {n != null ? <span className="sw-fold-n">{n}</span> : null}
          <span className="sw-fold-t">{title}</span>
          {meta != null && meta !== "" ? <span className="sw-fold-m">{meta}</span> : null}
        </button>
        {open ? <div className="sw-fold-b">{children}</div> : null}
      </section>
    );
  }
  const FoldAll = ({ onSet }) => <span className="sw-foldall"><button type="button" className="sw-btn" onClick={() => onSet(true)}>{tx("すべて開く", "Expand all")}</button><button type="button" className="sw-btn" onClick={() => onSet(false)}>{tx("すべて閉じる", "Collapse all")}</button></span>;
  const splitTitle = (t) => { const m = String(t || "").split(/：|――/); return [m[0], m.slice(1).join("――")]; };
  const usd = (bn) => { if (UI_EN) return bn >= 1000 ? `$${+(bn / 1000).toFixed(2)}T` : bn >= 1 ? `$${+bn.toFixed(1)}B` : `$${Math.round(bn * 1000)}M`; const oku = bn * 10; if (oku >= 10000 && oku % 10000 === 0) return `${(oku / 10000).toLocaleString()}兆ドル`; return oku >= 100 ? `${Math.round(oku).toLocaleString()}億ドル` : `${(Math.round(oku * 10) / 10).toLocaleString()}億ドル`; };
  const useTip = () => {
    const [tip, setTip] = useState(null);
    const el = tip ? <div className="sw-tip" style={{ left: Math.max(8, Math.min(tip.x + 14, (typeof window !== "undefined" ? window.innerWidth : 1200) - 330)), top: tip.y + 14 }}>{tip.t}</div> : null;
    return [el, (e, t) => setTip({ x: e.clientX, y: e.clientY, t }), () => setTip(null)];
  };

  // 事実の確認状況（調査時点の verified ＋ この端末で付けたチェック）
  const FACTS = [];
  ["wine", "history"].forEach((kind) => ((SW_DATA[kind] || {}).episodes || []).forEach((e) => (e.facts || []).forEach((f, j) => FACTS.push({ kind, key: `${kind}/${e.id}/${j}`, v: f.verified }))));
  // The Origins の台本で新しく集めた事実（企画帳の事実を使う題材は上で数えている）
  ((SW_DATA.origins || {}).themes || []).forEach((t) => (t.facts || []).forEach((f, j) => FACTS.push({ kind: "origins", key: `origins/${t.id}/${j}`, v: f.verified })));

  // 世界の市場：同じ市場の複数推計は1本の棒に「幅」として表す
  const GM = SW_DATA.global_markets || [];
  const GM_BARS = (() => {
    const g = {};
    GM.filter((r) => typeof r.usd_bn === "number" && r.usd_bn > 0 && r.url).forEach((r) => {
      const base = String(r.name).split("（")[0];
      const k = base + "｜" + r.region;
      (g[k] = g[k] || { key: k, name: base, cat: r.cat, region: r.region, rows: [] }).rows.push(r);
    });
    return Object.values(g).map((x) => ({ ...x, lo: Math.min(...x.rows.map((r) => r.usd_bn)), hi: Math.max(...x.rows.map((r) => r.usd_bn)) })).sort((a, b) => b.hi - a.hi);
  })();
  function RangeBars({ rows, color = "var(--blue)", onTip, offTip }) {
    const top = Math.max(1, ...rows.map((r) => r.hi));
    return (
      <div onMouseLeave={offTip}>
        {rows.map((r) => (
          <div key={r.key} className="sw-hb" onMouseMove={(e) => onTip(e, tx(`${r.name}（${r.region}）：${r.rows.map((x) => `${x.size}・${x.year}・${x.source}`).join(" ／ ")}`, `${r.name} (${lbl(r.region)}): ${r.rows.map((x) => `${x.size} · ${x.year} · ${x.source}`).join(" / ")}`))}>
            <span className="sw-hb-l" title={r.name}>{r.name}{r.region !== "世界" ? tx(`（${r.region}）`, ` (${lbl(r.region)})`) : ""}</span>
            <span className="sw-hb-t">
              {r.hi > r.lo ? <i style={{ width: `${r.hi / top * 100}%`, background: color, opacity: .25 }} /> : null}
              <i style={{ width: `${Math.max(.8, r.lo / top * 100)}%`, background: color }} />
            </span>
            <span className="sw-hb-v">{r.hi > r.lo ? `${usd(r.lo)}${tx("〜", "–")}${usd(r.hi)}` : usd(r.lo)}</span>
          </div>
        ))}
      </div>
    );
  }
  function Donut({ done, total, size = 104 }) {
    const r = 42, c = 2 * Math.PI * r, p = total ? done / total : 0;
    return (
      <svg width={size} height={size} viewBox="0 0 100 100" role="img" aria-label={`${done} / ${total}`} style={{ flexShrink: 0 }}>
        <circle cx="50" cy="50" r={r} fill="none" stroke="#E2E8F1" strokeWidth="10" />
        {p > 0 ? <circle cx="50" cy="50" r={r} fill="none" stroke="#047857" strokeWidth="10" strokeLinecap="round" strokeDasharray={`${c * p} ${c}`} transform="rotate(-90 50 50)" /> : null}
        <text x="50" y="50" textAnchor="middle" fontSize="20" fontWeight="800" fill="#0B1A33" fontFamily="Inter, sans-serif">{Math.round(p * 100)}%</text>
        <text x="50" y="66" textAnchor="middle" fontSize="10" fill="#5A6880" fontFamily="Inter, sans-serif">{done} / {total}</text>
      </svg>
    );
  }
  const FitBar = ({ v, color }) => <span className="sw-fit-b" aria-hidden="true">{[1, 2, 3, 4, 5].map((k) => <i key={k} style={k <= v ? { background: color } : null} />)}</span>;
  const Fit = ({ m }) => (
    <>
      <div className="sw-fit"><span style={{ width: UI_EN ? 50 : 40, flexShrink: 0 }}>{tx("ワイン", "Wine")}</span><FitBar v={m.fit_wine_n} color="var(--wine)" /><span>{lbl(m.fit_wine_l)}</span></div>
      <div className="sw-fit"><span style={{ width: UI_EN ? 50 : 40, flexShrink: 0 }}>{tx("歴史", "History")}</span><FitBar v={m.fit_history_n} color="var(--hist)" /><span>{lbl(m.fit_history_l)}</span></div>
    </>
  );

  // ---------- 00 ダッシュボード ----------
  // 工程は [画面, 日本語, 自動化の度合い, 英語]
  const FLOW = [
    ["market", "市場を調べる", "半自動", "Research markets"], ["plans", "テーマと企画", "人", "Themes & episodes"], ["sources", "一次情報を集める", "半自動", "Gather primary sources"],
    ["video", "台本・AI動画", "半自動", "Script & AI video"], ["gate", "事実確認の関門", "人", "Fact-check gate"], ["media", "発信する", "半自動", "Publish"], ["pipeline", "振り返る", "自動", "Review results"],
  ];
  // 約束は [日本語, 日本語の説明, 英語, 英語の説明]
  const VOWS = [
    ["出典のない事実は出さない", "見つからない話は「諸説あり」と言うか、使わない", "No fact without a source", "If you can't find support, say accounts differ or leave it out"],
    ["一次情報を優先する", "まとめ記事・SNS・AIの回答は出典にしない", "Primary sources first", "Summary articles, social posts and AI answers are never sources"],
    ["AIの下書きは人が照合する", "関門を通るまで公開しない", "A person checks every AI draft", "Nothing goes public until it passes the gate"],
    ["AIで作ったことを隠さない", "各SNSの規約に沿ってAI生成を表示する", "Don't hide that AI made it", "Label AI-generated content as each platform's rules require"],
    ["煽らない・誤認させない", "断定・誇張・ステマは法律と規約で禁じられている", "No hype, nothing misleading", "Overclaiming, exaggeration and stealth ads are banned by law and platform rules"],
  ];
  function Home({ go, done, checked, openEp }) {
    const W = (SW_DATA.wine || {}).episodes || [], H = (SW_DATA.history || {}).episodes || [];
    const acc = ((SW_DATA.accounts || {}).list || []).length;
    const em = SW_DATA.emerging_media || [], cs = SW_DATA.global_cases || [];
    const [tipEl, onTip, offTip] = useTip();
    const kdone = (k) => FACTS.filter((f) => f.kind === k && (f.v || checked[f.key])).length;
    const ktot = (k) => FACTS.filter((f) => f.kind === k).length;
    const emRise = em.filter((m) => m.stage === "急成長" || m.stage === "伸び始め").sort((a, b) => (a.stage === "急成長" ? 0 : 1) - (b.stage === "急成長" ? 0 : 1));
    const kpis = UI_EN ? [
      ["market", "market", (SW_DATA.markets || []).length + GM.length, "", "Market data", `Japan ${(SW_DATA.markets || []).length} · World ${GM.length}`],
      ["media", "media", (SW_DATA.media || []).length + em.length, "", "Platforms compared", `Major ${(SW_DATA.media || []).length} · Rising ${em.length}`],
      ["plans", "plan", W.length + H.length, "", "Episode plans", `Wine ${W.length} · History ${H.length} · Ideas ${NETA.length}`],
      ["accounts", "users", acc, "", "Reference accounts", `${cs.length} overseas cases`],
      ["plans", "shield", done, `/ ${FACTS.length}`, "Facts checked in the original", done ? `${FACTS.length - done} to go` : "None checked yet"],
    ] : [
      ["market", "market", (SW_DATA.markets || []).length + GM.length, "件", "市場データ", `日本 ${(SW_DATA.markets || []).length}・世界 ${GM.length}`],
      ["media", "media", (SW_DATA.media || []).length + em.length, "媒体", "比較した媒体", `主要 ${(SW_DATA.media || []).length}・伸び始め ${em.length}`],
      ["plans", "plan", W.length + H.length, "本", "企画", `ワイン ${W.length}・歴史 ${H.length}・ネタ帳 ${NETA.length}`],
      ["accounts", "users", acc, "件", "参考アカウント", `海外の事例 ${cs.length}件`],
      ["plans", "shield", done, `/ ${FACTS.length}`, "原文で確認した事実", done ? `残り ${FACTS.length - done}件` : "まだ確認していません"],
    ];
    return (
      <div>
        <Head kick="DASHBOARD" title={tx("嘘のない発信を、仕組みで回す", "Honest posting, run as a system")} lede={tx("ワインと歴史を題材に、調べる・企画する・作る・確かめるを、AIと人の役割を分けて回すための作業場です。", "A workspace for researching, planning, making and checking posts about wine and history, with clear roles for AI and for people.")} right={<span className="sw-stamp">{tx("調査時点　2026年10月", "Researched October 2026")}</span>} />
        {SW_DATA.chronicles ? (() => { const C0 = SW_DATA.chronicles; const ym = new Date().toISOString().slice(0, 7); const ms = C0.roadmap.months; const cur = ms.find((m) => m.ym === ym) || (ym < ms[0].ym ? ms[0] : null); const nx = cur ? ms[ms.indexOf(cur) + 1] : null; return (
          <div className="sw-tc-home sw-sec">
            <div className="sw-tc-hero">
              <div className="sw-tc-brand">{C0.brand}</div>
              <div className="sw-tc-tag">{C0.tagline_en}</div>
              <div className="sw-tc-tagj">{C0.tagline_ja}</div>
              <div style={{ fontSize: 13.5, color: "#D5DFF2", lineHeight: 1.7, marginBottom: 12 }}>{C0.lead}</div>
              <div className="go">{[["vision", tx("全体構想", "Vision")], ["lines", tx("事業ライン", "Business lines")], ["roadmap", tx("ロードマップ", "Roadmap")], ["budget", tx("ツール・費用", "Tools & budget")], ["platform", tx("共通AI基盤", "Shared AI platform")]].map(([k, l]) => <button key={k} type="button" onClick={() => go(k)}>{l} →</button>)}</div>
            </div>
            <div className="sw-card sw-mcard">
              <div className="sw-ch" style={{ marginBottom: 0 }}><h2 className="sw-ct">{tx("いまの重点", "Current focus")}</h2><span className="sw-sm">{cur ? cur.label : ""}</span></div>
              {cur ? <div><b style={{ fontSize: 17, lineHeight: 1.45 }}>{cur.focus}</b><div className="sw-sm">{cur.out}</div></div> : <div className="sw-sm">{tx("計画の期間外です。", "Outside the plan period.")}</div>}
              {nx ? <div className="sw-sm" style={{ borderTop: "1px solid var(--line2)", paddingTop: 8 }}><b style={{ color: "var(--ink2)" }}>{tx("次の月　", "Next: ")}</b>{nx.label}{tx("　", " — ")}{nx.focus}</div> : null}
              <div className="sw-bighook" style={{ margin: 0, fontSize: 15.5 }}><span className="sw-sm" style={{ display: "block", fontWeight: 800 }}>{tx("最初の実行タスク", "First task")}</span>{C0.first_task}</div>
            </div>
          </div>
        ); })() : null}
        {(() => { const cm = new Date().getMonth() + 1; const rs = EPS.filter((e) => e.st && MD(e.st.date_greg) && MD(e.st.date_greg)[0] === cm).sort((a, b) => MD(a.st.date_greg)[1] - MD(b.st.date_greg)[1]); return rs.length ? (
          <div className="sw-card sw-sec">
            <div className="sw-ch"><h2 className="sw-ct">{tx(`今月の「その時」　${cm}月の記念日`, `This month's "moments": anniversaries in ${MONTH_EN[cm - 1]}`)}</h2><button className="sw-btn" onClick={() => go("plans")}>{tx("企画帳へ", "Episode plans")}</button></div>
            <div className="sw-cal" style={{ gridTemplateColumns: "repeat(auto-fill,minmax(min(100%,320px),1fr))" }}>
              {rs.slice(0, 6).map((e) => <button key={e.kind + e.id} className="sw-cal-r" style={{ border: "1px solid var(--line2)", borderRadius: 10 }} onClick={() => openEp(e)}><span className="sw-cal-d">{tx(`${MD(e.st.date_greg)[1]}日`, `${MD(e.st.date_greg)[1]}`)}</span><span style={{ minWidth: 0 }}><b style={{ fontSize: 14 }}>{splitTitle(e.title)[0]}</b><span className="sw-sm" style={{ display: "block" }}>{e.st.headline}</span></span></button>)}
            </div>
          </div>
        ) : null; })()}
        <div className="sw-g sw-g5">
          {kpis.map(([k, ic, n, u, l, s], i) => (
            <button key={i} className="sw-card sw-kpi" onClick={() => go(k)}>
              <span className="sw-kpi-i" style={i === 4 ? { background: "var(--ok-soft)", color: "var(--ok)" } : null}><Icon n={ic} /></span>
              <span className="sw-kpi-n">{n}<small>{u}</small></span>
              <span className="sw-kpi-l">{l}</span>
              <span className="sw-kpi-s">{s}</span>
            </button>
          ))}
        </div>
        <div className="sw-g sw-g-7-5">
          <div className="sw-card">
            <div className="sw-ch"><h2 className="sw-ct">{tx("企画の4象限（話題性 × 根拠の固さ）", "Episode quadrants (interest × evidence)")}</h2><button className="sw-btn" onClick={() => go("plans")}>{tx("企画帳へ", "Episode plans")}</button></div>
            <Matrix list={EPS} onOpen={openEp} compact />
            <div className="sw-chips" style={{ marginTop: 8 }}>{quads().map(([q, n, , c]) => <span key={q} className="sw-chip" style={{ color: c, fontWeight: 800 }}>{n} {EPS.filter((e) => quadOf(SCORES[e.id]) === q).length}</span>)}</div>
          </div>
          <div className="sw-card">
            <div className="sw-ch"><h2 className="sw-ct">{tx("事実の原文確認", "Facts checked against originals")}</h2><button className="sw-btn" onClick={() => go("plans")}>{tx("企画帳へ", "Episode plans")}</button></div>
            <div className="sw-donut">
              <Donut done={done} total={FACTS.length} />
              <div style={{ flex: "1 1 160px", minWidth: 0 }}>
                {[["wine", tx("ワイン", "Wine"), "var(--wine)"], ["history", tx("歴史", "History"), "var(--hist)"]].map(([k, l, c]) => (
                  <div key={k} style={{ marginBottom: 10 }}>
                    <div className="sw-sm" style={{ display: "flex", justifyContent: "space-between" }}><span>{l}</span><b style={{ color: "var(--ink)" }}>{kdone(k)} / {ktot(k)}</b></div>
                    <div className="sw-bar"><i style={{ width: `${ktot(k) ? kdone(k) / ktot(k) * 100 : 0}%`, background: c }} /></div>
                  </div>
                ))}
                <p className="sw-sm" style={{ margin: 0 }}>{tx("調査では検索結果の要約しか読めていません。原文で確かめた事実だけが台本に入ります。", "The research could only read search-result summaries. Only facts you check in the original go into scripts.")}</p>
              </div>
            </div>
          </div>
        </div>
        <div className="sw-g sw-g-7-5">
          <div className="sw-card">
            <div className="sw-ch"><h2 className="sw-ct">{tx("世界の市場規模（米ドル建ての上位）", "Global market sizes (top, in US dollars)")}</h2><button className="sw-btn" onClick={() => go("market")}>{tx("市場を見る", "View markets")}</button></div>
            {GM_BARS.length ? <RangeBars rows={GM_BARS.slice(0, 10)} onTip={onTip} offTip={offTip} /> : <p className="sw-sm">{tx("世界の市場データはまだありません。", "No global market data yet.")}</p>}
            <p className="sw-sm" style={{ margin: "10px 0 0" }}>{tx("出典が米ドルで示した数字だけを並べています（換算はしていません）。薄い部分は、調査会社によって推計に幅がある範囲です。年と範囲は市場ごとに違います。", "Only figures the sources gave in US dollars (nothing converted). The pale part is the spread between research firms' estimates. Years and scope differ by market.")}</p>
          </div>
          <div className="sw-card">
            <div className="sw-ch"><h2 className="sw-ct">{tx("伸び始めの媒体", "Rising platforms")}</h2><button className="sw-btn" onClick={() => go("media")}>{tx("媒体を見る", "View platforms")}</button></div>
            {emRise.length ? (
              <div className="sw-em">
                <div className="sw-em-r sw-em-h"><span>{tx("媒体", "Platform")}</span><span>{tx("段階", "Stage")}</span><span>{tx("相性（ワイン／歴史）", "Fit (wine / history)")}</span></div>
                {emRise.map((m) => (
                  <div key={m.name} className="sw-em-r" onMouseMove={(e) => onTip(e, `${m.name}：${m.users}`)} onMouseLeave={offTip}>
                    <span style={{ fontWeight: 700, minWidth: 0 }}>{m.name}<span className="sw-sm" style={{ display: "block", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{m.users}</span></span>
                    <span><span className={"sw-pill sw-st-" + m.stage}>{lbl(m.stage)}</span></span>
                    <span style={{ display: "flex", gap: 8, alignItems: "center" }}><FitBar v={m.fit_wine_n} color="var(--wine)" /><FitBar v={m.fit_history_n} color="var(--hist)" /></span>
                  </div>
                ))}
              </div>
            ) : <p className="sw-sm">{tx("伸び始めの媒体のデータはまだありません。", "No data on rising platforms yet.")}</p>}
            <p className="sw-sm" style={{ margin: "10px 0 0" }}>{tx("利用者数は媒体ごとに定義（月間・日間・登録）と時点が違うので、横並びの比較はしていません。発信者が少ないことを直接示す統計は、どの媒体でも見つかっていません。", "User counts differ in definition (monthly, daily, registered) and date by platform, so they aren't compared side by side. No statistic directly showing a lack of creators was found for any platform.")}</p>
          </div>
        </div>
        <div className="sw-card sw-sec">
          <div className="sw-ch"><h2 className="sw-ct">{tx("7つの工程", "7 steps")}</h2><span className="sw-sm">{tx("テーマ選びと事実確認の関門は、自動化しても人が行います", "Choosing themes and the fact-check gate stay with people, even when automated")}</span></div>
          <div className="sw-flow">
            {FLOW.map(([k, t, a, te], i) => (
              <button key={i} className={"sw-node" + (k === "gate" ? " gate" : "")} onClick={() => go(k)}>
                <div className="sw-node-n">{String(i + 1).padStart(2, "0")}</div>
                <div className="sw-node-t">{tx(t, te)}</div>
                <Auto a={a} />
              </button>
            ))}
          </div>
        </div>
        <div className="sw-g sw-g2">
          <div className="sw-card">
            <div className="sw-ch"><h2 className="sw-ct">{tx("次にやること", "Next steps")}</h2></div>
            {(UI_EN ? [
              ["Check episode facts against the originals", `${FACTS.length - done} still unchecked`, "plans", "Episode plans"],
              ["Choose where to publish", "Compare usage rates and rising platforms", "media", "Platforms"],
              ["Pass the gate before publishing", "Check numbers, names and dates", "gate", "Gate"],
              ["Choose production and posting tools", "Compare budget stacks and MCP integrations", "tools", "Tools"],
              ["Hand recurring research to Muse", "Role split by step and 4 ready-to-copy prompts", "muse", "Muse"],
            ] : [
              ["企画帳の事実を原文で確かめる", `未確認があと${FACTS.length - done}件`, "plans", "企画帳へ"],
              ["発信する媒体を決める", "利用率と伸び始めの媒体を比べる", "media", "媒体へ"],
              ["公開前に関門を通す", "数字・固有名詞・年月日を照合する", "gate", "関門へ"],
              ["制作と投稿のツールを決める", "予算別の組み合わせと MCP・連携を比べる", "tools", "ツールへ"],
              ["定期の調べものを Muse に任せる", "工程ごとの割り振りと、コピーして使う依頼文4本", "muse", "Museへ"],
            ]).map(([t, d, k, b], i) => (
              <div key={i} className="sw-todo">
                <span className="sw-todo-n">{i + 1}</span>
                <div style={{ minWidth: 0 }}><div style={{ fontWeight: 700, fontSize: 13 }}>{t}</div><div className="sw-sm">{d}</div></div>
                <button className={"sw-btn" + (i === 0 ? " pri" : "")} onClick={() => go(k)}>{b}</button>
              </div>
            ))}
          </div>
          <div className="sw-card">
          <div className="sw-ch"><h2 className="sw-ct">{tx("嘘をつかないための5つの約束", "5 promises for staying honest")}</h2></div>
          <div className="sw-vow" style={{ gridTemplateColumns: "1fr", gap: 8 }}>
            {VOWS.map(([t, d, te, de], i) => <div key={i}><span style={{ color: "var(--ok)" }}><Icon n="check" /></span><b>{tx(t, te)}</b><span className="sw-sm">{tx(d, de)}</span></div>)}
          </div>
        </div>
        </div>
        {tipEl}
      </div>
    );
  }

  // ---------- 01 調べる：市場 ----------
  // 採点の観点は [日本語, 日本語の説明, 英語, 英語の説明]
  const CRITERIA = [["当事者の数を数えられる", "公的統計や調査で人数・件数が分かる", "The people affected can be counted", "Official statistics or surveys give numbers of people or cases"], ["情報に偏りがある", "正しい情報が見つけにくく、整理するだけで価値が出る", "Information is lopsided", "Good information is hard to find, so organizing it adds value"], ["合法な稼ぎ方がある", "自分の商品、規制の範囲内の紹介・広告で稼げる", "There's a legal way to earn", "Your own products, or referrals and ads within the rules"], ["一次情報で差がつく", "公的データや原典を比べて、独自の発信ができる", "Primary sources set you apart", "Comparing public data and original texts lets you say something new"]];
  function RowTable({ rows, head, cols, render, detail }) {
    const [open, setOpen] = useState(-1);
    return (
      <div className="sw-tbl sw-sec" style={cols ? { "--tc": cols } : null}>
        <div className="sw-row sw-row-h">{head.map((h, i) => <span key={i}>{h}</span>)}<span /></div>
        {rows.map((r) => (
          <React.Fragment key={r.i}>
            <button className="sw-row" onClick={() => setOpen(open === r.i ? -1 : r.i)} aria-expanded={open === r.i}>
              {render(r)}
              <span className="sw-chev">{open === r.i ? "−" : "+"}</span>
            </button>
            {open === r.i ? <div className="sw-rowx"><dl className="sw-kv">{detail(r)}</dl></div> : null}
          </React.Fragment>
        ))}
        {!rows.length ? <div className="sw-sm" style={{ padding: 16 }}>{tx("該当するものはありません。", "Nothing matches.")}</div> : null}
      </div>
    );
  }
  function MarketJapan() {
    const rows = SW_DATA.markets || [];
    const cats = Array.from(new Set(rows.map((r) => r.cat)));
    const [cat, setCat] = useState("all");
    const [q, setQ] = useState("");
    const [only, setOnly] = useState(false);
    const list = rows.map((r, i) => ({ ...r, i })).filter((r) => (cat === "all" || r.cat === cat) && (!only || r.url) && (!q || [r.name, r.note, r.regs, r.size].join(" ").includes(q)));
    return (
      <>
        <div className="sw-tbar">
          <Seg value={cat} onChange={setCat} options={[["all", tx(`すべて ${rows.length}`, `All ${rows.length}`)], ...cats.map((c) => [c, `${lbl(c)} ${rows.filter((r) => r.cat === c).length}`])]} />
          <input className="sw-input" value={q} onChange={(e) => setQ(e.target.value)} placeholder={tx("市場名・メモ・規制で絞り込む", "Filter by market, note or rule")} aria-label={tx("市場を絞り込む", "Filter markets")} />
          <label className="sw-chk"><input type="checkbox" checked={only} onChange={() => setOnly(!only)} />{tx("出典があるものだけ", "Only with a source")}</label>
        </div>
        <RowTable rows={list} head={[tx("分類", "Category"), tx("市場", "Market"), tx("規模", "Size")]}
          render={(r) => <><span><span className="sw-tag">{lbl(r.cat)}</span></span><span style={{ fontWeight: 700 }}>{r.name}</span><span className={"sw-size" + (r.url ? "" : " muted")}>{r.url ? r.size : tx("出典が見つからないため使わない", "No source found, not used")}{r.url ? <Badge v={r.verified} /> : null}</span></>}
          detail={(r) => <>
            {!r.url ? <><dt>{tx("記録", "Record")}</dt><dd>{r.size}</dd></> : null}
            {r.scope ? <><dt>{tx("範囲", "Scope")}</dt><dd>{r.scope}</dd></> : null}
            {r.growth ? <><dt>{tx("伸び", "Growth")}</dt><dd>{r.growth}</dd></> : null}
            <dt>{tx("出典", "Source")}</dt><dd>{r.source} <Ext url={r.url}>{tx("開く", "Open")}</Ext></dd>
            {r.note ? <><dt>{tx("メモ", "Note")}</dt><dd>{r.note}</dd></> : null}
            {r.regs ? <><dt>{tx("規制", "Rules")}</dt><dd style={{ color: "var(--ng)" }}>{r.regs}</dd></> : null}
          </>} />
      </>
    );
  }
  function MarketGlobal() {
    const cats = Array.from(new Set(GM.map((r) => r.cat)));
    const regions = Array.from(new Set(GM.map((r) => r.region)));
    const [cat, setCat] = useState("all");
    const [reg, setReg] = useState("all");
    const [tipEl, onTip, offTip] = useTip();
    const list = GM.map((r, i) => ({ ...r, i })).filter((r) => (cat === "all" || r.cat === cat) && (reg === "all" || r.region === reg));
    const bars = GM_BARS.filter((b) => (cat === "all" || b.cat === cat) && (reg === "all" || b.region === reg));
    return (
      <>
        <div className="sw-tbar">
          <Seg value={cat} onChange={setCat} options={[["all", tx("すべての分類", "All categories")], ...cats.map((c) => [c, lbl(c)])]} />
          <Seg value={reg} onChange={setReg} options={[["all", tx("全地域", "All regions")], ...regions.map((c) => [c, lbl(c)])]} />
        </div>
        <MarketQuad rows={list} />
        {bars.length ? (
          <div className="sw-card sw-sec">
            <div className="sw-ch"><h2 className="sw-ct">{tx("市場規模の比較（米ドル建て）", "Market size comparison (US dollars)")}</h2><span className="sw-sm">{tx(`${bars.length}市場`, `${bars.length} markets`)}</span></div>
            <RangeBars rows={bars} onTip={onTip} offTip={offTip} />
            <p className="sw-sm" style={{ margin: "10px 0 0" }}>{tx("出典が米ドルで示した数字のみ。薄い部分は推計者による幅。年・範囲・実績か予測かは市場ごとに違うので、下の表で確かめてください。", "US-dollar figures from the sources only. The pale part is the spread between estimators. Year, scope and actual vs. forecast vary by market, so check the table below.")}</p>
          </div>
        ) : null}
        <RowTable rows={list} head={[tx("地域", "Region"), tx("市場", "Market"), tx("規模", "Size")]} cols="92px minmax(0,1.2fr) minmax(0,1fr) 20px"
          render={(r) => <><span><span className="sw-tag">{lbl(r.region)}</span></span><span><b>{r.name}</b><span className="sw-sm" style={{ display: "block" }}>{lbl(r.cat)}</span></span><span className={"sw-size" + (r.url ? "" : " muted")}>{r.url ? tx(`${r.size}（${r.year}）`, `${r.size} (${r.year})`) : tx("出典が見つからないため使わない", "No source found, not used")}{r.url ? <Badge v={r.verified} /> : null}</span></>}
          detail={(r) => <>
            {!r.url ? <><dt>{tx("記録", "Record")}</dt><dd>{r.size}</dd></> : null}
            {r.scope ? <><dt>{tx("範囲", "Scope")}</dt><dd>{r.scope}</dd></> : null}
            {r.growth ? <><dt>{tx("伸び", "Growth")}</dt><dd>{r.growth}</dd></> : null}
            <dt>{tx("出典", "Source")}</dt><dd>{r.source} <Ext url={r.url}>{tx("開く", "Open")}</Ext></dd>
            {r.note ? <><dt>{tx("示唆", "Takeaway")}</dt><dd>{r.note}</dd></> : null}
          </>} />
        {tipEl}
      </>
    );
  }
  const KIND_C = { "手本": "#1D4ED8", "反面教師": "#B91C1C", "プラットフォームの動き": "#92400E" };
  function Cases() {
    const rows = SW_DATA.global_cases || [];
    const kinds = Array.from(new Set(rows.map((r) => r.kind)));
    const niches = Array.from(new Set(rows.map((r) => r.niche)));
    const [kind, setKind] = useState("all");
    const [niche, setNiche] = useState("all");
    const list = rows.filter((r) => (kind === "all" || r.kind === kind) && (niche === "all" || r.niche === niche));
    return (
      <>
        <div className="sw-tbar">
          <Seg value={kind} onChange={setKind} options={[["all", tx(`すべて ${rows.length}`, `All ${rows.length}`)], ...kinds.map((k) => [k, `${lbl(k)} ${rows.filter((r) => r.kind === k).length}`])]} />
          <Seg value={niche} onChange={setNiche} options={[["all", tx("全ジャンル", "All genres")], ...niches.map((k) => [k, lbl(k)])]} />
        </div>
        <div className="sw-g sw-g3">
          {list.map((r, i) => (
            <div key={i} className="sw-card sw-case" style={{ borderTop: `3px solid ${KIND_C[r.kind] || "#E2E8F1"}` }}>
              <div style={{ display: "flex", justifyContent: "space-between", gap: 8, alignItems: "baseline" }}>
                <b style={{ fontSize: 14 }}>{r.name}</b>
                <span className="sw-pill" style={{ background: "var(--line2)", color: KIND_C[r.kind] || "var(--sub)" }}>{lbl(r.kind)}</span>
              </div>
              <div className="sw-sm">{[r.country, lbl(r.niche), r.platform].filter(Boolean).join(tx("・", " · "))}</div>
              {r.scale ? <div style={{ fontWeight: 800, fontSize: 13, fontVariantNumeric: "tabular-nums" }}>{r.scale}</div> : null}
              <p style={{ margin: 0, fontSize: 13, color: "var(--ink2)" }}>{r.what}</p>
              {r.model ? <div className="sw-sm"><b style={{ color: "var(--ink2)" }}>{tx("収益の形", "Revenue model")}</b>{tx("　", " ")}{r.model}</div> : null}
              {r.lesson ? <div className="sw-note info" style={{ padding: "8px 12px" }}><b>{tx("学び　", "Lesson: ")}</b>{r.lesson}</div> : null}
              <div className="sw-sm" style={{ marginTop: "auto" }}>{r.source} <Ext url={r.url}>{tx("開く", "Open")}</Ext><Badge v={r.verified} /></div>
            </div>
          ))}
        </div>
      </>
    );
  }
  function Estimator() {
    const [n, setN] = useState(76309), [rate, setRate] = useState(3), [price, setPrice] = useState(3000);
    const [score, setScore] = useState([3, 3, 3, 3]);
    const est = Math.round(n * rate / 100 * price);
    const total = score.reduce((a, b) => a + b, 0);
    const low = score.some((x) => x <= 1);
    return (
      <div className="sw-g sw-g2">
        <div className="sw-card">
          <div className="sw-ch"><h2 className="sw-ct">{tx("金額がない市場を見積もる", "Estimate a market with no published size")}</h2></div>
          <p className="sw-sm" style={{ margin: "0 0 8px" }}>{tx("当事者の数 × お金を払う割合 × 1人あたりの支払額。人数は公的統計から取り、割合と単価は自分の仮定として明記します。", "People affected × share who pay × spend per person. Take the head count from official statistics, and state the share and price as your own assumptions.")}</p>
          {[[tx("当事者の数（人・件／年）", "People affected (people or cases / year)"), n, setN, 1000], [tx("お金を払う割合（％）", "Share who pay (%)"), rate, setRate, 0.5], [tx("1人あたりの支払額（円）", "Spend per person (yen)"), price, setPrice, 100]].map(([l, v, set, st], i) => (
            <label key={i} className="sw-field"><span>{l}</span><input type="number" value={v} step={st} min={0} onChange={(e) => set(Number(e.target.value) || 0)} /></label>
          ))}
          <div style={{ borderTop: "1px solid var(--line2)", paddingTop: 12 }}>
            <div className="sw-sm">{tx("推計（年）", "Estimate (per year)")}</div>
            <div className="sw-big">{est.toLocaleString()}<span style={{ fontSize: 14, marginLeft: 4 }}>{tx("円", "yen")}</span></div>
            <div className="sw-sm" style={{ marginTop: 6 }}>{tx("初期値は自己破産（個人）の2024年の件数76,309件（司法統計）。割合と単価は仮の値なので、2〜3通り出して幅で示します。", "The default is the 76,309 personal bankruptcy cases of 2024 (Japan's judicial statistics). The share and price are placeholders, so try 2–3 scenarios and present a range.")}</div>
          </div>
        </div>
        <div className="sw-card">
          <div className="sw-ch"><h2 className="sw-ct">{tx("テーマを採点する", "Score a theme")}</h2></div>
          <p className="sw-sm" style={{ margin: "0 0 8px" }}>{tx("各1〜5点。どれか1つでも1点なら、そのテーマは選びません。", "1–5 points each. If any item scores 1, drop the theme.")}</p>
          {CRITERIA.map(([t, d, te, de], i) => (
            <div key={i} className="sw-field" style={{ alignItems: "flex-start" }}>
              <div><div style={{ fontWeight: 700 }}>{tx(t, te)}</div><div className="sw-sm">{tx(d, de)}</div></div>
              <div className="sw-dots" role="radiogroup" aria-label={tx(t, te)}>
                {[1, 2, 3, 4, 5].map((v) => <button key={v} role="radio" aria-checked={score[i] === v} className={score[i] >= v ? "on" : ""} onClick={() => { const s = score.slice(); s[i] = v; setScore(s); }}>{v}</button>)}
              </div>
            </div>
          ))}
          <div style={{ borderTop: "1px solid var(--line2)", paddingTop: 12, display: "flex", alignItems: "baseline", gap: 10, flexWrap: "wrap" }}>
            <div className="sw-big" style={{ color: low ? "var(--ng)" : "var(--blue-dd)" }}>{total}<span style={{ fontSize: 14, color: "var(--faint)" }}> / 20</span></div>
            <span className="sw-sm">{low ? tx("1点の項目があるので選ばない", "An item scored 1, so don't pick it") : total >= 15 ? tx("有力な候補", "Strong candidate") : total >= 11 ? tx("条件つきで検討", "Consider with conditions") : tx("見送り", "Pass")}</span>
          </div>
        </div>
      </div>
    );
  }
  function Market() {
    const [t, setT] = useState("global");
    return (
      <div>
        <Head kick={tx("01 調べる", "01 RESEARCH")} title={tx("市場", "Markets")} lede={tx("業界の売上は、そのまま副業の取り分にはなりません。見るのは「その悩みや関心の情報にお金を払う人の数」と、海外で先に起きていることです。出典が見つからない数字は使いません。", "An industry's revenue isn't what a side project can earn. What matters is how many people pay for information on that worry or interest, and what has already happened overseas. Figures without a source are not used.")} />
        <Tabs value={t} onChange={setT} options={[["global", tx("世界", "World"), GM.length], ["japan", tx("日本", "Japan"), (SW_DATA.markets || []).length], ["cases", tx("海外の事例", "Overseas cases"), (SW_DATA.global_cases || []).length], ["tools", tx("見積もりと採点", "Estimate & score"), null]]} />
        {t === "global" && <MarketGlobal />}
        {t === "japan" && <MarketJapan />}
        {t === "cases" && <Cases />}
        {t === "tools" && <Estimator />}
      </div>
    );
  }

  // 市場の規模（米ドル・対数）× 年平均成長率。同じ市場の別推計は線でつなぐ
  function MarketQuad({ rows }) {
    const [tipEl, onTip, offTip] = useTip();
    const pts = rows.filter((r) => typeof r.usd_bn === "number" && r.usd_bn > 0 && typeof r.cagr === "number" && r.url);
    if (pts.length < 3) return null;
    const W = 680, H = 400, L = 54, R = 16, T = 16, B = 44;
    const lx = pts.map((r) => Math.log10(r.usd_bn));
    const x0 = Math.floor(Math.min(...lx) - 0.2), x1 = Math.ceil(Math.max(...lx) + 0.1);
    const y1 = Math.ceil((Math.max(...pts.map((r) => r.cagr)) + 4) / 5) * 5;
    const sx = (v) => L + (Math.log10(v) - x0) / (x1 - x0) * (W - L - R), sy = (v) => H - B - v / y1 * (H - T - B);
    const mx = sx(10), my = sy(10);
    const groups = {};
    pts.forEach((r) => { const k = String(r.name).split("（")[0]; (groups[k] = groups[k] || []).push(r); });
    const ticks = []; for (let e = x0; e <= x1; e++) ticks.push(Math.pow(10, e));
    // 名前の置き場所：点の右上・右下・左上・左下の順に試し、ほかの名前と点に重ならない所に置く
    const dots = pts.map((r) => [sx(r.usd_bn), sy(r.cagr)]);
    const placed = [];
    const hit = (b) => placed.some((q) => b.x0 < q.x1 && b.x1 > q.x0 && b.y0 < q.y1 && b.y1 > q.y0) || dots.some(([dx, dy]) => dx + 7 > b.x0 && dx - 7 < b.x1 && dy + 7 > b.y0 && dy - 7 < b.y1) || b.x0 < L || b.x1 > W - R;
    const labels = Object.entries(groups).sort((a, b) => sy(a[1][0].cagr) - sy(b[1][0].cagr)).map(([k, rs]) => {
      const cx = sx(rs[0].usd_bn), cy = sy(rs[0].cagr), w = k.length * 11 + 4;
      const opts = [[cx + 10, cy - 8, "start"], [cx + 10, cy + 16, "start"], [cx - 10, cy - 8, "end"], [cx - 10, cy + 16, "end"], [cx + 10, cy - 22, "start"], [cx - 10, cy + 30, "end"]];
      let pick = null;
      for (const [x, y, a] of opts) { const b = { x0: a === "start" ? x : x - w, x1: a === "start" ? x + w : x, y0: y - 11, y1: y + 3 }; if (!hit(b)) { pick = { k, x, y, a, b }; break; } }
      if (!pick) { const [x, y, a] = cx > W * 0.7 ? opts[2] : opts[0]; pick = { k, x, y, a, b: { x0: a === "start" ? x : x - w, x1: a === "start" ? x + w : x, y0: y - 11, y1: y + 3 } }; }
      placed.push(pick.b);
      return pick;
    });
    const tl = (v) => usd(v);
    return (
      <div className="sw-card sw-sec" onMouseLeave={offTip}>
        <div className="sw-ch"><h2 className="sw-ct">{tx("規模 × 伸び率（4象限）", "Size × growth (quadrants)")}</h2><span className="sw-sm">{tx(`${Object.keys(groups).length}市場・${pts.length}推計`, `${Object.keys(groups).length} markets · ${pts.length} estimates`)}</span></div>
        <svg viewBox={`0 0 ${W} ${H}`} width="100%" role="img" aria-label={tx("市場規模と年平均成長率の4象限", "Quadrants of market size and annual growth rate")} style={{ display: "block" }}>
          <rect x={L} y={T} width={mx - L} height={my - T} fill="#EFF6FF" />
          <rect x={mx} y={T} width={W - R - mx} height={my - T} fill="#ECFDF5" />
          <rect x={mx} y={my} width={W - R - mx} height={H - B - my} fill="#F8FAFC" />
          <rect x={L} y={my} width={mx - L} height={H - B - my} fill="#FCFCFD" />
          <line x1={mx} x2={mx} y1={T} y2={H - B} stroke="#CBD5E1" strokeDasharray="4 4" />
          <line x1={L} x2={W - R} y1={my} y2={my} stroke="#CBD5E1" strokeDasharray="4 4" />
          {[[tx("小さいが急伸", "Small but surging"), L + 8, T + 16, "start", "#1D4ED8"], [tx("大きく伸びる", "Big and growing"), W - R - 8, T + 16, "end", "#047857"], [tx("大きく安定", "Big and steady"), W - R - 8, H - B - 8, "end", "#5A6880"], [tx("小さく緩やか", "Small and slow"), L + 8, H - B - 8, "start", "#566479"]].map(([n, x, y, a, c]) => <text key={n} x={x} y={y} textAnchor={a} fontSize="12.5" fontWeight="800" fill={c} fontFamily="Inter, sans-serif">{n}</text>)}
          {ticks.map((v) => <g key={v}><line x1={sx(v)} x2={sx(v)} y1={H - B} y2={H - B + 4} stroke="#566479" /><text x={sx(v)} y={H - B + 16} textAnchor="middle" fontSize="10.5" fill="#5A6880" fontFamily="Inter, sans-serif">{tl(v)}</text></g>)}
          {[0, 10, 20, 30, 40].filter((v) => v <= y1).map((v) => <g key={v}><text x={L - 6} y={sy(v) + 4} textAnchor="end" fontSize="10.5" fill="#5A6880" fontFamily="Inter, sans-serif">{v}%</text></g>)}
          <text x={(L + W - R) / 2} y={H - 6} textAnchor="middle" fontSize="11.5" fill="#5A6880" fontFamily="Inter, sans-serif">{tx("市場規模（米ドル、対数目盛り）→", "Market size (US$, log scale) →")}</text>
          <text x={12} y={(T + H - B) / 2} textAnchor="middle" fontSize="11.5" fill="#5A6880" fontFamily="Inter, sans-serif" transform={`rotate(-90 12 ${(T + H - B) / 2})`}>{tx("年平均成長率 →", "Annual growth rate →")}</text>
          {Object.entries(groups).map(([k, rs]) => (
            <g key={k}>
              {rs.length > 1 ? <polyline points={rs.map((r) => `${sx(r.usd_bn)},${sy(r.cagr)}`).join(" ")} fill="none" stroke="#93C5FD" strokeWidth="1.5" strokeDasharray="3 3" /> : null}
              {rs.map((r, i) => <circle key={i} cx={sx(r.usd_bn)} cy={sy(r.cagr)} r="7" fill="#1D4ED8" fillOpacity=".85" stroke="#fff" strokeWidth="2" onMouseMove={(ev) => onTip(ev, tx(`${r.name}：${r.size}・年平均${r.cagr}%（${r.year}、${r.source}）`, `${r.name}: ${r.size} · ${r.cagr}%/yr (${r.year}, ${r.source})`))} />)}
            </g>
          ))}
          {labels.map((lb) => <text key={lb.k} x={lb.x} y={lb.y} textAnchor={lb.a} fontSize="11" fontWeight="700" fill="#22324D" fontFamily="Inter, sans-serif" style={{ pointerEvents: "none" }}>{lb.k}</text>)}
        </svg>
        <p className="sw-sm" style={{ margin: "8px 0 0" }}>{tx("出典が米ドルの規模と年平均成長率の両方を示した市場だけを置いています。成長率は予測で、期間・定義は推計者ごとに違います。点線は同じ市場の別の推計です。境目は規模100億ドル・成長率10%に置いた目安です。", "Only markets whose sources give both a US-dollar size and an annual growth rate are plotted. Growth rates are forecasts, and periods and definitions differ by estimator. Dotted lines join different estimates of the same market. The dividers at $10B and 10% growth are a rough guide.")}</p>
        {tipEl}
      </div>
    );
  }

  // 媒体：成長の段階 × ワイン・歴史との相性。主要媒体は「定着」に置く
  function MediaMatrix() {
    const all = [...(SW_DATA.media || []).map((m) => ({ ...m, stage: "定着", major: true })), ...(SW_DATA.emerging_media || [])];
    const fitAvg = (m) => ((m.fit_wine_n || 0) + (m.fit_history_n || 0)) / 2;
    const col = (m) => fitAvg(m) >= 3.75 ? 2 : fitAvg(m) >= 2.75 ? 1 : 0;
    const ROWS = [["急成長", tx("急成長", "Surging")], ["伸び始め", tx("伸び始め", "Rising")], ["定着", tx("定着（主要媒体を含む）", "Established (incl. major platforms)")]];
    const COLS = [tx("相性 低", "Low fit"), tx("相性 中", "Medium fit"), tx("相性 高", "High fit")];
    const tone = (r, c) => c === 2 && r < 2 ? [tx("攻めどころ", "Opportunity"), "#ECFDF5", "#047857"] : c === 2 ? [tx("主戦場", "Main arena"), "#EFF6FF", "#1D4ED8"] : c === 1 && r < 2 ? [tx("試す価値あり", "Worth a try"), "#FFFBEB", "#92400E"] : [null, "#F8FAFC", "#566479"];
    return (
      <div className="sw-card sw-sec">
        <div className="sw-ch"><h2 className="sw-ct">{tx("伸び × テーマとの相性", "Growth × theme fit")}</h2><span className="sw-sm">{tx(`主要${(SW_DATA.media || []).length}＋伸び始め${(SW_DATA.emerging_media || []).length}媒体`, `${(SW_DATA.media || []).length} major + ${(SW_DATA.emerging_media || []).length} rising platforms`)}</span></div>
        <div className="sw-mx">
          <div className="sw-mx-h" />
          {COLS.map((c) => <div key={c} className="sw-mx-h">{c}</div>)}
          {ROWS.map(([st, label], r) => (
            <React.Fragment key={st}>
              <div className="sw-mx-r">{label}</div>
              {COLS.map((_, c) => {
                const [tag, bg, fg] = tone(r, c);
                const items = all.filter((m) => m.stage === st && col(m) === c);
                return (
                  <div key={c} className="sw-mx-c" style={{ background: bg }}>
                    {tag ? <div className="sw-mx-t" style={{ color: fg }}>{tag}</div> : null}
                    <div className="sw-chips">{items.map((m) => <span key={m.name} className="sw-chip" title={m.users} style={m.major ? { background: "#fff", border: "1px solid var(--line)" } : null}>{m.short || m.name}</span>)}</div>
                  </div>
                );
              })}
            </React.Fragment>
          ))}
        </div>
        <p className="sw-sm" style={{ margin: "8px 0 0" }}>{tx("相性は、ワインと歴史それぞれの相性（5段階、調査時の評価）の平均です。白い枠は主要媒体です。段階と相性は目安で、日本で使えるかどうかは各媒体の説明で確かめてください。", "Fit is the average of the wine and history fit (5-point scale, rated during research). White boxes are major platforms. Stage and fit are rough guides; check each platform's notes to see whether it works in Japan.")}</p>
      </div>
    );
  }

  // ---------- 01 調べる：媒体 ----------
  const AGES = ["全年代", "10代", "20代", "30代", "40代", "50代", "60代", "70代"];
  const ageLabel = (a) => tx(a, a === "全年代" ? "All ages" : a === "10代" ? "Teens" : a.replace("代", "s"));
  const RAMP = [[239, 246, 255], [147, 197, 253], [37, 99, 235], [23, 37, 84]];
  const heat = (v) => {
    const t = Math.max(0, Math.min(1, v / 100)) * (RAMP.length - 1);
    const i = Math.min(RAMP.length - 2, Math.floor(t)), f = t - i;
    const c = RAMP[i].map((x, k) => Math.round(x + (RAMP[i + 1][k] - x) * f));
    return { background: `rgb(${c.join(",")})`, color: v >= 50 ? "#fff" : "#0B1A33" };
  };
  function MediaMajor() {
    const rows = SW_DATA.media || [];
    const rated = rows.filter((m) => m.ages && m.ages["全年代"] != null).sort((a, b) => b.ages["全年代"] - a.ages["全年代"]);
    const [tipEl, onTip, offTip] = useTip();
    const [open, setOpen] = useState({});
    const src = rated[0] || {};
    return (
      <>
        <div className="sw-card sw-sec">
          <div className="sw-ch"><h2 className="sw-ct">{tx("年代別の利用率（日本）", "Usage by age group (Japan)")}</h2><span className="sw-sm">{src.users_src} <Ext url={src.users_url}>{tx("報告書", "Report")}</Ext><Badge v={!!src.users_verified} /></span></div>
          <div style={{ overflowX: "auto" }}>
            <table className="sw-heat" onMouseLeave={offTip}>
              <caption style={{ textAlign: "left", fontSize: 12, color: "var(--sub)", paddingBottom: 6 }}>{tx("利用している人の割合（％）。令和7年度調査、N=1,800", "Share of people who use each platform (%). FY2025 survey, N=1,800")}</caption>
              <thead><tr><th className="r">{tx("媒体", "Platform")}</th>{AGES.map((a) => <th key={a} scope="col">{ageLabel(a)}</th>)}</tr></thead>
              <tbody>
                {rated.map((m) => (
                  <tr key={m.name}>
                    <th className="r" scope="row">{m.short || m.name}</th>
                    {AGES.map((a) => {
                      const v = m.ages[a];
                      return <td key={a} className={a === "全年代" ? "all" : ""} style={v == null ? null : heat(v)} onMouseMove={(e) => onTip(e, tx(`${m.short || m.name}・${a}：${v}%`, `${m.short || m.name} · ${ageLabel(a)}: ${v}%`))}>{v == null ? "—" : v.toFixed(1)}</td>;
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="sw-legend"><span>0%</span><i /><span>100%</span><span style={{ marginLeft: 8 }}>{tx("太枠は全年代", "Bold column = all ages")}</span></div>
        </div>
        <div className="sw-g sw-g2">
          {rows.map((m, i) => (
            <div key={i} className="sw-card sw-mcard">
              <div style={{ display: "flex", justifyContent: "space-between", gap: 10, alignItems: "baseline" }}>
                <h3 className="sw-ct" style={{ fontSize: 15.5 }}>{m.name}</h3>
                {m.ages && m.ages["全年代"] != null ? <div style={{ textAlign: "right", flexShrink: 0 }}><div className="sw-mrate">{m.ages["全年代"]}<span style={{ fontSize: 12 }}>%</span></div><div className="sw-sm" style={{ fontSize: 11 }}>{tx("全年代の利用率", "Usage, all ages")}</div></div> : <span className="sw-sm" style={{ flexShrink: 0 }}>{tx("利用率の統計なし", "No usage statistics")}</span>}
              </div>
              <Fit m={m} />
              <p style={{ margin: 0, fontSize: 13, color: "var(--ink2)" }}>{m.formats}</p>
              <div><button className="sw-btn" onClick={() => setOpen({ ...open, [i]: !open[i] })} aria-expanded={!!open[i]}>{open[i] ? tx("閉じる", "Close") : tx("収益化・AI表示・酒類のルール", "Monetization, AI labels & alcohol rules")}</button></div>
              {open[i] ? (
                <div className="sw-det">
                  <div className="sw-sm">{tx("ここから下のルール", "Rules below")}<Badge v={m.verified} /></div>
                  <div><h4>{tx("ワイン発信では", "For wine content")}</h4><p>{m.fit_wine}</p></div>
                  <div><h4>{tx("歴史発信では", "For history content")}</h4><p>{m.fit_history}</p></div>
                  <div><h4>{tx("収益化", "Monetization")}</h4><ul>{(m.monetize || []).map((x, j) => <li key={j}>{x}</li>)}</ul>{m.monetize_url ? <Ext url={m.monetize_url}>{tx("参照ページ", "Reference page")}</Ext> : null}</div>
                  <div><h4>{tx("AI生成の表示", "AI-generated labels")}</h4><p>{m.ai_policy} <Ext url={m.ai_policy_url}>{tx("規約", "Terms")}</Ext></p></div>
                  <div><h4>{tx("酒類", "Alcohol")}</h4><p>{m.alcohol} <Ext url={m.alcohol_url}>{tx("規約", "Terms")}</Ext></p></div>
                </div>
              ) : null}
            </div>
          ))}
        </div>
        {tipEl}
      </>
    );
  }
  function MediaEmerging() {
    const rows = SW_DATA.emerging_media || [];
    const kinds = Array.from(new Set(rows.map((r) => r.kind)));
    const [kind, setKind] = useState("all");
    const [open, setOpen] = useState({});
    const order = { "急成長": 0, "伸び始め": 1, "定着": 2 };
    const list = rows.map((r, i) => ({ ...r, i })).filter((r) => kind === "all" || r.kind === kind).sort((a, b) => ((order[a.stage] ?? 3) - (order[b.stage] ?? 3)) || ((b.users_m || 0) - (a.users_m || 0)));
    return (
      <>
        <div className="sw-note info sw-sec">{tx("「ブルーオーシャン」とは言い切れません。ここでは、利用者が伸びていることを示す数字と、発信者がまだ少ないと考える根拠を、出典とあわせて並べています。日本で使えるかどうかは媒体ごとに違います。", "We can't call these \"blue oceans\". This lists figures showing user growth and reasons to think there are still few creators, with sources. Whether each works in Japan varies by platform.")}</div>
        <div className="sw-tbar"><Seg value={kind} onChange={setKind} options={[["all", tx(`すべて ${rows.length}`, `All ${rows.length}`)], ...kinds.map((k) => [k, lbl(k)])]} /></div>
        <div className="sw-g sw-g2">
          {list.map((m) => (
            <div key={m.i} className="sw-card sw-mcard">
              <div style={{ display: "flex", justifyContent: "space-between", gap: 10, alignItems: "baseline" }}>
                <div style={{ minWidth: 0 }}><h3 className="sw-ct" style={{ fontSize: 15.5 }}>{m.name}</h3><span className="sw-sm">{lbl(m.kind)}</span></div>
                <span className={"sw-pill sw-st-" + m.stage}>{lbl(m.stage)}</span>
              </div>
              <div style={{ fontWeight: 800, fontSize: 13.5, fontVariantNumeric: "tabular-nums" }}>{m.users}</div>
              {m.growth ? <div className="sw-sm"><b style={{ color: "var(--ink2)" }}>{tx("伸び", "Growth")}</b>{tx("　", " ")}{m.growth}</div> : null}
              <div className="sw-sm"><b style={{ color: "var(--ink2)" }}>{tx("日本", "Japan")}</b>{tx("　", " ")}{m.japan}</div>
              <Fit m={m} />
              <div className="sw-note info" style={{ padding: "8px 12px" }}><b>{tx("発信者が少ないと考える根拠　", "Why we think creators are few: ")}</b>{m.why_blue}</div>
              <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
                <button className="sw-btn" onClick={() => setOpen({ ...open, [m.i]: !open[m.i] })} aria-expanded={!!open[m.i]}>{open[m.i] ? tx("閉じる", "Close") : tx("収益化・規約・注意", "Monetization, terms & cautions")}</button>
                <span className="sw-sm">{m.source} <Ext url={m.url}>{tx("開く", "Open")}</Ext><Badge v={m.verified} /></span>
              </div>
              {open[m.i] ? (
                <div className="sw-det">
                  <div><h4>{tx("ワイン発信では", "For wine content")}</h4><p>{m.fit_wine}</p></div>
                  <div><h4>{tx("歴史発信では", "For history content")}</h4><p>{m.fit_history}</p></div>
                  <div><h4>{tx("収益化", "Monetization")}</h4><ul>{(m.monetize || []).map((x, j) => <li key={j}>{x}</li>)}</ul></div>
                  <div><h4>{tx("AI生成の表示", "AI-generated labels")}</h4><p>{m.ai_policy}</p></div>
                  <div><h4>{tx("酒類", "Alcohol")}</h4><p>{m.alcohol}</p></div>
                  {m.risk ? <div className="sw-note warn"><b>{tx("始める前に　", "Before you start: ")}</b>{m.risk}</div> : null}
                </div>
              ) : null}
            </div>
          ))}
        </div>
      </>
    );
  }
  function Media() {
    const [t, setT] = useState("major");
    return (
      <div>
        <Head kick={tx("01 調べる", "01 RESEARCH")} title={tx("媒体", "Platforms")} lede={tx("誰に届くかは利用率で、まだ空いているかは伸びと発信者の少なさで見ます。収益化・AI生成の表示・酒類の制限は媒体ごとに違い、よく変わるので、始める前に公式ヘルプで確かめてください。", "Usage rates show who you'll reach; growth and a shortage of creators show where there's still room. Monetization, AI labeling and alcohol limits differ by platform and change often, so check the official help before you start.")} />
        <MediaMatrix />
        <Tabs value={t} onChange={setT} options={[["major", tx("主要媒体", "Major platforms"), (SW_DATA.media || []).length], ["emerging", tx("伸び始めの媒体", "Rising platforms"), (SW_DATA.emerging_media || []).length]]} />
        {t === "major" ? <MediaMajor /> : <MediaEmerging />}
      </div>
    );
  }

  // ---------- 01 調べる：参考アカウント ----------
  // 役割は [日本語の説明, 色, 英語の説明]
  const ROLES = {
    "手本": ["企画・見せ方・つかみの参考にする", "#1D4ED8", "For ideas, presentation and hooks"],
    "情報源": ["一次情報・公式素材の出どころ。素材の利用は許諾を取る", "#047857", "Where primary information and official material come from. Get permission to use material"],
    "ノウハウ": ["AI動画・SNS運用・自動化の具体的な手順を学ぶ", "#7C3AED", "Learn concrete steps for AI video, social media and automation"],
    "協業候補": ["将来の取材・タイアップの相手。PR表示と年齢制限が必要", "#9D174D", "Future interview or tie-up partners. Needs ad disclosure and age limits"],
  };
  const RED_FLAGS_EN = [
    "Income claims with no period, breakdown or conditions (\"8 figures a month\", \"¥X00 million in sales\", \"¥400k a month in 30 min a day\")",
    "Claims that anyone can repeat it: \"anyone\", \"zero skills\", \"guaranteed\"",
    "Posts with no substance that just funnel you via comments or LINE sign-up perks into courses or calls",
    "Student counts, total sales or \"No. 1\" claims with no evidence",
    "Pressure to decide fast: \"closing soon\", \"only a few spots left\"",
  ];
  const RED_FLAGS = [
    "期間・内訳・条件のない収入額（「月8桁」「年商◯億」「1日30分で月40万」）",
    "「誰でも」「スキルゼロで」「確実に」と、再現できると断定する",
    "投稿に中身がなく、コメントやLINE登録の特典から講座・面談へ誘導するだけ",
    "受講生数・売上総額・「No.1」を根拠なしに掲げる",
    "「終了間近」「残りわずか」で決断を急がせる",
  ];
  // ---------- 01 調べる：参考アカウントのベンチマーク分析 ----------
  // 中身は SW_DATA.benchmarks（data/sidework/benchmark.py がダイジェストの items から計算する）。
  // 投稿の中身は投稿者の主張で、確かめていない。ここは「何が伸びるか」の型を学ぶ場所。
  const nf = (v) => (typeof v === "number" ? v.toLocaleString() : v);
  const pct = (a, b) => (b ? Math.round(a / b * 1000) / 10 : 0);
  const BmBar = ({ v, max, color, label }) => (
    <span className="sw-bm-b"><span className="tr"><i style={{ width: `${max ? Math.max(1.5, v / max * 100) : 0}%`, background: color }} /></span><span>{label != null ? label : nf(v)}</span></span>
  );
  const FMT_EN = { "画像": "Single image", "カルーセル": "Carousel", "リール": "Reel", "動画": "Video", "その他": "Other" };
  function Bench({ b, go }) {
    const S = b.stats || {};
    const G = S.genres || [], H = S.hist || [], MO = S.months || [];
    const [full, setFull] = useState(false);
    const gN = Math.max(1, ...G.map((g) => g.n)), gM = Math.max(1, ...G.map((g) => g.med));
    const hN = Math.max(1, ...H.map((h) => h.n));
    const MOk = MO.filter((m) => m.days >= 7).length ? MO.filter((m) => m.days >= 7) : MO;
    const mN = Math.max(1, ...MOk.map((m) => m.n)), mM = Math.max(1, ...MOk.map((m) => m.med));
    const hl = b.health || { genres: [], n: 0 };
    const bad = (b.checks || []).filter((c) => !c.ok);
    const big = MO.filter((m) => m.days >= 7);
    const pm = big.length >= 2 ? [big[big.length - 2], big[big.length - 1]] : null;
    const rate = (m) => Math.round(m.n / m.days * 10) / 10;
    const mon = (k) => tx(`${Number(k.slice(5))}月`, MONTH_EN[Number(k.slice(5)) - 1].slice(0, 3));
    return (
      <div className="sw-bm">
        <div className="sw-card sw-sec">
          <div style={{ display: "flex", justifyContent: "space-between", gap: 12, alignItems: "flex-start", flexWrap: "wrap" }}>
            <div style={{ minWidth: 0 }}>
              <div style={{ display: "flex", gap: 8, alignItems: "baseline", flexWrap: "wrap" }}><a className="sw-acc-u" style={{ fontSize: 18 }} href={b.url} target="_blank" rel="noopener noreferrer">@{b.handle}</a><span className="sw-tag">{b.platform}</span></div>
              <div className="sw-sm">{b.tagline}</div>
            </div>
            <span className="sw-stamp">{tx(`取得 ${b.collected_at}・投稿 ${b.range[0]}〜${b.range[1]}`, `Collected ${b.collected_at} · posts ${b.range[0]} to ${b.range[1]}`)}</span>
          </div>
          <div className="sw-note ng" style={{ marginTop: 12, display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
            <span style={{ flex: "1 1 280px", minWidth: 0 }}><b>{tx("投稿の中身は確かめていません　", "Post contents are not verified: ")}</b>{tx(`投稿の中身（${hl.genres.join("・")}が${hl.n}件・${pct(hl.n, b.n)}%）は投稿者の主張で、事実として確かめていません。発信の題材に使うときは「事実確認の関門」を通します。ここは「何が伸びるか」の型を学ぶ場所です。`, `Post contents (${hl.n} posts, ${pct(hl.n, b.n)}%, are medicine and health) are the poster's claims and have not been fact-checked. Pass the fact-check gate before using any of it as a topic. This page is for learning what kind of post grows.`)}</span>
            {go ? <button className="sw-btn" onClick={() => go("gate")}>{tx("事実確認の関門へ", "Fact-check gate")}</button> : null}
          </div>
        </div>
        <div className="sw-g sw-g4">
          {[
            [nf(b.n), tx("件", ""), tx("取得した投稿", "Posts collected"), tx(`${b.range[0].slice(5).replace("-", "/")}〜${b.range[1].slice(5).replace("-", "/")}`, `${b.range[0]} to ${b.range[1]}`)],
            [nf(S.median), "", tx("いいねの中央値", "Median likes"), tx(`最多 ${nf(S.max)}`, `Max ${nf(S.max)}`)],
            [nf(S.over1000), tx("件", ""), tx("いいね1,000超", "Over 1,000 likes"), tx(`全体の${pct(S.over1000, b.n)}%`, `${pct(S.over1000, b.n)}% of posts`)],
            [nf((S.formats || [])[0] ? S.formats[0].n : 0), tx("件", ""), tx(`形式：${(S.formats || [])[0] ? S.formats[0].f : ""}`, `Format: ${(S.formats || [])[0] ? FMT_EN[S.formats[0].f] || S.formats[0].f : ""}`), (S.formats || []).slice(1).map((f) => tx(`${f.f} ${f.n}`, `${FMT_EN[f.f] || f.f} ${f.n}`)).join(tx("・", " · "))],
          ].map(([n, u, l, s], i) => (
            <div key={i} className="sw-card sw-kpi" style={{ cursor: "default" }}>
              <span className="sw-kpi-n">{n}<small>{u}</small></span>
              <span className="sw-kpi-l">{l}</span>
              <span className="sw-kpi-s">{s}</span>
            </div>
          ))}
        </div>
        <div className="sw-g sw-g-7-5">
          <div className="sw-card">
            <div className="sw-ch"><h2 className="sw-ct">{tx("ジャンル別の件数といいね中央値", "Posts and median likes by genre")}</h2></div>
            <div className="sw-bm-g h"><span>{tx("ジャンル", "Genre")}</span><span>{tx("件数", "Posts")}</span><span>{tx("いいね中央値", "Median likes")}</span></div>
            {G.map((g) => (
              <div key={g.g} className="sw-bm-g">
                <span className="sw-hb-l" title={g.g}>{g.g}</span>
                <BmBar v={g.n} max={gN} color="#93B4F0" />
                <BmBar v={g.med} max={gM} color={hl.genres.includes(g.g) ? "#B45309" : "var(--blue)"} />
              </div>
            ))}
            <p className="sw-sm" style={{ margin: "10px 0 0" }}>{tx(`橙は健康系（${hl.genres.join("・")}）。中央値は半分の投稿がそれ以下になる値で、一部の大当たりに引っぱられにくい。`, `Orange marks the health genres. The median is the value half the posts fall below, so a few big hits don't skew it.`)}</p>
          </div>
          <div className="sw-card">
            <div className="sw-ch"><h2 className="sw-ct">{tx("いいねの分布", "Distribution of likes")}</h2><span className="sw-sm">{tx(`1,000超は${S.over1000}件（約${Math.round(pct(S.over1000, b.n))}%）`, `${S.over1000} over 1,000 (about ${Math.round(pct(S.over1000, b.n))}%)`)}</span></div>
            {H.map((h) => (
              <div key={h.lab} className="sw-hb" style={{ gridTemplateColumns: "minmax(0,104px) minmax(0,1fr) 44px" }}>
                <span className="sw-hb-l" style={{ fontVariantNumeric: "tabular-nums" }}>{h.lab}</span>
                <span className="sw-hb-t"><i style={{ width: `${Math.max(1, h.n / hN * 100)}%`, background: h.lo >= 1000 ? "var(--blue-dd)" : "#93B4F0" }} /></span>
                <span className="sw-hb-v" style={{ textAlign: "right" }}>{h.n}</span>
              </div>
            ))}
            <p className="sw-sm" style={{ margin: "10px 0 0" }}>{tx("少数の投稿が反応を集め、大半は数十いいね以下。", "A few posts take most of the response; most get a few dozen likes or fewer.")}</p>
          </div>
        </div>
        <div className="sw-g sw-g-7-5">
          <div className="sw-card">
            <div className="sw-ch"><h2 className="sw-ct">{tx("月別の投稿数といいね中央値", "Posts and median likes by month")}</h2></div>
            <div className="sw-bm-m h"><span>{tx("月（取得日数）", "Month (days)")}</span><span>{tx("投稿数（1日あたり）", "Posts (per day)")}</span><span>{tx("いいね中央値", "Median likes")}</span><span>{tx("1,000超", ">1,000")}</span></div>
            {MO.map((m) => (
              <div key={m.m} className="sw-bm-m">
                <span><b>{mon(m.m)}</b><span className="sw-sm">{tx(`（${m.days}日）`, ` (${m.days}d)`)}</span></span>
                <BmBar v={Math.min(m.n, mN)} max={mN} color={m.days >= 7 ? "#93B4F0" : "#CBD5E1"} label={`${m.n}（${rate(m)}）`} />
                <BmBar v={Math.min(m.med, mM)} max={mM} color={m.days >= 7 ? "var(--blue)" : "#CBD5E1"} label={nf(m.med)} />
                <span className="sw-sm" style={{ fontVariantNumeric: "tabular-nums" }}><span className="sw-bm-ml">{tx("いいね1,000超 ", "Over 1,000: ")}</span>{tx(`${m.over1000}件`, m.over1000)}</span>
              </div>
            ))}
            {MO.some((m) => m.days < 7) ? <p className="sw-sm" style={{ margin: "6px 0 0" }}>{tx("灰色は取得日数が7日未満の月（件数が少なく参考程度）。棒の長さは7日以上の月どうしで比べています。", "Grey marks months with fewer than 7 days collected (too few posts to compare). Bar lengths compare only months with 7+ days.")}</p> : null}
            {pm && rate(pm[1]) > rate(pm[0]) && pm[1].med < pm[0].med ? <div className="sw-note info" style={{ marginTop: 10, padding: "8px 12px" }}><b>{tx("量産の逓減　", "Diminishing returns: ")}</b>{tx(`${mon(pm[0].m)} ${pm[0].n}件・中央値${pm[0].med} → ${mon(pm[1].m)} ${pm[1].n}件・中央値${pm[1].med}。1日あたりの投稿を${rate(pm[0])}件から${rate(pm[1])}件に増やしても、1件あたりの反応は下がった。`, `${mon(pm[0].m)} ${pm[0].n} posts, median ${pm[0].med} → ${mon(pm[1].m)} ${pm[1].n} posts, median ${pm[1].med}. Posting went from ${rate(pm[0])} to ${rate(pm[1])} a day, yet each post drew less.`)}</div> : null}
          </div>
          <div className="sw-card">
            <div className="sw-ch"><h2 className="sw-ct">{tx(`伸びた投稿 上位${(b.top || []).length}件`, `Top ${(b.top || []).length} posts`)}</h2></div>
            {(b.top || []).map((t, i) => (
              <div key={t.url} className="sw-bm-top">
                <span className="sw-todo-n" style={{ width: 22, height: 22, fontSize: 11 }}>{i + 1}</span>
                <span style={{ minWidth: 0 }}><Ext url={t.url}>{t.title}</Ext><span className="sw-sm" style={{ display: "block" }}>{t.genre}・{tx(t.format, FMT_EN[t.format] || t.format)}・{t.date}</span></span>
                <b style={{ fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" }}>{nf(t.likes)}</b>
              </div>
            ))}
          </div>
        </div>
        <div className="sw-card sw-sec">
          <div className="sw-ch"><h2 className="sw-ct">{tx("横断の示唆（ダイジェストのまとめ）", "Cross-cutting takeaways (from the digest)")}</h2><button className="sw-btn" onClick={() => setFull(!full)} aria-expanded={full}>{full ? tx("短く表示", "Show less") : tx("全文を表示", "Show full text")}</button></div>
          {(b.synthesis || []).map(([t, d]) => { const first = (String(d).match(/^[^。]*。/) || [d])[0]; return (
            <div key={t} className="sw-rule"><b>{t}</b><div className="sw-sm" style={{ color: "var(--ink2)" }}>{full ? d : first}</div></div>
          ); })}
          <p className="sw-sm" style={{ margin: "8px 0 0" }}>
            {tx(`まとめの文章はダイジェストの読み取りのままで、投稿の中身と同じく確かめていません。図と数は items から計算した値です（まとめに出てくる数と照合：${(b.checks || []).length - bad.length}/${(b.checks || []).length} 一致）。`, `The takeaway text is as written in the digest and, like the posts, unverified. Charts and figures are computed from the items (checked against figures in the takeaways: ${(b.checks || []).length - bad.length}/${(b.checks || []).length} match).`)}
            {bad.map((c) => <span key={c.label} style={{ display: "block" }}>{tx(`食い違い：${c.label}はまとめでは ${c.claimed}、items から計算すると ${c.computed}（画面は ${c.computed}${/中央値/.test(c.label) ? "。偶数件の中央値は真ん中の2件の平均で計算" : ""}）。`, `Mismatch: ${c.label} is ${c.claimed} in the takeaways and ${c.computed} computed from items (the page shows ${c.computed}${/中央値/.test(c.label) ? "; an even count's median is the mean of the middle two" : ""}).`)}</span>)}
          </p>
        </div>
      </div>
    );
  }
  function Accounts({ go }) {
    const A = SW_DATA.accounts || {};
    const rows = A.list || [];
    const BM = SW_DATA.benchmarks || [];
    const nb = rows.filter((r) => r.via).length;
    const [tab, setTab] = useState("list");
    const [bi, setBi] = useState(0);
    const [role, setRole] = useState("all");
    const [theme, setTheme] = useState("all");
    const themes = Array.from(new Set(rows.map((r) => r.theme)));
    const list = rows.filter((r) => (role === "all" || r.role === role) && (theme === "all" || r.theme === theme)).sort((a, b) => b.score - a.score);
    return (
      <div>
        <Head kick={tx("01 調べる", "01 RESEARCH")} title={tx("参考アカウント", "Reference accounts")} lede={tx(`フォロー中の${A.total || ""}件の候補を、このハブの計画との相性で5段階に採点し、3以上の${rows.length - nb}件を載せています${nb ? `（ほかに、投稿を集計してベンチマークで分析した${nb}件）` : ""}。プロフィールと投稿の読み取りによる推定で、実績や数字が本当かどうかは確かめていません。`, `${A.total || ""} followed accounts were scored 1–5 for fit with this hub's plan, and the ${rows.length - nb} scoring 3 or more are listed${nb ? ` (plus ${nb} analysed from their posts as benchmarks)` : ""}. Scores are estimates from profiles and posts; claimed results and numbers have not been verified.`)} />
        {BM.length ? <Tabs value={tab} onChange={setTab} options={[["list", tx("一覧", "List"), rows.length], ["bench", tx("ベンチマーク分析", "Benchmark analysis"), BM.length]]} /> : null}
        {tab === "bench" && BM.length ? (
          <>
            {BM.length > 1 ? <div className="sw-tbar"><Seg value={String(bi)} onChange={(v) => setBi(Number(v))} options={BM.map((b, i) => [String(i), "@" + b.handle])} /></div> : null}
            <Bench b={BM[Math.min(bi, BM.length - 1)]} go={go} />
          </>
        ) : <>
        <div className="sw-g sw-g4">
          {Object.entries(ROLES).map(([k, [d, c, de]]) => (
            <button key={k} onClick={() => setRole(role === k ? "all" : k)} aria-pressed={role === k} className="sw-card sw-kpi" style={{ boxShadow: role === k ? `0 0 0 2px ${c}` : undefined }}>
              <span style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", width: "100%" }}><b style={{ color: c }}>{lbl(k)}</b><span className="sw-kpi-n" style={{ fontSize: 22 }}>{rows.filter((r) => r.role === k).length}</span></span>
              <span className="sw-sm">{tx(d, de)}</span>
            </button>
          ))}
        </div>
        <div className="sw-tbar">
          <Seg value={theme} onChange={setTheme} options={[["all", tx("すべてのテーマ", "All themes")], ...themes.map((t) => [t, lbl(t)])]} />
          {role !== "all" ? <button className="sw-btn" onClick={() => setRole("all")}>{tx("役割の絞り込みを外す", "Clear role filter")}</button> : null}
          <span className="sw-sm" style={{ marginLeft: "auto" }}>{tx(`${list.length}件`, `${list.length} accounts`)}</span>
        </div>
        <div className="sw-g sw-g3">
          {list.map((r) => {
            const c = (ROLES[r.role] || [])[1] || "#566479";
            return (
              <div key={r.u} className="sw-acc" style={{ "--c": c }}>
                <div className="sw-acc-h">
                  <a className="sw-acc-u" href={`https://www.instagram.com/${r.u}/`} target="_blank" rel="noopener noreferrer">@{r.u}</a>
                  <span className="sw-score" title={tx(`相性 ${r.score} / 5`, `Fit ${r.score} / 5`)} aria-label={tx(`相性 ${r.score} / 5`, `Fit ${r.score} / 5`)}>{[1, 2, 3, 4, 5].map((k) => <i key={k} className={k <= r.score ? "on" : ""} />)}</span>
                </div>
                <div className="sw-sm" style={{ color: "var(--ink)" }}>{r.name}</div>
                <div className="sw-sm">{r.reason}</div>
                {r.via ? <button type="button" className="sw-mu-go" style={{ alignSelf: "flex-start" }} onClick={() => { const k = BM.findIndex((x) => x.handle === r.u); setBi(Math.max(0, k)); setTab("bench"); }} title={r.via}>{tx("ベンチマーク分析を見る →", "See benchmark analysis →")}</button> : null}
                <div className="sw-sm" style={{ marginTop: "auto", display: "flex", gap: 8, flexWrap: "wrap" }}><span className="sw-role">{lbl(r.role)}</span><span>{lbl(r.theme)}</span><span style={{ marginLeft: "auto" }}>{r.followers}</span></div>
              </div>
            );
          })}
        </div>
        <div className="sw-g sw-g2">
          <div className="sw-card">
            <div className="sw-ch"><h2 className="sw-ct">{tx("距離を置くべき発信の見分け方", "How to spot accounts to keep at a distance")}</h2></div>
            <p className="sw-sm" style={{ margin: "0 0 6px" }}>{tx("フォロー中にも、次の特徴を持つ副業系の発信が数十件ありました（アカウント名は載せません）。", "Dozens of the followed side-hustle accounts showed these signs (names not listed).")}</p>
            {tx(RED_FLAGS, RED_FLAGS_EN).map((t, i) => <div key={i} className="sw-fact" style={{ cursor: "default" }}><span style={{ color: "var(--ng)", fontWeight: 800 }}>×</span><span>{t}</span></div>)}
          </div>
          {A.gaps ? <div className="sw-card"><div className="sw-ch"><h2 className="sw-ct">{tx("フォロー先に足りないもの", "What the followed accounts lack")}</h2></div><p style={{ margin: 0, fontSize: 13.5 }}>{A.gaps}</p></div> : null}
        </div>
        </>}
      </div>
    );
  }

  // ---------- 02 企画する ----------
  // ワインと歴史の企画を1つの一覧にまとめる。事実のチェックの鍵（kind/id/番号）は従来どおり。
  const KIND_INFO = { wine: ["ワイン", "#9D174D", "var(--wine)", "var(--wine-soft)"], history: ["歴史", "#0E7490", "var(--hist)", "var(--hist-soft)"] };
  const EPS = [];
  ["wine", "history"].forEach((kind) => ((SW_DATA[kind] || {}).episodes || []).forEach((e) => EPS.push({ ...e, kind })));
  const FORMATS = SW_DATA.formats || [];
  const FMT = Object.fromEntries(FORMATS.map((f) => [f.id, f]));
  const CASE_BY_NAME = Object.fromEntries((SW_DATA.global_cases || []).map((c) => [c.name, c]));
  const SCORES = SW_DATA.scores || {};
  const SERIES = SW_DATA.series || [];
  const PLAN = SW_DATA.plan || null;
  const LYR = ({ k, n }) => n ? <span className={"sw-lyr " + k} title={k === "l" ? tx(`ライト層への向き度 ${n} / 5`, `Fit for casual viewers ${n} / 5`) : tx(`コア層への向き度 ${n} / 5`, `Fit for core fans ${n} / 5`)}>{k === "l" ? tx("ライト", "Casual") : tx("コア", "Core")} {"★".repeat(n)}</span> : null;
  const AUD_OK = (e, lay) => { const a = e.aud; if (!a) return false; return lay === "l" ? a.l_fit >= 4 : lay === "c" ? a.c_fit >= 4 : lay === "lc" ? a.l_fit >= 4 && a.c_fit >= 4 : true; };
  const EP_PLAN = (() => { const m = {}; if (!PLAN) return m; (PLAN.arcs || []).forEach((a) => a.eps.forEach((id, i) => { m[id] = { arc: a, i: i + 1, n: a.eps.length }; })); (PLAN.weeks || []).forEach((w) => ["wine", "history"].forEach((k) => { if (w[k] && m[w[k].ep]) { m[w[k].ep].week = w.n; m[w[k].ep].start = w.start; } })); return m; })();
  const ST_TYPE = { "決断": "決断の瞬間", "瞬間": "出来事の瞬間", "解説": "解説型" };
  const Stars = ({ n }) => n ? <span className="sw-stars" title={tx(`その時度 ${n} / 5`, `"Moment" score ${n} / 5`)} aria-label={tx(`その時度 ${n} / 5`, `"Moment" score ${n} / 5`)}>{"★".repeat(n)}<span style={{ color: "#CBD5E1" }}>{"★".repeat(5 - n)}</span></span> : null;
  const stFit = (e) => (e.st && e.st.fit) || 0;
  const MD = (d) => { const m = /^-?\d+-(\d{2})-(\d{2})$/.exec(String(d || "")); return m ? [Number(m[1]), Number(m[2])] : null; };
  const SER = Object.fromEntries(SERIES.map((x) => [x.id, x]));
  const NETA = SW_DATA.neta || [];
  const NETA_KEY = "sw:neta:v1";
  const TIER_INFO = { S: ["公的・学術", "#047857"], A: ["事典・専門機関", "#1D4ED8"], B: ["報道・業界誌", "#0EA5E9"], C: ["Wikipedia・辞書", "#566479"], D: ["個人・まとめ・不明", "#92400E"] };
  const TIER_EN = { S: "Official & academic", A: "Encyclopedias & expert bodies", B: "News & trade press", C: "Wikipedia & dictionaries", D: "Personal, aggregator or unknown" };
  const tierName = (t) => tx(TIER_INFO[t][0], TIER_EN[t]);
  const VCLS = { "一致": "ok", "一部一致": "part", "不一致": "ng", "原文なし": "ng", "開けない": "part" };
  const VLAB = { "一致": "原文で一致", "一部一致": "原文で一部のみ一致", "不一致": "原文と食い違い", "原文なし": "原文に記述なし", "開けない": "原文を開けず" };
  const VLAB_EN = { "一致": "Matches original", "一部一致": "Partly matches original", "不一致": "Conflicts with original", "原文なし": "Not in original", "開けない": "Couldn't open original" };
  const VTag = ({ v }) => v && v.verdict ? <span className={"sw-vtag " + (VCLS[v.verdict] || "part")} title={[v.note, v.date ? tx(`確認日 ${v.date}`, `Checked ${v.date}`) : ""].filter(Boolean).join("　")}>{(UI_EN ? VLAB_EN : VLAB)[v.verdict] || v.verdict}{v.date ? tx(`（${v.date.slice(5).replace("-", "/")}）`, ` (${v.date.slice(5).replace("-", "/")})`) : ""}</span> : null;
  const TierTag = ({ t }) => t ? <span className="sw-tier-s" style={{ background: TIER_INFO[t][1] }} title={tx(`出典の段階 ${t}：${TIER_INFO[t][0]}`, `Source tier ${t}: ${TIER_EN[t]}`)}>{t}</span> : null;
  const sabShare = (e) => { const fs = e.facts || []; return fs.length ? Math.round(fs.filter((f) => "SAB".includes(f.tier || "D")).length / fs.length * 100) : 0; };
  const SRC_BY_NAME = { wine: Object.fromEntries(((SW_DATA.wine || {}).sources || []).map((x) => [x.name, x])), history: Object.fromEntries(((SW_DATA.history || {}).sources || []).map((x) => [x.name, x])) };
  const epArea = (e) => e.kind === "wine" ? "ワイン" : (e.area || "世界");
  const epYear = (e) => typeof e.year === "number" ? e.year : (e.kind === "history" && /^-?\d+$/.test(String(e.era || "")) ? Number(e.era) : null);
  const yearLabel = (y) => y == null ? "—" : y < 0 ? tx(`前${-y}`, `${-y} BC`) : String(y);
  const hashJ = (s, k) => { let h = 2166136261; for (const ch of s + k) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); } return ((h >>> 0) % 1000) / 1000 - 0.5; };
  const QUADS = [
    ["now", "今すぐ作る", "話題性が高く、根拠も固い", "#047857"],
    ["check", "裏取りしてから", "話題性は高いが、根拠が揺れやすい", "#92400E"],
    ["base", "シリーズの土台", "地味だが根拠が固く、積み上げに向く", "#1D4ED8"],
    ["later", "後回し", "話題性も根拠も弱め", "#566479"],
  ];
  const QUADS_EN = [
    ["now", "Make now", "High interest and solid evidence", "#047857"],
    ["check", "Verify first", "High interest, but the evidence is shaky", "#92400E"],
    ["base", "Series backbone", "Low-key but well sourced; good for building up", "#1D4ED8"],
    ["later", "Later", "Weaker on both interest and evidence", "#566479"],
  ];
  const quads = () => (UI_EN ? QUADS_EN : QUADS);
  const quadOf = (s) => !s ? null : s.appeal >= 5.5 ? (s.evidence >= 5.5 ? "now" : "check") : (s.evidence >= 5.5 ? "base" : "later");

  function EpChip({ e, onOpen }) {
    const [, c] = KIND_INFO[e.kind];
    return <button className="sw-epchip" style={{ "--c": c }} onClick={() => onOpen(e)} title={e.title}>{splitTitle(e.title)[0]}</button>;
  }

  function Matrix({ list, onOpen, compact }) {
    const [tipEl, onTip, offTip] = useTip();
    const pts = list.filter((e) => SCORES[e.id]);
    if (!pts.length) return <p className="sw-sm">{tx("採点データがまだありません。", "No scores yet.")}</p>;
    const W = 640, H = compact ? 300 : 420, L = 44, R = 14, T = 14, B = 40;
    const sx = (v) => L + (v - 0.5) / 10 * (W - L - R), sy = (v) => H - B - (v - 0.5) / 10 * (H - T - B);
    const mx = sx(5.5), my = sy(5.5);
    return (
      <div onMouseLeave={offTip}>
        <svg viewBox={`0 0 ${W} ${H}`} width="100%" role="img" aria-label={tx("企画の4象限（横：根拠の固さ、縦：話題性）", "Episode quadrants (x: evidence, y: interest)")} style={{ display: "block" }}>
          <rect x={mx} y={T} width={W - R - mx} height={my - T} fill="#ECFDF5" />
          <rect x={L} y={T} width={mx - L} height={my - T} fill="#FFFBEB" />
          <rect x={mx} y={my} width={W - R - mx} height={H - B - my} fill="#EFF6FF" />
          <rect x={L} y={my} width={mx - L} height={H - B - my} fill="#F8FAFC" />
          <line x1={mx} x2={mx} y1={T} y2={H - B} stroke="#CBD5E1" strokeDasharray="4 4" />
          <line x1={L} x2={W - R} y1={my} y2={my} stroke="#CBD5E1" strokeDasharray="4 4" />
          {[["now", W - R - 8, T + 18, "end"], ["check", L + 8, T + 18, "start"], ["base", W - R - 8, H - B - 10, "end"], ["later", L + 8, H - B - 10, "start"]].map(([q, x, y, a]) => {
            const Q = quads().find((z) => z[0] === q);
            return <text key={q} x={x} y={y} textAnchor={a} fontSize={compact ? 12 : 13} fontWeight="800" fill={Q[3]} fontFamily="Inter, sans-serif">{Q[1]}</text>;
          })}
          <text x={(L + W - R) / 2} y={H - 8} textAnchor="middle" fontSize="11.5" fill="#5A6880" fontFamily="Inter, sans-serif">{tx("根拠の固さ →（一次資料で裏が取りやすい）", "Evidence → (easier to back with primary sources)")}</text>
          <text x={14} y={(T + H - B) / 2} textAnchor="middle" fontSize="11.5" fill="#5A6880" fontFamily="Inter, sans-serif" transform={`rotate(-90 14 ${(T + H - B) / 2})`}>{tx("話題性 →", "Interest →")}</text>
          {pts.map((e) => {
            const s = SCORES[e.id];
            const x = sx(Math.max(1, Math.min(10, s.evidence + hashJ(e.id, "x") * 0.7))), y = sy(Math.max(1, Math.min(10, s.appeal + hashJ(e.id, "y") * 0.7)));
            return (
              <circle key={e.id} cx={x} cy={y} r={compact ? 5.5 : 7} fill={KIND_INFO[e.kind][1]} fillOpacity=".85" stroke="#fff" strokeWidth="2" style={{ cursor: "pointer" }}
                onMouseMove={(ev) => onTip(ev, tx(`${splitTitle(e.title)[0]}（話題性 ${s.appeal}・根拠 ${s.evidence}）`, `${splitTitle(e.title)[0]} (interest ${s.appeal} · evidence ${s.evidence})`))} onClick={() => onOpen(e)} />
            );
          })}
        </svg>
        <div className="sw-legend" style={{ marginTop: 4 }}>
          <span><span style={{ color: KIND_INFO.wine[1] }}>●</span> {tx("ワイン", "Wine")}</span><span><span style={{ color: KIND_INFO.history[1] }}>●</span> {tx("歴史", "History")}</span>
        </div>
        {tipEl}
      </div>
    );
  }

  function Timeline({ list, onOpen }) {
    const [tipEl, onTip, offTip] = useTip();
    const BANDS = [[-300, 500, "古代"], [500, 1500, "中世"], [1500, 1800, "近世"], [1800, 1945, "近代"], [1945, 2030, "現代"]];
    const LANES = ["ワイン", "世界", "日本", "東アジア"];
    const W = 900, L = 70, R = 10, T = 26, LH = 54, H = T + LH * LANES.length + 8;
    const bw = (W - L - R) / BANDS.length;
    const xOf = (y) => { const i = BANDS.findIndex(([a, b]) => y >= a && y < b); const k = i < 0 ? (y < BANDS[0][0] ? 0 : BANDS.length - 1) : i; const [a, b] = BANDS[k]; return L + k * bw + Math.max(0, Math.min(1, (y - a) / (b - a))) * bw; };
    const pts = list.map((e) => ({ e, y: epYear(e), lane: LANES.indexOf(epArea(e)) })).filter((p) => p.y != null && p.lane >= 0);
    const noYear = list.filter((e) => epYear(e) == null);
    return (
      <div onMouseLeave={offTip}>
        <div style={{ overflowX: "auto" }}>
          <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ minWidth: 560, display: "block" }} role="img" aria-label={tx("企画の年表", "Episode timeline")}>
            {BANDS.map(([a, b, n], i) => (
              <g key={n}>
                <rect x={L + i * bw} y={T - 22} width={bw} height={H - T + 22} fill={i % 2 ? "#F7F9FD" : "#fff"} />
                <text x={L + i * bw + bw / 2} y={T - 8} textAnchor="middle" fontSize="12" fontWeight="800" fill="#5A6880" fontFamily="Inter, sans-serif">{lbl(n)}<tspan fontWeight="400" fill="#566479">{tx("（", " (")}{yearLabel(a)}{tx("〜", "–")}{i === BANDS.length - 1 ? "" : yearLabel(b)}{tx("）", ")")}</tspan></text>
              </g>
            ))}
            {LANES.map((ln, i) => (
              <g key={ln}>
                <line x1={L} x2={W - R} y1={T + LH * i + LH / 2} y2={T + LH * i + LH / 2} stroke="#E2E8F1" />
                <text x={8} y={T + LH * i + LH / 2 + 4} fontSize="12" fontWeight="700" fill="#22324D" fontFamily="Inter, sans-serif">{lbl(ln)}</text>
              </g>
            ))}
            {pts.map(({ e, y, lane }) => (
              <circle key={e.id} cx={xOf(y)} cy={T + LH * lane + LH / 2 + hashJ(e.id, "t") * 26} r="6" fill={KIND_INFO[e.kind][1]} fillOpacity=".85" stroke="#fff" strokeWidth="2" style={{ cursor: "pointer" }}
                onMouseMove={(ev) => onTip(ev, `${yearLabel(y)}${tx("　", "  ")}${splitTitle(e.title)[0]}`)} onClick={() => onOpen(e)} />
            ))}
          </svg>
        </div>
        <p className="sw-sm" style={{ margin: "8px 0 0" }}>{tx("時代ごとに同じ幅で並べています（年の間隔は時代によって違います）。", "Each era gets the same width (so the year scale differs by era).")}{noYear.length ? tx(`年が定まらない${noYear.length}本は省いています。`, ` ${noYear.length} episodes without a definite year are left out.`) : ""}</p>
        {tipEl}
      </div>
    );
  }

  function FormatBoard({ list, onOpen }) {
    return (
      <div className="sw-g sw-g2">
        {FORMATS.map((f) => {
          const eps = list.filter((e) => (e.formats || []).includes(f.id));
          return (
            <div key={f.id} className="sw-card sw-mcard">
              <div style={{ display: "flex", justifyContent: "space-between", gap: 10, alignItems: "baseline" }}>
                <h3 className="sw-ct" style={{ fontSize: 15.5 }}><span className="sw-fmt-id">{f.id}</span>{lbl(f.name)}</h3>
                <span className="sw-sm" style={{ flexShrink: 0 }}>{tx(`${eps.length}本`, `${eps.length} episodes`)}</span>
              </div>
              <div className="sw-chips"><span className="sw-chip">{f.length}</span><span className="sw-chip">{f.media}</span></div>
              <p style={{ margin: 0, fontSize: 13, color: "var(--ink2)" }}>{f.desc}</p>
              <div className="sw-note warn" style={{ padding: "8px 12px" }}><b>{tx("AIで作るときは　", "When making it with AI: ")}</b>{f.ai}</div>
              <div>
                <div className="sw-sm" style={{ fontWeight: 800, color: "var(--ink2)", marginBottom: 4 }}>{tx("海外・国内の手本", "Models abroad and in Japan")}</div>
                {(f.cases || []).map((n) => { const c = CASE_BY_NAME[n]; return c ? (
                  <div key={n} className="sw-casemini"><b>{c.name}</b><span className="sw-sm">{c.lesson}</span><span className="sw-sm">{c.source} <Ext url={c.url}>{tx("開く", "Open")}</Ext><Badge v={c.verified} /></span></div>
                ) : null; })}
              </div>
              {eps.length ? <div className="sw-chips">{eps.map((e) => <EpChip key={e.kind + e.id} e={e} onOpen={onOpen} />)}</div> : null}
            </div>
          );
        })}
      </div>
    );
  }

  // 記念日カレンダー：グレゴリオ暦の日付が分かる「その時」を月ごとに並べる（SNS で記念日に合わせて出すため）
  function StCalendar({ list, onOpen, months }) {
    const now = new Date(), cm = now.getMonth() + 1, cd = now.getDate();
    const rows = list.filter((e) => e.st && MD(e.st.date_greg)).map((e) => [e, ...MD(e.st.date_greg)]);
    const ms = months || [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
    return (
      <>
        <p className="sw-sm" style={{ margin: "0 0 10px" }}>{tx(`グレゴリオ暦の年月日が事実で分かる「その時」${rows.length}本を、月日の順に並べました。旧暦・ユリウス暦の日付しか分からないものは載せていません。記念日に合わせて出すと、その日に検索・話題になりやすくなります。`, `${rows.length} "moments" with a known Gregorian date, in calendar order. Ones known only by lunisolar or Julian dates are left out. Posting on the anniversary helps them get searched and talked about that day.`)}</p>
        <div className="sw-cal">
          {ms.map((m) => { const rs = rows.filter(([, mm]) => mm === m).sort((a, b) => a[2] - b[2]); return (
            <div key={m} className={"sw-cal-m" + (m === cm ? " now" : "")}>
              <div className="sw-cal-h"><span>{tx(`${m}月${m === cm ? "（今月）" : ""}`, `${MONTH_EN[m - 1]}${m === cm ? " (this month)" : ""}`)}</span><span className="sw-sm">{tx(`${rs.length}本`, `${rs.length} episodes`)}</span></div>
              {rs.map(([e, , d]) => (
                <button key={e.kind + e.id} className={"sw-cal-r" + (m === cm && d === cd ? " today" : "")} onClick={() => onOpen(e)}>
                  <span className="sw-cal-d">{tx(`${d}日`, `${d}`)}</span>
                  <span style={{ minWidth: 0 }}><b style={{ fontSize: 14 }}>{splitTitle(e.title)[0]}</b><span className="sw-sm" style={{ display: "block" }}>{/^\d/.test(e.st.headline) ? "" : tx(`${String(e.st.date_greg).slice(0, 4).replace(/^0+/, "")}年・`, `${String(e.st.date_greg).slice(0, 4).replace(/^0+/, "")} · `)}{e.st.headline}</span></span>
                </button>
              ))}
              {!rs.length ? <div className="sw-sm" style={{ padding: "8px 14px" }}>{tx("この月の「その時」はまだありません。", "No \"moments\" in this month yet.")}</div> : null}
            </div>
          ); })}
        </div>
      </>
    );
  }

  // 企画帳の一覧で、シリーズごとに開閉できる束
  function EpGroup({ g, es, item, hasCur }) {
    const sig = useContext(FoldSig);
    const id = "grp:" + g.id;
    const [open, setOpen] = useState(() => hasCur || recalled(id, false));
    useEffect(() => { if (sig && sig.n) { setOpen(sig.open); remember(id, sig.open); } }, [sig && sig.n]);
    const now = es.filter((e) => quadOf(SCORES[e.id]) === "now").length;
    const gk = String(g.id)[0] === "W" ? "var(--wine)" : String(g.id)[0] === "H" ? "var(--hist)" : "var(--line)";
    return (
      <div className={"sw-grpl" + (open ? " open" : "")}>
        <button type="button" className="sw-grpl-h" style={{ "--gk": gk }} onClick={() => { setOpen(!open); remember(id, !open); }} aria-expanded={open} title={g.desc || ""}>
          <span className="sw-fold-c" aria-hidden="true" />
          <span className="sw-grpl-t">{lbl(g.name)}</span>
          <span className="sw-grpl-m">{tx(`${es.length}本${now ? `・今すぐ作る ${now}` : ""}`, `${es.length} episodes${now ? ` · make now ${now}` : ""}`)}</span>
        </button>
        {open ? es.map(item) : null}
      </div>
    );
  }

  function Plans({ checked, toggle, initial }) {
    const [view, setView] = useState("list");
    const [kind, setKind] = useState("all");
    const [area, setArea] = useState("all");
    const [fmt, setFmt] = useState("all");
    const [sort, setSort] = useState("series");
    const [ser, setSer] = useState("all");
    const [stt, setStt] = useState("all");
    const [lay, setLay] = useState("all");
    const [sel, setSel] = useState(initial || null);
    const [gsig, setGAll] = useFoldSig();
    const wide = typeof window !== "undefined" && window.matchMedia && window.matchMedia("(min-width: 901px)").matches;
    const SORTS = { id: null, series: null, fit: (a, b) => (stFit(b) - stFit(a)) || (((SCORES[b.id] || {}).appeal || 0) - ((SCORES[a.id] || {}).appeal || 0)), quality: (a, b) => sabShare(b) - sabShare(a), appeal: (a, b) => ((SCORES[b.id] || {}).appeal || 0) - ((SCORES[a.id] || {}).appeal || 0), year: (a, b) => (epYear(a) ?? 9999) - (epYear(b) ?? 9999) };
    const list0 = EPS.filter((e) => (kind === "all" || e.kind === kind) && (area === "all" || epArea(e) === area) && (fmt === "all" || (e.formats || []).includes(fmt)) && (ser === "all" || e.series === ser) && (stt === "all" || (e.st && e.st.type === stt)) && (lay === "all" || AUD_OK(e, lay)));
    const list = SORTS[sort] ? list0.slice().sort(SORTS[sort]) : list0;
    const grouped = sort === "series";
    const byYear = (a, b) => (epYear(a) ?? 9999) - (epYear(b) ?? 9999);
    const groups = grouped ? [...SERIES.map((x) => [x, list.filter((e) => e.series === x.id).sort(byYear)]), [{ id: "etc", name: "その他", desc: "" }, list.filter((e) => !SER[e.series])]].filter(([, es]) => es.length) : [];
    const order = grouped ? groups.flatMap(([, es]) => es) : list;
    const cur = (sel && EPS.find((e) => e.kind + e.id === sel)) || (wide && view === "list" ? order[0] : null);
    const okCount = (e) => (e.facts || []).filter((f, j) => f.verified || checked[`${e.kind}/${e.id}/${j}`]).length;
    const open = (e) => { setView("list"); setSel(e.kind + e.id); if (!wide) { try { window.scrollTo({ top: 0 }); } catch (err) {} } };
    const areas = ["ワイン", "世界", "日本", "東アジア"].filter((a) => EPS.some((e) => epArea(e) === a));
    const qCount = (q) => list.filter((e) => quadOf(SCORES[e.id]) === q).length;
    const item = (e) => {
      const [t] = splitTitle(e.title), ok = okCount(e), all = (e.facts || []).length, q = quadOf(SCORES[e.id]);
      const [, c, kv, ks] = KIND_INFO[e.kind];
      return (
        <button key={e.kind + e.id} className={"sw-ep" + (cur && cur.kind + cur.id === e.kind + e.id ? " on" : "")} style={{ "--k": kv, "--k-soft": ks }} onClick={() => open(e)}>
          <span className="sw-ep-y" style={{ color: c }}>{yearLabel(epYear(e))}</span>
          <span style={{ minWidth: 0 }}>
            <span className="sw-ep-t">{t}</span>
            {e.st && e.st.headline ? <span className="sw-ep-h">{e.st.headline}</span> : null}
            <span className="sw-ep-p"><Stars n={stFit(e)} />{stFit(e) ? tx("　", "  ") : ""}{UI_EN
              ? `${e.aud ? `Casual ${e.aud.l_fit} · core ${e.aud.c_fit} · ` : ""}${grouped ? "" : `${lbl(epArea(e))} · `}facts ${ok}/${all} · sources ${sabShare(e)}%${q ? ` · ${QUADS_EN.find((z) => z[0] === q)[1]}` : ""}`
              : `${e.aud ? `ライト${e.aud.l_fit}・コア${e.aud.c_fit}・` : ""}${grouped ? "" : `${epArea(e)}・`}事実 ${ok}/${all}・出典 ${sabShare(e)}%${q ? `・${QUADS.find((z) => z[0] === q)[1]}` : ""}`}</span>
          </span>
        </button>
      );
    };
    return (
      <div>
        <Head kick={tx("02 企画する", "02 PLAN")} title={tx("企画帳", "Episode plans")} lede={tx(`ワインと歴史の企画${EPS.length}本。つかみ・事実・台本の骨組み・タイトル案・素材案に加え、海外の発信者の型と、その手本から得た学びを付けています。事実はまだ検索の要約でしか確かめていません。出典の原文と照らし合わせ、合っていたらチェックを付けてください。チェックした事実だけが台本に入ります。`, `${EPS.length} episode plans on wine and history, each with a hook, facts, a script outline, title ideas and visual ideas, plus formats from overseas creators and lessons from those models. Facts have only been checked against search summaries so far. Compare them with the original sources and tick the ones that match; only ticked facts go into scripts.`)} />
        <Tabs value={view} onChange={(v) => { setView(v); if (v !== "list") setSel(null); }} options={[["list", tx("一覧と詳細", "List & details"), list.length], ["cal", tx("記念日カレンダー", "Anniversary calendar"), EPS.filter((e) => e.st && MD(e.st.date_greg)).length], ["matrix", tx("4象限", "Quadrants"), null], ["timeline", tx("年表", "Timeline"), null], ["formats", tx("型で探す", "By format"), FORMATS.length]]} />
        <div className="sw-tbar">
          <Seg value={kind} onChange={(v) => { setKind(v); setSel(null); if (v === "wine") setArea("all"); }} options={[["all", tx(`すべて ${EPS.length}`, `All ${EPS.length}`)], ["wine", tx(`ワイン ${EPS.filter((e) => e.kind === "wine").length}`, `Wine ${EPS.filter((e) => e.kind === "wine").length}`)], ["history", tx(`歴史 ${EPS.filter((e) => e.kind === "history").length}`, `History ${EPS.filter((e) => e.kind === "history").length}`)]]} />
          <select className="sw-select" value={lay} onChange={(e) => { setLay(e.target.value); setSel(null); }} aria-label={tx("対象の層で絞り込む", "Filter by audience")}>
            <option value="all">{tx("対象の層：すべて", "Audience: all")}</option>
            <option value="l">{tx("ライト層向き（★4以上）", "For casual viewers (★4+)")}</option>
            <option value="c">{tx("コア層向き（★4以上）", "For core fans (★4+)")}</option>
            <option value="lc">{tx("両方に向く（★4以上）", "For both (★4+)")}</option>
          </select>
          <select className="sw-select" value={stt} onChange={(e) => { setStt(e.target.value); setSel(null); }} aria-label={tx("その時の型で絞り込む", "Filter by moment type")}>
            <option value="all">{tx("その時の型：すべて", "Moment type: all")}</option>
            {Object.entries(ST_TYPE).map(([k, l]) => <option key={k} value={k}>{tx(`${l}（${EPS.filter((e) => e.st && e.st.type === k).length}）`, `${lbl(l)} (${EPS.filter((e) => e.st && e.st.type === k).length})`)}</option>)}
          </select>
          <select className="sw-select" value={ser} onChange={(e) => { setSer(e.target.value); setSel(null); }} aria-label={tx("シリーズで絞り込む", "Filter by series")}>
            <option value="all">{tx("すべてのシリーズ", "All series")}</option>
            {SERIES.filter((x) => kind === "all" || x.kind === kind).map((x) => <option key={x.id} value={x.id}>{tx(`${x.name}（${EPS.filter((e) => e.series === x.id).length}）`, `${lbl(x.name)} (${EPS.filter((e) => e.series === x.id).length})`)}</option>)}
          </select>
          {kind !== "wine" ? <Seg value={area} onChange={(v) => { setArea(v); setSel(null); }} options={[["all", tx("全地域", "All regions")], ...areas.filter((a) => kind === "all" || a !== "ワイン").map((a) => [a, lbl(a)])]} /> : null}
          <select className="sw-select" value={sort} onChange={(e) => setSort(e.target.value)} aria-label={tx("並べ替え", "Sort")}>
            {UI_EN
              ? <><option value="series">Group by series</option><option value="fit">Best "moment" first</option><option value="id">By number</option><option value="quality">Best sources first</option><option value="appeal">Most interest first</option><option value="year">By year</option></>
              : <><option value="series">シリーズ別にまとめる</option><option value="fit">その時度が高い順</option><option value="id">番号順</option><option value="quality">出典の質が高い順</option><option value="appeal">話題性が高い順</option><option value="year">年代順</option></>}
          </select>
          <select className="sw-select" value={fmt} onChange={(e) => { setFmt(e.target.value); setSel(null); }} aria-label={tx("発信の型で絞り込む", "Filter by format")}>
            <option value="all">{tx("発信の型：すべて", "Format: all")}</option>
            {FORMATS.map((f) => <option key={f.id} value={f.id}>{f.id} {lbl(f.name)}</option>)}
          </select>
        </div>
        {view === "list" ? (
          <div className={"sw-plans" + (sel ? " has-sel" : "")}>
            <div className="sw-eplist">
              {grouped ? <div className="sw-eplist-bar"><span className="sw-sm">{tx(`${groups.length}シリーズ・${list.length}本`, `${groups.length} series · ${list.length} episodes`)}</span><FoldAll onSet={setGAll} /></div> : null}
              <FoldSig.Provider value={gsig}>
                {grouped ? groups.map(([g, es]) => <EpGroup key={g.id} g={g} es={es} item={item} hasCur={!!(cur && es.some((e) => e.kind + e.id === cur.kind + cur.id))} />) : list.map(item)}
              </FoldSig.Provider>
              {!list.length ? <div className="sw-sm" style={{ padding: 16 }}>{tx("条件に合う企画はありません。", "No episodes match.")}</div> : null}
            </div>
            <div className="sw-epdetail">{cur ? <Episode key={cur.kind + cur.id} e={cur} checked={checked} toggle={toggle} onBack={() => setSel(null)} /> : null}</div>
          </div>
        ) : null}
        {view === "matrix" ? (
          <>
            <div className="sw-card sw-sec">
              <div className="sw-ch"><h2 className="sw-ct">{tx("話題性 × 根拠の固さ", "Interest × evidence")}</h2><span className="sw-sm">{tx(`${list.filter((e) => SCORES[e.id]).length}本・仮採点`, `${list.filter((e) => SCORES[e.id]).length} episodes · provisional scores`)}</span></div>
              <Matrix list={list} onOpen={open} />
              <p className="sw-sm" style={{ margin: "8px 0 0" }}>{tx("点数はAIによる仮採点で、目安です（各10点）。話題性＝知名度・意外性・検索されやすさ。根拠の固さ＝一次資料や定評ある資料で裏が取れる度合いと、学説の割れにくさ。詳細で採点の理由を確かめ、自分の判断で入れ替えてください。", "Scores are provisional AI ratings out of 10, as a rough guide. Interest = fame, surprise and searchability. Evidence = how well primary or respected sources back it up, and how settled the scholarship is. Check the reasons in each episode and re-rank with your own judgment.")}</p>
            </div>
            <div className="sw-g sw-g4">
              {quads().map(([q, n, d, c]) => (
                <div key={q} className="sw-card" style={{ borderTop: `3px solid ${c}` }}>
                  <div className="sw-ch" style={{ marginBottom: 4 }}><h3 className="sw-ct" style={{ color: c }}>{n}</h3><span className="sw-kpi-n" style={{ fontSize: 20 }}>{qCount(q)}</span></div>
                  <p className="sw-sm" style={{ margin: "0 0 8px" }}>{d}</p>
                  <div className="sw-chips">{list.filter((e) => quadOf(SCORES[e.id]) === q).sort((a, b) => (SCORES[b.id].appeal + SCORES[b.id].evidence) - (SCORES[a.id].appeal + SCORES[a.id].evidence)).map((e) => <EpChip key={e.kind + e.id} e={e} onOpen={open} />)}</div>
                </div>
              ))}
            </div>
          </>
        ) : null}
        {view === "cal" ? <StCalendar list={list} onOpen={open} /> : null}
        {view === "timeline" ? <div className="sw-card"><div className="sw-ch"><h2 className="sw-ct">{tx("企画の年表", "Episode timeline")}</h2><span className="sw-sm">{tx(`${list.length}本`, `${list.length} episodes`)}</span></div><Timeline list={list} onOpen={open} /></div> : null}
        {view === "formats" ? (
          <>
            <div className="sw-note info sw-sec">{tx("海外の事例から、副業で再現しやすい発信の型を8つに整理しました。型ごとに、手本の事例・AIで作るときの注意・その型が生きる企画を並べています。", "Eight formats drawn from overseas examples that are easy to reproduce as side work. Each lists model cases, cautions for making it with AI, and the episodes that suit it.")}</div>
            <FormatBoard list={list} onOpen={open} />
          </>
        ) : null}
      </div>
    );
  }

  const AXES = [["appeal", "話題性", "Interest"], ["evidence", "根拠の固さ", "Evidence"], ["ease", "作りやすさ", "Ease of making"], ["risk", "炎上・規制の注意度", "Backlash & regulatory risk"]];
  function Episode({ e, checked, toggle, onBack }) {
    const kind = e.kind;
    const [, , kv, ks] = KIND_INFO[kind];
    const [t, sub] = splitTitle(e.title);
    const fk = (j) => `${kind}/${e.id}/${j}`;
    const facts = (e.facts || []).map((f, j) => ({ ...f, j, ok: f.verified || !!checked[fk(j)] }));
    const okFacts = facts.filter((f) => f.ok);
    const s = SCORES[e.id];
    const sc = e.script;
    const fmts = (e.formats || []).map((id) => FMT[id]).filter(Boolean);
    const story = [
      [tx("0〜3秒 つかみ", "0–3 s hook"), e.hook],
      ...(kind === "history" ? [[tx("前提", "Setup"), e.before], [tx("転換点", "Turning point"), e.moment], [tx("その後", "Aftermath"), e.after]] : [[tx("展開", "Development"), e.angle]]),
      [tx("裏づけ", "Evidence"), okFacts.length ? okFacts.map((f) => `${f.t}（${f.src}）`).join(" ／ ") : tx("まだありません。「事実と出典」を原文で確かめ、チェックを付けると入ります。", "None yet. Check \"Facts & sources\" against the originals and tick them to add them here.")],
      [tx("締め", "Close"), kind === "history" ? tx("「もしこの瞬間が違っていたら？」と問いかけて終える", "End by asking: what if this moment had gone differently?") : tx("知るときに使える一言で終える", "End with a line viewers can take away and use")],
      [tx("概要欄", "Description"), tx("出典の一覧と、AIで作成した映像・音声であることの表示", "A list of sources and a note that the video and audio were made with AI")],
    ];
    const [sig, setAll] = useFoldSig();
    const st = e.st;
    const [ver, setVer] = useState(st ? "st60" : "s60");
    const [lyr, setLyr] = useState("l");
    const q = quadOf(s);
    const qd = q ? quads().find((z) => z[0] === q) : null;
    const sr = SER[e.series];
    const refs = (ns) => (ns || []).map((n) => facts[n] ? <span key={n} className={"sw-fref" + (facts[n].ok ? " ok" : "")} title={facts[n].t}>{n + 1}</span> : null);
    const aud = (l) => l.audited ? <span className="sw-aud" title={l.why || tx("台本の監査で直した行", "Line fixed in the script audit")}>{tx("監査で修正", "Fixed in audit")}</span> : null;
    const chars = (st ? st.script60 : sc ? sc.script60 : []).reduce((a, l) => a + String(l.line || "").length, 0);
    const sref = (k) => refs((st && st.refs && st.refs[k]) || []);
    let k = 0;
    return (
      <article className="sw-card sw-epd" style={{ "--k": kv, "--k-soft": ks }}>
        <button className="sw-btn sw-back" onClick={onBack}>{tx("← 一覧へ", "← Back to list")}</button>
        <div className="sw-kick" style={{ color: "var(--k)" }}>{kind === "history" ? `${yearLabel(epYear(e))}${tx("・", " · ")}${e.region || ""}` : `${tx("ワインの物語", "Wine story")}${e.place ? tx("・", " · ") + e.place : ""}${epYear(e) != null ? tx("・", " · ") + yearLabel(epYear(e)) : ""}`}</div>
        <h2 className="sw-h1" style={{ fontSize: 24, margin: "4px 0 2px" }}>{t}</h2>
        {sub ? <div className="sw-lede">{sub}</div> : null}
        <div className="sw-epsum">
          {sr ? <span className="sw-epsum-i"><small>{tx("シリーズ", "Series")}</small><b>{lbl(sr.name)}</b></span> : null}
          {qd ? <span className="sw-epsum-i"><small>{tx("判定（仮）", "Verdict (provisional)")}</small><b><i className="sw-dot" style={{ background: qd[3] }} />{qd[1]}</b></span> : null}
          <span className="sw-epsum-i"><small>{tx("出典の質", "Source quality")}</small><b>{tx("S〜B", "S–B")} {sabShare(e)}%</b></span>
          <span className="sw-epsum-i"><small>{tx("原文で確認", "Checked in original")}</small><b>{okFacts.length} / {facts.length}</b></span>
          {e.aud ? <span className="sw-epsum-i"><small>{tx("対象の層", "Audience")}</small><b style={{ display: "flex", gap: 4, flexWrap: "wrap" }}><LYR k="l" n={e.aud.l_fit} /><LYR k="c" n={e.aud.c_fit} /></b></span> : null}
          {EP_PLAN[e.id] ? <span className="sw-epsum-i"><small>{tx("発信プラン", "Publishing plan")}</small><b>{EP_PLAN[e.id].arc.title}{tx(`　${EP_PLAN[e.id].i}/${EP_PLAN[e.id].n}本目${EP_PLAN[e.id].week ? `・第${EP_PLAN[e.id].week}週` : ""}`, `  ${EP_PLAN[e.id].i}/${EP_PLAN[e.id].n}${EP_PLAN[e.id].week ? ` · week ${EP_PLAN[e.id].week}` : ""}`)}</b></span> : null}
        </div>
        {st ? (
          <div className="sw-st">
            <div className="sw-st-top"><span className="sw-st-when">{tx("その時　", "Moment: ")}{st.when}{st.where ? tx(`　${st.where}`, ` · ${st.where}`) : ""}{st.date_note ? tx(`（${st.date_note}）`, ` (${st.date_note})`) : ""}</span><span className="sw-st-type">{lbl(ST_TYPE[st.type] || st.type)}{tx("　", "  ")}<Stars n={st.fit} /></span></div>
            <div className="sw-st-hl">{st.headline}{sref("headline")}</div>
            {st.who ? <div className="sw-st-who">{tx("主人公　", "Protagonist: ")}<b>{st.who}</b>{sref("who")}</div> : null}
            <div className="sw-st-flow">
              <div><h5>{tx("懸かっていたもの", "What was at stake")}</h5><p>{st.stakes}{sref("stakes")}</p></div>
              <div><h5>{tx("迫られた選択", "The choice")}</h5><p>{st.choice}{sref("choice")}</p></div>
              <div className="m"><h5>{tx("その瞬間", "The moment")}</h5><p>{st.turn}{sref("turn")}</p></div>
              <div><h5>{tx("動いたもの", "What changed")}</h5><p>{st.moved}{sref("moved")}</p></div>
            </div>
            {st.ifnot ? <div className="sw-st-if">{tx("もしも　", "What if: ")}{st.ifnot}</div> : null}
          </div>
        ) : <blockquote className="sw-hook">{e.hook}</blockquote>}
        <div className="sw-epd-bar"><FoldAll onSet={setAll} /></div>
        <FoldSig.Provider value={sig}>
          <Fold id="ep:core" n={++k} title={tx("企画の芯", "Core of the episode")} meta={kind === "history" ? tx("その前・転換点・その後", "Before · turning point · after") : tx("切り口", "Angle")}>
            {kind === "history" ? (
              <div className="sw-tl">
                <div><h5>{tx("その前", "Before")}</h5><p>{e.before}</p></div>
                <div className="m"><h5>{tx("転換点", "Turning point")}</h5><p>{e.moment}</p></div>
                <div><h5>{tx("その後", "After")}</h5><p>{e.after}</p></div>
              </div>
            ) : <p style={{ fontSize: 14.5, margin: "0 0 12px", lineHeight: 1.8 }}>{e.angle}</p>}
            {e.people && e.people.length ? <p className="sw-sm" style={{ margin: "0 0 10px" }}><b style={{ color: "var(--ink2)" }}>{tx("人物", "People")}</b>{tx("　", " ")}{e.people.join("、")}</p> : null}
            {st && e.hook ? <p className="sw-sm" style={{ margin: "0 0 10px" }}><b style={{ color: "var(--ink2)" }}>{tx("解説型のつかみ", "Explainer hook")}</b>{tx("　", " ")}{e.hook}</p> : null}
            <div className="sw-chips">
              {(e.media || []).map((m) => <span key={m} className="sw-chip">{m}</span>)}
              {fmts.map((f) => <span key={f.id} className="sw-chip" style={{ background: "var(--blue-soft)", color: "var(--blue-d)", fontWeight: 700 }}>{f.id} {lbl(f.short)}</span>)}
            </div>
          </Fold>
          <Fold id="ep:facts" n={++k} title={tx("事実と出典", "Facts & sources")} meta={tx(`原文で確認 ${okFacts.length} / ${facts.length}`, `Checked ${okFacts.length} / ${facts.length}`)}>
            <div className="sw-bar" style={{ marginBottom: 4 }}><i style={{ width: `${facts.length ? okFacts.length / facts.length * 100 : 0}%` }} /></div>
            {facts.map((f) => (
              <label key={f.j} className="sw-fact" style={f.verified ? { cursor: "default" } : null}>
                <input type="checkbox" checked={f.ok} disabled={f.verified} onChange={() => toggle(fk(f.j))} aria-label={tx("原文で確認した", "Checked in the original")} />
                <span><b className="sw-fnum">{f.j + 1}</b><TierTag t={f.tier} />{f.t}<span className="sw-sm" style={{ display: "block" }}>{f.src} <Ext url={f.url}>{tx("開く", "Open")}</Ext><Badge v={f.ok} />{f.upgraded ? <span className="sw-up" title={(f.old_src ? tx(`格上げ前：${f.old_src}。`, `Before upgrade: ${f.old_src}. `) : "") + (f.up_note || "")}>{f.corrected ? tx("出典を格上げし文面を修正", "Source upgraded, wording fixed") : tx("出典を格上げ", "Source upgraded")}</span> : null}{f.url_est ? <span className="sw-up warn" title={tx("検索結果から出典ページを推定した。開いて該当の記述があるか確かめる", "Source page inferred from search results. Open it and confirm the passage is there")}>{tx("ページ要確認", "Check page")}</span> : null}{f.partial ? <span className="sw-up warn" title={tx(`新しい出典で確かめられたのは文の一部だけ。${f.up_note || ""}`, `The new source confirms only part of the sentence. ${f.up_note || ""}`)}>{tx("一部のみ裏づけ", "Partly supported")}</span> : null}{f.tier === "D" ? <span className="sw-up warn">{tx("出典が弱い", "Weak source")}</span> : null}{f.added_for_moment ? <span className="sw-up" style={{ background: "var(--blue-soft)", color: "var(--blue-d)" }} title={tx("「その時」を描くために、あとから調べて足した事実", "Fact researched later to portray the \"moment\"")}>{tx("その時のために追加", "Added for the moment")}</span> : null}{!f.url ? <span className="sw-up warn">{tx("出典ページ未特定", "Source page not identified")}</span> : null}<VTag v={f.v} />{f.t_old ? <span className="sw-up" title={tx(`直す前：${f.t_old}`, `Before: ${f.t_old}`)}>{tx("原文に合わせて修正", "Fixed to match the original")}</span> : null}</span>{f.v && f.v.note ? <span className="sw-sm" style={{ display: "block", color: "var(--ink2)" }}>{f.v.note}</span> : null}{f.v && (f.v.quote || []).length ? <span className="sw-vq" style={{ display: "block" }}>{tx("原文：", "Original: ")}{f.v.quote[0]}</span> : null}</span>
              </label>
            ))}
            {(e.caution || e.debate) ? <div className="sw-note warn" style={{ marginTop: 12 }}><b>{kind === "history" ? tx("学説が分かれる点・俗説　", "Disputed points & popular myths: ") : tx("俗説と事実の違い・注意　", "Myths vs. facts & cautions: ")}</b>{e.caution || e.debate}</div> : null}
          </Fold>
          <Fold id="ep:script" n={++k} title={tx("台本", "Script")} meta={st ? tx(`その時版 60秒 ${chars}字・3分 ${(st.beats3 || []).length}拍`, `Moment version: 60 s ${chars} chars · 3 min ${(st.beats3 || []).length} beats`) : sc ? tx(`60秒 ${chars}字・3分 ${(sc.beats3 || []).length}拍`, `60 s ${chars} chars · 3 min ${(sc.beats3 || []).length} beats`) : tx("骨組み", "Outline")}>
            {sc || st ? <div style={{ marginBottom: 10 }}><Seg value={ver} onChange={setVer} options={[...(st ? [["st60", tx("その時版 60秒", "Moment 60 s")], ["st3", tx("その時版 3分", "Moment 3 min")]] : []), ...(sc ? [["s60", st ? tx("解説版 60秒", "Explainer 60 s") : tx("60秒台本", "60 s script")], ["b3", st ? tx("解説版 3分", "Explainer 3 min") : tx("3分版の構成", "3 min structure")]] : []), ["bone", tx("骨組み", "Outline")]]} /></div> : null}
            {st && ver === "st60" ? (
              <div className="sw-script">
                {(st.script60 || []).map((l, j) => <div key={j}><span className="sw-script-t">{l.t}</span><span>{l.line}{refs(l.facts)}{aud(l)}</span></div>)}
              </div>
            ) : null}
            {st && ver === "st3" ? <div className="sw-story">{(st.beats3 || []).map((b, j) => <div key={j}><span>{b.t}　{b.beat}</span><span>{b.line}{refs(b.facts)}{aud(b)}</span></div>)}</div> : null}
            {sc && ver === "s60" ? (
              <div className="sw-script">
                {(sc.script60 || []).map((l, j) => <div key={j}><span className="sw-script-t">{l.t}</span><span>{l.line}{refs(l.facts)}{aud(l)}</span></div>)}
              </div>
            ) : null}
            {sc && ver === "b3" ? <div className="sw-story">{(sc.beats3 || []).map((b, j) => <div key={j}><span>{b.t}　{b.beat}</span><span>{b.line}{refs(b.facts)}{aud(b)}</span></div>)}</div> : null}
            {(!sc && !st) || ver === "bone" ? <div className="sw-story">{story.map(([a, b], j) => b ? <div key={j}><span>{a}</span><span>{b}</span></div> : null)}</div> : null}
            {st && (ver === "st60" || ver === "st3") ? <p className="sw-sm" style={{ margin: "8px 0 0" }}>{tx("その時版は、冒頭で「その瞬間」に立ち会い、背景 → 迫られた選択 → 山場 → 動いたもの の順に進みます。事実にない場面・心情は描かず、分からないことは問いにしています。", "The moment version opens at the moment itself, then goes background → the choice → climax → what changed. It doesn't invent scenes or feelings beyond the facts; unknowns are posed as questions.")}</p> : null}
            {(sc || st) && ver !== "bone" ? <p className="sw-sm" style={{ margin: "8px 0 0" }}>{UI_EN
              ? <>Numbers show the facts each line relies on (numbered as in "Facts & sources"). <span className="sw-fref">1</span> not yet checked  <span className="sw-fref ok">1</span> checked. Don't publish lines that still carry unchecked numbers.</>
              : <>番号は、その行が頼る事実（「事実と出典」の番号）。<span className="sw-fref">1</span> 原文で未確認　<span className="sw-fref ok">1</span> 確認済み。未確認の番号が残る行は、そのまま公開しないでください。</>}</p> : null}
          </Fold>
          {e.aud ? (
            <Fold id="ep:aud" n={++k} title={tx("層別の作り方（ライト層・コア層）", "Versions by audience (casual · core)")} meta={tx(`ライト★${e.aud.l_fit}・コア★${e.aud.c_fit}`, `Casual ★${e.aud.l_fit} · core ★${e.aud.c_fit}`)}>
              <div style={{ marginBottom: 10 }}><Seg value={lyr} onChange={setLyr} options={[["l", tx("ライト層向け（入口）", "For casual viewers (entry)")], ["c", tx("コア層向け（深掘り）", "For core fans (deep dive)")]]} /></div>
              {lyr === "l" ? (
                <>
                  <div className="sw-bighook">{e.aud.l_hook}</div>
                  <p className="sw-one">{tx("持ち帰る一言：", "Takeaway: ")}{e.aud.l_one}</p>
                  <div className="sw-sub-h">{tx("15〜30秒ショート", "15–30 s short")}</div>
                  <div className="sw-script">{(e.aud.l_short || []).map((l, j) => <div key={j}><span className="sw-script-t">{j + 1}</span><span>{l.line}{refs(l.facts)}{aud(l)}</span></div>)}</div>
                  <div className="sw-sub-h">{tx("カルーセル（5枚）", "Carousel (5 slides)")}</div>
                  <div className="sw-slides">{(e.aud.l_carousel || []).map((x, j) => <div key={j} className="sw-slide"><small>{tx(`${j + 1}枚目`, `Slide ${j + 1}`)}</small><b>{x.h}</b><span>{x.b}{refs(x.facts)}</span></div>)}</div>
                  {(e.aud.l_words || []).length ? <><div className="sw-sub-h">{tx("言葉のやさしい言い換え", "Plain-language rewordings")}</div>{e.aud.l_words.map((w, j) => <div key={j} className="sw-sm" style={{ color: "var(--ink2)" }}>・<b>{w.term}</b>：{w.plain}</div>)}</> : null}
                </>
              ) : (
                <>
                  <div className="sw-note info" style={{ marginBottom: 10 }}><b>{tx("論点の問い　", "Key question: ")}</b>{e.aud.c_q}</div>
                  <div className="sw-sub-h">{tx("長尺の章立て（8〜12分）", "Long-form chapters (8–12 min)")}</div>
                  <div className="sw-outl">{(e.aud.c_outline || []).map((x, j) => <div key={j}><span className="sw-outl-t">{x.t}</span><div><b>{x.ch}</b>{refs(x.facts)}{aud(x)}<ul>{(x.pts || []).map((p, q) => <li key={q}>{p}</li>)}</ul></div></div>)}</div>
                  <div className="sw-sub-h">{tx("画面に出す資料", "Documents to show on screen")}</div>
                  <div className="sw-chips">{(e.aud.c_sources || []).map((x) => <span key={x} className="sw-chip">{x}</span>)}</div>
                  <div className="sw-sub-h">{tx("論点", "Points of debate")}</div>
                  {(e.aud.c_debate || []).map((x, j) => <div key={j} className="sw-sm" style={{ color: "var(--ink2)" }}>・{x}</div>)}
                  <div className="sw-sub-h">{tx("note 記事の見出し", "note article headings")}</div>
                  {(e.aud.c_note || []).map((x, j) => <div key={j} style={{ fontSize: 14, fontWeight: 700 }}>{j + 1}. {x}</div>)}
                </>
              )}
              {e.aud.audit ? <div className="sw-note info" style={{ marginTop: 10 }}><b>{tx("層別パックの監査　", "Audience pack audit: ")}</b>{e.aud.audit}</div> : null}
            </Fold>
          ) : null}
          {sc ? (
            <Fold id="ep:check" n={++k} title={tx("公開前チェック", "Pre-publish check")} meta={tx(`最優先で照合 ${(sc.check_first || []).length}件`, `${(sc.check_first || []).length} top-priority checks`)} def={false}>
              <div className="sw-sub-h">{tx("最優先で照合する事実", "Facts to check first")}</div>
              <div className="sw-note warn">{(sc.check_first || []).map((n) => facts[n] ? <div key={n}>・{n + 1}. {facts[n].t}</div> : null)}</div>
              <div className="sw-sub-h">{tx("確かめ先", "Where to check")}</div>
              <div className="sw-note info">{(sc.verify_at || []).length ? sc.verify_at.map((nm) => { const src = SRC_BY_NAME[kind][nm]; return <div key={nm}>・{src && src.url ? <Ext url={src.url}>{nm}</Ext> : nm}{src ? `（${src.tier}）` : ""}</div>; }) : <div>{tx("情報源の一覧に合うものがありません。事実ごとの出典から当たってください。", "Nothing matches the source list; work from each fact's own source.")}</div>}</div>
              {sc.disclosure ? <><div className="sw-sub-h">{tx("概要欄の文案", "Draft description")}</div><div className="sw-fmtbox"><div style={{ fontSize: 14, whiteSpace: "pre-wrap" }}>{[].concat(sc.disclosure).join("\n")}</div>{kind === "wine" ? <div className="sw-sm" style={{ marginTop: 6, color: "#7A3E06" }}>{tx("＋ 酒類の注意表示を必ず添える（例：「20歳未満の飲酒は法律で禁止されています。」）。各SNSで年齢制限の設定も行う。", "+ Always add the alcohol notice (e.g. 「20歳未満の飲酒は法律で禁止されています。」), and set age restrictions on each platform.")}</div> : null}</div></> : null}
            </Fold>
          ) : null}
          <Fold id="ep:titles" n={++k} title={tx("タイトル案と素材", "Title ideas & visuals")} meta={tx(`タイトル ${(e.titles || []).length + ((st && st.titles) || []).length}・素材 ${(e.visuals || []).length}`, `Titles ${(e.titles || []).length + ((st && st.titles) || []).length} · visuals ${(e.visuals || []).length}`)} def={false}>
            {st && (st.titles || []).length ? <><div className="sw-sub-h">{tx("その時型のタイトル案", "Moment-style title ideas")}</div>{st.titles.map((x, j) => <div key={j} className="sw-fact" style={{ cursor: "default", gridTemplateColumns: "24px 1fr" }}><span className="sw-todo-n" style={{ width: 22, height: 22, fontSize: 11.5 }}>{j + 1}</span><span style={{ fontWeight: 700 }}>{x}</span></div>)}</> : null}
            {st && (st.staging || []).length ? <><div className="sw-sub-h">{tx("演出メモ（台本ではありません）", "Staging notes (not part of the script)")}</div>{st.staging.map((x, j) => <div key={j} className="sw-sm" style={{ color: "var(--ink2)" }}>・{x}</div>)}</> : null}
            {(e.titles || []).length ? <><div className="sw-sub-h">{st ? tx("解説型のタイトル案", "Explainer title ideas") : tx("タイトル案", "Title ideas")}</div>{e.titles.map((x, j) => <div key={j} className="sw-fact" style={{ cursor: "default", gridTemplateColumns: "24px 1fr" }}><span className="sw-todo-n" style={{ width: 22, height: 22, fontSize: 11.5 }}>{j + 1}</span><span style={{ fontWeight: 700 }}>{x}</span></div>)}</> : null}
            {(e.visuals || []).length ? <><div className="sw-sub-h">{tx("映像・画像の素材案", "Footage & image ideas")}</div>{e.visuals.map((v, j) => <div key={j} className="sw-tool"><span><b>{v.what}</b></span><span className="sw-sm" style={{ color: "var(--ink2)" }}>{v.source_hint}</span></div>)}</> : null}
          </Fold>
          {fmts.length ? (
            <Fold id="ep:fmt" n={++k} title={tx("発信の型と海外の手本", "Formats & overseas models")} meta={fmts.map((f) => f.id).join(tx("・", " · "))} def={false}>
              {e.format_note ? <p className="sw-sm" style={{ margin: "0 0 8px" }}>{e.format_note}</p> : null}
              {fmts.map((f) => (
                <div key={f.id} className="sw-fmtbox">
                  <div><b>{f.id} {lbl(f.name)}</b><span className="sw-sm">{tx(`　${f.length}・${f.media}`, `  ${f.length} · ${f.media}`)}</span></div>
                  {(f.cases || []).map((n) => { const c = CASE_BY_NAME[n]; return c ? <div key={n} className="sw-sm" style={{ marginTop: 4 }}><b style={{ color: "var(--ink2)" }}>{c.name}</b>{tx("：", ": ")}{c.lesson} <Ext url={c.url}>{tx("出典", "Source")}</Ext></div> : null; })}
                  <div className="sw-sm" style={{ marginTop: 4, color: "#7A3E06" }}>{tx("AIで作るときは：", "When making it with AI: ")}{f.ai}</div>
                </div>
              ))}
            </Fold>
          ) : null}
          {s ? (
            <Fold id="ep:score" n={++k} title={tx("採点（仮）", "Scores (provisional)")} meta={tx(`話題性 ${s.appeal}・根拠 ${s.evidence}・作りやすさ ${s.ease}・注意 ${s.risk}`, `Interest ${s.appeal} · evidence ${s.evidence} · ease ${s.ease} · caution ${s.risk}`)} def={false}>
              <div className="sw-scores">
                {AXES.map(([key, l, le]) => <div key={key}><span className="sw-sm">{tx(l, le)}</span><span className="sw-bar"><i style={{ width: `${(s[key] || 0) * 10}%`, background: key === "risk" ? "var(--warn)" : "var(--blue)" }} /></span><b>{s[key]}</b></div>)}
                {s.why ? <p className="sw-sm" style={{ margin: "4px 0 0", gridColumn: "1/-1" }}>{tx("採点の理由（仮）：", "Reasoning (provisional): ")}{s.why}</p> : null}
              </div>
            </Fold>
          ) : null}
          <Fold id="ep:log" n={++k} title={tx("見直しと監査の記録", "Review & audit log")} meta={tx(`直した点 ${(e.review || []).length}件${sc && sc.audit_n ? `・台本 ${sc.audit_n}行` : ""}`, `${(e.review || []).length} fixes${sc && sc.audit_n ? ` · ${sc.audit_n} script lines` : ""}`)} def={false}>
            {(e.review || []).length ? <div className="sw-note ng"><b>{tx("見直しで直した点", "Fixed in review")}</b>{e.review.map((r, j) => <div key={j}>・{r}</div>)}</div> : <p className="sw-sm" style={{ margin: 0 }}>{tx("見直しで直した点はありません。", "No fixes from review.")}</p>}
            {sc && sc.audit ? <div className="sw-note info" style={{ marginTop: 10 }}><b>{tx("台本の監査　", "Script audit: ")}</b>{sc.audit}</div> : null}
            {st && st.audit ? <div className="sw-note info" style={{ marginTop: 10 }}><b>{tx("その時版の監査　", "Moment version audit: ")}</b>{st.audit}</div> : null}
            {st && (st.needs || []).length ? <div className="sw-note warn" style={{ marginTop: 10 }}><b>{tx("「その時」を強めるために調べたいこと", "To research to strengthen the \"moment\"")}</b>{st.needs.map((x, j) => <div key={j}>・{x}</div>)}</div> : null}
          </Fold>
        </FoldSig.Provider>
      </article>
    );
  }

  // ---------- 02 企画する：発信プラン（誰に・どの順番で・どの形で） ----------
  function EpLink({ id, onOpen }) {
    const e = EPS.find((x) => x.id === id);
    if (!e) return null;
    const [, c] = KIND_INFO[e.kind];
    return <button className="sw-epchip" style={{ "--c": c }} onClick={() => onOpen(e)} title={e.st ? e.st.headline : e.title}>{splitTitle(e.title)[0]}{e.aud ? <span style={{ fontWeight: 600, color: "var(--sub)" }}>{tx(`　L${e.aud.l_fit}・C${e.aud.c_fit}`, `  L${e.aud.l_fit} · C${e.aud.c_fit}`)}</span> : null}</button>;
  }
  function PlanOld({ openEp, go }) {
    const [sig, setAll] = useFoldSig();
    if (!PLAN) return null;
    const P = PLAN;
    const arcT = Object.fromEntries(P.arcs.map((a) => [a.id, a]));
    const months = [];
    P.weeks.forEach((w) => { const m = w.start.slice(0, 7); let g = months.find((x) => x[0] === m); if (!g) { g = [m, []]; months.push(g); } g[1].push(w); });
    const md = (iso) => `${Number(iso.slice(5, 7))}/${Number(iso.slice(8, 10))}`;
    const KC = { wine: "var(--wine)", history: "var(--hist)" };
    const nowM = new Date().toISOString().slice(0, 7);
    return (
      <div>
        <div className="sw-note info sw-sec"><b>{tx("骨組みは3つ　", "Three pillars: ")}</b>{tx("①ライト層を短い動画とカルーセルで集め、コア層を長尺と note で深める。②1つの企画から6つの形を、いちばん詳しいコア版から作って切り出す。③物語の順番を決めたシリーズを、毎週ワイン1本・歴史1本ずつ進め、記念日には該当の回を差し込む。", "① Draw casual viewers with short videos and carousels, and deepen core fans with long-form and note. ② Make six formats from each episode, starting from the most detailed core version and cutting it down. ③ Run series in a set story order, one wine and one history episode a week, slotting in the matching episode on anniversaries.")}</div>
        <div className="sw-epd-bar"><FoldAll onSet={setAll} /></div>
        <FoldSig.Provider value={sig}>
          <Fold id="plan:who" n={1} title={tx("狙う層", "Target audiences")} meta={tx("ワイン・歴史 × ライト・コア", "Wine · history × casual · core")}>
            <div className="sw-g sw-g2" style={{ marginBottom: 0 }}>
              {P.personas.map((p) => (
                <div key={p.id} className="sw-persona" style={{ "--c": p.layer === "light" ? "#F59E0B" : "#4F46E5" }}>
                  <h4><span className={"sw-lyr " + (p.layer === "light" ? "l" : "c")} style={{ marginRight: 8 }}>{p.layer === "light" ? tx("ライト", "Casual") : tx("コア", "Core")}</span>{p.name}</h4>
                  <div style={{ fontSize: 14 }}>{p.who}</div>
                  <dl className="sw-kv">
                    <dt>{tx("求めるもの", "Wants")}</dt><dd>{p.needs.join("／")}</dd>
                    <dt>{tx("出す形", "Formats")}</dt><dd>{p.formats.join("／")}</dd>
                    <dt>{tx("語り口", "Tone")}</dt><dd>{p.tone}</dd>
                    <dt>{tx("避ける", "Avoid")}</dt><dd>{p.avoid.join("／")}</dd>
                    <dt>{tx("確かめ方", "How to check")}</dt><dd>{p.check}</dd>
                  </dl>
                </div>
              ))}
            </div>
          </Fold>
          <Fold id="plan:produce" n={2} title={tx("1つの企画から6つの形を作る順番", "Order for making six formats from one episode")} meta={tx("深い方から浅い方へ", "From deepest to lightest")}>
            {P.produce.map(([t, dsc, l], i) => <div key={i} className="sw-todo" style={{ gridTemplateColumns: "minmax(0,1fr) auto" }}><div><b style={{ fontSize: 14.5 }}>{t}</b><div className="sw-sm">{dsc}</div></div><span className="sw-chip">{l}</span></div>)}
          </Fold>
          <Fold id="plan:funnel" n={3} title={tx("公開の流れと頻度", "Publishing flow & frequency")} meta={tx("入口 → 橋渡し → 深掘り → 関係", "Entry → bridge → deep dive → relationship")}>
            <div className="sw-funnel">{P.funnel.map((f, i) => <div key={i}><span className="sw-sm" style={{ fontWeight: 800 }}>{i + 1}. {lbl(f.layer)}</span><b>{f.stage}</b><div style={{ fontSize: 13.5, margin: "4px 0" }}>{f.what}</div><div className="sw-sm">{tx("ねらい：", "Aim: ")}{f.aim}</div><div className="sw-sm">{tx("測る：", "Measure: ")}{f.measure}</div></div>)}</div>
          </Fold>
          <Fold id="plan:phase" n={4} title={tx("進め方（フェーズ0〜4）", "Roadmap (phases 0–4)")} meta={`${P.phases[0].from.slice(0, 7)}${tx("〜", "–")}${P.phases[P.phases.length - 1].to.slice(0, 7)}`}>
            {P.phases.map((p) => (
              <div key={p.n} className="sw-ph">
                <h4>{tx(`フェーズ${p.n}　${p.name}`, `Phase ${p.n}: ${p.name}`)}<span className="sw-sm" style={{ marginLeft: 8, fontWeight: 600 }}>{p.from}{tx("〜", "–")}{p.to}</span></h4>
                <div style={{ fontSize: 14 }}>{tx("ねらい：", "Aim: ")}{p.goal}</div>
                <ul>{p.do.map((x, i) => <li key={i}>{x}</li>)}</ul>
                <div className="sw-sm"><b style={{ color: "var(--ink2)" }}>{tx("次へ進む目安", "When to move on")}</b>{tx("　", " ")}{p.next}</div>
              </div>
            ))}
          </Fold>
          <Fold id="plan:arcs" n={5} title={tx("シリーズの物語（並べる順番と理由）", "Series storylines (order and why)")} meta={tx(`${P.arcs.length}シリーズ・${P.arcs.reduce((a, x) => a + x.eps.length, 0)}本`, `${P.arcs.length} series · ${P.arcs.reduce((a, x) => a + x.eps.length, 0)} episodes`)}>
            {["wine", "history"].map((kd) => (
              <div key={kd}>
                <div className="sw-sub-h">{kd === "wine" ? tx("ワイン", "Wine") : tx("歴史", "History")}</div>
                {P.arcs.filter((a) => a.kind === kd).map((a) => (
                  <div key={a.id} className="sw-arc" style={{ "--c": KC[kd] }}>
                    <b style={{ fontSize: 15.5 }}>{a.title}</b><span className="sw-sm">{tx(`　${a.eps.length}本`, `  ${a.eps.length} episodes`)}</span>
                    <div className="sw-sm" style={{ color: "var(--ink2)", marginTop: 2 }}>{a.story}</div>
                    <div className="sw-arc-eps">{a.eps.map((id, i) => <React.Fragment key={id}>{i ? <i>→</i> : null}<EpLink id={id} onOpen={openEp} /></React.Fragment>)}</div>
                  </div>
                ))}
              </div>
            ))}
            <div className="sw-sub-h">{tx("ワイン×歴史の交差回", "Wine × history crossover episodes")}</div>
            {P.cross.map(([a, b, t], i) => <div key={i} className="sw-sm" style={{ color: "var(--ink2)", margin: "4px 0" }}>・{t}　<EpLink id={a} onOpen={openEp} /><EpLink id={b} onOpen={openEp} /></div>)}
          </Fold>
          <Fold id="plan:weeks" n={6} title={tx("週ごとの公開表", "Weekly schedule")} meta={tx(`${P.weeks.length}週・特集はワイン1本＋歴史1本／週`, `${P.weeks.length} weeks · features: 1 wine + 1 history a week`)} def={false}>
            {M1 && go ? <div className="sw-note info" style={{ margin: "0 0 10px", display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }}><span><b>{tx(`第1〜${M1.weeks.length}週は台本があります　`, `Weeks 1–${M1.weeks.length} have scripts: `)}</b>{tx("ナレーション・画面の文字・映像・概要欄・公開前チェックまで", "narration, on-screen text, footage, description and pre-publish checks")}</span><button className="sw-btn" onClick={() => go("m1")}>{tx("台本を開く", "Open scripts")}</button></div> : null}
            <p className="sw-sm" style={{ margin: "0 0 8px" }}>{tx("各週の特集企画から、ショート（15〜30秒と60秒）・カルーセル・3分版を作ります。長尺と note は、ワインと歴史を週ごとに入れ替えます（長尺はフェーズ1の第4週から、note はフェーズ2から）。記念日の欄は、その週に記念日がある企画で、ショートを1本差し込みます。", "From each week's featured episodes, make shorts (15–30 s and 60 s), a carousel and a 3-minute version. Long-form and note alternate between wine and history each week (long-form from week 4 of phase 1, note from phase 2). The anniversary column adds one short for an episode whose anniversary falls that week.")}</p>
            {months.map(([m, ws], mi) => (
              <Fold key={m} id={"plan:m:" + m} title={tx(`${Number(m.slice(0, 4))}年${Number(m.slice(5, 7))}月`, `${MONTH_EN[Number(m.slice(5, 7)) - 1]} ${Number(m.slice(0, 4))}`)} meta={tx(`${ws.length}週・フェーズ${[...new Set(ws.map((w) => w.phase))].join("・")}`, `${ws.length} weeks · phase ${[...new Set(ws.map((w) => w.phase))].join(", ")}`)} def={m === nowM || (mi === 0 && !months.some(([x]) => x === nowM))}>
                {ws.map((w) => (
                  <div key={w.n} className="sw-wk">
                    <div><div style={{ fontWeight: 800 }}>{tx(`第${w.n}週`, `Week ${w.n}`)}</div><div className="sw-wk-h">{tx(`${md(w.start)}〜・フェーズ${w.phase}`, `From ${md(w.start)} · phase ${w.phase}`)}</div></div>
                    <div><div className="sw-wk-h">{tx("歴史の特集", "History feature")}{w.history ? tx(`（${arcT[w.history.arc].title}）`, ` (${arcT[w.history.arc].title})`) : ""}</div>{w.history ? <EpLink id={w.history.ep} onOpen={openEp} /> : "—"}</div>
                    <div><div className="sw-wk-h">{tx("ワインの特集", "Wine feature")}{w.wine ? tx(`（${arcT[w.wine.arc].title}）`, ` (${arcT[w.wine.arc].title})`) : ""}</div>{w.wine ? <EpLink id={w.wine.ep} onOpen={openEp} /> : "—"}</div>
                    <div>
                      <div className="sw-wk-h">{tx("長尺：", "Long-form: ")}{w.long ? "" : "—"}{w.long ? <EpLink id={w.long} onOpen={openEp} /> : null}</div>
                      <div className="sw-wk-h">{tx("note：", "note: ")}{w.note ? "" : "—"}{w.note ? <EpLink id={w.note} onOpen={openEp} /> : null}</div>
                      {w.anniv.length ? <div className="sw-wk-h">{tx("記念日：", "Anniversaries: ")}{w.anniv.map((a) => <span key={a.ep} style={{ display: "inline-block" }}>{md(a.date)} <EpLink id={a.ep} onOpen={openEp} /></span>)}</div> : null}
                    </div>
                  </div>
                ))}
              </Fold>
            ))}
            {(P.rest || []).length ? <p className="sw-sm" style={{ margin: "8px 0 0" }}>{tx(`シリーズに入れていない${P.rest.length}本は、記念日の回や、反応を見て足す控えとして使います。`, `The ${P.rest.length} episodes outside any series are kept in reserve for anniversaries or to add based on audience response.`)}</p> : null}
          </Fold>
          <Fold id="plan:weekly" n={7} title={tx("1週間の作業の流れ", "Weekly workflow")} def={false}>
            {P.weekly.map(([d, t], i) => <div key={i} className="sw-todo" style={{ gridTemplateColumns: "52px 1fr" }}><span className="sw-todo-n" style={{ width: 44 }}>{dowL(d)}</span><span style={{ fontSize: 14 }}>{t}</span></div>)}
          </Fold>
          <Fold id="plan:measure" n={8} title={tx("測り方と見直しのルール", "Metrics & review rules")} def={false}>
            {P.measure.map(([l, m, r], i) => <div key={i} className="sw-rule"><b>{l}</b><div className="sw-sm" style={{ color: "var(--ink2)" }}>{tx("測る：", "Measure: ")}{m}</div><div className="sw-sm">{tx("見直し：", "Review: ")}{r}</div></div>)}
          </Fold>
        </FoldSig.Provider>
        <p className="sw-sm" style={{ marginTop: 10 }}>{P.note}</p>
      </div>
    );
  }

  // ----- 発信プラン（The Origins 版）。原稿は data/sidework/plan_tc.json、道具は data/sidework/plan_tc.py。旧プラン（PlanOld）は下に畳んで残す -----
  const ORG_IDS = new Set(((SW_DATA.origins || {}).themes || []).map((t) => t.id));
  function PlanPage({ openEp, go }) {
    const [sig, setAll] = useFoldSig();
    const [s, put] = useTc();
    const [cat, setCat] = useState("all");
    const [only, setOnly] = useState("all");
    const N = SW_DATA.plan_tc || null;
    if (!N) return PLAN ? <div><Head kick={tx("02 企画する", "02 PLAN")} title={tx("発信プラン", "Publishing plan")} /><PlanOld openEp={openEp} go={go} /></div> : <div><Head kick={tx("02 企画する", "02 PLAN")} title={tx("発信プラン", "Publishing plan")} lede={tx("計画のデータがありません。", "No plan data.")} /></div>;
    const mt = N.month_targets, ppt = N.posts_per_theme;
    const md = (iso) => `${Number(iso.slice(5, 7))}/${Number(iso.slice(8, 10))}`;
    const TH = Object.fromEntries(N.themes.map((t) => [t.id, t]));
    const CAT = Object.fromEntries(N.cats);
    const sugg = {}; Object.entries(N.starter).forEach(([m, ids]) => ids.forEach((id) => { sugg[id] = m; }));
    const pk = s.theme || {};
    const picked = (t) => pk[t.id] === "on" ? true : pk[t.id] === "off" ? false : !!sugg[t.id];
    const nPick = N.themes.filter(picked).length;
    const need = Object.values(mt).reduce((a, x) => a + x.themes, 0);
    // 週ごとに、最初のテーマの案を順に割り当てる
    const slot = {}; Object.entries(N.starter).forEach(([m, ids]) => { let i = 0; N.weeks.filter((w) => w.start.startsWith(m)).forEach((w) => { slot[w.n] = ids.slice(i, i + w.themes); i += w.themes; }); });
    // 3月以降、週 after_per_week 本で続けたときに、ゲートのテーマ数に届く週
    const gateWeek = (() => { let cum = need; const d = new Date(N.weeks[N.weeks.length - 1].start + "T00:00:00Z"); for (let i = 0; i < 60 && cum < N.gate_themes; i++) { d.setUTCDate(d.getUTCDate() + 7); cum += N.after_per_week; } return { date: d.toISOString().slice(0, 10), cum }; })();
    const maxMin = Math.max(...N.steps.map((x) => x.jan));
    const months = Object.keys(mt);
    const list = N.themes.filter((t) => (cat === "all" || t.cat === cat) && (only === "all" || (only === "pick" ? picked(t) : only === "pre" ? !!t.pre : true)));
    const PC = { light: "#F59E0B", core: "#4F46E5" };
    const mLabel = (m) => tx(`${Number(m.slice(5, 7))}月`, MONTH_EN[Number(m.slice(5, 7)) - 1]);
    return (
      <div>
        <Head kick={tx("02 企画する", "02 PLAN")} title={tx("発信プラン（The Origins 版）", "Publishing plan (The Origins)")} lede={N.lead} right={<span className="sw-sm">{tx(`${N.as_of} 作成`, `Made ${N.as_of}`)}</span>} />
        <TcJaOnly />
        <div className="sw-g sw-g4">
          <div className="sw-card"><div className="sw-sm">{tx("1〜2月に作るテーマ", "Themes in Jan–Feb")}</div><div className="sw-big">{need}<small style={{ fontSize: 14, marginLeft: 4 }}>{tx(`テーマ・${need * ppt}投稿`, `themes · ${need * ppt} posts`)}</small></div></div>
          <div className="sw-card"><div className="sw-sm">{tx("1テーマの制作時間", "Time per theme")}</div><div className="sw-big">{mt[months[0]].min}<small style={{ fontSize: 14, margin: "0 6px" }}>→</small>{mt[months[1]].min}<small style={{ fontSize: 14, marginLeft: 4 }}>{tx("分", "min")}</small></div></div>
          <div className="sw-card"><div className="sw-sm">{tx("展開ゲート", "Expansion gate")}</div><div className="sw-big">{N.gate_themes}<small style={{ fontSize: 14, marginLeft: 4 }}>{tx("テーマ", "themes")}</small></div><div className="sw-sm">{tx(`週${N.after_per_week}本を続けると ${md(gateWeek.date)} の週に累計${gateWeek.cum}（仮）`, `At ${N.after_per_week}/week: reached the week of ${md(gateWeek.date)} (${gateWeek.cum} total, assumed)`)}</div></div>
          <div className="sw-card"><div className="sw-sm">{tx("選んだ題材", "Themes picked")}</div><div className="sw-big" style={{ color: nPick >= need ? "var(--ok)" : "var(--warn)" }}>{nPick}<small style={{ fontSize: 14, marginLeft: 4 }}>/ {need}</small></div><div className="sw-sm">{tx(`候補 ${N.themes.length}件から・台本の下書き ${ORG_IDS.size}件`, `from ${N.themes.length} candidates · ${ORG_IDS.size} scripts drafted`)}</div></div>
        </div>
        <div className="sw-g sw-g2">
          <div className="sw-note info" style={{ margin: 0 }}><b>{tx("計画書に書いてあること", "From the plan")}</b>{N.fixed.map((x) => <div key={x}>・{x}</div>)}<div style={{ marginTop: 6 }}><button type="button" className="sw-mu-go" onClick={() => go("roadmap")}>{tx("ロードマップ", "Roadmap")} →</button>　<button type="button" className="sw-mu-go" onClick={() => go("lines")}>{tx("媒体・制作ツール", "Channels & tools")} →</button></div></div>
          <div className="sw-note warn" style={{ margin: 0 }}><b>{tx("このプランで置いた仮説", "Assumptions made here")}</b>{N.assume.map((x) => <div key={x}>・{x}</div>)}</div>
        </div>
        <div className="sw-epd-bar"><FoldAll onSet={setAll} /></div>
        <FoldSig.Provider value={sig}>
          <Fold id="pt:who" n={1} title={tx("狙う層と4つのアカウント", "Audiences & the four accounts")} meta={tx(`${N.personas.length}層・${N.accounts.length}アカウント`, `${N.personas.length} audiences · ${N.accounts.length} accounts`)}>
            <div className="sw-tc-acc" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,200px),1fr))", marginBottom: 12 }}>{N.accounts.map(([lg, m]) => <span key={lg + m}><b>The Origins</b>{lg}・{m}</span>)}</div>
            <div className="sw-g sw-g3" style={{ marginBottom: 0 }}>
              {N.personas.map((p) => (
                <div key={p.id} className="sw-persona" style={{ "--c": PC[p.layer] }}>
                  <h4><span className={"sw-lyr " + (p.layer === "light" ? "l" : "c")} style={{ marginRight: 8 }}>{p.layer === "light" ? tx("ライト", "Casual") : tx("コア", "Core")}</span>{p.name}</h4>
                  <div style={{ fontSize: 14 }}>{p.who}</div>
                  <dl className="sw-kv">
                    <dt>{tx("求めるもの", "Wants")}</dt><dd>{p.needs.join("／")}</dd>
                    <dt>{tx("出す形", "Formats")}</dt><dd>{p.formats.join("／")}</dd>
                    <dt>{tx("語り口", "Tone")}</dt><dd>{p.tone}</dd>
                    <dt>{tx("避ける", "Avoid")}</dt><dd>{p.avoid.join("／")}</dd>
                    <dt>{tx("確かめ方", "How to check")}</dt><dd>{p.check}</dd>
                  </dl>
                </div>
              ))}
            </div>
          </Fold>
          <Fold id="pt:steps" n={2} title={tx(`1つのテーマから${ppt}つの投稿を作る`, `One theme → ${ppt} posts`)} meta={tx(`${N.steps.length}工程・${mt[months[0]].min}分 → ${mt[months[1]].min}分`, `${N.steps.length} steps · ${mt[months[0]].min} → ${mt[months[1]].min} min`)}>
            <p className="sw-sm" style={{ margin: "0 0 6px" }}><i className="sw-tc-lg" style={{ background: "#BFD3F6" }} />{tx(`1月（合計${mt[months[0]].min}分）`, `Jan (${mt[months[0]].min} min)`)}　<i className="sw-tc-lg" style={{ background: "var(--blue)" }} />{tx(`2月（合計${mt[months[1]].min}分）`, `Feb (${mt[months[1]].min} min)`)}　{tx("分数は目安の案。試作の実測で直す。", "Minutes are a proposed guide; adjust from the trial.")}</p>
            {N.steps.map((x, i) => (
              <div key={x.t} className="sw-pt-step">
                <span className="sw-todo-n">{i + 1}</span>
                <div style={{ minWidth: 0 }}><b style={{ fontSize: 14.5 }}>{x.t}</b><div className="sw-sm">{x.d}</div><div className="sw-sm" style={{ color: "var(--ink2)" }}>{x.tool}{x.go && PAGE_NAME[x.go] ? <span>　<button type="button" className="sw-mu-go" onClick={() => go(x.go)}>{tx(PAGE_NAME[x.go][0], PAGE_NAME[x.go][1])} →</button></span> : null}</div></div>
                <div className="bars"><span><i style={{ width: `${x.jan / maxMin * 100}%`, background: "#BFD3F6" }} /><b>{x.jan}{tx("分", "m")}</b></span><span><i style={{ width: `${x.feb / maxMin * 100}%`, background: "var(--blue)" }} /><b>{x.feb}{tx("分", "m")}</b></span></div>
              </div>
            ))}
          </Fold>
          <Fold id="pt:funnel" n={3} title={tx("公開の流れ", "Publishing flow")} meta={N.funnel.map((f) => f.stage).join(" → ")}>
            <div className="sw-funnel">{N.funnel.map((f, i) => <div key={f.stage}><span className="sw-sm" style={{ fontWeight: 800 }}>{i + 1}. {f.prio}</span><b>{f.stage}</b><div style={{ fontSize: 13.5, margin: "4px 0" }}>{f.what}</div><div className="sw-sm">{tx("ねらい：", "Aim: ")}{f.aim}</div><div className="sw-sm">{tx("測る：", "Measure: ")}{f.measure}</div><div className="sw-sm" style={{ fontWeight: 800, color: "var(--ink2)" }}>{f.when}</div></div>)}</div>
          </Fold>
          <Fold id="pt:phase" n={4} title={tx("進め方（フェーズ0〜4）", "Phases 0–4")} meta={`${N.phases[0].from.slice(0, 7)}${tx("〜", "–")}${N.phases[N.phases.length - 1].to.slice(0, 7)}`}>
            {N.phases.map((p) => (
              <div key={p.n} className="sw-ph">
                <h4>{tx(`フェーズ${p.n}　${p.name}`, `Phase ${p.n}: ${p.name}`)}<span className="sw-sm" style={{ marginLeft: 8, fontWeight: 600 }}>{p.from}{tx("〜", "–")}{p.to}</span><span className="sw-pill" style={{ marginLeft: 8, color: p.src === "plan" ? "var(--blue-d)" : "var(--warn)", background: p.src === "plan" ? "var(--blue-soft)" : "var(--warn-soft)" }}>{p.src === "plan" ? tx("計画書どおり", "From the plan") : tx("このプランの仮説", "Assumption")}</span></h4>
                <div style={{ fontSize: 14 }}>{tx("ねらい：", "Aim: ")}{p.goal}</div>
                <ul>{p.do.map((x, i) => <li key={i}>{x}</li>)}</ul>
                <div className="sw-sm"><b style={{ color: "var(--ink2)" }}>{tx("次へ進む目安", "When to move on")}</b>{tx("　", " ")}{p.next}</div>
              </div>
            ))}
          </Fold>
          <Fold id="pt:weeks" n={5} title={tx("週ごとの本数（1〜2月）", "Weekly volume (Jan–Feb)")} meta={tx(`${N.weeks.length}週・${need}テーマ・${need * ppt}投稿`, `${N.weeks.length} weeks · ${need} themes · ${need * ppt} posts`)}>
            {months.map((m) => { const t = mt[m]; const ws = N.weeks.filter((w) => w.start.startsWith(m)); const hrs = t.themes * t.min / 60; return (
              <div key={m} style={{ marginBottom: 12 }}>
                <div className="sw-sub-h">{mLabel(m)}{tx(`　${t.themes}テーマ・${t.posts}投稿・1テーマ${t.min}分以内`, ` — ${t.themes} themes · ${t.posts} posts · ≤${t.min} min each`)}<span className="sw-sm" style={{ fontWeight: 600, marginLeft: 8 }}>{tx(`制作の合計 約${hrs}時間（週あたり約${Math.round(hrs / ws.length * 10) / 10}時間）`, `≈${hrs} h total (≈${Math.round(hrs / ws.length * 10) / 10} h/week)`)}</span></div>
                {ws.map((w) => (
                  <div key={w.n} className="sw-pt-wk">
                    <div><div style={{ fontWeight: 800 }}>{tx(`第${w.n}週`, `Week ${w.n}`)}</div><div className="sw-wk-h">{tx(`${md(w.start)}〜`, `From ${md(w.start)}`)}</div></div>
                    <div><b>{w.themes}</b><span className="sw-sm">{tx("テーマ", " themes")}</span><div className="sw-wk-h">{w.themes * ppt}{tx("投稿", " posts")}</div></div>
                    <div><div className="sw-wk-h">{tx("題材の案", "Suggested themes")}</div>{(slot[w.n] || []).map((id) => <span key={id} className="sw-chip" style={{ display: "inline-block", margin: "2px 4px 2px 0", ...(picked(TH[id]) ? null : { textDecoration: "line-through", opacity: 0.55 }) }}>{TH[id].q}</span>)}</div>
                  </div>
                ))}
              </div>
            ); })}
            <div className="sw-note info">{tx(`週10〜15時間のうち、制作に使うのは1月が週7.5時間前後、2月が週4.5時間前後の計算です。残りは、1月は競合調査の続きと手順の見直しに、2月は共通リサーチ基盤と記事5本の下書きに回します。3月以降の本数は計画書に書かれていないので、週${N.after_per_week}テーマを続ける仮定を置いています。その場合、${md(gateWeek.date)} の週に累計${gateWeek.cum}テーマで、ゲートの${N.gate_themes}テーマに届きます。`, `Of 10–15 h/week, production takes about 7.5 h/week in January and 4.5 h/week in February; the rest goes to research, the shared platform and article drafts. Volume from March is not in the plan, so ${N.after_per_week} themes/week is assumed, reaching ${gateWeek.cum} themes in the week of ${md(gateWeek.date)}.`)}</div>
          </Fold>
          <Fold id="pt:themes" n={6} title={tx("題材の候補（The Origins）", "Theme candidates (The Origins)")} meta={tx(`${N.themes.length}件・選んだ ${nPick} / ${need}`, `${N.themes.length} · picked ${nPick} / ${need}`)}>
            <div className="sw-note warn" style={{ marginBottom: 10 }}>{N.theme_note}</div>
            <div className="sw-chips" style={{ marginBottom: 8 }}>
              <button type="button" className={"sw-pt-cat" + (cat === "all" ? " on" : "")} onClick={() => setCat("all")}>{tx("すべて", "All")} {N.themes.length}</button>
              {N.cats.map(([k, l]) => <button key={k} type="button" className={"sw-pt-cat" + (cat === k ? " on" : "")} onClick={() => setCat(k)}>{l} {N.themes.filter((t) => t.cat === k).length}</button>)}
            </div>
            <Seg value={only} onChange={setOnly} options={[["all", tx("すべて", "All")], ["pick", tx(`選んだもの ${nPick}`, `Picked ${nPick}`)], ["pre", tx(`下調べ済み ${N.themes.filter((t) => t.pre).length}`, `Pre-researched ${N.themes.filter((t) => t.pre).length}`)]]} />
            <div className="sw-pt-th">
              {list.map((t) => (
                <label key={t.id} className={picked(t) ? "on" : ""}>
                  <input type="checkbox" checked={picked(t)} onChange={(e) => put("theme", t.id, e.target.checked ? "on" : "off")} />
                  <span className="q">{t.q}</span>
                  <span className="tg">
                    <span className="sw-chip">{CAT[t.cat]}</span>
                    {sugg[t.id] ? <span className="sw-pill" style={{ color: "var(--blue-d)", background: "var(--blue-soft)" }}>{tx(`${Number(sugg[t.id].slice(5, 7))}月の案`, `${MONTH_EN[Number(sugg[t.id].slice(5, 7)) - 1]} pick`)}</span> : null}
                    {t.alc ? <span className="sw-pill" style={{ color: "var(--wine)", background: "var(--wine-soft)" }} title={tx("各媒体の酒類の決まりを確かめてから出す", "Check each platform's alcohol rules first")}>{tx("酒", "Alcohol")}</span> : null}
                    {ORG_IDS.has(t.id) ? <button type="button" className="sw-pill" style={{ color: "#fff", background: "var(--blue)", border: 0, cursor: "pointer", fontFamily: "inherit" }} onClick={(e) => { e.preventDefault(); go("origins"); }}>{tx("台本あり →", "Script →")}</button> : null}
                    {t.pre ? <span className="sw-pill" style={{ color: "var(--ok)", background: "var(--ok-soft)" }}>{tx("下調べ済み", "Pre-researched")}</span> : null}
                    {(t.pre || []).map((id) => <EpLink key={id} id={id} onOpen={openEp} />)}
                  </span>
                </label>
              ))}
              {!list.length ? <p className="sw-sm">{tx("当てはまる題材がありません。", "No themes match.")}</p> : null}
            </div>
            <p className="sw-sm" style={{ margin: "8px 0 0" }}>{tx("選んだ印はこの端末だけに保存されます。週の表の題材の案は、印を外すと取り消し線になります。", "Picks are saved on this device only; unpicked suggestions are struck through in the weekly table.")}</p>
          </Fold>
          <Fold id="pt:weekly" n={7} title={tx("1週間の作業の流れ", "Weekly workflow")} def={false}>
            {N.weekly.map(([d, t], i) => <div key={i} className="sw-todo" style={{ gridTemplateColumns: "60px 1fr" }}><span className="sw-todo-n" style={{ width: 52 }}>{dowL(d)}</span><span style={{ fontSize: 14.5 }}>{t}</span></div>)}
          </Fold>
          <Fold id="pt:measure" n={8} title={tx("測る数字と見直しのルール", "Metrics & review rules")} def={false}>
            {N.measure.map(([l, m, r], i) => <div key={i} className="sw-rule"><b>{l}</b><div className="sw-sm" style={{ color: "var(--ink2)" }}>{tx("測る：", "Measure: ")}{m}</div><div className="sw-sm" style={{ color: "var(--ink2)" }}>{tx("見直す：", "Review: ")}{r}</div></div>)}
          </Fold>
          {PLAN ? (
            <Fold id="pt:old" n={9} title={tx("旧計画（2026年10月版・参考）", "Earlier plan (October 2026, for reference)")} meta={tx("ワイン・歴史の層分け、シリーズの並び、記念日つきの週表", "Wine/history audiences, series order, weekly table with anniversaries")} def={false}>
              <div className="sw-note warn" style={{ marginBottom: 10 }}>{tx("2026年11月に公開を始める前提で作った計画です。時期は使いません。シリーズの物語の並びと記念日の表は、Tipping Points（2027年9月に試作）の題材選びの参考になります。", "Made on the assumption of a November 2026 launch; ignore its dates. The series order and anniversary table are useful when choosing Tipping Points topics (trial in September 2027).")}</div>
              <PlanOld openEp={openEp} go={go} />
            </Fold>
          ) : null}
        </FoldSig.Provider>
        <p className="sw-sm" style={{ marginTop: 10 }}>{N.note}</p>
      </div>
    );
  }

  // ---------- 03 作る：The Origins の台本（最初のテーマの下調べと、30〜60秒の日英台本の下書き） ----------
  // 原稿は data/sidework/origins.json、道具は data/sidework/origins.py。事実の形は企画帳と同じ（verified・v.verdict）。
  // 企画帳に企画がある題材（ep）は、企画帳の事実をそのまま使う（原文で確かめた印も企画帳と同じキー）。
  const ORG = SW_DATA.origins || null;
  const orgFacts = (t) => t.ep ? ((EPS.find((e) => e.id === t.ep) || {}).facts || []).map((f, j) => ({ ...f, key: `${(EPS.find((e) => e.id === t.ep) || {}).kind}/${t.ep}/${j}` })) : (t.facts || []).map((f, j) => ({ ...f, key: `origins/${t.id}/${j}` }));
  const orgText = (rows) => rows.map((r) => r.line).join("\n");
  // 題材ごとの公開前チェック（印は sw:tc:v1 の pre:<題材> に覚える）。alc は酒の題材だけに出す
  const ORG_PRE = [
    { k: "disp", ja: "諸説・伝説として扱う点を、台本で断定していない", en: "Disputed points and legends are not stated as fact" },
    { k: "src", ja: "格 C（Wikipedia など）だけが根拠の事実を、事典か公式の資料でも確かめた", en: "Facts resting only on tier C sources were also checked in an encyclopedia or official source" },
    { k: "en", ja: "英語版の固有名詞・年・単位を、日本語版と照らした", en: "Names, years and units in the English version match the Japanese" },
    { k: "vis", ja: "画に、実在の人物の肖像・会社のロゴ・商標・既存の作品を使っていない", en: "Visuals use no real likenesses, logos, trademarks or existing works" },
    { k: "ai", ja: "各媒体の決まりに沿って、AI生成の表示を付けた", en: "AI-generated content is labelled as each platform requires" },
    { k: "alc", alc: true, ja: "酒の題材：各媒体の酒類の決まりを公式で確かめ、飲酒を勧める表現・20歳未満を想起させる表現がない", en: "Alcohol topic: platform alcohol rules checked; nothing encourages drinking or evokes minors" },
  ];
  const ORG_ALC = (SW_DATA.media || []).filter((x) => /^(YouTube|Instagram)/.test(x.name) && x.alcohol);
  // 出典の格（S〜D）の内訳を1本の帯で見せる（色と名前は TIER_INFO）
  function OrgTierBar({ facts, h }) {
    const c = { S: 0, A: 0, B: 0, C: 0, D: 0 }; facts.forEach((f) => { c[f.tier || "D"]++; });
    const n = facts.length || 1;
    const lab = Object.keys(c).filter((k) => c[k]).map((k) => `${k} ${TIER_INFO[k][0]} ${c[k]}`).join("・");
    return (
      <div role="img" aria-label={tx(`出典の格の内訳：${lab}`, `Source tiers: ${lab}`)} title={lab} style={{ display: "flex", height: h || 8, borderRadius: 99, overflow: "hidden", background: "var(--line2)" }}>
        {Object.keys(c).filter((k) => c[k]).map((k) => <i key={k} style={{ width: `${c[k] / n * 100}%`, background: TIER_INFO[k][1] }} />)}
      </div>
    );
  }
  function OriginsPage({ checked, toggle, openEp, go }) {
    const [sig, setAll] = useFoldSig();
    const N = SW_DATA.plan_tc || null;
    const [mon, setMon] = useState("all");
    const [cat, setCat] = useState("all");
    const [q, setQ] = useState("");
    const [tc, putTc] = useTc();
    if (!ORG || !N) return <div><Head kick={tx("03 作る", "03 MAKE")} title={tx("The Origins の台本", "The Origins scripts")} lede={tx("台本のデータがありません。", "No script data.")} /></div>;
    const CAT = Object.fromEntries(N.cats);
    const TH = Object.fromEntries(N.themes.map((t) => [t.id, t]));
    const order = []; Object.entries(N.starter).forEach(([m, ids]) => ids.forEach((id, i) => order.push([id, m, i + 1])));
    const byId = Object.fromEntries(ORG.themes.map((t) => [t.id, t]));
    const qq = q.trim().toLowerCase();
    const hit = (t) => (cat === "all" || (TH[t.id] || {}).cat === cat) && (!qq || [t.q, t.title_ja, t.title_en, t.answer].join(" ").toLowerCase().includes(qq));
    // 1月・2月の案は発信プランの順、そのほかの候補は分野ごとに id 順
    const rows = order.filter(([id, m]) => byId[id] && (mon === "all" || m === mon) && hit(byId[id])).map(([id, m, i]) => ({ t: byId[id], m, i }));
    const extra = mon === "all" || mon === "rest" ? ORG.themes.filter((t) => !order.some(([id]) => id === t.id) && hit(t)) : [];
    const allF = ORG.themes.flatMap((t) => orgFacts(t));
    const okN = allF.filter((f) => f.verified || checked[f.key]).length;
    const mLabel = (m) => tx(`${Number(m.slice(5, 7))}月`, MONTH_EN[Number(m.slice(5, 7)) - 1]);
    const refs = (fs) => (fs || []).length ? <span className="sw-org-ref">{fs.map((x) => x + 1).join("・")}</span> : null;
    const card = ({ t, m, i }) => {
      const facts = orgFacts(t);
      const ok = facts.filter((f) => f.verified || checked[f.key]).length;
      const chars = t.script_ja.reduce((a, r) => a + r.line.length, 0);
      const words = t.script_en.reduce((a, r) => a + r.line.split(/\s+/).filter(Boolean).length, 0);
      const weak = new Set(); facts.forEach((f, j) => { if (!(f.verified || checked[f.key])) weak.add(j); });
      const p = TH[t.id] || {};
      const pre = tc["pre:" + t.id] || {};
      const items = ORG_PRE.filter((x) => !x.alc || p.alc);
      const nPre = items.filter((x) => pre[x.k]).length;
      const ready = ok === facts.length && nPre === items.length;
      return (
        <Fold key={t.id} id={"org:" + t.id} title={t.title_ja} meta={tx(`${m ? mLabel(m) + "の案" + i + "・" : ""}事実 ${ok} / ${facts.length} 原文で確認・公開前チェック ${nPre} / ${items.length}${ready ? "・公開できる状態" : ""}`, `${m ? mLabel(m) + " #" + i + " · " : ""}facts ${ok} / ${facts.length} · pre-publish ${nPre} / ${items.length}${ready ? " · ready" : ""}`)} def={false}>
          <div className="sw-chips" style={{ marginBottom: 8 }}>
            {p.cat ? <span className="sw-chip">{CAT[p.cat]}</span> : null}
            {p.alc ? <span className="sw-pill" style={{ color: "var(--wine)", background: "var(--wine-soft)" }}>{tx("酒", "Alcohol")}</span> : null}
            {t.ep ? <span className="sw-pill" style={{ color: "var(--ok)", background: "var(--ok-soft)" }}>{tx("企画帳の事実を使用", "Uses episode facts")}</span> : null}
            {t.ep ? <EpLink id={t.ep} onOpen={openEp} /> : null}
            {t.ep_ref ? <span className="sw-sm" style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>{tx("元の企画（企画帳）", "Source episode")}<EpLink id={t.ep_ref} onOpen={openEp} /></span> : null}
          </div>
          <div className="sw-bighook" style={{ fontSize: 16 }}><span className="sw-sm" style={{ display: "block", fontWeight: 800 }}>{tx("答えを一言で", "The answer in a line")}</span>{t.answer}</div>
          <div className="sw-sub-h">{tx("事実と出典", "Facts & sources")}<span className="sw-sm" style={{ fontWeight: 600, marginLeft: 8 }}>{tx(`原文で確認 ${ok} / ${facts.length}`, `Checked ${ok} / ${facts.length}`)}</span></div>
          <div className="sw-bar" style={{ marginBottom: 4 }}><i style={{ width: `${facts.length ? ok / facts.length * 100 : 0}%` }} /></div>
          <div style={{ display: "flex", alignItems: "center", gap: 8, margin: "2px 0 6px" }}><span className="sw-sm" style={{ flexShrink: 0 }}>{tx("出典の格", "Source tiers")}</span><div style={{ flex: 1 }}><OrgTierBar facts={facts} h={6} /></div></div>
          {facts.map((f, j) => (
            <label key={j} className="sw-fact" style={f.verified ? { cursor: "default" } : null}>
              <input type="checkbox" checked={!!(f.verified || checked[f.key])} disabled={!!f.verified} onChange={() => toggle(f.key)} aria-label={tx("原文で確認した", "Checked in the original")} />
              <span><b className="sw-fnum">{j + 1}</b><TierTag t={f.tier} />{f.t}
                <span className="sw-sm" style={{ display: "block" }}>{f.src} <Ext url={f.url}>{tx("開く", "Open")}</Ext><Badge v={!!(f.verified || checked[f.key])} /><VTag v={f.v} />{f.t_old ? <span className="sw-up warn" title={tx(`直す前：${f.t_old}`, `Before: ${f.t_old}`)}>{tx("照合で文面を修正", "Wording fixed in check")}</span> : null}{f.src_old ? <span className="sw-up" title={tx(`付け替える前：${f.src_old}`, `Before: ${f.src_old}`)}>{tx("出典を付け替え", "Source replaced")}</span> : null}</span>
                {f.v && (f.v.quote || []).length ? (Array.isArray(f.v.quote) ? f.v.quote : [f.v.quote]).map((q, k) => <span key={k} className="sw-vq" style={{ display: "block" }}>{q}</span>) : null}
                {f.also ? <span className="sw-sm" style={{ display: "block", marginTop: 4 }}><span className="sw-up warn" style={{ marginLeft: 0, marginRight: 6 }} title={f.also.note || ""}>{tx("別の出典と説明が分かれる", "Another source differs")}</span><TierTag t={f.also.tier} />{f.also.src} <Ext url={f.also.url}>{tx("開く", "Open")}</Ext>{(f.also.quote || []).map((q, k) => <span key={k} className="sw-vq" style={{ display: "block" }}>{q}</span>)}</span> : null}
              </span>
            </label>
          ))}
          {(t.disputed || []).length ? <div className="sw-note warn" style={{ marginTop: 10 }}><b>{tx("諸説・伝説として扱う点", "Treat as disputed or legend")}</b>{t.disputed.map((x, k) => <div key={k}>・{x}</div>)}</div> : null}
          <div className="sw-sub-h" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10, flexWrap: "wrap" }}><span>{tx(`台本（日本語）　${chars}字・約${Math.round(chars / 5)}秒`, `Script (Japanese) — ${chars} chars · ≈${Math.round(chars / 5)} s`)}</span><M1Copy text={orgText(t.script_ja)} /></div>
          <div className="sw-org-rows">
            <div className="hd"><span>{tx("ナレーション", "Narration")}</span><span>{tx("テロップ", "On-screen text")}</span><span>{tx("画", "Visual")}</span></div>
            {t.script_ja.map((r, k) => <div key={k}><span>{r.line}{refs(r.facts)}{(r.facts || []).some((x) => weak.has(x)) ? <span className="sw-up warn" title={tx("この行の根拠に、原文でまだ確かめていない事実がある", "A fact behind this line is not yet checked in the original")}>{tx("要原文確認", "Check original")}</span> : null}</span><span style={{ fontWeight: 700 }}>{r.telop}</span><span className="sw-sm">{r.visual}</span></div>)}
          </div>
          <div className="sw-sub-h" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10, flexWrap: "wrap" }}><span>{tx(`台本（英語）　${words}語`, `Script (English) — ${words} words`)}　<span style={{ fontWeight: 600 }}>{t.title_en}</span></span><M1Copy text={orgText(t.script_en)} /></div>
          <div className="sw-org-rows en">
            <div className="hd"><span>Narration</span><span>On-screen text</span></div>
            {t.script_en.map((r, k) => <div key={k}><span>{r.line}{refs(r.facts)}</span><span style={{ fontWeight: 700 }}>{r.telop}</span></div>)}
          </div>
          {t.caution ? <div className="sw-note info" style={{ marginTop: 10 }}><b>{tx("公開前の注意　", "Before publishing: ")}</b>{t.caution}</div> : null}
          {p.alc ? (
            <div className="sw-note warn" style={{ marginTop: 10 }}>
              <b>{tx("酒の題材：媒体と表示の決まり", "Alcohol topic: platform and labelling rules")}</b>
              {ORG_ALC.map((x) => <div key={x.name} style={{ marginTop: 4 }}><b>{x.name}</b>　{x.alcohol} <Ext url={x.alcohol_url}>{tx("公式を開く", "Official page")}</Ext></div>)}
              {((SW_DATA.wine || {}).rules || []).slice(0, 2).map((r) => <div key={r.name} style={{ marginTop: 4 }}><b>{r.name}</b> <Ext url={r.url}>{tx("開く", "Open")}</Ext></div>)}
              <div style={{ marginTop: 4 }}>{tx("飲酒を勧める表現にしない・20歳未満を想起させない。決まりは変わるので、出す前に公式で確かめる。", "Do not encourage drinking or evoke minors. Rules change: check the official pages before posting.")}　<button type="button" className="sw-mu-go" onClick={() => go("rules")}>{tx("規制・リスク", "Rules & risks")} →</button></div>
            </div>
          ) : null}
          <div className="sw-sub-h" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10, flexWrap: "wrap" }}><span>{tx(`公開前チェック　${nPre} / ${items.length}`, `Pre-publish check — ${nPre} / ${items.length}`)}</span><span className="sw-pill" style={{ color: ready ? "var(--ok)" : "var(--warn)", background: ready ? "var(--ok-soft)" : "var(--warn-soft)" }}>{ready ? tx("公開できる状態", "Ready to publish") : ok < facts.length ? tx(`公開前（未確認の事実 ${facts.length - ok}件）`, `Not ready (${facts.length - ok} facts unchecked)`) : tx("公開前（チェックが残っている）", "Not ready (checks remaining)")}</span></div>
          <label className="sw-tc-ck row" style={{ cursor: "default" }}><input type="checkbox" checked={ok === facts.length} disabled readOnly /><span>{tx(`事実をすべて原文で確かめた（${ok} / ${facts.length}。上の「事実と出典」で印を付ける）`, `All facts checked in the original (${ok} / ${facts.length}; tick them above)`)}</span></label>
          {items.map((x) => <label key={x.k} className="sw-tc-ck row"><input type="checkbox" checked={!!pre[x.k]} onChange={(e) => putTc("pre:" + t.id, x.k, e.target.checked)} /><span>{tx(x.ja, x.en)}</span></label>)}
          <p className="sw-sm" style={{ margin: "4px 0 0" }}>{tx("印はこの端末だけに保存されます。動画ごとの手順の確認は「事実確認の関門」で行います。", "Ticks are saved on this device only. Run the per-video procedure in the fact-check gate.")}　<button type="button" className="sw-mu-go" onClick={() => go("gate")}>{tx("事実確認の関門", "Fact-check gate")} →</button></p>
          {(t.unverified || []).length ? <div className="sw-sm" style={{ marginTop: 8 }}><b style={{ color: "var(--ink2)" }}>{tx("確かめきれなかった点", "Not confirmed")}</b>{t.unverified.map((x, k) => <div key={k}>・{x}</div>)}</div> : null}
          {t.audit ? <div className="sw-sm" style={{ marginTop: 6 }}><b style={{ color: "var(--ink2)" }}>{tx("台本の監査　", "Script audit: ")}</b>{t.audit}</div> : null}
        </Fold>
      );
    };
    return (
      <div>
        <Head kick={tx("03 作る", "03 MAKE")} title={tx("The Origins の台本", "The Origins scripts")} lede={tx("発信プランの題材の候補すべてについて、出典を集めて事実を照合し、30〜60秒の日本語・英語の台本を下書きしたものです。原文で確かめていない事実が残る行には「要原文確認」と出ます。公開の前に、事実確認の関門を通してください。", "Sourced facts and 30–60 second Japanese and English script drafts for every theme candidate in the publishing plan. Lines that rely on facts not yet checked in the original are marked. Pass the fact-check gate before publishing.")} right={<span className="sw-sm">{tx(`${ORG.as_of} 時点`, `As of ${ORG.as_of}`)}</span>} />
        <TcJaOnly />
        <div className="sw-g sw-g4">
          <div className="sw-card"><div className="sw-sm">{tx("下書きがある題材", "Themes drafted")}</div><div className="sw-big">{ORG.themes.length}<small style={{ fontSize: 14, marginLeft: 4 }}>/ {N.themes.length}</small></div><div className="sw-sm">{tx(`1〜2月の案 ${order.filter(([id]) => byId[id]).length} / ${order.length}`, `Jan–Feb picks ${order.filter(([id]) => byId[id]).length} / ${order.length}`)}</div></div>
          <div className="sw-card"><div className="sw-sm">{tx("事実", "Facts")}</div><div className="sw-big">{allF.length}<small style={{ fontSize: 14, marginLeft: 4 }}>{tx("件", "")}</small></div></div>
          <div className="sw-card"><div className="sw-sm">{tx("原文で確認した事実", "Checked in the original")}</div><div className="sw-big" style={{ color: "var(--ok)" }}>{okN}<small style={{ fontSize: 14, marginLeft: 4 }}>/ {allF.length}</small></div><div className="sw-bar" style={{ marginTop: 8 }}><i style={{ width: `${allF.length ? okN / allF.length * 100 : 0}%` }} /></div></div>
          <div className="sw-card"><div className="sw-sm">{tx("公開できる状態の題材", "Themes ready to publish")}</div><div className="sw-big">{ORG.themes.filter((t) => { const fs = orgFacts(t); const pr = tc["pre:" + t.id] || {}; const its = ORG_PRE.filter((x) => !x.alc || (TH[t.id] || {}).alc); return fs.every((f) => f.verified || checked[f.key]) && its.every((x) => pr[x.k]); }).length}<small style={{ fontSize: 14, marginLeft: 4 }}>/ {ORG.themes.length}</small></div><div className="sw-sm">{tx(`台本 ${ORG.themes.length * 2}本（日・英）`, `${ORG.themes.length * 2} scripts (JA + EN)`)}</div></div>
        </div>
        <div className="sw-card sw-sec">
          <div className="sw-ch"><h2 className="sw-ct">{tx("分野ごとの題材と出典の格", "Themes and source tiers by category")}</h2><span className="sw-sm">{tx("行を押すとその分野だけ表示", "Tap a row to filter")}</span></div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginBottom: 10 }}>
            {Object.entries(TIER_INFO).map(([k, [l, c]]) => <span key={k} className="sw-sm" style={{ display: "inline-flex", alignItems: "center", gap: 4 }}><span className="sw-tier-s" style={{ background: c, margin: 0 }}>{k}</span>{l}</span>)}
          </div>
          {N.cats.map(([k, l]) => {
            const ts = ORG.themes.filter((t) => (TH[t.id] || {}).cat === k);
            if (!ts.length) return null;
            const fs = ts.flatMap((t) => orgFacts(t));
            const okc = fs.filter((f) => f.verified || checked[f.key]).length;
            return (
              <button key={k} type="button" onClick={() => setCat(cat === k ? "all" : k)} aria-pressed={cat === k}
                style={{ display: "grid", gridTemplateColumns: "minmax(0,150px) minmax(0,1fr) auto", gap: 10, alignItems: "center", width: "100%", textAlign: "left", background: cat === k ? "var(--accent-soft, rgba(37,99,235,.08))" : "transparent", border: 0, borderBottom: "1px solid var(--line)", padding: "7px 4px", cursor: "pointer", font: "inherit", color: "inherit" }}>
                <span style={{ fontSize: 13, fontWeight: 700 }}>{l} <span className="sw-sm">{tx(`${ts.length}題材`, `${ts.length}`)}</span></span>
                <OrgTierBar facts={fs} h={10} />
                <span className="sw-sm" style={{ textAlign: "right", whiteSpace: "nowrap" }}>{tx(`事実${fs.length}・確認${okc}`, `${fs.length} facts · ${okc} ok`)}</span>
              </button>
            );
          })}
          <p className="sw-sm" style={{ margin: "8px 0 0" }}>{tx("帯は、その分野の事実が頼る出典の格の内訳。S・Aが多いほど公的・専門の出典に支えられている。", "Each bar shows the mix of source tiers behind that category's facts; more S and A means more official or expert sources.")}</p>
        </div>
        <div className="sw-note warn sw-sec">{ORG.note}　<button type="button" className="sw-mu-go" onClick={() => go("gate")}>{tx("事実確認の関門", "Fact-check gate")} →</button>　<button type="button" className="sw-mu-go" onClick={() => go("planx")}>{tx("発信プラン", "Publishing plan")} →</button></div>
        <div className="sw-epd-bar"><Seg value={mon} onChange={setMon} options={[["all", tx("すべて", "All")]].concat(Object.keys(N.starter).map((m) => [m, tx(`${mLabel(m)}の案`, mLabel(m))])).concat([["rest", tx("そのほかの候補", "Other candidates")]])} /><FoldAll onSet={setAll} /></div>
        <div className="sw-chips" style={{ marginBottom: 10, alignItems: "center" }}>
          <button type="button" className={"sw-pt-cat" + (cat === "all" ? " on" : "")} onClick={() => setCat("all")}>{tx("全分野", "All")}</button>
          {N.cats.map(([k, l]) => <button key={k} type="button" className={"sw-pt-cat" + (cat === k ? " on" : "")} onClick={() => setCat(k)}>{l} {ORG.themes.filter((t) => (TH[t.id] || {}).cat === k).length}</button>)}
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={tx("題材を探す", "Search themes")} aria-label={tx("題材を探す", "Search themes")} style={{ border: "1.5px solid var(--line)", borderRadius: 99, padding: "4px 12px", font: "inherit", fontSize: 13, minWidth: 0, flex: "1 1 160px", maxWidth: 260 }} />
        </div>
        <FoldSig.Provider value={sig}>
          {mon !== "rest" ? rows.map(card) : null}
          {extra.length ? <div className="sw-sub-h" style={{ marginTop: 14 }}>{tx(`そのほかの候補（${extra.length}件）`, `Other candidates (${extra.length})`)}</div> : null}
          {extra.map((t) => card({ t, m: "", i: 0 }))}
          {!rows.length && !extra.length ? <p className="sw-sm">{tx("当てはまる題材がありません。", "No themes match.")}</p> : null}
        </FoldSig.Provider>
      </div>
    );
  }

  // ---------- 03 作る：第1か月の台本 ----------
  const M1 = SW_DATA.m1 || null;
  const M1_KEY = "sw:m1:v1";
  function M1Copy({ text }) {
    const [ok, setOk] = useState(false);
    const go = () => { try { navigator.clipboard.writeText(text).then(() => { setOk(true); setTimeout(() => setOk(false), 1500); }, () => {}); } catch (e) {} };
    return <button type="button" className="sw-btn" onClick={go}>{ok ? tx("コピーしました", "Copied") : tx("コピー", "Copy")}</button>;
  }
  function M1Piece({ p, openEp }) {
    const e = EPS.find((x) => x.id === p.ep);
    const facts = (e && e.facts) || [];
    const [, kc] = KIND_INFO[p.kind];
    const refs = (ns) => (ns || []).map((n) => facts[n] ? <span key={n} className={"sw-fref" + (facts[n].ok ? " ok" : "")} title={facts[n].t}>{n + 1}</span> : null);
    const lab = p.form === "long" ? "ch" : p.form === "s3" ? "beat" : null;
    let prev = null;
    return (
      <div style={{ "--k": kc }}>
        <dl className="sw-kv" style={{ marginBottom: 10 }}>
          <dt>{tx("題材", "Topic")}</dt><dd><EpLink id={p.ep} onOpen={openEp} /></dd>
          <dt>{tx("媒体", "Platform")}</dt><dd>{p.platform}</dd>
          <dt>{tx("長さ", "Length")}</dt><dd>{p.len}{p.form === "s3" || p.form === "long" ? tx("（5字/秒＋間で計算した目安）", " (estimated at 5 chars/s plus pauses)") : ""}</dd>
        </dl>
        {p.form === "car" ? (
          <div className="sw-slides">{p.rows.map((r, i) => <div key={i} className="sw-slide"><small>{r.t}</small><b>{r.h}</b><span>{r.line}{refs(r.facts)}</span></div>)}</div>
        ) : (
          <div className="sw-m1-rows">
            <div className="hd"><span>{tx("時間", "Time")}</span><span>{tx("ナレーション（数字は根拠の事実番号）", "Narration (numbers = supporting facts)")}</span><span>{tx("画面の文字", "On-screen text")}</span><span>{tx("映像", "Footage")}</span></div>
            {p.rows.map((r, i) => {
              const head = lab && r[lab] !== prev ? (prev = r[lab]) : null;
              return (
                <React.Fragment key={i}>
                  {head ? <div className="ch">{head}</div> : null}
                  <div>
                    <span className="sw-m1-t">{r.t}</span>
                    <span>{r.line}{refs(r.facts)}</span>
                    <span>{r.telop ? <span className="sw-m1-tel">{r.telop}</span> : null}</span>
                    <span className="sw-m1-vis">{r.visual}{r.hold ? <i>{tx(`（間${r.hold}秒）`, ` (pause ${r.hold} s)`)}</i> : null}</span>
                  </div>
                </React.Fragment>
              );
            })}
          </div>
        )}
        <div className="sw-sub-h" style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 14 }}>{p.form === "car" ? tx("キャプション", "Caption") : tx("概要欄・キャプション", "Description & caption")}<M1Copy text={p.caption} /></div>
        <pre className="sw-m1-cap">{p.caption}</pre>
      </div>
    );
  }
  function M1Page({ openEp }) {
    const [sig, setAll] = useFoldSig();
    const [wn, setWn] = useState(() => { const t = new Date().toISOString().slice(0, 10); const w = M1 ? M1.weeks.find((x) => t >= x.start && t <= x.end) : null; return w ? w.n : 1; });
    const [done, setDone] = useState(() => load(M1_KEY));
    const flip = (k) => { const d = { ...done }; if (d[k]) delete d[k]; else d[k] = 1; setDone(d); save(M1_KEY, d); };
    if (!M1) return <div><Head kick={tx("03 作る", "03 MAKE")} title={tx("第1か月の台本", "Month 1 scripts")} lede={tx("台本のデータがありません。", "No script data.")} /></div>;
    const w = M1.weeks.find((x) => x.n === wn) || M1.weeks[0];
    const md = (iso) => `${Number(iso.slice(5, 7))}/${Number(iso.slice(8, 10))}`;
    const epT = (id) => { const e = EPS.find((x) => x.id === id); return e ? splitTitle(e.title)[0] : id; };
    const nDone = w.pieces.filter((p) => done[p.key]).length;
    const nChk = Object.values(w.checks).reduce((a, c) => a + c.facts.length + (c.audit || []).length, 0);
    const nChkDone = Object.entries(w.checks).reduce((a, [id, c]) => a + c.facts.filter((f) => f.verified || done[`chk:${id}:${f.n}`]).length + (c.audit || []).filter((x, j) => ((c.audit_v || [])[j] || {}).verdict === "一致" || done[`aud:${id}:${j}`]).length, 0);
    return (
      <div>
        <Head kick={tx("03 作る", "03 MAKE")} title={tx("第1か月の台本", "Month 1 scripts")} lede={tx(`発信プランの第1〜${M1.weeks.length}週（${md(M1.weeks[0].start)}〜${md(M1.weeks[M1.weeks.length - 1].end)}）に出す台本です。ナレーション・画面の文字・映像・概要欄まで、そのまま収録に使える形にしてあります。`, `Scripts for weeks 1–${M1.weeks.length} of the publishing plan (${md(M1.weeks[0].start)}–${md(M1.weeks[M1.weeks.length - 1].end)}). Narration, on-screen text, footage and descriptions are ready to record as they are.`)} />
        {SW_DATA.plan_tc ? <div className="sw-note warn sw-sec"><b>{tx("日付は旧計画のもの　", "Dates are from the earlier plan. ")}</b>{tx("この台本は、2026年11月に公開を始める前提の旧計画（ワイン・歴史）で作ったものです。公開日は使いません。15〜30秒ショートと60秒版の台本は、The Origins の試作と最初のテーマの下書きに使えます（事実は公開前に原文で確かめる）。", "These scripts were written for the earlier wine/history plan with a November 2026 launch; ignore the dates. The short scripts can serve as drafts for The Origins trial and first themes (check facts in the original before publishing).")}</div> : null}
        {M1.draft ? <div className="sw-note ng sw-sec"><b>{tx("下書きです　", "Draft: ")}</b>{tx("監査前の台本です。公開に使わないでください。", "These scripts haven't been audited yet. Don't publish them.")}</div> : null}
        <div className="sw-note warn sw-sec"><b>{tx("公開の前に必ず　", "Before publishing: ")}</b>{tx("台本の事実は、出典を検索結果や解説で確かめた段階で、原文での確認はまだです。各週の「公開前チェック」の事実を原文で確かめ、違っていたら台本を直してから出してください。", "Script facts have been checked only against search results and commentary, not the originals. Check each week's \"Pre-publish check\" facts against the originals, and fix the script before posting if anything differs.")}{M1.how.map((h, i) => <div key={i} className="sw-sm" style={{ marginTop: 4, color: "inherit" }}>・{h}</div>)}</div>
        <div className="sw-tbar">
          <Seg value={wn} onChange={setWn} options={M1.weeks.map((x) => [x.n, tx(`第${x.n}週 ${md(x.start)}〜`, `Week ${x.n} from ${md(x.start)}`)])} />
          <FoldAll onSet={setAll} />
        </div>
        <div className="sw-m1-sum">
          <div><div className="sw-wk-h">{tx("ワインの特集", "Wine feature")}</div><EpLink id={w.wine} onOpen={openEp} /></div>
          <div><div className="sw-wk-h">{tx("歴史の特集", "History feature")}</div><EpLink id={w.history} onOpen={openEp} /></div>
          <div><div className="sw-wk-h">{tx("進み具合", "Progress")}</div><b>{tx(`作った ${nDone}/${w.pieces.length}本`, `Made ${nDone}/${w.pieces.length}`)}</b>{tx("　", "  ")}<span className="sw-sm">{tx(`事実の確認 ${nChkDone}/${nChk}`, `Facts checked ${nChkDone}/${nChk}`)}</span>{w.long ? <div className="sw-wk-h" style={{ marginTop: 4 }}>{tx("長尺：", "Long-form: ")}<EpLink id={w.long} onOpen={openEp} /></div> : null}</div>
        </div>
        {w.note.map((n, i) => <div key={i} className="sw-note info" style={{ marginBottom: 10 }}>{n}</div>)}
        <FoldSig.Provider value={sig}>
          <Fold id={`m1:${w.n}:sched`} n={1} title={tx("公開の予定", "Publishing schedule")} meta={tx(`${w.pieces.length}本・チェックは「作った」印`, `${w.pieces.length} pieces · tick = made`)}>
            <div className="sw-m1-sched">
              {w.pieces.map((p) => (
                <div key={p.key} className={done[p.key] ? "o" : ""}>
                  <span className="d">{tx(`${md(p.date)}（${p.dow}）`, `${dowL(p.dow)} ${md(p.date)}`)}</span>
                  <span className="f" style={{ "--k": KIND_INFO[p.kind][1], "--k-soft": KIND_INFO[p.kind][3] }}><span className="sw-m1-form">{lbl(p.form_label)}{p.main ? "" : tx("・任意", " · optional")}</span></span>
                  <span className="tt">{epT(p.ep)}</span>
                  <input type="checkbox" checked={!!done[p.key]} onChange={() => flip(p.key)} aria-label={tx(`${md(p.date)} ${p.form_label} を作った`, `Made: ${lbl(p.form_label)} for ${md(p.date)}`)} />
                </div>
              ))}
            </div>
          </Fold>
          {w.pieces.map((p, i) => (
            <Fold key={p.key} id={`m1:${p.key}`} n={i + 2} tone={p.kind === "wine" ? "wine" : "hist"} def={false}
              title={tx(`${md(p.date)}（${p.dow}）${p.form_label}${p.main ? "" : "（任意）"}：${p.title}`, `${dowL(p.dow)} ${md(p.date)} ${lbl(p.form_label)}${p.main ? "" : " (optional)"}: ${p.title}`)} meta={`${p.len}${done[p.key] ? tx("・作った", " · made") : ""}`}>
              <M1Piece p={p} openEp={openEp} />
            </Fold>
          ))}
          <Fold id={`m1:${w.n}:chk`} n={w.pieces.length + 2} title={tx("公開前チェック（原文で確かめる事実）", "Pre-publish check (facts to confirm in the originals)")} meta={tx(`${nChkDone}/${nChk}件`, `${nChkDone}/${nChk}`)} def={false}>
            {Object.entries(w.checks).map(([id, c]) => (
              <div key={id} style={{ marginBottom: 14 }}>
                <div className="sw-sub-h"><EpLink id={id} onOpen={openEp} /></div>
                {c.facts.map((f) => (
                  <label key={f.n} className="sw-m1-chk">
                    <input type="checkbox" checked={!!(f.verified || done[`chk:${id}:${f.n}`])} disabled={!!f.verified} onChange={() => flip(`chk:${id}:${f.n}`)} />
                    <span><b>{tx(`事実${f.n + 1}`, `Fact ${f.n + 1}`)}</b>{tx(`（${f.tier}）`, ` (${f.tier}) `)}{f.t}<div className="sw-sm">{f.src}{f.url ? <>{tx("　", "  ")}<Ext url={f.url}>{tx("出典を開く", "Open source")}</Ext></> : null}{f.v_url && f.v_url !== f.url ? <>{tx("　", "  ")}<Ext url={f.v_url}>{tx("照合したページ", "Page checked")}</Ext></> : null}</div>{f.verdict ? <VTag v={{ verdict: f.verdict, note: f.v_note }} /> : null}{f.verified ? null : f.why.map((x, j) => <span key={j} className="sw-m1-why">{x}</span>)}{f.v_note ? <div className="sw-sm" style={{ color: "var(--ink2)" }}>{f.v_note}</div> : null}{f.v_quote ? <div className="sw-vq">{tx("原文：", "Original: ")}{f.v_quote}</div> : null}{f.t_old ? <div className="sw-sm">{tx("原文に合わせて直した。直す前：", "Fixed to match the original. Before: ")}{f.t_old}</div> : null}</span>
                  </label>
                ))}
                {(c.audit || []).map((a, j) => (
                  <label key={"a" + j} className="sw-m1-chk">
                    <input type="checkbox" checked={!!(((c.audit_v || [])[j] || {}).verdict === "一致" || done[`aud:${id}:${j}`])} disabled={((c.audit_v || [])[j] || {}).verdict === "一致"} onChange={() => flip(`aud:${id}:${j}`)} />
                    <span><span className="sw-m1-why">{tx("監査の指摘", "Audit note")}</span>{a}{(c.audit_v || [])[j] ? <div><VTag v={c.audit_v[j]} />{c.audit_v[j].note ? <span className="sw-sm" style={{ color: "var(--ink2)" }}>{c.audit_v[j].note}</span> : null}{(c.audit_v[j].quote || [])[0] ? <div className="sw-vq">{tx("原文：", "Original: ")}{c.audit_v[j].quote[0]}</div> : null}</div> : null}</span>
                  </label>
                ))}
                {c.where.length ? <div className="sw-sm" style={{ marginTop: 4 }}><b>{tx("確かめ先", "Where to check")}</b>{tx("　", " ")}{c.where.join("、")}</div> : null}
                <ul className="sw-sm" style={{ margin: "6px 0 0", paddingLeft: 18 }}>{c.std.map((x, j) => <li key={j}>{x}</li>)}</ul>
                {c.not_in.length ? <div className="sw-sm" style={{ marginTop: 4 }}><b>{tx("未確認のため台本に入れていないこと", "Left out of the script as unconfirmed")}</b>{tx("　", " ")}{c.not_in.join("／")}</div> : null}
              </div>
            ))}
          </Fold>
        </FoldSig.Provider>
      </div>
    );
  }

  // ---------- 02 企画する：ネタ帳（調査前の候補） ----------
  function NetaCard({ n, on, flip }) {
    return (
      <div className={"sw-neta" + (on ? " on" : "")}>
        <div className="sw-neta-h"><span className="sw-neta-y">{yearLabel(n.year)}</span><b>{n.title}{n.fit ? <span style={{ marginLeft: 6 }}><Stars n={n.fit} /></span> : null}</b><button type="button" className={"sw-btn" + (on ? " pri" : "")} onClick={flip} aria-pressed={on}>{on ? tx("★ 選んだ", "★ Picked") : tx("☆ 選ぶ", "☆ Pick")}</button></div>
        {n.moment || n.who ? <div className="sw-neta-m">{n.who ? <><b>{tx("主人公", "Protagonist")}</b>{tx("　", " ")}{n.who}{tx("　", "  ")}</> : null}{n.moment ? <><b>{tx("その瞬間", "The moment")}</b>{tx("　", " ")}{n.moment}</> : null}</div> : null}
        <div className="sw-neta-q">{n.q}</div>
        <p>{n.angle}</p>
        <dl className="sw-kv">
          <dt>{tx("確かめる", "To check")}</dt><dd>{(n.check || []).join(" ／ ")}</dd>
          <dt>{tx("確かめ先", "Where")}</dt><dd>{(n.where || []).join("、")}</dd>
          {n.risk ? <><dt>{tx("注意", "Caution")}</dt><dd>{n.risk}</dd></> : null}
        </dl>
        <div className="sw-chips">{n.area ? <span className="sw-chip">{lbl(n.area)}</span> : null}{(n.formats || []).map((f) => FMT[f] ? <span key={f} className="sw-chip" style={{ background: "var(--blue-soft)", color: "var(--blue-d)", fontWeight: 700 }}>{f} {lbl(FMT[f].short || FMT[f].name)}</span> : null)}</div>
      </div>
    );
  }
  function Neta() {
    const [kind, setKind] = useState("all");
    const [pick, setPick] = useState(() => load(NETA_KEY));
    const [only, setOnly] = useState(false);
    const [q, setQ] = useState("");
    const [sig, setAll] = useFoldSig();
    const flip = (id) => { const p = { ...pick }; if (p[id]) delete p[id]; else p[id] = 1; setPick(p); save(NETA_KEY, p); };
    const list = NETA.filter((n) => (kind === "all" || n.kind === kind) && (!only || pick[n.id]) && (!q || [n.title, n.q, n.angle].join(" ").includes(q)));
    const sers = SERIES.filter((x) => list.some((n) => n.series === x.id));
    const picked = NETA.filter((n) => pick[n.id]).length;
    const kpis = UI_EN
      ? [[NETA.length, "", "Ideas"], [NETA.filter((n) => n.kind === "wine").length, "", "Wine"], [NETA.filter((n) => n.kind === "history").length, "", "History"], [picked, "", "Picked"]]
      : [[NETA.length, "件", "候補"], [NETA.filter((n) => n.kind === "wine").length, "件", "ワイン"], [NETA.filter((n) => n.kind === "history").length, "件", "歴史"], [picked, "件", "選んだ候補"]];
    return (
      <div>
        <Head kick={tx("02 企画する", "02 PLAN")} title={tx("ネタ帳", "Idea bank")} lede={tx(`次に調べて企画にする題材の候補${NETA.length}件です。まだ調べていない候補なので、つかみは問いの形にしてあります。良いものを選び、企画帳と同じ手順（出典を2つで確かめる → 見直し → 台本）で本編にしてください。`, `${NETA.length} candidate topics to research next and turn into episodes. They haven't been researched yet, so hooks are written as questions. Pick the good ones and develop them with the same steps as the episode plans (confirm with 2 sources → review → script).`)} />
        <div className="sw-g sw-g4">
          {kpis.map(([v, u, l], i) => <div key={i} className="sw-card sw-kpi" style={{ cursor: "default" }}><span className="sw-kpi-n">{v}<small>{u}</small></span><span className="sw-kpi-l">{l}</span></div>)}
        </div>
        <div className="sw-note warn sw-sec"><b>{tx("調査前の候補です　", "Not yet researched: ")}</b>{tx("年は題材を特定するための目安で、事実は確かめていません。数字・人物の発言・因果は、確かめるまで動画に入れないでください。", "Years only help identify the topic; no facts have been checked. Keep numbers, quotes and causal claims out of videos until they're confirmed.")}</div>
        <div className="sw-tbar">
          <Seg value={kind} onChange={setKind} options={[["all", tx(`すべて ${NETA.length}`, `All ${NETA.length}`)], ["wine", tx("ワイン", "Wine")], ["history", tx("歴史", "History")]]} />
          <input className="sw-input" value={q} onChange={(e) => setQ(e.target.value)} placeholder={tx("題・つかみ・切り口で絞り込む", "Filter by title, hook or angle")} aria-label={tx("ネタを絞り込む", "Filter ideas")} />
          <label className="sw-chk"><input type="checkbox" checked={only} onChange={() => setOnly(!only)} />{tx("選んだものだけ", "Picked only")}</label>
          <FoldAll onSet={setAll} />
        </div>
        <FoldSig.Provider value={sig}>
          {sers.map((x) => { const ns = list.filter((n) => n.series === x.id); return (
            <Fold key={x.id} id={"neta:" + x.id} title={lbl(x.name)} meta={tx(`${ns.length}件${ns.some((n) => pick[n.id]) ? `・選んだ ${ns.filter((n) => pick[n.id]).length}` : ""}`, `${ns.length} ideas${ns.some((n) => pick[n.id]) ? ` · picked ${ns.filter((n) => pick[n.id]).length}` : ""}`)} def={false} tone={x.kind === "wine" ? "wine" : "hist"}>
              {x.desc ? <p className="sw-sm" style={{ margin: "0 0 10px" }}>{x.desc}</p> : null}
              <div className="sw-g sw-g2" style={{ marginBottom: 0 }}>{ns.map((n) => <NetaCard key={n.id} n={n} on={!!pick[n.id]} flip={() => flip(n.id)} />)}</div>
            </Fold>
          ); })}
        </FoldSig.Provider>
        {!list.length ? <div className="sw-sm">{tx("条件に合う候補はありません。", "No ideas match.")}</div> : null}
      </div>
    );
  }

  // ---------- 03 作る ----------
  function Video() {
    const PL = SW_DATA.pipeline || {};
    const steps = PL.video_steps || [];
    const [sig, setAll] = useFoldSig();
    return (
      <div>
        <Head kick={tx("03 作る", "03 MAKE")} title={tx("AI動画の手順", "AI video steps")} lede={tx("縦型ショート（1〜3分）を想定した手順です。映像・音声の生成ツールは、プランによって商用利用の条件が違います。使う前に料金ページで確かめてください。", "Steps for vertical shorts (1–3 min). Commercial-use terms for video and audio generators vary by plan, so check the pricing page before use.")} />
        <div className="sw-epd-bar"><span className="sw-sm">{tx(`${steps.length}工程`, `${steps.length} steps`)}</span><FoldAll onSet={setAll} /></div>
        <FoldSig.Provider value={sig}>
          <div className="sw-steps">
            {steps.map((st, i) => {
              const title = String(st.step).replace(/^\d+\.\s*/, "");
              const gate = /事実確認/.test(title);
              return (
                <div key={i} className="sw-step">
                  <span className={"sw-step-n" + (gate ? " gate" : "")} style={{ top: 9 }}>{i + 1}</span>
                  <Fold id={"vid:" + i} title={title} meta={st.tools && st.tools.length ? tx(`ツール ${st.tools.length}`, `${st.tools.length} tools`) : ""} tone={gate ? "gate" : ""} def={i === 0 || gate}>
                    <p style={{ margin: "0 0 8px", fontSize: 14.5, color: "var(--ink2)", lineHeight: 1.8 }}>{st.detail}</p>
                    {st.tools && st.tools.length ? <div className="sw-chips">{st.tools.map((x, j) => <span key={j} className="sw-chip">{x}</span>)}</div> : null}
                    {st.caution ? <div className="sw-note ng" style={{ marginTop: 10 }}><b>{tx("注意　", "Caution: ")}</b>{st.caution}</div> : null}
                  </Fold>
                </div>
              );
            })}
          </div>
        </FoldSig.Provider>
      </div>
    );
  }
  function Pipeline() {
    const PL = SW_DATA.pipeline || {};
    const st = PL.stages || [];
    const [op, setOp] = useState({ 0: true });
    const jump = (i) => { setOp((o) => ({ ...o, [i]: true })); setTimeout(() => { const el = document.getElementById(`sw-st-${i}`); if (el) el.scrollIntoView({ behavior: "smooth", block: "start" }); }, 30); };
    const setAll = (v) => setOp(v ? Object.fromEntries(st.map((_, i) => [i, true])) : {});
    return (
      <div>
        <Head kick={tx("03 作る", "03 MAKE")} title={tx("自動化の設計", "Automation design")} lede={tx("工程ごとに、AIに任せる範囲と人が見る点を決めます。緑は自動、黄は半自動（AIが下書きして人が直す）、赤は人が必ず行う工程です。", "For each step, decide what AI handles and what people review. Green is automatic, yellow is semi-automatic (AI drafts, a person edits), and red must always be done by a person.")} />
        <div className="sw-card sw-sec">
          <div className="sw-flow c4" style={{ "--cols": 4 }}>
            {st.map((x, i) => (
              <button key={i} onClick={() => jump(i)} className={"sw-node" + (x.auto === "人" ? " gate" : "")}>
                <div className="sw-node-n">{String(i + 1).padStart(2, "0")}</div>
                <div className="sw-node-t">{x.name}</div>
                <Auto a={x.auto} />
              </button>
            ))}
          </div>
        </div>
        <div className="sw-epd-bar"><span className="sw-sm">{tx(`${st.length}工程`, `${st.length} steps`)}</span><FoldAll onSet={setAll} /></div>
        {st.map((x, i) => (
          <div key={i} id={`sw-st-${i}`} style={{ scrollMarginTop: 80 }}>
            <Fold n={i + 1} title={<>{x.name}{tx("　", "  ")}<Auto a={x.auto} /></>} meta={(x.tools || []).length ? tx(`ツール ${(x.tools || []).length}`, `${(x.tools || []).length} tools`) : ""} tone={x.auto === "人" ? "gate" : ""} open={!!op[i]} onToggle={(v) => setOp((o) => ({ ...o, [i]: v }))}>
              <p style={{ margin: "0 0 10px", fontSize: 14.5, color: "var(--ink2)" }}>{x.goal}</p>
              {(x.tools || []).map((tl, j) => (
                <div key={j} className="sw-tool"><span><b>{tl.name}</b>{tl.url ? <> <Ext url={tl.url}>{tx("公式", "Official")}</Ext></> : null}<Badge v={tl.verified} /></span><span style={{ color: "var(--ink2)" }}>{tl.what}</span></div>
              ))}
              {x.human_check ? <div className="sw-note ng" style={{ marginTop: 10 }}><b>{tx("人が確認すること　", "Human check: ")}</b>{x.human_check}</div> : null}
              {x.output ? <div className="sw-sm" style={{ marginTop: 8 }}>{tx("できあがるもの：", "Output: ")}{x.output}</div> : null}
            </Fold>
          </div>
        ))}
      </div>
    );
  }

  // ---------- 03 作る：ツール比較（Claude 以外） ----------
  const TOOL_CATS = ["リサーチ・台本", "音声", "画像", "動画生成", "編集・字幕", "アバター", "投稿の自動化", "分析"];
  function Tools() {
    const rows = SW_DATA.tools || [];
    const stacks = SW_DATA.stacks || [];
    const cats = TOOL_CATS.filter((c) => rows.some((r) => r.cat === c));
    const [cat, setCat] = useState("all");
    const [q, setQ] = useState("");
    const [open, setOpen] = useState({});
    const list = rows.map((r, i) => ({ ...r, i })).filter((r) => (cat === "all" || r.cat === cat) && (!q || [r.name, r.what, r.best_for].join(" ").toLowerCase().includes(q.toLowerCase())));
    const [sig, setAll] = useFoldSig();
    const card = (r) => (
      <div key={r.i} className="sw-card sw-mcard">
        <div style={{ display: "flex", justifyContent: "space-between", gap: 10, alignItems: "baseline" }}>
          <div style={{ minWidth: 0 }}><h3 className="sw-ct" style={{ fontSize: 16 }}>{r.name}</h3><span className="sw-tag">{lbl(r.cat)}</span></div>
          <span className="sw-sm" style={{ flexShrink: 0 }}><Ext url={r.url}>{tx("公式", "Official")}</Ext><Badge v={r.verified} /></span>
        </div>
        <p style={{ margin: 0, fontSize: 14, color: "var(--ink2)" }}>{r.what}</p>
        {r.best_for ? <div className="sw-sm"><b style={{ color: "var(--ink2)" }}>{tx("向く工程", "Best for")}</b>{tx("　", " ")}{r.best_for}</div> : null}
        <dl className="sw-kv">
          <dt>{tx("料金", "Price")}</dt><dd>{r.price}</dd>
          <dt>{tx("商用", "Commercial use")}</dt><dd>{r.commercial}</dd>
        </dl>
        <div><button className="sw-btn" onClick={() => setOpen({ ...open, [r.i]: !open[r.i] })} aria-expanded={!!open[r.i]}>{open[r.i] ? tx("閉じる", "Close") : tx("日本語・連携・AI表示・注意", "Japanese, integrations, AI labels & cautions")}</button></div>
        {open[r.i] ? (
          <div className="sw-det">
            <div><h4>{tx("日本語", "Japanese support")}</h4><p>{r.japanese}</p></div>
            <div><h4>{tx("APIと連携", "API & integrations")}</h4><p>{r.api}</p></div>
            <div><h4>{tx("AI生成の表示・透かし", "AI labels & watermarks")}</h4><p>{r.ai_label}</p></div>
            {r.caution ? <div className="sw-note warn"><b>{tx("注意　", "Caution: ")}</b>{r.caution}</div> : null}
          </div>
        ) : null}
      </div>
    );
    return (
      <div>
        <Head kick={tx("03 作る", "03 MAKE")} title={tx("ツール比較", "Tool comparison")} lede={tx(`台本・音声・画像・動画・編集・投稿・分析に使う、Claude 以外のツール${rows.length}件。料金と商用の条件は変わりやすいので、出典の時点を添えています。使う前に公式の料金・規約ページで確かめてください。`, `${rows.length} tools other than Claude for scripts, audio, images, video, editing, posting and analytics. Prices and commercial terms change often, so source dates are noted. Check the official pricing and terms pages before use.`)} />
        {stacks.length ? (
          <div className="sw-g sw-g3">
            {stacks.map((s, i) => (
              <div key={i} className="sw-card sw-mcard" style={{ borderTop: `3px solid ${["#047857", "#1D4ED8", "#7C3AED"][i % 3]}` }}>
                <div className="sw-ch" style={{ marginBottom: 0 }}><h3 className="sw-ct">{s.name}</h3><span className="sw-sm">{s.cost}</span></div>
                <p className="sw-sm" style={{ margin: 0 }}>{s.who}</p>
                {s.steps.map(([st, tools], j) => (
                  <div key={j} className="sw-stack-r"><span className="sw-sm" style={{ fontWeight: 800 }}>{lbl(st)}</span><span className="sw-chips">{tools.map((t) => <span key={t} className="sw-chip">{t}</span>)}</span></div>
                ))}
                {s.note ? <div className="sw-note info" style={{ padding: "8px 12px" }}>{s.note}</div> : null}
              </div>
            ))}
          </div>
        ) : null}
        <div className="sw-tbar">
          <Seg value={cat} onChange={setCat} options={[["all", tx(`すべて ${rows.length}`, `All ${rows.length}`)], ...cats.map((c) => [c, `${lbl(c)} ${rows.filter((r) => r.cat === c).length}`])]} />
          <input className="sw-input" value={q} onChange={(e) => setQ(e.target.value)} placeholder={tx("ツール名・用途で絞り込む", "Filter by tool or use")} aria-label={tx("ツールを絞り込む", "Filter tools")} />
        </div>
        {cat === "all" && !q ? (
          <>
            <div className="sw-epd-bar"><span className="sw-sm">{tx(`${cats.length}分類・${rows.length}件`, `${cats.length} categories · ${rows.length} tools`)}</span><FoldAll onSet={setAll} /></div>
            <FoldSig.Provider value={sig}>
              {cats.map((c, ci) => { const rs = list.filter((r) => r.cat === c); return (
                <Fold key={c} id={"tool:" + c} n={ci + 1} title={lbl(c)} meta={tx(`${rs.length}件：${rs.map((r) => r.name).slice(0, 4).join("・")}${rs.length > 4 ? "ほか" : ""}`, `${rs.length}: ${rs.map((r) => r.name).slice(0, 4).join(", ")}${rs.length > 4 ? ", …" : ""}`)} def={false}>
                  <div className="sw-g sw-g2" style={{ marginBottom: 0 }}>{rs.map(card)}</div>
                </Fold>
              ); })}
            </FoldSig.Provider>
          </>
        ) : <div className="sw-g sw-g2">{list.map(card)}</div>}
      </div>
    );
  }
  // ---------- 03 作る：MCP・コネクタ・プラグイン ----------
  const STAGE_ORDER = ["調べる", "作る", "投稿", "分析", "管理", "全体"];
  const KIND_TAG = { "プラグイン": { background: "#F3E8FF", color: "#6D28D9" }, "外部エージェント": { background: "var(--ok-soft)", color: "var(--ok)" } };
  function Connect({ go }) {
    const C = SW_DATA.connect || {};
    const items = C.items || [];
    const kinds = ["コネクタ（MCP）", "プラグイン", "外部エージェント"].filter((k) => items.some((r) => r.kind === k));
    const [stage, setStage] = useState("all");
    const [kind, setKind] = useState("all");
    const stages = STAGE_ORDER.filter((s) => items.some((r) => r.stage === s));
    const list = items.filter((r) => (stage === "all" || r.stage === stage) && (kind === "all" || r.kind === kind)).sort((a, b) => b.fit - a.fit);
    const [sig, setAll] = useFoldSig();
    const card = (r) => (
      <div key={r.name} className="sw-card sw-mcard">
              <div style={{ display: "flex", justifyContent: "space-between", gap: 10, alignItems: "baseline" }}>
                <div style={{ minWidth: 0 }}><h3 className="sw-ct" style={{ fontSize: 15 }}>{r.name}</h3><span className="sw-tag" style={KIND_TAG[r.kind] || null}>{lbl(r.kind)}</span> <span className="sw-tag" style={{ background: "#EEF2F7", color: "#475569" }}>{lbl(r.stage)}</span></div>
                <span style={{ flexShrink: 0, textAlign: "right" }}><FitDots v={r.fit} /><div className="sw-sm" style={{ fontSize: 11 }}>{tx("この副業との相性", "Fit with this side work")}</div></span>
              </div>
              <p style={{ margin: 0, fontSize: 13, color: "var(--ink2)" }}>{r.what}</p>
              <div className="sw-sm"><b style={{ color: "var(--ink2)" }}>{tx("使い方", "How to use")}</b>{tx("　", " ")}{r.use}</div>
              {r.publisher ? <div className="sw-sm"><b style={{ color: "var(--ink2)" }}>{tx("公開者", "Publisher")}</b>{tx("　", " ")}{r.publisher}</div> : null}
              {r.tools && r.tools.length ? <div className="sw-chips">{r.tools.map((t) => <span key={t} className="sw-chip" style={{ fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace", fontSize: 11 }}>{t}</span>)}</div> : null}
              <div className="sw-note warn" style={{ padding: "8px 12px" }}><b>{tx("注意　", "Caution: ")}</b>{r.caution}</div>
            </div>
    );
    const FitDots = ({ v }) => <span className="sw-score" style={{ "--c": "#1D4ED8" }} aria-label={tx(`相性 ${v} / 3`, `Fit ${v} / 3`)}>{[1, 2, 3].map((k) => <i key={k} className={k <= v ? "on" : ""} />)}</span>;
    return (
      <div>
        <Head kick={tx("03 作る", "03 MAKE")} title={tx("MCP・コネクタ・プラグイン", "MCP, connectors & plugins")} lede={tx(`Claude から外部サービスを動かすための連携を、この副業の工程に合わせて選びました（${C.checked || ""}に${C.source || "ディレクトリ"}で確認）。説明はディレクトリの記載にもとづき、実際に接続して動作を試したものではありません。`, `Integrations for driving outside services from Claude, picked to fit this side work's steps (checked in ${C.source || "the directory"}, ${C.checked || ""}). Descriptions follow the directory listings; none have been connected and tested.`)} />
        {kinds.includes("外部エージェント") ? (
          <div className="sw-note info sw-sec" style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
            <span style={{ flex: "1 1 260px", minWidth: 0 }}>{tx("「外部エージェント」は Claude の連携ではなく、別のアプリで動くAIエージェント（Muse）です。工程ごとの割り振りと依頼文は「Museで回す」にまとめています。", "\"External agent\" is not a Claude integration but an AI agent that runs in its own app (Muse). The role split by step and ready prompts are on \"Run it with Muse\".")}</span>
            {go ? <button className="sw-btn" onClick={() => go("muse")}>{tx("Museで回す", "Run it with Muse")}</button> : null}
          </div>
        ) : null}
        <div className="sw-card sw-sec">
          <div className="sw-ch"><h2 className="sw-ct">{tx("工程ごとの組み合わせ", "Combinations by step")}</h2><span className="sw-sm">{tx("相性の高いもの（●●●）だけを並べています", "Only the best fits (●●●) are shown")}</span></div>
          <div className="sw-flow" style={{ "--cols": 4 }}>
            {["調べる", "作る", "投稿", "分析"].map((s, i) => (
              <div key={s} className="sw-node" style={{ cursor: "default" }}>
                <div className="sw-node-n">{String(i + 1).padStart(2, "0")}</div>
                <div className="sw-node-t">{lbl(s)}</div>
                <div className="sw-chips">{items.filter((r) => r.stage === s && r.fit >= 3).map((r) => <span key={r.name} className="sw-chip">{r.name.replace(/ by .*| Social Media Management| - .*/, "")}</span>)}</div>
              </div>
            ))}
          </div>
          <p className="sw-sm" style={{ margin: "8px 0 0" }}>{tx("管理（Notion など）は全工程の台帳として使います。事実確認の関門は、どの連携を使っても人が行います。", "Management tools (Notion, etc.) serve as the ledger for every step. Whatever the integration, the fact-check gate is done by a person.")}</p>
        </div>
        <div className="sw-g sw-g3">
          {(C.principles || []).map(([t, d], i) => (
            <div key={i} className="sw-card" style={{ display: "flex", gap: 10 }}>
              <span className="sw-todo-n">{i + 1}</span>
              <div><b style={{ fontSize: 13.5 }}>{t}</b><div className="sw-sm">{d}</div></div>
            </div>
          ))}
        </div>
        <div className="sw-tbar">
          <Seg value={stage} onChange={setStage} options={[["all", tx(`すべて ${items.length}`, `All ${items.length}`)], ...stages.map((s) => [s, lbl(s)])]} />
          <Seg value={kind} onChange={setKind} options={[["all", tx("種類すべて", "All types")], ...kinds.map((k) => [k, lbl(k)])]} />
        </div>
        {stage === "all" ? (
          <>
            <div className="sw-epd-bar"><span className="sw-sm">{tx(`${stages.length}工程・${list.length}件`, `${stages.length} steps · ${list.length} items`)}</span><FoldAll onSet={setAll} /></div>
            <FoldSig.Provider value={sig}>
              {stages.map((sg, si) => { const rs = list.filter((r) => r.stage === sg); return rs.length ? (
                <Fold key={sg} id={"conn:" + sg} n={si + 1} title={lbl(sg)} meta={tx(`${rs.length}件：${rs.map((r) => r.name.replace(/ by .*| Social Media Management| - .*/, "")).slice(0, 3).join("・")}${rs.length > 3 ? "ほか" : ""}`, `${rs.length}: ${rs.map((r) => r.name.replace(/ by .*| Social Media Management| - .*/, "")).slice(0, 3).join(", ")}${rs.length > 3 ? ", …" : ""}`)} def={si === 0}>
                  <div className="sw-g sw-g2" style={{ marginBottom: 0 }}>{rs.map(card)}</div>
                </Fold>
              ) : null; })}
            </FoldSig.Provider>
          </>
        ) : <div className="sw-g sw-g2">{list.map(card)}</div>}
        {(C.not_fit || []).length ? (
          <div className="sw-card">
            <div className="sw-ch"><h2 className="sw-ct">{tx("今回は選ばなかったもの", "Not chosen this time")}</h2></div>
            {C.not_fit.map(([n, d], i) => <div key={i} className="sw-rule"><b>{n}</b><div className="sw-sm">{d}</div></div>)}
          </div>
        ) : null}
      </div>
    );
  }

  // ---------- 03 作る：Museで回す ----------
  // Meta のAIエージェント Muse に任せる作業と、人が持つ作業の割り振り。中身は SW_DATA.muse（data/sidework/muse.py が作る）。
  // 確認度は [日本語, 英語, 文字色, 背景, 日本語の説明, 英語の説明]
  const MU_CHECK = {
    page: ["記事で確認", "Seen in articles", "var(--blue-d)", "var(--blue-soft)", "note の解説記事の本文で確かめた（公式の本文は未確認）", "Confirmed in the text of note explainer articles (official pages not read)"],
    search: ["検索で確認", "Search summary only", "var(--warn)", "var(--warn-soft)", "検索結果の要約でしか確かめていない", "Seen only in search-result summaries"],
    none: ["公式未確認", "Unconfirmed", "var(--ng)", "var(--ng-soft)", "公式の本文でも記事でも確かめられていない", "Not confirmed in official pages or in articles"],
    rule: ["ハブの決まり", "Hub rule", "#475569", "#EEF2F7", "事実ではなく、このハブの運用の決まり", "Not a fact: an operating rule of this hub"],
  };
  // 割り振りは [日本語, 英語, 文字色, 背景]
  const MU_WHO = { muse: ["Muse に任せる", "Muse does it", "var(--ok)", "var(--ok-soft)"], both: ["Muse＋人", "Muse + person", "var(--warn)", "var(--warn-soft)"], human: ["人が持つ", "Person owns it", "var(--ng)", "var(--ng-soft)"] };
  const ChkTag = ({ c }) => { const v = MU_CHECK[c]; return v ? <span className="sw-mu-chk" style={{ color: v[2], background: v[3] }} title={tx(v[4], v[5])}>{tx(v[0], v[1])}</span> : null; };
  const WhoTag = ({ w }) => { const v = MU_WHO[w]; return v ? <span className="sw-mu-who" style={{ color: v[2], background: v[3] }}>{tx(v[0], v[1])}</span> : null; };
  const srcName = (u) => { const m = /note\.com\/([^/]+)/.exec(u); if (m) return "note/" + m[1]; try { return new URL(u).hostname.replace(/^www\./, ""); } catch (e) { return tx("出典", "Source"); } };
  const SrcLinks = ({ src }) => src && src.length ? <span className="sw-mu-src">{src.map((u) => <Ext key={u} url={u}>{srcName(u)}</Ext>)}</span> : null;
  const PAGE_NAME = Object.fromEntries(NAV.flatMap((g) => g.items.map(([k, l, , le]) => [k, [l, le]])));
  function Muse({ go }) {
    const M = SW_DATA.muse || {};
    const [basic, plan] = M.basics || [];
    const top = Math.max(1, ...((plan && plan.plans) || []).map((p) => p.quota || 0));
    return (
      <div>
        <Head kick={tx("03 作る", "03 MAKE")} title={tx("Museで回す", "Run it with Muse")} lede={tx("Meta のAIエージェント「Muse」に、定期の調べもの・保存投稿の整理・数字の振り返りを任せ、テーマの判断・事実確認・公開は人が持つための割り振りです。", "A role split for handing recurring research, saved-post sorting and number reviews to Meta's AI agent Muse, while people keep theme decisions, fact-checking and publishing.")} right={<span className="sw-stamp">{tx(`${M.as_of || ""} 時点・公式の本文は未確認`, `As of ${M.as_of || ""} · official pages not read`)}</span>} />
        <div className="sw-note warn sw-sec">
          <b>{tx(`${M.as_of || ""} 時点・公式の本文は未確認　`, `As of ${M.as_of || ""}, official pages not read: `)}</b>{M.status}
          <div className="sw-mu-legend">{tx("確認度の印", "Confidence marks")}{["page", "search", "none", "rule"].map((c) => <span key={c}><ChkTag c={c} /><span className="sw-sm">{tx(MU_CHECK[c][4], MU_CHECK[c][5])}</span></span>)}</div>
        </div>

        <div className="sw-g sw-g3">
          {basic ? (
            <div className="sw-card sw-mcard">
              <div className="sw-ch" style={{ marginBottom: 0 }}><h2 className="sw-ct">{tx("提供", "Availability")}</h2><ChkTag c={basic.check} /></div>
              <div className="sw-big" style={{ fontSize: 26 }}>{basic.t}</div>
              {(basic.pts || []).map((t) => <div key={t} className="sw-mu-li">{t}</div>)}
              <SrcLinks src={basic.src} />
            </div>
          ) : null}
          {plan ? (
            <div className="sw-card sw-mcard">
              <div className="sw-ch" style={{ marginBottom: 0 }}><h2 className="sw-ct">{tx("料金と週の枠", "Plans & weekly quota")}</h2><ChkTag c={plan.check} /></div>
              {(plan.plans || []).map((p) => (
                <div key={p.name} className="sw-mu-plan">
                  <b>{p.name}</b>
                  <div><span className="sw-sm"><b style={{ color: "var(--ink)" }}>{p.price}</b>　{p.q}</span><span className={"t" + (p.quota ? "" : " unk")} title={p.q}>{p.quota ? <i style={{ width: `${p.quota / top * 100}%` }} /> : null}</span></div>
                </div>
              ))}
              {(plan.pts || []).map((t) => <div key={t} className="sw-mu-li sw-sm">{t}</div>)}
              <SrcLinks src={plan.src} />
            </div>
          ) : null}
          <div className="sw-card sw-mcard">
            <div className="sw-ch" style={{ marginBottom: 0 }}><h2 className="sw-ct">{tx("日本ではまだ・未確認", "Not yet in Japan / unconfirmed")}</h2></div>
            {(M.not_yet || []).map((x) => (
              <div key={x.t} className="sw-mu-ny">
                <div style={{ display: "flex", gap: 6, alignItems: "baseline", flexWrap: "wrap" }}><b style={{ fontSize: 13.5 }}>{x.t}</b><ChkTag c={x.check} /></div>
                <div className="sw-sm">{x.d}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="sw-card sw-sec">
          <div className="sw-ch"><h2 className="sw-ct">{tx("効く機能", "Features that help")}</h2><span className="sw-sm">{tx("このハブの作業に関わるものだけ", "Only those relevant to this hub's work")}</span></div>
          <div className="sw-mu-feat">
            {(M.features || []).map((f) => (
              <div key={f.t}>
                <div style={{ display: "flex", justifyContent: "space-between", gap: 6, alignItems: "baseline", flexWrap: "wrap" }}><b style={{ fontSize: 14 }}>{f.t}</b><ChkTag c={f.check} /></div>
                <span className="sw-sm">{f.d}</span>
                <SrcLinks src={f.src} />
              </div>
            ))}
          </div>
        </div>

        <div className="sw-card sw-sec">
          <div className="sw-ch"><h2 className="sw-ct">{tx("割り振り表（段階 × 作業）", "Role split (step × task)")}</h2><span className="sw-mu-legend" style={{ margin: 0 }}>{["muse", "both", "human"].map((w) => <WhoTag key={w} w={w} />)}</span></div>
          <div className="sw-mu-mx">
            {(M.matrix || []).map((s) => (
              <React.Fragment key={s.stage}>
                <div className="st">{lbl(s.stage)}<span className="sw-mu-dots" aria-hidden="true">{s.rows.map((r, i) => <i key={i} style={{ background: MU_WHO[r.who][2] }} />)}</span></div>
                <div className="cells">
                  {s.rows.map((r) => (
                    <div key={r.t} className="sw-mu-cell" style={{ "--c": MU_WHO[r.who][2] }}>
                      <WhoTag w={r.who} />
                      <b style={{ fontSize: 14, lineHeight: 1.45 }}>{r.t}</b>
                      <span className="sw-sm">{r.d}</span>
                      <span className="sw-mu-foot"><ChkTag c={r.check} />{r.go && PAGE_NAME[r.go] ? <button type="button" className="sw-mu-go" onClick={() => go(r.go)}>{tx(PAGE_NAME[r.go][0], PAGE_NAME[r.go][1])} →</button> : null}</span>
                    </div>
                  ))}
                </div>
              </React.Fragment>
            ))}
          </div>
          <p className="sw-sm" style={{ margin: "10px 0 0" }}>{tx("迷ったら人が持つ側に倒します。Muse の出力は「主張」として扱い、事実確認の関門を通るまで台本にも投稿にも入れません。", "When in doubt, a person keeps it. Treat Muse's output as claims: nothing goes into a script or a post until it passes the fact-check gate.")}</p>
        </div>

        <div className="sw-ch" style={{ marginTop: 4 }}><h2 className="sw-ct">{tx("コピーして使う依頼文", "Prompts to copy")}</h2><span className="sw-sm">{tx("（　）の中を自分のものに書き換えて使います", "Replace the parts in brackets with your own")}</span></div>
        <div className="sw-g sw-g2">
          {(M.prompts || []).map((p, i) => (
            <div key={p.t} className="sw-card sw-mcard sw-mu-p">
              <div style={{ display: "flex", justifyContent: "space-between", gap: 10, alignItems: "flex-start" }}>
                <div style={{ minWidth: 0 }}><span className="sw-todo-n" style={{ marginRight: 8 }}>{i + 1}</span><b style={{ fontSize: 15 }}>{p.t}</b><div className="sw-sm">{p.when}</div></div>
                <M1Copy text={p.text} />
              </div>
              <pre className="sw-m1-cap">{p.text}</pre>
              {p.note ? <div className="sw-sm" style={{ display: "flex", gap: 6, alignItems: "baseline", flexWrap: "wrap" }}><ChkTag c={p.check} /><span>{p.note}</span></div> : null}
            </div>
          ))}
        </div>

        <div className="sw-card sw-sec">
          <div className="sw-ch"><h2 className="sw-ct">{tx("使う前の注意", "Before you use it")}</h2></div>
          <div className="sw-mu-cau">
            {(M.cautions || []).map((c) => (
              <div key={c.t}>
                <div style={{ display: "flex", gap: 6, alignItems: "baseline", flexWrap: "wrap" }}><b style={{ fontSize: 14 }}>{c.t}</b><ChkTag c={c.check} /></div>
                <span className="sw-sm">{c.d}</span>
                <span className="sw-mu-do"><Icon n="check" s={14} />{c.do}</span>
                <SrcLinks src={c.src} />
              </div>
            ))}
          </div>
        </div>

        <div className="sw-card sw-sec">
          <div className="sw-ch"><h2 className="sw-ct">{tx("使い方の例", "Examples from creators")}</h2><span className="sw-sm">{tx(`${(M.usecases || []).length}件`, `${(M.usecases || []).length}`)}</span></div>
          {M.usecase_note ? <div className="sw-note warn" style={{ padding: "8px 12px", marginBottom: 6 }}>{M.usecase_note}</div> : null}
          {(M.usecases || []).map((u) => (
            <div key={u.url} className="sw-mu-uc">
              <span className="sw-sm" style={{ fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" }}>{u.date}</span>
              <div style={{ minWidth: 0 }}>
                <div><Ext url={u.url}>{u.t}</Ext></div>
                <div className="sw-sm">{u.who}（{u.platform}）{u.how ? "　" + u.how : ""}</div>
              </div>
              <ChkTag c={u.check} />
            </div>
          ))}
        </div>
      </div>
    );
  }

  // ---------- 事業構想：The Chronicles（全体構想・事業ライン・ロードマップ・ツール費用・共通AI基盤） ----------
  // 原稿は data/sidework/chronicles.json（計画書を写したもの）。data/sidework/chronicles.py が検査して SW_DATA.chronicles に入れる。
  // 中身は日本語だけ（英語の表示では見出しだけ英語）。端末に覚えるもの（sw:tc:v1）：月ごとの実績と完了の印・検証ゲートの状態・要確認の印・費用の切り替え・試作の記録。
  const TC = SW_DATA.chronicles || null;
  const TC_KEY = "sw:tc:v1";
  const TC_COL = { Media: "#9D174D", Publishing: "#1D4ED8", "Digital Products": "#0E7490", "AI Productivity": "#6D28D9", Localization: "#B45309", Research: "#047857", Platform: "#475569", "全体": "#0B1A33", "準備": "#64748B" };
  const TC_PRIO = { "最優先": ["var(--ng)", "var(--ng-soft)"], "高": ["var(--warn)", "var(--warn-soft)"], "高・後続": ["var(--warn)", "var(--warn-soft)"], "併用": ["var(--blue-d)", "var(--blue-soft)"], "補助": ["var(--blue-d)", "var(--blue-soft)"], "中": ["var(--blue-d)", "var(--blue-soft)"] };
  const TC_GATE = [["todo", "未着手", "Not started", "#64748B", "#EEF2F7"], ["run", "検証中", "Testing", "var(--warn)", "var(--warn-soft)"], ["pass", "通過", "Passed", "var(--ok)", "var(--ok-soft)"], ["stop", "見送り", "Dropped", "var(--ng)", "var(--ng-soft)"]];
  const useTc = () => {
    const [s, setS] = useState(() => load(TC_KEY));
    const put = (k, sub, v) => setS((p) => { const m = { ...(p[k] || {}) }; if (v === "" || v == null || v === false) delete m[sub]; else m[sub] = v; const n = { ...p, [k]: m }; save(TC_KEY, n); return n; });
    return [s, put];
  };
  const tcYen = (n) => Number(n).toLocaleString("ja-JP");
  const tcNowYm = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`; };
  // 計画書のツール名が「ツール比較」にあるか（名前の前方一致でゆるく探す）
  const tcInTools = (name) => (SW_DATA.tools || []).some((t) => { const a = t.name.toLowerCase(), b = name.toLowerCase().replace(/ deep research| images/g, ""); return a.startsWith(b) || a.includes(b); });
  const TcPrio = ({ p }) => { const c = TC_PRIO[p] || ["#475569", "#EEF2F7"]; return <span className="sw-pill" style={{ color: c[0], background: c[1] }}>{p}</span>; };
  const TcLine = ({ l }) => <span className="sw-pill" style={{ color: "#fff", background: TC_COL[l] || "#475569" }}>{l}</span>;
  const TcJaOnly = () => UI_EN ? <div className="sw-note info sw-sec" style={{ padding: "6px 12px", fontSize: 13 }}>The plan content below is in Japanese only.</div> : null;
  const tcOpen = (hash, go) => { const [hub, tab] = String(hash).split("/"); if (hub === "sidework") go(tab); else { try { window.location.hash = "#" + hash; } catch (e) {} } };
  const TcTable = ({ head, rows, min = 520 }) => (
    <div className="sw-tc-tw"><table className="sw-tc-t" style={{ minWidth: min }}>
      <thead><tr>{head.map((h, i) => <th key={i}>{h}</th>)}</tr></thead>
      <tbody>{rows.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j}>{c}</td>)}</tr>)}</tbody>
    </table></div>
  );
  const TcNone = ({ kick, title }) => <div><Head kick={kick} title={title} lede={tx("計画のデータがありません。", "No plan data.")} /></div>;

  function TcFirstTask({ compact }) {
    const [s, put] = useTc();
    const log = s.log || {};
    return (
      <div className="sw-card sw-sec sw-tc-first">
        <div className="sw-ch"><h2 className="sw-ct">{tx("最初の実行タスク", "First task")}</h2><label className="sw-tc-ck"><input type="checkbox" checked={!!log.done} onChange={(e) => put("log", "done", e.target.checked)} />{tx("完了", "Done")}</label></div>
        <div className="sw-bighook" style={{ marginBottom: compact ? 0 : 10 }}>{TC.first_task}</div>
        {compact ? null : (
          <div className="sw-tc-log">
            {TC.first_task_log.map((k) => (
              <label key={k}><span>{k}</span><input type="text" value={log[k] || ""} placeholder={k === "制作時間" ? "例：210分" : k === "費用" ? "例：追加0円" : k === "品質" ? "例：字幕のずれ2か所" : "例：一次資料3件"} onChange={(e) => put("log", k, e.target.value)} /></label>
            ))}
            <span className="sw-sm" style={{ gridColumn: "1 / -1" }}>{tx("記録はこの端末だけに保存されます（公開されません）。", "Saved on this device only.")}</span>
          </div>
        )}
      </div>
    );
  }

  // ----- 全体構想 -----
  function TcVision({ go }) {
    const [s, put] = useTc();
    if (!TC) return <TcNone kick="THE CHRONICLES" title={tx("全体構想", "Vision")} />;
    const W = ((SW_DATA.wine || {}).episodes || []).length, H = ((SW_DATA.history || {}).episodes || []).length;
    const cnt = { wine: tx(`ワインの企画 ${W}本・ネタ帳 ${NETA.length}件`, `${W} wine plans · ${NETA.length} ideas`), history: tx(`歴史の企画 ${H}本`, `${H} history plans`) };
    const todo = s.todo || {};
    const nTodo = TC.status.todo.filter((t) => todo[t]).length;
    return (
      <div>
        <Head kick="THE CHRONICLES" title={tx("全体構想", "Vision")} lede={TC.lead} right={<span className="sw-sm">{tx(`計画書 ${TC.as_of}`, `Plan dated ${TC.as_of}`)}</span>} />
        <TcJaOnly />
        <div className="sw-tc-hero sw-sec">
          <div className="sw-tc-brand">{TC.brand}</div>
          <div className="sw-tc-tag">{TC.tagline_en}</div>
          <div className="sw-tc-tagj">{TC.tagline_ja}</div>
          <div className="sw-tc-tree">
            {TC.pillars.filter((p) => p.id !== "platform").map((p) => (
              <div key={p.id} className="sw-tc-pl">
                <div className="h"><i>{p.no}</i><b>{p.name}</b><span>{p.ja}</span></div>
                <div className="d">{p.desc}</div>
                <div className="c">{p.children.map((c) => <button key={c} type="button" onClick={() => go("lines")}>{c}</button>)}</div>
              </div>
            ))}
            {TC.pillars.filter((p) => p.id === "platform").map((p) => (
              <button key={p.id} type="button" className="sw-tc-pf" onClick={() => go("platform")}><b>{p.name}</b><span>{p.ja}　{p.desc}</span></button>
            ))}
          </div>
        </div>
        <div className="sw-note warn sw-sec">{TC.source_note}</div>
        <TcFirstTask />

        <div className="sw-ch"><h2 className="sw-ct">{tx("Media の3シリーズ", "Three Media series")}</h2><button className="sw-btn" onClick={() => go("lines")}>{tx("媒体・制作ツールへ", "Channels & tools")}</button></div>
        <div className="sw-g sw-g3">
          {TC.series.map((x, i) => (
            <div key={x.id} className="sw-card sw-mcard">
              <div><span className="sw-todo-n" style={{ marginRight: 8 }}>{i + 1}</span><b style={{ fontSize: 17 }}>{x.name}</b></div>
              <div style={{ fontWeight: 700 }}>{x.concept}</div>
              <div className="sw-chips">{x.themes.map((t) => <span key={t} className="sw-chip">{t}</span>)}</div>
              <div className="sw-tc-q">{x.tagline}</div>
              <span className="sw-pill" style={{ alignSelf: "flex-start", color: i === 0 ? "var(--ok)" : "#475569", background: i === 0 ? "var(--ok-soft)" : "#EEF2F7" }}>{x.status}</span>
              {x.hub ? <div className="sw-tc-hub"><span className="sw-sm">{x.hub.note}</span><button type="button" className="sw-mu-go" onClick={() => go(x.hub.go)}>{cnt[x.hub.kind]} →</button></div> : <span className="sw-sm">{tx("このハブにまだ題材の候補はない。", "No candidate topics in this hub yet.")}</span>}
            </div>
          ))}
        </div>
        <p className="sw-sm sw-sec">{TC.series_note}</p>

        <div className="sw-g sw-g3">
          <div className="sw-card">
            <div className="sw-ch"><h2 className="sw-ct">{tx("確定方針", "Decided")}</h2><span className="sw-pill" style={{ color: "var(--ok)", background: "var(--ok-soft)" }}>{TC.status.fixed.length}</span></div>
            {TC.status.fixed.map((t) => <div key={t} className="sw-mu-li">{t}</div>)}
          </div>
          <div className="sw-card">
            <div className="sw-ch"><h2 className="sw-ct">{tx("提案・仮説", "Proposals & hypotheses")}</h2><span className="sw-pill" style={{ color: "var(--warn)", background: "var(--warn-soft)" }}>{TC.status.hypo.length}</span></div>
            <div className="sw-chips">{TC.status.hypo.map((t) => <span key={t} className="sw-chip">{t}</span>)}</div>
            <p className="sw-sm" style={{ margin: "10px 0 0" }}>{tx("ここに挙げたものは、検証の結果で変える前提。", "Everything here is expected to change with evidence.")}</p>
          </div>
          <div className="sw-card">
            <div className="sw-ch"><h2 className="sw-ct">{tx("要確認", "To confirm")}</h2><span className="sw-pill" style={{ color: "var(--ng)", background: "var(--ng-soft)" }}>{nTodo} / {TC.status.todo.length}</span></div>
            {TC.status.todo.map((t) => <label key={t} className="sw-tc-ck row"><input type="checkbox" checked={!!todo[t]} onChange={(e) => put("todo", t, e.target.checked)} /><span style={todo[t] ? { textDecoration: "line-through", color: "var(--faint)" } : null}>{t}</span></label>)}
            <p className="sw-sm" style={{ margin: "8px 0 0" }}>{tx("印はこの端末だけに保存。", "Ticks are saved on this device only.")}</p>
          </div>
        </div>

        <div className="sw-card sw-sec">
          <div className="sw-ch"><h2 className="sw-ct">{tx("事業どうしのつながり", "How the businesses feed each other")}</h2></div>
          <div className="sw-tc-syn">{TC.synergy.map(([l, d]) => <div key={l}><TcLine l={l} /><span>{d}</span></div>)}</div>
        </div>

        <div className="sw-card sw-sec">
          <div className="sw-ch"><h2 className="sw-ct">{tx("計画と、このハブの画面の対応", "Where this hub already supports the plan")}</h2><span className="sw-sm">{tx("対応づけはこのハブでの見立て", "Mapping is this hub's own reading")}</span></div>
          <div className="sw-tc-map">
            {TC.hub_map.map((h) => (
              <div key={h.plan + h.go + h.t}><b>{h.plan}</b><span className="sw-sm">{h.d}</span><button type="button" className="sw-mu-go" onClick={() => go(h.go)}>{h.t} →</button></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // ----- 事業ライン -----
  function TcLines({ go }) {
    const [tab, setTab] = useState("media");
    if (!TC) return <TcNone kick="THE CHRONICLES" title={tx("事業ライン", "Business lines")} />;
    const L = TC.lines.find((x) => x.id === tab);
    const chips = (xs) => <div className="sw-chips">{xs.map((t) => <span key={t} className="sw-chip">{t}</span>)}</div>;
    const nova = (xs) => xs && xs.length ? (
      <div className="sw-card sw-sec">
        <div className="sw-ch"><h2 className="sw-ct">{tx("Project Nova の中で使える材料", "Material already in Project Nova")}</h2><span className="sw-sm">{tx("対応づけはこのハブでの見立て", "Mapping is this hub's own reading")}</span></div>
        <div className="sw-tc-map">{xs.map((n) => <div key={n.hash + n.t}><b>{n.t}</b><span className="sw-sm">{n.d}</span><button type="button" className="sw-mu-go" onClick={() => tcOpen(n.hash, go)}>{tx("開く", "Open")} →</button></div>)}</div>
      </div>
    ) : null;
    return (
      <div>
        <Head kick="THE CHRONICLES" title={tx("事業ライン", "Business lines")} lede={tx("Media と、Business の5つの事業を、内容・媒体・ツール・収益源・品質の条件で見る。価格とツール選定は仮説。", "Media and the five Business lines: content, channels, tools, revenue and quality conditions. Prices and tool choices are hypotheses.")} />
        <TcJaOnly />
        <Tabs value={tab} onChange={setTab} options={[["media", "Media"]].concat(TC.lines.map((x) => [x.id, x.name]))} />
        {tab === "media" ? (
          <div>
            <div className="sw-g sw-g2">
              <div className="sw-card">
                <div className="sw-ch"><h2 className="sw-ct">{tx("展開媒体", "Channels")}</h2><button className="sw-btn" onClick={() => go("media")}>{tx("媒体の比較へ", "Platform comparison")}</button></div>
                {TC.media_channels.map((m) => <div key={m.name} className="sw-tc-ch"><TcPrio p={m.prio} /><b>{m.name}</b><span className="sw-sm">{m.use}</span></div>)}
              </div>
              <div className="sw-card sw-mcard">
                <div className="sw-ch" style={{ marginBottom: 0 }}><h2 className="sw-ct">{tx("運用と収益", "Operations & revenue")}</h2></div>
                <div className="sw-note info">{TC.media_note}</div>
                <div className="sw-note warn">{TC.media_revenue}</div>
                <div><div className="sw-sm" style={{ fontWeight: 800, marginBottom: 4 }}>{tx("最初の4アカウント", "First four accounts")}</div>
                  <div className="sw-tc-acc">{["日本語", "English"].map((lg) => ["YouTube Shorts", "Instagram Reels"].map((m) => <span key={lg + m}><b>The Origins</b>{lg}・{m}</span>))}</div></div>
              </div>
            </div>
            <div className="sw-card sw-sec">
              <div className="sw-ch"><h2 className="sw-ct">{tx("制作フロー", "Production flow")}</h2><button className="sw-btn" onClick={() => go("video")}>{tx("AI動画の手順へ", "AI video steps")}</button></div>
              <div className="sw-tc-flow">{TC.media_flow.map((f, i) => <span key={f}><i>{i + 1}</i>{f}</span>)}</div>
            </div>
            <div className="sw-card sw-sec">
              <div className="sw-ch"><h2 className="sw-ct">{tx("制作ツール（工程ごと）", "Tools by step")}</h2><button className="sw-btn" onClick={() => go("tools")}>{tx("ツール比較へ", "Tool comparison")}</button></div>
              <TcTable head={[tx("工程", "Step"), tx("ツール", "Tools"), tx("用途", "Use")]} rows={TC.media_tools.map((t) => [<b>{t.step}</b>, <span className="sw-chips">{t.tools.map((n) => <span key={n} className="sw-chip" style={tcInTools(n) ? { borderColor: "#A7D8C2", background: "var(--ok-soft)", color: "var(--ok)" } : null} title={tcInTools(n) ? tx("ツール比較に載っている", "In the tool comparison") : tx("ツール比較にはまだ無い", "Not in the tool comparison yet")}>{n}</span>)}</span>, t.use])} />
              <p className="sw-sm" style={{ margin: "8px 0 0" }}>{tx("緑はこのハブの「ツール比較」に料金・商用利用・AI表示の条件が載っているもの。灰色はまだ載っていない（使う前に公式で確かめる）。", "Green tools are covered in this hub's tool comparison; grey ones are not yet (check official terms before use).")}</p>
            </div>
          </div>
        ) : null}
        {L ? (
          <div>
            <div className="sw-card sw-sec">
              <div className="sw-ch"><h2 className="sw-ct">{L.name}{L.sub ? `｜${L.sub}` : ""}</h2><span className="sw-pill" style={{ color: "#fff", background: TC_COL[L.name] }}>{tx(`開始 ${L.start}`, `Start ${L.start}`)}</span></div>
              <p style={{ margin: "0 0 10px" }}>{L.what}</p>
              {L.items.length ? <div className="sw-tc-items">{L.items.map(([t, d]) => <div key={t}><b>{t}</b>{d ? <span className="sw-sm">{d}</span> : null}</div>)}</div> : null}
              {L.note ? <div className="sw-note info" style={{ marginTop: 10 }}>{L.note}</div> : null}
            </div>
            {L.id === "publishing" ? (
              <div className="sw-g sw-g-7-5">
                <div className="sw-card">
                  <div className="sw-ch"><h2 className="sw-ct">AI Industry Stack</h2><span className="sw-sm">AI Intelligence</span></div>
                  <div className="sw-tc-stack">
                    {TC.stack.map((x, i) => <div key={x.l} className={x.l === "横断" ? "x" : ""} style={{ "--o": x.l === "横断" ? 1 : 1 - i * 0.09 }}><i>{x.l}</i><div><b>{x.name}</b><span className="sw-sm">{x.target}</span></div><em>{x.ex}</em></div>)}
                  </div>
                  <p className="sw-sm" style={{ margin: "10px 0 0" }}>{TC.stack_note}</p>
                </div>
                <div className="sw-card">
                  <div className="sw-ch"><h2 className="sw-ct">{tx("記事の標準構成", "Standard article structure")}</h2></div>
                  {TC.article.map(([t, d], i) => <div key={t} className="sw-tc-art"><span className="sw-todo-n">{i + 1}</span><div><b>{t}</b><div className="sw-sm">{d}</div></div></div>)}
                </div>
              </div>
            ) : null}
            {L.id === "productivity" ? (
              <div>
                <div className="sw-card sw-sec">
                  <div className="sw-ch"><h2 className="sw-ct">{tx("製品と価格仮説（開発順）", "Products & price hypotheses (build order)")}</h2></div>
                  <TcTable head={[tx("順", "#"), tx("製品", "Product"), tx("主な機能", "Main functions"), tx("価格仮説", "Price hypothesis")]} rows={TC.products.map((p) => [<span className="sw-todo-n">{p.n}</span>, <b>{p.name}</b>, p.fn, <b style={{ color: "var(--blue-dd)" }}>{p.price}</b>])} min={640} />
                  <div className="sw-note warn" style={{ marginTop: 10 }}>{L.price}</div>
                </div>
                <div className="sw-card sw-sec">
                  <div className="sw-ch"><h2 className="sw-ct">{tx("技術構成（候補）", "Tech stack (candidates)")}</h2></div>
                  <dl className="sw-kv" style={{ gridTemplateColumns: "120px 1fr" }}>{TC.tech.map(([k, v]) => <React.Fragment key={k}><dt>{k}</dt><dd>{v}</dd></React.Fragment>)}</dl>
                </div>
              </div>
            ) : null}
            <div className="sw-g sw-g2">
              <div className="sw-card">
                <div className="sw-ch"><h2 className="sw-ct">{tx("媒体", "Channels")}</h2></div>
                {L.channels.map(([p, v]) => <div key={p + v} className="sw-tc-ch"><TcPrio p={p} /><span>{v}</span></div>)}
              </div>
              <div className="sw-card sw-mcard">
                <div className="sw-ch" style={{ marginBottom: 0 }}><h2 className="sw-ct">{tx("収益源と条件", "Revenue & conditions")}</h2></div>
                <div>{L.revenue}</div>
                {L.price && L.id !== "productivity" ? <div className="sw-note warn">{L.price}</div> : null}
                {L.quality.length ? <div><div className="sw-sm" style={{ fontWeight: 800, marginBottom: 4 }}>{L.id === "localization" ? tx("前提", "Preconditions") : tx("品質の条件", "Quality conditions")}</div>{L.quality.map((q) => <div key={q} className="sw-mu-li">{q}</div>)}</div> : null}
              </div>
            </div>
            {L.tools.length ? <div className="sw-card sw-sec"><div className="sw-ch"><h2 className="sw-ct">{tx("ツール", "Tools")}</h2></div>{chips(L.tools)}</div> : null}
            {nova(L.nova)}
          </div>
        ) : null}
      </div>
    );
  }

  // ----- ロードマップ -----
  function TcRoadmap({ go }) {
    const [s, put] = useTc();
    if (!TC) return <TcNone kick="THE CHRONICLES" title={tx("ロードマップ", "Roadmap")} />;
    const R = TC.roadmap, act = s.actual || {}, dn = s.done || {}, gt = s.gate || {};
    const now = tcNowYm();
    const cur = R.months.find((m) => m.ym === now) || (now < R.months[0].ym ? R.months[0] : null);
    const top = Math.max(1, ...R.months.map((m) => Math.max(m.target || 0, Number(act[m.ym]) || 0)));
    const sumAct = R.months.reduce((a, m) => a + (Number(act[m.ym]) || 0), 0);
    const nDone = R.months.filter((m) => dn[m.ym]).length;
    const mixTot = R.dec_mix.reduce((a, x) => a + x[1], 0);
    return (
      <div>
        <Head kick="THE CHRONICLES" title={tx("2027年ロードマップ", "2027 roadmap")} lede={R.premise} />
        <TcJaOnly />
        <div className="sw-g sw-g4">
          <div className="sw-card"><div className="sw-sm">{tx("年間売上目標（仮説）", "Year target (hypothesis)")}</div><div className="sw-big">{R.year_total}<small style={{ fontSize: 14, marginLeft: 4 }}>{tx("万円", "×¥10k")}</small></div></div>
          <div className="sw-card"><div className="sw-sm">{tx("入力した実績の合計", "Actuals entered")}</div><div className="sw-big" style={{ color: "var(--ok)" }}>{sumAct}<small style={{ fontSize: 14, marginLeft: 4 }}>{tx("万円", "×¥10k")}</small></div></div>
          <div className="sw-card"><div className="sw-sm">{tx("完了にした月", "Months marked done")}</div><div className="sw-big">{nDone}<small style={{ fontSize: 14, marginLeft: 4 }}>/ {R.months.length}</small></div></div>
          <div className="sw-card"><div className="sw-sm">{tx("いまの重点", "Current focus")}</div><div style={{ fontWeight: 800, fontSize: 16, lineHeight: 1.45, marginTop: 4 }}>{cur ? cur.focus : tx("計画の期間外", "Outside the plan period")}</div>{cur ? <div className="sw-sm">{cur.label}</div> : null}</div>
        </div>
        <div className="sw-note warn sw-sec">{R.stretch}{tx("　月商目標はすべて仮説。実績と完了の印はこの端末だけに保存されます。", " All targets are hypotheses. Actuals and ticks are saved on this device only.")}</div>

        <div className="sw-card sw-sec">
          <div className="sw-ch"><h2 className="sw-ct">{tx("月商目標と実績（万円）", "Monthly target vs actual (×¥10k)")}</h2><span className="sw-sm"><i className="sw-tc-lg" style={{ background: "#BFD3F6" }} />{tx("目標", "Target")}　<i className="sw-tc-lg" style={{ background: "var(--ok)" }} />{tx("実績", "Actual")}</span></div>
          <div className="sw-tc-bars" role="img" aria-label={tx("月ごとの月商目標と実績の棒グラフ", "Bar chart of monthly targets and actuals")}>
            {R.months.map((m) => { const a = Number(act[m.ym]) || 0; return (
              <div key={m.ym} className={m.ym === now ? "now" : ""}>
                <div className="b"><i style={{ height: `${(m.target || 0) / top * 100}%`, background: "#BFD3F6" }} title={`${m.label} ${tx("目標", "target")} ${m.target == null ? "—" : m.target}`} /><i style={{ height: `${a / top * 100}%`, background: "var(--ok)" }} title={`${m.label} ${tx("実績", "actual")} ${a}`} /></div>
                <div className="v">{m.target == null ? "—" : m.target}</div>
                <div className="l">{m.label.replace("2026/", "").replace("2027/", "")}{tx("月", "")}</div>
              </div>
            ); })}
          </div>
        </div>

        <div className="sw-card sw-sec">
          <div className="sw-ch"><h2 className="sw-ct">{tx("月ごとの重点施策", "Focus by month")}</h2><span className="sw-sm">{tx("後続の事業は、先行する事業の成果に応じて延期する", "Later lines slip if earlier ones have not delivered")}</span></div>
          <div className="sw-tc-months">
            {R.months.map((m) => (
              <div key={m.ym} className={(m.ym === now ? "now " : "") + (dn[m.ym] ? "dn" : "")}>
                <div className="m"><b>{m.label}</b><TcLine l={m.line} /></div>
                <div className="f"><b>{m.focus}</b><span className="sw-sm">{m.out}</span></div>
                <div className="t"><span className="sw-sm">{tx("目標", "Target")}</span><b>{m.target == null ? "—" : tx(`${m.target}万円`, `${m.target}`)}</b></div>
                <label className="a"><span className="sw-sm">{tx("実績", "Actual")}</span><input type="number" min="0" step="0.1" inputMode="decimal" value={act[m.ym] == null ? "" : act[m.ym]} placeholder="—" aria-label={`${m.label} ${tx("実績（万円）", "actual")}`} onChange={(e) => put("actual", m.ym, e.target.value)} /></label>
                <label className="sw-tc-ck"><input type="checkbox" checked={!!dn[m.ym]} onChange={(e) => put("done", m.ym, e.target.checked)} />{tx("完了", "Done")}</label>
              </div>
            ))}
          </div>
        </div>

        <div className="sw-g sw-g-7-5">
          <div className="sw-card">
            <div className="sw-ch"><h2 className="sw-ct">{tx("検証指標・展開ゲート", "Validation gates")}</h2><span className="sw-sm">{tx("ゲートを通ってから次へ広げる", "Pass the gate before expanding")}</span></div>
            {R.gates.map((g) => { const cur2 = gt[g.line] || "todo"; return (
              <div key={g.line} className="sw-tc-gate">
                <div><TcLine l={g.line} /><span>{g.gate}</span></div>
                <div className="sw-seg" role="group" aria-label={`${g.line} ${tx("の状態", "status")}`}>{TC_GATE.map(([k, ja, en, c, bg]) => <button key={k} type="button" className={cur2 === k ? "on" : ""} style={cur2 === k ? { color: c, background: bg } : null} aria-pressed={cur2 === k} onClick={() => put("gate", g.line, k === "todo" ? "" : k)}>{tx(ja, en)}</button>)}</div>
              </div>
            ); })}
          </div>
          <div className="sw-card">
            <div className="sw-ch"><h2 className="sw-ct">{tx("12月時点の月商配分（仮説）", "December revenue mix (hypothesis)")}</h2><b>{tx(`${mixTot}万円`, `${mixTot}`)}</b></div>
            <div className="sw-tc-mix">{R.dec_mix.map(([l, v]) => <i key={l} style={{ width: `${v / mixTot * 100}%`, background: TC_COL[l] }} title={`${l} ${v}`} />)}</div>
            {R.dec_mix.map(([l, v]) => <div key={l} className="sw-tc-mixr"><i style={{ background: TC_COL[l] }} /><span>{l}</span><b>{tx(`${v}万円`, `${v}`)}</b><span className="sw-sm">{Math.round(v / mixTot * 100)}%</span></div>)}
          </div>
        </div>

        <div className="sw-note info sw-sec">
          <b>{tx("発信プランはこのロードマップに合わせて作り直した　", "The publishing plan has been rebuilt to match this roadmap. ")}</b>
          {tx("「02 企画する › 発信プラン」は、The Origins を2027年1月に日英4アカウントで始め、30テーマのゲートまで運ぶ版になっています。週ごとの本数、1テーマから4投稿を作る工程と分数の目安、題材の候補100件を載せています。2026年10月に作った旧計画は、同じ画面の一番下に参考として残しました。", "02 Plan › Publishing plan now covers starting The Origins in January 2027 with four JA/EN accounts through to the 30-theme gate: weekly volume, the one-theme-to-four-posts workflow with minute guides, and 100 theme candidates. The October 2026 plan is kept at the bottom of that screen for reference.")}
          　<button type="button" className="sw-mu-go" onClick={() => go("planx")}>{tx("発信プランを見る", "Open the publishing plan")} →</button>
        </div>
      </div>
    );
  }

  // ----- ツール・費用 -----
  function TcBudget({ go }) {
    const [s, put] = useTc();
    if (!TC) return <TcNone kick="THE CHRONICLES" title={tx("ツール・費用", "Tools & budget")} />;
    const B = TC.budget, off = s.bud || {};
    const on = (x) => off[x.name] === "on" ? true : off[x.name] === "off" ? false : x.group !== "later";
    const tot = B.items.filter(on).reduce((a, x) => a + x.yen, 0);
    const added = B.items.filter((x) => x.group !== "existing" && on(x)).reduce((a, x) => a + x.yen, 0);
    const GL = { existing: [tx("契約済", "Existing"), "var(--ok)", "var(--ok-soft)"], add: [tx("追加候補", "Candidate"), "var(--warn)", "var(--warn-soft)"], later: [tx("販売開始後", "After launch"), "#475569", "#EEF2F7"] };
    const over = added > B.add_cap;
    return (
      <div>
        <Head kick="THE CHRONICLES" title={tx("ツール・費用", "Tools & budget")} lede={tx("契約中のAIツールを土台に、追加する候補を足したときの月額と年額を試算する。金額は計画書の予算仮説で、公式の料金ではない。", "Try what the monthly and yearly cost becomes when candidates are added on top of existing subscriptions. Amounts are the plan's budget hypotheses, not official prices.")} />
        <TcJaOnly />
        <div className="sw-g sw-g4">
          <div className="sw-card"><div className="sw-sm">{tx("選んだものの月額", "Monthly, as selected")}</div><div className="sw-big">{tcYen(tot)}<small style={{ fontSize: 14, marginLeft: 4 }}>{tx("円", "JPY")}</small></div></div>
          <div className="sw-card"><div className="sw-sm">{tx("年額に直すと", "Per year")}</div><div className="sw-big">{tcYen(tot * 12)}<small style={{ fontSize: 14, marginLeft: 4 }}>{tx("円", "JPY")}</small></div></div>
          <div className="sw-card"><div className="sw-sm">{tx(`追加費用（上限の目安 ${tcYen(B.add_cap)}円）`, `Added cost (cap ${tcYen(B.add_cap)})`)}</div><div className="sw-big" style={{ color: over ? "var(--ng)" : "var(--ok)" }}>{tcYen(added)}<small style={{ fontSize: 14, marginLeft: 4 }}>{tx("円", "JPY")}</small></div><div className="sw-bar" style={{ marginTop: 8 }}><i style={{ width: `${Math.min(100, added / B.add_cap * 100)}%`, background: over ? "var(--ng)" : undefined }} /></div></div>
          <div className="sw-card"><div className="sw-sm">{tx("計画書の3つの合計", "The plan's three totals")}</div><dl className="sw-kv" style={{ gridTemplateColumns: "1fr auto", marginTop: 4 }}><dt>{tx("既存契約", "Existing")}</dt><dd>{tcYen(B.existing)}</dd><dt>{tx("初期（＋追加）", "Initial")}</dt><dd>{tcYen(B.initial_total)}</dd><dt>{tx("クラウド追加後", "With cloud")}</dt><dd>{tcYen(B.with_cloud)}</dd></dl></div>
        </div>
        <div className="sw-card sw-sec">
          <div className="sw-ch"><h2 className="sw-ct">{tx("月額の内訳", "Monthly breakdown")}</h2><span className="sw-sm">{tx("入れる・外すを切り替えて試算（この端末だけに保存）", "Toggle items to try totals (saved on this device only)")}</span></div>
          <div className="sw-tc-bud">
            {B.items.map((x) => { const o = on(x); const g = GL[x.group]; return (
              <label key={x.name} className={o ? "" : "off"}>
                <input type="checkbox" checked={o} onChange={(e) => put("bud", x.name, e.target.checked ? "on" : "off")} />
                <b>{x.name}</b>
                <span className="sw-pill" style={{ color: g[1], background: g[2] }}>{g[0]}</span>
                <span className="sw-sm">{x.state}</span>
                <span className="y">{tcYen(x.yen)}{tx("円", "")}</span>
                <span className="bar"><i style={{ width: `${x.yen / 20000 * 100}%`, background: o ? g[1] : "#CBD5E1" }} /></span>
              </label>
            ); })}
          </div>
        </div>
        <div className="sw-card sw-sec">
          <div className="sw-ch"><h2 className="sw-ct">{tx("導入の方針と注意", "Adoption policy & cautions")}</h2><button className="sw-btn" onClick={() => go("tools")}>{tx("ツール比較へ", "Tool comparison")}</button></div>
          {B.notes.map((n) => <div key={n} className="sw-mu-li">{n}</div>)}
        </div>
        <div className="sw-card sw-sec">
          <div className="sw-ch"><h2 className="sw-ct">{tx("公式リンク（参照先の候補）", "Official links (candidates)")}</h2><span className="sw-sm">{tx("料金・生成上限・商用利用の条件はここで確かめる", "Check prices, limits and commercial terms here")}</span></div>
          <div className="sw-chips">{TC.links.map(([n, u]) => <a key={u} className="sw-chip" href={u} target="_blank" rel="noopener noreferrer">{n} ↗</a>)}</div>
        </div>
      </div>
    );
  }

  // ----- 共通AI基盤 -----
  function TcPlatform({ go }) {
    if (!TC) return <TcNone kick="THE CHRONICLES" title={tx("共通AI基盤", "Shared AI platform")} />;
    const P = TC.platform;
    const arrow = <div className="sw-tc-arrow" aria-hidden="true">↓</div>;
    return (
      <div>
        <Head kick="THE CHRONICLES" title={tx("共通AI基盤", "Shared AI platform")} lede={tx("6つの事業が同じ情報収集・分類・出典管理と共通ナレッジDBから作る。内部で使って確かめた機能を、あとで製品として外に出す。", "All six businesses build from the same collection, classification, source tracking and knowledge base. Functions proven internally are later sold as products.")} />
        <TcJaOnly />
        <div className="sw-card sw-sec sw-tc-pfm">
          <div className="sw-chips c">{P.inputs.map((t) => <span key={t} className="sw-chip">{t}</span>)}</div>
          {arrow}
          <div className="sw-tc-flow c">{P.steps.map((f, i) => <span key={f}><i>{i + 1}</i>{f}</span>)}</div>
          {arrow}
          <div className="box db">{P.db}</div>
          {arrow}
          <div className="box en">{P.engine}</div>
          {arrow}
          <div className="outs">{P.outputs.map(([l, d]) => <button key={l} type="button" style={{ borderTopColor: TC_COL[l] }} onClick={() => go("lines")}><b style={{ color: TC_COL[l] }}>{l}</b><span className="sw-sm">{d}</span></button>)}</div>
          {arrow}
          <div className="sw-tc-flow c">{P.tail.map((f, i) => <span key={f}><i>{i + 1}</i>{f}</span>)}</div>
        </div>
        <div className="sw-g sw-g2">
          <div className="sw-card">
            <div className="sw-ch"><h2 className="sw-ct">{tx("リポジトリ構成案", "Proposed repository layout")}</h2><M1Copy text={P.repo} /></div>
            <pre className="sw-m1-cap" style={{ whiteSpace: "pre", overflowX: "auto" }}>{P.repo}</pre>
            <div className="sw-note ng" style={{ marginTop: 10 }}>{P.repo_note}</div>
          </div>
          <div className="sw-card sw-mcard">
            <div className="sw-ch" style={{ marginBottom: 0 }}><h2 className="sw-ct">{tx("このハブで既に回っている部分", "Parts already running in this hub")}</h2></div>
            {[["sources", tx("情報源", "Sources"), tx("出典の格付け（S〜D）と一覧。出典管理の決まりの土台", "Source tiers (S–D): the basis for source tracking")], ["gate", tx("事実確認の関門", "Fact-check gate"), tx("人による品質確認の手順", "The human quality-check step")], ["pipeline", tx("自動化", "Automation"), tx("集める→作る→投稿→振り返るの段取り", "Collect → make → post → review")], ["muse", tx("Museで回す", "Run it with Muse"), tx("定期の調べもの・数字の振り返りの割り振り", "Who does recurring research and reviews")], ["connect", tx("MCP・連携", "MCP & integrations"), tx("Claude Code から外部サービスをつなぐ手段", "Ways to connect services from Claude Code")]].map(([k, t, d]) => (
              <div key={k} className="sw-tc-hub" style={{ borderTop: "1px solid var(--line2)", paddingTop: 8 }}><span><b>{t}</b><div className="sw-sm">{d}</div></span><button type="button" className="sw-mu-go" onClick={() => go(k)}>{tx("開く", "Open")} →</button></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // ---------- 04 確かめる：品質レポート ----------
  function Quality({ openEp, done }) {
    const Q = SW_DATA.quality || {};
    const up = Q.upgrades || {};
    const allF = EPS.flatMap((e) => (e.facts || []).map((f) => ({ ...f, kind: e.kind })));
    const cnt = (fs) => { const c = { S: 0, A: 0, B: 0, C: 0, D: 0 }; fs.forEach((f) => { c[f.tier || "D"]++; }); return c; };
    const rows = [[tx("全体", "All"), allF], [tx("ワイン", "Wine"), allF.filter((f) => f.kind === "wine")], [tx("歴史", "History"), allF.filter((f) => f.kind === "history")]].map(([l, fs]) => [l, cnt(fs), fs.length]);
    const reviewed = EPS.reduce((a, e) => a + (e.review || []).length, 0);
    const audited = EPS.reduce((a, e) => a + ((e.script || {}).audit_n || 0), 0);
    const auditedEps = EPS.filter((e) => (e.script || {}).audit).length;
    const weak = EPS.slice().sort((a, b) => sabShare(a) - sabShare(b)).slice(0, 12);
    const [tipEl, onTip, offTip] = useTip();
    const kpis = UI_EN
      ? [[EPS.length, "", "Episodes"], [allF.length, "", "Facts"], [reviewed, "", "Fixes from review"], [(up.replaced || 0) + (up.corrected || 0), "", "Source upgrades"], [audited, "", "Script lines fixed in audit"], [done, `/ ${allF.length}`, "Facts checked in the original"]]
      : [[EPS.length, "本", "企画"], [allF.length, "件", "事実"], [reviewed, "件", "見直しで直した点"], [(up.replaced || 0) + (up.corrected || 0), "件", "出典の格上げ"], [audited, "行", "台本の監査で直した行"], [done, `/ ${allF.length}`, "原文で確認した事実"]];
    const STEPS = UI_EN ? [
      ["Standards for building episodes", "Episodes are built with instructions covering the 10 error types most often found in past reviews and the source-tier rules (no tier D; key numbers checked against 2 sources)."],
      ["Independent review", `Another model (Opus) read every episode, flagged errors, overstatements, calendar mistakes and myths, and replaced them with safe wording (${reviewed}).`],
      ["Source upgrades", `Facts with weak sources were switched to official, encyclopedia or news sources, with the wording fixed where the new source disagreed (${up.replaced || 0} replaced · ${up.corrected || 0} fixed · ${up.not_found || 0} not found). Replacements supported only in part (${allF.filter((f) => f.partial).length}) and those with an inferred source page (${allF.filter((f) => f.url_est).length}) are marked.`],
      ["Script audit", `Each script line was checked against the facts it cites, and overstated or unsupported lines were fixed (${auditedEps} episodes · ${audited} lines).`],
      ["Cross-checking episodes", `Mismatched years, numbers, names and calendars were found and fixed between episodes on the same events or systems, and within single episodes (${Q.consist || 0}).`],
      ["Checking the originals (you)", "Finally, open the original sources, compare, and tick the facts that match. Only ticked facts go into scripts."],
    ] : [
      ["企画づくりの基準", "過去の見直しで多かった誤り10種類と、出典の段階の基準（D は使わない、重要な数字は2つの出典で照合）を指示に入れて作る。"],
      ["独立した見直し", `別のモデル（Opus）が全企画を読み、誤り・言い過ぎ・暦の誤り・俗説を指摘し、安全な文面に置き換える（${reviewed}件）。`],
      ["出典の格上げ", `出典が弱い事実を、公的・事典・報道の出典に差し替える。差し替え先と食い違えば文面を直す（差し替え${up.replaced || 0}件・修正${up.corrected || 0}件・見つからず${up.not_found || 0}件）。差し替えのうち、文の一部だけ裏づけられたもの${allF.filter((f) => f.partial).length}件と、出典ページを推定したもの${allF.filter((f) => f.url_est).length}件には印を付けた。`],
      ["台本の監査", `台本の各行が、付けた事実で裏づけられているかを点検し、言い過ぎや根拠のない行を直す（${auditedEps}本・${audited}行）。`],
      ["企画どうしの突き合わせ", `同じ出来事・制度を扱う別の企画の間や、1つの企画の中で、年・数字・呼び名・暦の食い違いを洗い出して直す（${Q.consist || 0}件）。`],
      ["原文での確認（あなた）", "最後は出典の原文を開いて照合し、合っていたらチェックを付ける。チェックした事実だけが台本に入る。"],
    ];
    return (
      <div onMouseLeave={offTip}>
        <Head kick={tx("04 確かめる", "04 CHECK")} title={tx("品質レポート", "Quality report")} lede={tx("企画の事実がどこまで確かめられているかと、品質を上げるために通した工程です。調査の環境から出典サイトの本文を開けなかったため、原文での確認は最後にあなたが行う前提で、それ以外の点検を機械と別のモデルで通しています。", "How far the episode facts have been verified, and the steps used to raise quality. The research environment couldn't open source pages, so checking the originals is left to you as the last step; every other check was run by script and by a second model.")} />
        <div className="sw-g" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,150px),1fr))" }}>
          {kpis.map(([n, u, l], i) => <div key={i} className="sw-card sw-kpi" style={{ cursor: "default" }}><span className="sw-kpi-n">{n}<small>{u}</small></span><span className="sw-kpi-l">{l}</span></div>)}
        </div>
        <div className="sw-card sw-sec">
          <div className="sw-ch"><h2 className="sw-ct">{tx("出典の段階の内訳", "Source tier breakdown")}</h2><span className="sw-sm">{tx("URLのドメインから機械的に判定", "Classified automatically from URL domains")}</span></div>
          {rows.map(([l, c, n]) => (
            <div key={l} className="sw-hb" style={{ gridTemplateColumns: "64px minmax(0,1fr) auto" }}>
              <span className="sw-hb-l">{l}</span>
              <span className="sw-stack">{["S", "A", "B", "C", "D"].map((t) => c[t] ? <i key={t} style={{ width: `${c[t] / n * 100}%`, background: TIER_INFO[t][1] }} onMouseMove={(e) => onTip(e, tx(`${l}・${t}（${TIER_INFO[t][0]}）：${c[t]}件（${Math.round(c[t] / n * 100)}%）`, `${l} · ${t} (${TIER_EN[t]}): ${c[t]} (${Math.round(c[t] / n * 100)}%)`))} /> : null)}</span>
              <span className="sw-hb-v">{tx("S〜B", "S–B")} {n ? Math.round((c.S + c.A + c.B) / n * 100) : 0}%</span>
            </div>
          ))}
          <div className="sw-legend">{["S", "A", "B", "C", "D"].map((t) => <span key={t} style={{ display: "inline-flex", alignItems: "center", gap: 2 }}><TierTag t={t} />{tierName(t)}</span>)}</div>
          {Q.sab_before != null ? <p className="sw-sm" style={{ margin: "8px 0 0" }}>{tx(`出典の格上げの前は S〜B が ${Q.sab_before}% でした（同じ事実を格上げ前の出典で数えた値）。いまは ${rows[0][2] ? Math.round((rows[0][1].S + rows[0][1].A + rows[0][1].B) / rows[0][2] * 100) : 0}% です。`, `Before the source upgrades, S–B was ${Q.sab_before}% (the same facts counted with their old sources). It's now ${rows[0][2] ? Math.round((rows[0][1].S + rows[0][1].A + rows[0][1].B) / rows[0][2] * 100) : 0}%.`)}</p> : null}
        </div>
        <div className="sw-g sw-g2">
          <div className="sw-card">
            <div className="sw-ch"><h2 className="sw-ct">{tx("品質のために通した工程", "Quality steps")}</h2></div>
            {STEPS.map(([t, d], i) => <div key={i} className="sw-todo" style={{ gridTemplateColumns: "26px 1fr" }}><span className="sw-todo-n">{i + 1}</span><div><div style={{ fontWeight: 700, fontSize: 13 }}>{t}</div><div className="sw-sm">{d}</div></div></div>)}
          </div>
          <div className="sw-card">
            <div className="sw-ch"><h2 className="sw-ct">{tx("出典の質が低い企画", "Episodes with weak sources")}</h2><span className="sw-sm">{tx("S〜B の割合が低い順", "Lowest S–B share first")}</span></div>
            {weak.map((e) => (
              <button key={e.kind + e.id} className="sw-row" style={{ "--tc": "minmax(0,1fr) 64px", padding: "8px 0" }} onClick={() => openEp(e)}>
                <span><b style={{ fontSize: 13 }}>{splitTitle(e.title)[0]}</b><span className="sw-sm" style={{ display: "block" }}>{lbl(KIND_INFO[e.kind][0])}{tx("・", " · ")}{e.id}</span></span>
                <span className="sw-size" style={{ textAlign: "right", color: sabShare(e) < 40 ? "var(--warn)" : "var(--ink)" }}>{sabShare(e)}%</span>
              </button>
            ))}
            <p className="sw-sm" style={{ margin: "8px 0 0" }}>{tx("これらの企画は、公開前に出典を差し替えるか、題材ごと見送ることを考えてください。", "Before publishing these, consider replacing their sources or dropping the topic.")}</p>
          </div>
        </div>
        {tipEl}
      </div>
    );
  }

  // ---------- 04 確かめる ----------
  function Gate() {
    const PL = SW_DATA.pipeline || {};
    const items = PL.factcheck || [];
    const [chk, setChk] = useState(() => load(GATE_KEY));
    const [open, setOpen] = useState({});
    const n = items.filter((_, i) => chk[i]).length;
    const all = items.length > 0 && n === items.length;
    const flip = (i) => { const c = { ...chk }; if (c[i]) delete c[i]; else c[i] = 1; setChk(c); save(GATE_KEY, c); };
    const reset = () => { setChk({}); save(GATE_KEY, {}); };
    return (
      <div>
        <Head kick={tx("04 確かめる", "04 CHECK")} title={tx("事実確認の関門", "Fact-check gate")} lede={tx("1本の動画を公開する前に、ここを全部通します。自動化しても、この工程だけは人が行います。", "Every video passes all of these checks before it goes public. Even with automation, this step is always done by a person.")} />
        <div className="sw-card">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <Donut done={n} total={items.length} size={84} />
              <div><div style={{ fontWeight: 800, color: all ? "var(--ok)" : "var(--warn)" }}>{all ? tx("公開してよい状態", "Ready to publish") : tx("公開前（未確認の項目あり）", "Not ready (unchecked items)")}</div><div className="sw-sm">{tx("チェックはこの端末に残ります", "Checks are saved on this device")}</div></div>
            </div>
            <button className="sw-btn" onClick={reset}>{tx("次の動画のためにリセット", "Reset for the next video")}</button>
          </div>
          <div style={{ marginTop: 10 }}>
            {items.map((f, i) => (
              <div key={i} className="sw-gate-i">
                <input type="checkbox" checked={!!chk[i]} onChange={() => flip(i)} aria-label={f.item} />
                <div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: 10, alignItems: "flex-start" }}>
                    <b style={{ fontSize: 13.5, cursor: "pointer", textDecoration: chk[i] ? "line-through" : "none", color: chk[i] ? "var(--faint)" : "var(--ink)" }} onClick={() => flip(i)}>{f.item}</b>
                    <button className="sw-btn" style={{ padding: "2px 10px", fontSize: 11.5 }} onClick={() => setOpen({ ...open, [i]: !open[i] })} aria-expanded={!!open[i]}>{open[i] ? tx("閉じる", "Close") : tx("やり方", "How")}</button>
                  </div>
                  {open[i] ? <p className="sw-sm" style={{ margin: "6px 0 0", color: "var(--ink2)" }}>{f.how}</p> : null}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }
  // 段階は [記号, 日本語, 日本語の説明, 色, 英語, 英語の説明]
  const TIERS = [["S", "一次情報", "公的統計・公文書・公式発表・原典", "#047857", "Primary sources", "Official statistics, public records, official announcements, original texts"], ["A", "定評ある解説", "事典・学術書・専門機関の解説", "#1D4ED8", "Respected references", "Encyclopedias, scholarly books, explanations from expert bodies"], ["B", "信頼できる報道", "報道・業界メディア。独立した2つ以上で一致を確かめる", "#526074", "Reliable reporting", "News and trade media. Confirm agreement in 2 or more independent outlets"]];
  function Sources() {
    const [kind, setKind] = useState("wine");
    const rows = ((SW_DATA[kind] || {}).sources) || [];
    return (
      <div>
        <Head kick={tx("04 確かめる", "04 CHECK")} title={tx("情報源", "Sources")} lede={tx("出典は3段階で扱います。まとめ記事・SNS・AIの回答は出典にしません。", "Sources are handled in three tiers. Summary articles, social posts and AI answers are never sources.")} />
        <div className="sw-g sw-g3">
          {TIERS.map(([t, nm, d, c, nme, de]) => (
            <div key={t} className="sw-card" style={{ display: "flex", gap: 12 }}>
              <span className="sw-tier" style={{ background: c }}>{t}</span>
              <div><b>{tx(nm, nme)}</b><div className="sw-sm">{tx(d, de)}</div></div>
            </div>
          ))}
        </div>
        <Tabs value={kind} onChange={setKind} options={[["wine", tx("ワイン", "Wine"), ((SW_DATA.wine || {}).sources || []).length], ["history", tx("歴史", "History"), ((SW_DATA.history || {}).sources || []).length]]} />
        {TIERS.map(([t, nm, , c, nme]) => { const rs = rows.filter((x) => x.tier === t); return rs.length ? (
          <Fold key={kind + t} id={"src:" + t} title={<><span className="sw-tier" style={{ background: c, width: 22, height: 22, fontSize: 11.5, marginRight: 8, verticalAlign: -4 }}>{t}</span>{tx(nm, nme)}</>} meta={tx(`${rs.length}件`, `${rs.length}`)}>
            {rs.map((x, i) => (
              <div key={t + i} className="sw-src">
                <div><b>{x.name}</b> {x.url ? <Ext url={x.url}>{tx("開く", "Open")}</Ext> : <span className="sw-sm">{tx("（URLなし）", "(no URL)")}</span>}<div className="sw-sm">{x.why}</div></div>
              </div>
            ))}
          </Fold>
        ) : null; })}
      </div>
    );
  }
  function Rules() {
    const PL = SW_DATA.pipeline || {};
    const [g, setG] = useState("rights");
    const groups = { rights: [tx("権利とAI表示", "Rights & AI labels"), PL.rights || []], wine: [tx("酒類の発信", "Alcohol content"), (SW_DATA.wine || {}).rules || []], history: [tx("歴史の発信", "History content"), (SW_DATA.history || {}).rules || []] };
    const rows = groups[g][1];
    return (
      <div>
        <Head kick={tx("04 確かめる", "04 CHECK")} title={tx("規制・リスク", "Rules & risks")} lede={tx("著作権・肖像と声・ステマ規制・酒類の基準・AI生成の表示など、発信の前に押さえる決まりです。個別の判断が要るときは専門家に相談してください。", "Rules to know before posting: copyright, likeness and voice, stealth-marketing rules, alcohol standards, AI-generated labels and more. Consult a professional when a case needs individual judgment.")} />
        <Tabs value={g} onChange={setG} options={Object.entries(groups).map(([k, [l, r]]) => [k, l, r.length])} />
        <div className="sw-card sw-sec" style={{ padding: "6px 20px" }}>
          {rows.map((r, i) => (
            <div key={i} className="sw-rule">
              <div style={{ fontWeight: 800 }}>{r.name}{r.verified !== undefined ? <Badge v={r.verified} /> : null} {r.url ? <Ext url={r.url}>{tx("開く", "Open")}</Ext> : null}</div>
              <div className="sw-sm" style={{ color: "var(--ink2)" }}>{r.summary}</div>
            </div>
          ))}
        </div>
        <div className="sw-note warn"><b>{tx("悩み系のテーマで越えない線　", "Lines not to cross on personal-worry themes: ")}</b>{tx("医療（美容・薄毛・ダイエット）は医療広告ガイドラインと薬機法、法律の悩み（離婚・借金・退職）は弁護士法72条（紹介料の禁止・非弁行為）、紹介報酬つきの発信は景品表示法のステマ規制（広告であることの表示）に従います。違法な手口や、特定の人を調べる方法は発信しません。", "Medical topics (beauty, hair loss, diets) follow Japan's medical advertising guidelines and the Pharmaceuticals and Medical Devices Act; legal worries (divorce, debt, quitting a job) follow Article 72 of the Attorneys Act (no referral fees or unlicensed legal practice); posts with referral rewards follow the stealth-marketing rules of the Act against Unjustifiable Premiums and Misleading Representations (disclose that it's an ad). Never post illegal methods or ways to look into specific people.")}</div>
      </div>
    );
  }

  function SideWorkHub() {
    const [ui, setUi] = useUiLang();
    UI_EN = ui === "en";
    const [pg, setPg] = useState("home");
    const [focus, setFocus] = useState(null);
    // 開いている画面を URL に残す（#sidework/<画面>）
    useNovaHubRoute("sidework", [pg === "home" ? "" : pg], (p) => { const ok = ["accounts", "budget", "connect", "gate", "home", "lines", "m1", "market", "origins", "media", "muse", "neta", "pipeline", "plans", "planx", "platform", "quality", "roadmap", "rules", "sources", "tools", "video", "vision"]; setPg(p[0] && ok.includes(p[0]) ? p[0] : "home"); });
    const [checked, setChecked] = useState(() => load(CHECK_KEY));
    const toggle = (k) => { const c = { ...checked }; if (c[k]) delete c[k]; else c[k] = 1; setChecked(c); save(CHECK_KEY, c); };
    const done = FACTS.filter((f) => f.v || checked[f.key]).length;
    const go = (k) => { setPg(k); try { window.scrollTo({ top: 0, behavior: "smooth" }); } catch (e) {} };
    // 左メニューの高さを、画面に見えている部分にそろえる。ハブの上にあるポータルのバーはスクロールで流れるので、
    // 100vh のままだとページの先頭ではメニューの下端がバーの高さぶん画面外に出る（拡大表示で最後の項目が見えなくなる）
    const sideRef = useRef(null);
    useEffect(() => {
      const fit = () => { const el = sideRef.current; if (!el) return; const top = Math.max(0, el.getBoundingClientRect().top); el.style.height = Math.max(240, window.innerHeight - top) + "px"; };
      fit();
      window.addEventListener("scroll", fit, { passive: true }); window.addEventListener("resize", fit);
      return () => { window.removeEventListener("scroll", fit); window.removeEventListener("resize", fit); };
    }, []);
    const grp = groupOf(pg);
    // カードの見出し（.sw-ch）を押すとカードの中身を畳む。React の再描画では className を変えないので状態は保たれる。
    const shutCard = (ev) => { const t = ev.target; const h = t && t.closest ? t.closest(".sw-card > .sw-ch") : null; if (!h || t.closest("button, a, select, input, label")) return; h.parentElement.classList.toggle("sw-shut"); };
    return (
      <div className="sw">
        <style>{CSS}</style>
        <aside ref={sideRef} className="sw-side" aria-label={tx("Side Work Hub のメニュー", "Side Work Hub menu")}>
          <div className="sw-logo">
            <span className="sw-logo-m"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 6h16v12H4zM10 9l5 3-5 3z" /></svg></span>
            <span><span className="sw-logo-s">SIDE WORK HUB</span><div className="sw-logo-t">{tx("The Chronicles 作業場", "The Chronicles workspace")}</div></span>
          </div>
          <LangToggle ui={ui} setUi={setUi} />
          <div className="sw-meter">
            <div className="sw-meter-l"><span>{tx("原文で確認した事実", "Facts checked in the original")}</span><b>{done} / {FACTS.length}</b></div>
            <div className="sw-bar"><i style={{ width: `${FACTS.length ? done / FACTS.length * 100 : 0}%` }} /></div>
          </div>
          {NAV.map((g) => (
            <div key={g.n} className="sw-grp">
              <div className="sw-grp-h">{g.n}{tx("　", " ")}{tx(g.label, g.en)}</div>
              {g.items.map(([k, l, ic, le]) => <button key={k} className={"sw-nav" + (pg === k ? " on" : "")} aria-current={pg === k ? "page" : undefined} onClick={() => go(k)}><Icon n={ic} />{tx(l, le)}</button>)}
            </div>
          ))}
        </aside>
        <main className="sw-main" onClick={shutCard}>
          <nav className="sw-mnav" aria-label={tx("Side Work Hub のメニュー", "Side Work Hub menu")}>
            <div className="sw-mnav-top"><LangToggle ui={ui} setUi={setUi} /></div>
            <div className="sw-mnav-s">{NAV.map((g) => <button key={g.n} className={grp.n === g.n ? "on" : ""} onClick={() => go(g.items[0][0])}>{tx(g.short, g.shortEn)}</button>)}</div>
            {grp.items.length > 1 ? <div className="sw-mnav-i">{grp.items.map(([k, l, , le]) => <button key={k} className={pg === k ? "on" : ""} onClick={() => go(k)}>{tx(l, le)}</button>)}</div> : null}
          </nav>
          {pg === "home" && <Home go={go} done={done} checked={checked} openEp={(e) => { setFocus(e.kind + e.id); go("plans"); }} />}
          {pg === "vision" && <TcVision go={go} />}
          {pg === "lines" && <TcLines go={go} />}
          {pg === "roadmap" && <TcRoadmap go={go} />}
          {pg === "budget" && <TcBudget go={go} />}
          {pg === "platform" && <TcPlatform go={go} />}
          {pg === "market" && <Market />}
          {pg === "media" && <Media />}
          {pg === "accounts" && <Accounts go={go} />}
          {pg === "plans" && <Plans key={focus || "p"} checked={checked} toggle={toggle} initial={focus} />}
          {pg === "neta" && <Neta />}
          {pg === "planx" && <PlanPage go={go} openEp={(e) => { setFocus(e.kind + e.id); go("plans"); }} />}
          {pg === "m1" && <M1Page openEp={(e) => { setFocus(e.kind + e.id); go("plans"); }} />}
          {pg === "origins" && <OriginsPage checked={checked} toggle={toggle} go={go} openEp={(e) => { setFocus(e.kind + e.id); go("plans"); }} />}
          {pg === "video" && <Video />}
          {pg === "pipeline" && <Pipeline />}
          {pg === "tools" && <Tools />}
          {pg === "connect" && <Connect go={go} />}
          {pg === "muse" && <Muse go={go} />}
          {pg === "gate" && <Gate />}
          {pg === "quality" && <Quality done={done} openEp={(e) => { setFocus(e.kind + e.id); go("plans"); }} />}
          {pg === "sources" && <Sources />}
          {pg === "rules" && <Rules />}
          <footer className="sw-foot">{tx("調査：2026年10月。規約・料金・市場規模は変わるので、使う前に出典で最新を確かめてください。「要原文確認」は検索結果の要約でしか確かめていないものです。", "Researched October 2026. Terms, prices and market sizes change, so check the latest at the source before use. \"Check original\" marks items confirmed only from search-result summaries.")}</footer>
        </main>
      </div>
    );
  }
  return SideWorkHub;
})();
