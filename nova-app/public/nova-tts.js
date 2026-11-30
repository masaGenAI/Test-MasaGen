/* Project Nova — 音声読み上げ（Web Speech API・依存ライブラリなし）
 *
 * ポータル（index.html）と、public/ の各ハブ（iframe で埋め込むページ）の両方で読み込む。
 * - ポータルの中に埋め込まれたページ（同じオリジン）では画面を出さず、ポータル側の読み上げが
 *   iframe の中身を読む。単独で開いたときは、そのページに読み上げの画面を出す。
 * - 文章を選んでから ▶ を押すと、選んだ部分だけを読む。選んでいなければ、表示中の画面を
 *   今のスクロール位置から読む（読んでいる段落に枠を付け、画面外なら追いかける）。
 * - 速度は 1.0〜2.0 倍を 0.25 刻みで選べる。選んだ速度は端末に保存する（nova_tts_rate_v1）。
 * - Chrome は長い文を途中で止めることがあるため、文ごとに区切って順に読む。
 *   一時停止は、Android の Chrome で pause() が効かないため「止めて同じ文から読み直す」方式にする。
 */
(() => {
  "use strict";
  if (window.__novaTTS) return;
  let embedded = false;
  try { embedded = window.parent !== window && !!window.parent.__novaTTS; } catch (_) { embedded = false; }
  const api = { version: 1, embedded };
  window.__novaTTS = api;
  if (embedded) return;

  const synth = window.speechSynthesis;
  const supported = !!(synth && window.SpeechSynthesisUtterance);
  const RATES = [1, 1.25, 1.5, 1.75, 2, 2.5, 3];
  const RATE_KEY = "nova_tts_rate_v1";
  const JA = /[぀-ヿ㐀-鿿ｦ-ﾟ]/;
  const SKIP = new Set(["SCRIPT", "STYLE", "NOSCRIPT", "TEMPLATE", "TEXTAREA", "INPUT", "SELECT", "OPTION", "CANVAS", "IFRAME", "PRE", "svg", "SVG", "MATH"]);
  const MAX = 160; // 1回に話させる長さ（字）

  let rate = 1;
  try { const v = parseFloat(localStorage.getItem(RATE_KEY)); if (RATES.includes(v)) rate = v; } catch (_) {}
  // 声：男性／女性（最初は男性）。ja・en に名前があれば、その声を優先する
  const VOICE_KEY = "nova_tts_voice_v1";
  let vpref = { g: "male", ja: "", en: "" };
  try {
    const o = JSON.parse(localStorage.getItem(VOICE_KEY) || "null");
    if (o && (o.g === "male" || o.g === "female")) vpref = { g: o.g, ja: String(o.ja || ""), en: String(o.en || "") };
  } catch (_) {}

  let state = "idle"; // idle | playing | paused
  let queue = []; // { text, lang, seg }
  let segs = []; // { el }
  let idx = 0;
  let source = ""; // selection | page
  let token = 0;
  let mark = null; // { el, outline, offset }
  let open = false;

  // ---- 声の選び方 ----
  let voices = [];
  let onVoices = () => {}; // 画面ができたら描き直しに差し替える
  const loadVoices = () => { try { voices = synth.getVoices() || []; } catch (_) { voices = []; } };
  const voicesChanged = () => { loadVoices(); onVoices(); };
  if (supported) { loadVoices(); try { synth.addEventListener("voiceschanged", voicesChanged); } catch (_) { synth.onvoiceschanged = voicesChanged; } }
  // Web Speech API の声には性別の項目が無いので、名前で見分ける。見分けられない声は「不明」とする
  const FEMALE_NAMES = /\b(Haruka|Ayumi|Sayaka|Nanami|Aoi|Mayu|Shiori|Kyoko|O-ren|Zira|Hazel|Susan|Aria|Jenny|Michelle|Ana|Emma|Ava|Libby|Sonia|Maisie|Samantha|Victoria|Karen|Moira|Tessa|Fiona|Veena|Allison|Kathy|Vicki|Nicky|Shelley|Sandy|Flo|Grandma|Catherine|Natasha|Clara|Linda|Heera)\b|\bfemale\b|女性|^Google (日本語|US English)$/i;
  const MALE_NAMES = /\b(Ichiro|Keita|Daichi|Naoki|Otoya|Hattori|David|Mark|Guy|Andrew|Brian|Christopher|Eric|Roger|Steffan|Davis|Jason|Tony|Ryan|Thomas|George|Alex|Daniel|Fred|Tom|Aaron|Arthur|Rishi|Gordon|Lee|Oliver|Ralph|Junior|Albert|Bruce|Reed|Rocko|Eddy|Grandpa)\b|\bmale\b|男性/i;
  const genderOf = (v) => { const n = (v && v.name) || ""; return FEMALE_NAMES.test(n) ? "female" : MALE_NAMES.test(n) ? "male" : ""; };
  const vlang = (v) => String(v.lang || "").replace("_", "-").toLowerCase();
  const keyOf = (lang) => (String(lang).toLowerCase().startsWith("ja") ? "ja" : "en");
  const QUALITY = /Natural|Neural|Online|Enhanced|Premium|Google/i;
  const voicesFor = (lang) => { const two = String(lang).slice(0, 2).toLowerCase(); return voices.filter((v) => vlang(v).startsWith(two)); };
  const pickVoice = (lang) => {
    const cands = voicesFor(lang);
    if (!cands.length) return null;
    const chosen = vpref[keyOf(lang)];
    if (chosen) { const c = cands.find((v) => v.name === chosen); if (c) return c; }
    const L = String(lang).toLowerCase();
    // 選んだ性別 ＞ 不明（端末の設定しだい）＞ 反対の性別。同じなら言語・地域が一致する声、質の良い声
    const score = (v) => { const g = genderOf(v); return (g === vpref.g ? 100 : g ? 0 : 40) + (vlang(v) === L ? 20 : 0) + (QUALITY.test(v.name) ? 10 : 0); };
    let best = cands[0];
    for (const v of cands) if (score(v) > score(best)) best = v;
    return best;
  };
  const shortName = (n) => String(n || "").replace(/^Microsoft\s+/i, "").replace(/\s*Online\s*\(Natural\)/i, "").replace(/\s+-\s+.*$/, "").trim();

  // ---- 文に区切る ----
  // 短い文は1回の発話にまとめる（発話の切れ目ごとに入る間を減らす）。1回が長すぎると Chrome の一部の声が
  // 途中で止まることがあるので、日本語 80 字・英語 200 字までにする
  const PACK_JA = 80, PACK_EN = 200;
  const pack = (parts) => {
    const out = [];
    for (const t of parts) {
      const lang = langOf(t), ja = lang === "ja-JP", last = out[out.length - 1];
      if (last && last.lang === lang && last.text.length + t.length + 1 <= (ja ? PACK_JA : PACK_EN)) last.text += (ja ? "" : " ") + t;
      else out.push({ text: t, lang });
    }
    return out;
  };
  // 画面の記号（▼ ✓ → など）は読ませない。文字も数字も無いかけらは読まない
  const GLYPHS = /[\u2190-\u21ff\u2300-\u23ff\u25a0-\u25ff\u2600-\u27bf\u2b00-\u2bff\u{1f300}-\u{1faff}\ufe0f]/gu;
  const HAS_WORD = /[\p{L}\p{N}]/u;
  const splitText = (raw) => {
    const text = String(raw || "").replace(GLYPHS, " ").replace(/\s+/g, " ").trim();
    if (!HAS_WORD.test(text)) return [];
    if (!text) return [];
    // 後読み（?<=）は古い Safari で構文エラーになるので使わない
    const parts = text.replace(/([。！？!?])/g, "$1\u0000").replace(/([.;:])\s+/g, "$1\u0000").split("\u0000").map((s) => s.trim()).filter(Boolean);
    const out = [];
    for (let p of parts) {
      while (p.length > MAX) {
        let cut = Math.max(p.lastIndexOf("、", MAX), p.lastIndexOf(", ", MAX), p.lastIndexOf("，", MAX), p.lastIndexOf(" ", MAX));
        if (cut < MAX * 0.4) cut = MAX;
        out.push(p.slice(0, cut + 1).trim());
        p = p.slice(cut + 1).trim();
      }
      if (p) {
        if (out.length && p.length < 6 && !/[。！？!?.]$/.test(out[out.length - 1])) out[out.length - 1] += " " + p;
        else out.push(p);
      }
    }
    return out;
  };
  const langOf = (t) => (JA.test(t) ? "ja-JP" : "en-US");

  // ---- 読む範囲を決める ----
  const frameDocs = () => {
    const out = [];
    for (const f of document.querySelectorAll("iframe")) {
      try { const d = f.contentDocument; if (d && d.body) out.push({ frame: f, doc: d }); } catch (_) { /* 別オリジン */ }
    }
    return out;
  };
  const selectionText = () => {
    const docs = [document, ...frameDocs().map((x) => x.doc)];
    for (const d of docs) {
      try {
        const s = d.getSelection && d.getSelection();
        const t = s ? String(s).trim() : "";
        if (t && !(s.anchorNode && s.anchorNode.parentElement && s.anchorNode.parentElement.closest("[data-nova-tts-ui]"))) return t;
      } catch (_) {}
    }
    return "";
  };
  // 画面の大部分を占める埋め込みページ（同じオリジン）があれば、その中身を読む
  const pickRoot = () => {
    const vw = window.innerWidth, vh = window.innerHeight;
    let best = null;
    for (const { frame, doc } of frameDocs()) {
      const r = frame.getBoundingClientRect();
      const w = Math.max(0, Math.min(r.right, vw) - Math.max(r.left, 0));
      const h = Math.max(0, Math.min(r.bottom, vh) - Math.max(r.top, 0));
      const area = (w * h) / (vw * vh);
      if (area > 0.5 && (!best || area > best.area)) best = { doc, area, top: 0 };
    }
    return best ? { doc: best.doc, top: 0 } : { doc: document, top: 0 };
  };

  // 表示されている文字を、段落（ブロック要素）ごとに集める
  const collect = (doc) => {
    const win = doc.defaultView || window;
    const disp = new Map(), pinned = new Map(), vis = new Map();
    const display = (el) => { if (!disp.has(el)) disp.set(el, win.getComputedStyle(el).display || ""); return disp.get(el); };
    const isPinned = (el) => {
      if (!el || el === doc.body || el === doc.documentElement) return false;
      if (pinned.has(el)) return pinned.get(el);
      const p = win.getComputedStyle(el).position;
      const v = p === "fixed" || p === "sticky" || isPinned(el.parentElement);
      pinned.set(el, v);
      return v;
    };
    const visible = (el) => {
      if (vis.has(el)) return vis.get(el);
      let v = true;
      if (el.closest("[data-nova-tts-ui],[aria-hidden='true'],nav,[data-tts-skip]")) v = false;
      else if (el.checkVisibility) v = el.checkVisibility({ checkVisibilityCSS: true });
      else { const cs = win.getComputedStyle(el); v = cs.display !== "none" && cs.visibility !== "hidden" && el.getClientRects().length > 0; }
      vis.set(el, v);
      return v;
    };
    const blockOf = (el) => {
      let e = el;
      while (e && e !== doc.body) {
        const d = display(e);
        if (d && !d.startsWith("inline") && d !== "contents") return e;
        e = e.parentElement;
      }
      return doc.body;
    };
    const out = [];
    const walker = doc.createTreeWalker(doc.body, NodeFilter.SHOW_TEXT, {
      acceptNode(n) {
        if (!n.nodeValue || !n.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        for (let p = n.parentElement; p && p !== doc.body; p = p.parentElement) if (SKIP.has(p.tagName)) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      },
    });
    let cur = null;
    for (let n = walker.nextNode(); n; n = walker.nextNode()) {
      const el = n.parentElement;
      if (!el || !visible(el) || isPinned(el)) continue;
      const blk = blockOf(el);
      if (cur && cur.el === blk) cur.text += n.nodeValue;
      else { cur = { el: blk, text: n.nodeValue }; out.push(cur); }
    }
    return out.filter((s) => s.text.replace(/\s+/g, "").length > 0);
  };

  // ---- 読んでいる段落の印 ----
  const unmark = () => {
    if (!mark) return;
    try { mark.el.style.outline = mark.outline; mark.el.style.outlineOffset = mark.offset; } catch (_) {}
    mark = null;
  };
  const markSeg = (seg) => {
    if (!seg || !seg.el || (mark && mark.el === seg.el)) return;
    unmark();
    const el = seg.el;
    mark = { el, outline: el.style.outline, offset: el.style.outlineOffset };
    el.style.outline = "3px solid rgba(56,189,248,0.85)";
    el.style.outlineOffset = "2px";
    try {
      const win = el.ownerDocument.defaultView || window;
      const r = el.getBoundingClientRect();
      if (r.top < 56 || r.bottom > win.innerHeight - 24) el.scrollIntoView({ block: "center", behavior: "smooth" });
    } catch (_) {}
  };

  // ---- 読み上げ ----
  const speakAt = (i) => {
    if (state !== "playing") return;
    if (i >= queue.length) { stop(); return; }
    idx = i;
    const q = queue[i];
    if (q.seg) markSeg(q.seg);
    const my = ++token;
    const u = new SpeechSynthesisUtterance(q.text);
    u.lang = q.lang;
    u.rate = rate;
    const v = pickVoice(q.lang);
    if (v) u.voice = v;
    u.onend = () => { if (my === token && state === "playing") speakAt(i + 1); };
    u.onerror = (e) => {
      if (my !== token || state !== "playing") return;
      if (e && (e.error === "interrupted" || e.error === "canceled")) return;
      speakAt(i + 1);
    };
    synth.speak(u);
    render();
  };
  const restartAt = (i) => {
    const my = ++token;
    try { synth.cancel(); } catch (_) {}
    // cancel 直後の speak は Chrome で捨てられることがあるので少し待つ。待つ間に別の操作が来たら古い方は捨てる
    setTimeout(() => { if (my === token) speakAt(i); }, 60);
  };
  const build = () => {
    const sel = selectionText();
    queue = []; segs = [];
    if (sel) {
      source = "selection";
      for (const p of pack(splitText(sel))) queue.push({ text: p.text, lang: p.lang, seg: null });
      return 0;
    }
    source = "page";
    const { doc } = pickRoot();
    segs = collect(doc);
    let start = 0;
    segs.forEach((seg, si) => {
      seg.first = queue.length;
      for (const p of pack(splitText(seg.text))) queue.push({ text: p.text, lang: p.lang, seg, si });
    });
    // 今のスクロール位置から：画面の上端より下で始まる最初の段落。ただし上で始まって画面の半分以上を
    // 占める長い段落を読んでいる途中なら、その段落から
    const vh = (doc.defaultView || window).innerHeight;
    for (const seg of segs) {
      const r = seg.el.getBoundingClientRect();
      if (r.height <= 0) continue;
      if (r.top >= 48 || (r.bottom > vh * 0.5 && r.top < 48)) { start = seg.first; break; }
    }
    return Math.min(start, Math.max(0, queue.length - 1));
  };
  // ---- クリック（タップ）した所から読む ----
  // 👆 を押している間は、ページのクリックを横取りして（リンクやボタンは動かさない）その段落から読む。
  // 固定のヘッダー（ポータルへ など）と読み上げのパネルはそのまま押せる
  let pickMode = false, pickTimer = 0;
  const hooked = new WeakSet();
  const readFrom = (doc, target, y) => {
    if (!supported) return;
    queue = []; segs = collect(doc); source = "click";
    segs.forEach((seg, si) => {
      seg.first = queue.length;
      for (const p of pack(splitText(seg.text))) queue.push({ text: p.text, lang: p.lang, seg, si });
    });
    if (!queue.length) { flash("読み上げる文章が見つかりませんでした。"); return; }
    let si = -1;
    for (let n = target; n && si < 0; n = n.parentElement) { const el = n; si = segs.findIndex((x) => x.el === el); }
    if (si < 0) si = segs.findIndex((x) => target.contains(x.el));
    if (si < 0) si = segs.findIndex((x) => x.el.getBoundingClientRect().bottom >= y);
    if (si < 0) si = 0;
    // 記号だけで読む文が無い段落なら、次の読める段落から（first が次の文を指している）
    state = "playing";
    restartAt(Math.min(segs[si].first, queue.length - 1));
  };
  const onPick = (ev) => {
    if (!pickMode) return;
    const t = ev.target && (ev.target.nodeType === 1 ? ev.target : ev.target.parentElement);
    if (!t || t.closest("[data-nova-tts-ui]")) return;
    const doc = t.ownerDocument, win = doc.defaultView || window;
    for (let e = t; e && e !== doc.body && e !== doc.documentElement; e = e.parentElement) {
      const pos = win.getComputedStyle(e).position;
      if (pos === "fixed" || pos === "sticky") return;
    }
    ev.preventDefault(); ev.stopPropagation(); ev.stopImmediatePropagation();
    if (ev.type === "click") readFrom(doc, t, ev.clientY);
  };
  const onPickKey = (ev) => { if (pickMode && ev.key === "Escape") setPick(false); };
  const PICK_CSS = "html.nvtts-picking body *{cursor:pointer !important}";
  const hookDoc = (doc) => {
    try {
      if (!hooked.has(doc)) {
        hooked.add(doc);
        const win = doc.defaultView || window;
        // mousedown・pointerdown も止める（押した瞬間に動く部品を動かさない）。touchstart は止めない：
        // 止めるとタップの click が来なくなり、スクロールもできなくなる
        for (const ty of ["click", "mousedown", "pointerdown"]) win.addEventListener(ty, onPick, true);
        win.addEventListener("keydown", onPickKey, true);
        const st = doc.createElement("style"); st.setAttribute("data-nova-tts-ui", ""); st.textContent = PICK_CSS; (doc.head || doc.documentElement).append(st);
      }
      doc.documentElement.classList.toggle("nvtts-picking", pickMode);
    } catch (_) {}
  };
  const setPick = (on) => {
    pickMode = !!on;
    const docs = () => [document, ...frameDocs().map((x) => x.doc)];
    docs().forEach(hookDoc);
    clearInterval(pickTimer);
    // ハブを移ると埋め込みページが入れ替わるので、オンの間は新しいページにも付ける
    if (pickMode) pickTimer = setInterval(() => docs().forEach(hookDoc), 800);
    render();
  };
  api.setPick = setPick;
  const play = () => {
    if (!supported) return;
    if (state === "paused") { state = "playing"; restartAt(idx); return; }
    const start = build();
    if (!queue.length) { flash("読み上げる文章が見つかりませんでした。"); return; }
    state = "playing";
    restartAt(start);
  };
  const pause = () => {
    if (state !== "playing") return;
    state = "paused";
    token++;
    try { synth.cancel(); } catch (_) {}
    render();
  };
  const stop = () => {
    state = "idle";
    token++;
    try { synth.cancel(); } catch (_) {}
    unmark();
    queue = []; segs = []; idx = 0;
    render();
  };
  const jump = (dir) => {
    if (state === "idle" || !queue.length) return;
    let target;
    const cur = queue[idx];
    if (cur && cur.seg) {
      const si = cur.si + dir;
      target = si < 0 ? 0 : si >= segs.length ? queue.length : segs[si].first;
    } else target = idx + dir;
    target = Math.max(0, target);
    if (target >= queue.length) { stop(); return; }
    idx = target;
    if (state === "playing") restartAt(idx); else { if (queue[idx].seg) markSeg(queue[idx].seg); render(); }
  };
  const setRate = (r) => {
    rate = r;
    try { localStorage.setItem(RATE_KEY, String(r)); } catch (_) {}
    if (state === "playing") restartAt(idx); else render();
  };
  const saveVoice = () => { try { localStorage.setItem(VOICE_KEY, JSON.stringify(vpref)); } catch (_) {} };
  const setGender = (g) => {
    vpref = { g: g === "female" ? "female" : "male", ja: "", en: "" };
    saveVoice();
    if (state === "playing") restartAt(idx); else render();
  };
  const setVoice = (lang, name) => {
    vpref[keyOf(lang)] = String(name || "");
    saveVoice();
    if (state === "playing") restartAt(idx); else render();
  };
  const vname = (lang) => { const v = pickVoice(lang); return v ? v.name : ""; };
  api.state = () => ({ state, rate, idx, total: queue.length, source, text: queue[idx] ? queue[idx].text : "", gender: vpref.g, voiceJa: vname("ja-JP"), voiceEn: vname("en-US") });
  api.play = play; api.pause = pause; api.stop = stop; api.setRate = setRate; api.next = () => jump(1); api.prev = () => jump(-1);
  api.setGender = setGender; api.setVoice = setVoice;

  // 画面が切り替わったら止める（別のハブ・別の資格に移ったとき）
  window.addEventListener("hashchange", () => { if (state !== "idle") stop(); });
  window.addEventListener("pagehide", () => { try { synth && synth.cancel(); } catch (_) {} });

  // ---- 画面 ----
  const css = `
  .nvtts{position:fixed;right:16px;bottom:16px;z-index:2147483000;font:13px/1.45 system-ui,-apple-system,"Segoe UI","Hiragino Sans","Noto Sans JP",sans-serif;color:#0F172A}
  .nvtts *{box-sizing:border-box}
  .nvtts-fab{display:flex;align-items:center;gap:6px;background:#0F2A4A;color:#fff;border:1px solid #1E4E8C;border-radius:999px;padding:9px 14px;font:inherit;font-weight:700;cursor:pointer;box-shadow:0 4px 14px rgba(15,23,42,.28)}
  .nvtts-fab.on{background:#0369A1;border-color:#38BDF8}
  .nvtts-panel{width:min(312px,calc(100vw - 24px));background:#fff;border:1px solid #CBD5E1;border-radius:14px;box-shadow:0 10px 30px rgba(15,23,42,.25);padding:12px 14px 12px}
  .nvtts-head{display:flex;align-items:center;justify-content:space-between;margin-bottom:6px}
  .nvtts-title{font-weight:800;font-size:14px;color:#0F2A4A}
  .nvtts-x{background:none;border:none;font-size:18px;line-height:1;color:#64748B;cursor:pointer;padding:2px 6px}
  .nvtts-info{font-size:11.5px;color:#475569;min-height:16px;margin-bottom:8px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  .nvtts-row{display:flex;align-items:center;gap:6px;flex-wrap:wrap}
  .nvtts-btn{border:1px solid #CBD5E1;background:#F8FAFC;color:#0F172A;border-radius:8px;padding:7px 10px;font:inherit;font-weight:700;cursor:pointer;min-width:38px}
  .nvtts-btn:disabled{opacity:.4;cursor:default}
  .nvtts-main{background:#0F2A4A;color:#fff;border-color:#0F2A4A;flex:1}
  .nvtts-rates{display:flex;gap:4px;margin-top:10px;align-items:center}
  .nvtts-pick{display:block;width:100%;margin-top:8px;border:1px dashed #94A3B8;background:#F8FAFC;color:#0F172A;border-radius:8px;padding:6px 8px;font:inherit;font-size:12px;font-weight:700;cursor:pointer;text-align:center}
  .nvtts-pick[aria-pressed=true]{background:#E0F2FE;border:1px solid #0369A1;color:#075985}
  .nvtts-pick:disabled{opacity:.4;cursor:default}
  .nvtts-rates span{font-size:11.5px;color:#475569;margin-right:2px;white-space:nowrap}
  .nvtts-rates .nvtts-rate{font-size:11px;padding:5px 0;letter-spacing:-.02em;min-width:0}
  .nvtts-rate,.nvtts-gbtn{flex:1;border:1px solid #CBD5E1;background:#fff;color:#0F172A;border-radius:7px;padding:5px 0;font:inherit;font-size:12px;font-weight:700;cursor:pointer}
  .nvtts-rate[aria-pressed=true],.nvtts-gbtn[aria-pressed=true]{background:#0369A1;border-color:#0369A1;color:#fff}
  .nvtts-hint{font-size:11px;color:#64748B;margin-top:8px;line-height:1.5}
  .nvtts-vnow{font-size:11px;color:#475569;margin-top:5px;line-height:1.5;overflow-wrap:anywhere}
  .nvtts-warn{font-size:11px;color:#B45309;margin-top:4px;line-height:1.5}
  .nvtts-more{margin-top:5px;font-size:11.5px}
  .nvtts-more summary{cursor:pointer;color:#0369A1;font-weight:700}
  .nvtts-more label{display:flex;align-items:center;gap:6px;margin-top:5px;color:#475569}
  .nvtts-more select{flex:1;min-width:0;font:inherit;font-size:12px;padding:4px;border:1px solid #CBD5E1;border-radius:6px;background:#fff;color:#0F172A}
  @media (prefers-color-scheme: dark){.nvtts-panel{background:#0F172A;border-color:#334155;color:#E2E8F0}.nvtts-title{color:#E2E8F0}.nvtts-info,.nvtts-rates span,.nvtts-hint,.nvtts-vnow,.nvtts-more label{color:#94A3B8}.nvtts-warn{color:#FBBF24}.nvtts-more summary{color:#38BDF8}.nvtts-btn{background:#1E293B;border-color:#334155;color:#E2E8F0}.nvtts-main{background:#0369A1;border-color:#0369A1}.nvtts-pick{background:#1E293B;border-color:#475569;color:#E2E8F0}.nvtts-pick[aria-pressed=true]{background:#0C4A6E;border-color:#38BDF8;color:#E0F2FE}.nvtts-rate,.nvtts-gbtn,.nvtts-more select{background:#0F172A;border-color:#334155;color:#E2E8F0}}
  @media print{.nvtts{display:none}}`;

  let host, msg = "", msgTimer = 0, moreOpen = false, heldRender = false;
  const isAndroid = /Android/i.test(navigator.userAgent || "");
  const G_LABEL = { male: "男性", female: "女性" };
  // いま使う声と、その声が選んだ性別に合っているか（true 合う／false 合わない／null 名前で見分けられない）
  const voiceNow = (lang) => {
    const v = pickVoice(lang);
    if (!v) return { name: "", fit: null };
    const g = genderOf(v);
    return { name: shortName(v.name), fit: vpref[keyOf(lang)] ? true : g ? g === vpref.g : null };
  };
  const flash = (m) => { msg = m; clearTimeout(msgTimer); msgTimer = setTimeout(() => { msg = ""; render(); }, 3500); render(); };
  const el = (tag, attrs, ...kids) => {
    const e = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (k === "on") for (const [ev, fn] of Object.entries(v)) e.addEventListener(ev, fn);
      else if (v !== false && v != null) e.setAttribute(k, v === true ? "" : v);
    }
    for (const k of kids) if (k != null) e.append(k);
    // ボタンを押しても、選んだ文章の選択が外れないようにする
    if (tag === "button") e.addEventListener("mousedown", (ev) => ev.preventDefault());
    return e;
  };
  const render = () => {
    if (!host) return;
    // 声の一覧を開いている間は描き直さない（一覧が閉じてしまうため）。選び終わったら描き直す
    const ae = document.activeElement;
    if (ae && ae.tagName === "SELECT" && host.contains(ae)) { heldRender = true; return; }
    heldRender = false;
    host.replaceChildren();
    if (!open) {
      const label = state === "playing" ? "🔊 読み上げ中" : state === "paused" ? "⏸ 一時停止中" : "🔊 読み上げ";
      host.append(el("button", { class: "nvtts-fab" + (state !== "idle" ? " on" : ""), "aria-label": "音声読み上げを開く", "aria-expanded": "false", on: { click: () => { open = true; render(); } } }, label));
      return;
    }
    const busy = state !== "idle";
    const info = !supported
      ? "このブラウザは音声の読み上げに対応していません。"
      : msg || (busy
        ? `${{ selection: "選んだ文章", click: "クリックした所から" }[source] || "表示中の画面"} ・ ${Math.min(idx + 1, queue.length)} / ${queue.length}${state === "paused" ? "（一時停止中）" : ""}`
        : pickMode ? "読み始めたい段落をクリック（タップ）してください。" : "選んだ文章、またはこの画面を今の位置から読みます。");
    const mainLabel = state === "playing" ? "⏸ 一時停止" : state === "paused" ? "▶ 再開" : "▶ 読み上げ";
    host.append(
      el("div", { class: "nvtts-panel", role: "region", "aria-label": "音声読み上げ" },
        el("div", { class: "nvtts-head" },
          el("div", { class: "nvtts-title" }, "🔊 音声読み上げ"),
          el("button", { class: "nvtts-x", "aria-label": "閉じる（読み上げは続きます）", title: "閉じる（読み上げは続きます）", on: { click: () => { open = false; if (pickMode) setPick(false); else render(); } } }, "×")),
        el("div", { class: "nvtts-info", "aria-live": "polite", title: queue[idx] ? queue[idx].text : "" }, info),
        el("div", { class: "nvtts-row" },
          el("button", { class: "nvtts-btn", title: "前の段落", "aria-label": "前の段落", disabled: !busy, on: { click: () => jump(-1) } }, "⏮"),
          el("button", { class: "nvtts-btn nvtts-main", disabled: !supported, on: { click: () => (state === "playing" ? pause() : play()) } }, mainLabel),
          el("button", { class: "nvtts-btn", title: "次の段落", "aria-label": "次の段落", disabled: !busy, on: { click: () => jump(1) } }, "⏭"),
          el("button", { class: "nvtts-btn", title: "停止", "aria-label": "停止", disabled: !busy, on: { click: stop } }, "■")),
        el("button", { class: "nvtts-pick", "aria-pressed": String(pickMode), disabled: !supported, title: "押してから段落をクリック（タップ）すると、そこから読みます。もう一度押すか Esc で終わります", on: { click: () => setPick(!pickMode) } },
          pickMode ? "👆 クリックした所から読む：オン（押すと終了）" : "👆 クリックした所から読む"),
        el("div", { class: "nvtts-rates", role: "group", "aria-label": "読み上げの速度" },
          el("span", {}, "速度"),
          ...RATES.map((r) => el("button", { class: "nvtts-rate", "aria-pressed": String(r === rate), title: `${r}倍速`, on: { click: () => setRate(r) } }, `${r.toFixed(r % 0.5 ? 2 : 1)}×`))),
        ...voiceRows(),
        el("div", { class: "nvtts-hint" }, "文章を選んでから ▶ を押すと、その部分だけを読みます。👆 をオンにすると、クリック（タップ）した段落から読みます。")));
  };
  const voiceRows = () => {
    if (!supported) return [];
    const ja = voiceNow("ja-JP"), en = voiceNow("en-US");
    const gl = G_LABEL[vpref.g];
    const rows = [
      el("div", { class: "nvtts-rates", role: "group", "aria-label": "声の種類" },
        el("span", {}, "声"),
        ...["male", "female"].map((g) => el("button", { class: "nvtts-gbtn", "aria-pressed": String(vpref.g === g && !vpref.ja && !vpref.en), title: `${G_LABEL[g]}の声で読む`, on: { click: () => setGender(g) } }, G_LABEL[g]))),
      el("div", { class: "nvtts-vnow" }, `日本語：${ja.name || "端末の標準の声"} ・ 英語：${en.name || "端末の標準の声"}`),
    ];
    const missing = [ja.fit === false ? "日本語" : "", en.fit === false ? "英語" : ""].filter(Boolean);
    if (missing.length) rows.push(el("div", { class: "nvtts-warn" }, `この端末・ブラウザには${gl}の${missing.join("・")}の声がありません（いまは別の声で読みます）。`));
    if (ja.fit === null || en.fit === null) rows.push(el("div", { class: "nvtts-warn" }, isAndroid ? "Android では、声の種類は端末の設定「テキスト読み上げの出力」で選んだ声になります。" : "声の種類は端末の音声設定で決まります。"));
    const pick = (lang, label) => {
      const list = voicesFor(lang);
      const cur = vpref[keyOf(lang)];
      return el("label", {}, label,
        el("select", { "aria-label": `${label}の声`, on: { change: (e) => setVoice(lang, e.target.value), blur: () => { if (heldRender) render(); } } },
          el("option", { value: "" }, `自動（${gl}）`),
          ...list.map((v) => { const g = genderOf(v); const o = el("option", { value: v.name }, shortName(v.name) + (g ? `（${G_LABEL[g]}）` : "")); if (v.name === cur) o.selected = true; return o; })));
    };
    if (voices.length) {
      const d = el("details", { class: "nvtts-more", on: { toggle: (e) => { moreOpen = e.target.open; } } },
        el("summary", {}, "声を個別に選ぶ"), pick("ja-JP", "日本語"), pick("en-US", "英語"));
      if (moreOpen) d.open = true;
      rows.push(d);
    }
    return rows;
  };
  onVoices = () => render();
  const mount = () => {
    if (host || !document.body) return;
    const st = document.createElement("style");
    st.textContent = css;
    document.head.append(st);
    host = document.createElement("div");
    host.className = "nvtts";
    host.setAttribute("data-nova-tts-ui", "");
    document.body.append(host);
    render();
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount); else mount();
})();
