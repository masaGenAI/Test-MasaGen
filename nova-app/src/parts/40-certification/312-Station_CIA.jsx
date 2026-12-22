// @@nova-part 40-certification/312-Station_CIA.jsx

// ===== CIA（Certified Internal Auditor・IIA）=====
// 2026-12-22 時点は「枠」だけ（問題・対策はまだ無い）。試験の形は IIA の公式ページ（https://www.theiia.org/en/certifications/cia/）で確かめた。
function Station_CIA() {
  const en = (typeof window !== "undefined" && window.__novaLang) === "en";
  const ink = "#1F2A44", sub = "#5A6478", line = "#E3E7EE", acc = "#7A4E9C";
  const row = (k, v) => (
    <div style={{ display: "grid", gridTemplateColumns: "minmax(0,9em) minmax(0,1fr)", gap: 10, padding: "8px 0", borderTop: `1px solid ${line}`, fontSize: 14, lineHeight: 1.75 }}>
      <b style={{ color: sub, fontSize: 12.5 }}>{k}</b><span>{v}</span>
    </div>
  );
  return (
    <div style={{ maxWidth: 820, margin: "0 auto", padding: "28px 18px 60px", color: ink, fontFamily: '-apple-system, "Hiragino Sans", "Noto Sans JP", sans-serif' }}>
      <div style={{ fontSize: 11.5, fontWeight: 800, letterSpacing: ".14em", color: acc }}>ABITUS · IIA</div>
      <h1 style={{ fontSize: 26, margin: "6px 0 4px" }}>CIA {en ? "— Certified Internal Auditor" : "公認内部監査人"}</h1>
      <p style={{ margin: "0 0 16px", color: sub, fontSize: 14, lineHeight: 1.8 }}>
        {en ? "A placeholder. Practice questions and study material are not built yet. Below is the exam outline as stated on the IIA's official page."
          : "いまは枠だけ。問題と対策はまだ作っていない。以下は IIA（内部監査人協会）の公式ページに書かれている試験の形。"}
      </p>
      <div style={{ background: "#fff", border: `1px solid ${line}`, borderRadius: 14, padding: "6px 18px 10px" }}>
        {row(en ? "Awarded by" : "認定団体", en ? "The Institute of Internal Auditors (IIA)" : "IIA（The Institute of Internal Auditors・内部監査人協会）")}
        {row(en ? "Exam" : "試験", en ? "Three parts covering internal audit fundamentals, the internal audit engagement and the internal audit function" : "3つの科目。内部監査の基礎・内部監査の個々の業務（エンゲージメント）・内部監査部門の運営を扱う")}
        {row(en ? "Questions / time" : "問題数・時間", en ? "Part 1: 125 questions, 150 min / Part 2: 100 questions, 120 min / Part 3: 100 questions, 120 min" : "第1部 125問・150分／第2部 100問・120分／第3部 100問・120分")}
        {row(en ? "Deadline" : "期限", en ? "All three parts within 3 years of applying" : "申し込みから3年以内に3科目すべてに合格する")}
        {row(en ? "Requirements" : "要件", en ? "Bachelor's degree (or equivalent) and 1 year of internal audit experience (traditional pathway). You may sit the exam before gaining the experience." : "学士（または同等）と、内部監査の実務1年（通常の経路）。実務経験を積む前に受験できる")}
        {row(en ? "Other pathways" : "ほかの経路", en ? "The IIA also offers an accelerated (Challenge) pathway and a student pathway; the Internal Audit Practitioner (IAP) waives Part 1." : "経験者向けの1科目の試験（Challenge）と学生向けの経路もある。IAP（Internal Audit Practitioner）の保有者は第1部が免除される")}
      </div>
      <p style={{ fontSize: 12.5, color: sub, lineHeight: 1.75, marginTop: 14 }}>
        {en ? "Checked on 2026-12-22 against " : "2026-12-22 に確かめたページ："}
        <a href="https://www.theiia.org/en/certifications/cia/" target="_blank" rel="noopener noreferrer" style={{ color: acc }}>theiia.org/en/certifications/cia</a>
        {en ? ". Fees and the latest syllabus: check the official site." : "。受験料と最新の出題範囲は公式で確かめる。アビタスは日本で対策講座を開いている予備校の一つ（このアプリは提携していない）。"}
      </p>
    </div>
  );
}
