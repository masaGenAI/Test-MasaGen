"""Finance Hub の「参照先」部品を作る。
usage: python3 -I data/finance-refs/build.py [--check]
- refs.json（一次資料の一覧）と checked.json（verify.py で開いて確かめた結果）を読み、
  nova-app/src/parts/10-finance/065-FIN_REFS.jsx を書く（--check は書かずに検査だけ）。
- 止める条件：必須項目の欠け、id の重複、正規表現の誤り、確かめていない・開けなかった URL、
  Finance の本文に一度も出てこない参照先（つないでも表示されない）。
"""
import glob, json, os, re, sys
ROOT = os.getcwd()
HERE = os.path.join(ROOT, "data/finance-refs")
OUT = os.path.join(ROOT, "nova-app/src/parts/10-finance/065-FIN_REFS.jsx")
if not os.path.isdir(HERE): sys.exit("ERROR: リポジトリのルートで実行する")
refs = json.load(open(os.path.join(HERE, "refs.json"), encoding="utf-8"))
checked = json.load(open(os.path.join(HERE, "checked.json"), encoding="utf-8"))
src = "".join(open(f, encoding="utf-8").read() for f in sorted(glob.glob(os.path.join(ROOT, "nova-app/src/parts/10-finance/0[0-6]?-*.jsx"))) if not f.endswith("065-FIN_REFS.jsx"))
errs, seen = [], set()
for r in refs:
    w = r.get("id", "?")
    for k in ("id", "kind", "u", "re"):
        if not r.get(k): errs.append(f"{w}: {k} が無い")
    if not (r.get("t") or {}).get("ja") or not (r.get("t") or {}).get("en"): errs.append(f"{w}: t.ja / t.en が無い")
    if re.search(r"[぀-ヿ一-鿿]", (r.get("t") or {}).get("en", "")): errs.append(f"{w}: t.en に日本語")
    if r.get("kind") not in ("law", "standard", "guideline", "pricing"): errs.append(f"{w}: kind が想定外")
    if w in seen: errs.append(f"{w}: id が重複")
    seen.add(w)
    if not str(r.get("u", "")).startswith("https://"): errs.append(f"{w}: u は https の URL")
    if "(?<" in r.get("re", ""): errs.append(f"{w}: 後読みは使わない（ブラウザ差）")
    try: n = len(re.findall(r["re"], src))
    except re.error as e: errs.append(f"{w}: 正規表現の誤り {e}"); n = 0
    if n == 0: errs.append(f"{w}: Finance の本文に一度も出てこない（re を見直す）")
    c = checked.get(w)
    if not c: errs.append(f"{w}: verify.py で確かめていない")
    elif c.get("status") != "200" or not c.get("checked"): errs.append(f"{w}: 確かめた結果が不合格（{c.get('status')}）")
    r["_n"] = n
if errs:
    print("\n".join("NG  " + e for e in errs)); print(f"検査: 不合格 {len(errs)} 件"); sys.exit(1)
