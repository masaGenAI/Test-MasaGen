// @@nova-part 40-certification/313-Station_USCPA.jsx

// ===== USCPA（米国公認会計士・Uniform CPA Examination）=====
// 学習の中身は、利用者が作った「USCPA 学習ダッシュボード」（claude.ai のアーティファクト）にある。ここからそこへ開く。
// 試験の形は NASBA と AICPA & CIMA の公式ページで確かめた（下のリンク）。単位取得の有効期間は州ごとに違うので書かない。
function Station_USCPA() {
  const en = (typeof window !== "undefined" && window.__novaLang) === "en";
  const ink = "#1F2A44", sub = "#5A6478", line = "#E3E7EE", acc = "#7A4E9C";
  const row = (k, v) => (
    <div style={{ display: "grid", gridTemplateColumns: "minmax(0,9em) minmax(0,1fr)", gap: 10, padding: "8px 0", borderTop: `1px solid ${line}`, fontSize: 14, lineHeight: 1.75 }}>
      <b style={{ color: sub, fontSize: 12.5 }}>{k}</b><span>{v}</span>
    </div>
  );
  const DASH = "https://claude.ai/artifact/S19Pf14k8qukvcysePnRwx";
  const link = (u, t) => <a href={u} target="_blank" rel="noopener noreferrer" style={{ color: acc }}>{t}</a>;
  return (
    <div style={{ maxWidth: 820, margin: "0 auto", padding: "28px 18px 60px", color: ink, fontFamily: '-apple-system, "Hiragino Sans", "Noto Sans JP", sans-serif' }}>
      <div style={{ fontSize: 11.5, fontWeight: 800, letterSpacing: ".14em", color: acc }}>ABITUS · AICPA / NASBA</div>
      <h1 style={{ fontSize: 26, margin: "6px 0 4px" }}>USCPA {en ? "— U.S. Certified Public Accountant" : "米国公認会計士"}</h1>
      <a href={DASH} target="_blank" rel="noopener noreferrer"
        style={{ display: "block", textDecoration: "none", background: `linear-gradient(135deg, #0B2E59 0%, #14539A 100%)`, color: "#fff", borderRadius: 14, padding: "18px 20px", margin: "6px 0 18px" }}>
        <div style={{ fontSize: 11.5, fontWeight: 800, letterSpacing: ".12em", color: "#C3DBF5" }}>{en ? "STUDY DASHBOARD" : "学習ダッシュボード"}</div>
        <div style={{ fontSize: 20, fontWeight: 800, margin: "4px 0 4px" }}>{en ? "Open the USCPA Study Dashboard →" : "USCPA 学習ダッシュボードを開く →"}</div>
        <div style={{ fontSize: 13, lineHeight: 1.7, color: "#E8F1FC" }}>{en ? "Key-point tables and diagrams by section, multiple-choice and calculation questions, hard questions, glossary, weak spots, redo and mini mock exams. Opens in a new tab." : "科目ごとの要点表と図解、4択と計算問題、難問、用語集、弱点の確認、解き直し、ミニ模試。新しいタブで開く。"}</div>
      </a>
      <p style={{ margin: "0 0 10px", color: sub, fontSize: 13.5, lineHeight: 1.8 }}>
        {en ? "Exam outline as stated on the official NASBA and AICPA & CIMA pages:" : "試験の形（NASBA と AICPA & CIMA の公式ページに書かれていること）："}
      </p>
      <div style={{ background: "#fff", border: `1px solid ${line}`, borderRadius: 14, padding: "6px 18px 10px" }}>
        {row(en ? "Exam" : "試験", en ? "Uniform CPA Examination (developed by the AICPA; NASBA works with state boards on administration)" : "Uniform CPA Examination（米国統一公認会計士試験。問題は AICPA が作る）")}
        {row(en ? "Sections" : "科目", en ? "Three Core sections — AUD (Auditing and Attestation), FAR (Financial Accounting and Reporting), REG (Taxation and Regulation) — plus one Discipline section of your choice: BAR (Business Analysis and Reporting), ISC (Information Systems and Control) or TCP (Tax Compliance and Planning)" : "必須の3科目（AUD 監査と証明業務・FAR 財務会計と報告・REG 税法と規制）と、選択の1科目（BAR 事業分析と報告・ISC 情報システムと統制・TCP 税務コンプライアンスと計画 のどれか）の計4科目")}
        {row(en ? "Time" : "時間", en ? "Four hours per section, 16 hours in total" : "1科目4時間、合計16時間")}
        {row(en ? "Passing score" : "合格点", en ? "75 or higher on each section (not the same as 75% correct)" : "各科目で75点以上（正答率75%という意味ではない）")}
        {row(en ? "Credit window" : "合格の有効期間", en ? "Set by each jurisdiction's board of accountancy" : "州（受験地）の会計士委員会ごとに決まる")}
        {row(en ? "Licence" : "免許", en ? "Issued by boards of accountancy in 55 jurisdictions (no national licence). The four E's: education, experience (about 2,000 hours verified by a CPA), ethics and the Exam; requirements vary by jurisdiction" : "55の州・地域の会計士委員会が出す（全国共通の免許は無い）。要件は教育・実務経験（目安は CPA が確認した約2,000時間）・倫理・試験の4つで、州ごとに違う")}
      </div>
      <p style={{ fontSize: 12.5, color: sub, lineHeight: 1.8, marginTop: 14 }}>
        {en ? "Checked on 2026-12-22: " : "2026-12-22 に確かめたページ："}
        {link("https://nasba.org/education/becomingacpa/whatistheuniformcpaexam", "NASBA「What is the Uniform CPA Examination?」")}{en ? ", " : "、"}
        {link("https://nasba.org/exams/cpaexam/scores/", "NASBA「Score Information」")}{en ? ", " : "、"}
        {link("https://www.aicpa-cima.com/resources/toolkit/cpa-exam", "AICPA & CIMA「CPA Exam」")}
        {en ? "." : "。アビタスは日本で対策講座を開いている予備校の一つ（このアプリは提携していない）。"}
      </p>
    </div>
  );
}