exps = re.findall(r'(?:"exp"\s*:\s*\{\s*"ja"\s*:\s*|exp\s*:\s*\{\s*ja\s*:\s*)"((?:[^"\\]|\\.)*)"', src)
hit = sum(1 for e in exps if any(re.search(r["re"], e) for r in refs))
print(f"検査: 合格（参照先 {len(refs)} 件。解説 {len(exps)} 件のうち {hit} 件に参照先が付く）")
for r in sorted(refs, key=lambda r: -r["_n"]): print(f"  {r['_n']:5d}  {r['id']}")
if "--check" in sys.argv: sys.exit(0)
dates = sorted({checked[r["id"]]["checked"] for r in refs})
asof_p = os.path.join(HERE, "asof.json")
asof = json.load(open(asof_p, encoding="utf-8")) if os.path.exists(asof_p) else {}
bad = [k for k, v in asof.items() if not re.fullmatch(r"sec\d+:[A-Za-z0-9_]+", k) or not re.fullmatch(r"20\d\d年\d{1,2}月", v)]
if bad: sys.exit("ERROR: asof.json の形が違う: " + ", ".join(bad[:5]))
data = [{"id": r["id"], "k": r["kind"], "t": r["t"], "u": r["u"], "re": r["re"]} for r in refs]
js = f'''// @@nova-part 10-finance/065-FIN_REFS.jsx

// ===== Finance Hub の参照先（解説に出てくる法令・会計基準・公式ガイドライン・公式の料金ページ）=====
// 生成物：python3 -I data/finance-refs/build.py が data/finance-refs/ の refs.json と checked.json から作る。ここを手で直さない。
// 各 URL は data/finance-refs/verify.py で開いて確かめたもの（確認日 {", ".join(dates)}。法令は e-Gov の公式 API で法令名も照合）。
// 参照先は解説が名前を挙げた法令・基準などの原文への道しるべで、解説の一文ごとの裏付けを確かめたものではない。
const FIN_REFS_CHECKED = {json.dumps(dates[-1])};
// 制度（法令・税制）の記述が何年何月時点か（鍵は「セクションid:項目id」。data/finance-refs/asof.json から）
const FIN_ASOF = {json.dumps(asof, ensure_ascii=False)};
const FIN_REFS = {json.dumps(data, ensure_ascii=False)}.map((r) => ({{ ...r, rx: new RegExp(r.re) }}));
function finRefsFor(text) {{
  const s = String(text || "");
  return s ? FIN_REFS.filter((r) => r.rx.test(s)).slice(0, 5) : [];
}}
function FinRefs({{ texts, lang, ak }}) {{
  const hits = finRefsFor((texts || []).filter(Boolean).join(" "));
  const asof = ak ? FIN_ASOF[ak] : null;
  if (!hits.length && !asof) return null;
  const pricing = hits.some((r) => r.k === "pricing");
  return (
    <div style={{{{ marginTop: 10, paddingTop: 8, borderTop: "1px dashed #cbd5e1", fontSize: 12, lineHeight: 1.7, color: "#475569" }}}}>
      {{hits.length > 0 && (<>
      <span style={{{{ fontWeight: 700 }}}}>{{L("参照先", "References", lang)}}</span>
      <span style={{{{ color: "#64748b" }}}}>{{L("（解説が挙げた法令・基準・公式ページの原文）", " (originals of the laws, standards and official pages named above)", lang)}}</span>
      <div style={{{{ display: "flex", flexWrap: "wrap", gap: "4px 14px", marginTop: 2 }}}}>
        {{hits.map((r) => (
          <a key={{r.id}} href={{r.u}} target="_blank" rel="noopener noreferrer" style={{{{ color: "#1d4ed8", textDecoration: "underline", textUnderlineOffset: 2 }}}}>{{L(r.t.ja, r.t.en, lang)}}</a>
        ))}}
      </div>
      </>)}}
      {{asof && <div style={{{{ color: "#64748b", marginTop: hits.length ? 2 : 0 }}}}>{{L(`制度の記述は${{asof}}時点。改正は法令の原文で確かめてください。`, `Rules as described are as of ${{asof.replace(/(\\d+)年(\\d+)月/, (m, y, mo) => ["January","February","March","April","May","June","July","August","September","October","November","December"][+mo - 1] + " " + y)}}. Check the original law for later amendments.`, lang)}}</div>}}
      {{pricing && <div style={{{{ color: "#64748b", marginTop: 2 }}}}>{{L("料金は改定されます。解説の額は記載時点のものなので、公式ページで今の額を確かめてください。", "Prices change. Amounts in the explanation are as of writing; check the official page for current prices.", lang)}}</div>}}
    </div>
  );
}}
'''
open(OUT, "w", encoding="utf-8").write(js)
print("書き出し:", os.path.relpath(OUT, ROOT))
