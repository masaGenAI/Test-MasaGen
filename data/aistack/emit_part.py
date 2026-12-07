"""215-AISTACK.jsx（TechHub の新しい部品）と data/aistack/sources.json を作る。"""
import json, os, sys
sys.path.insert(0, os.path.dirname(__file__))
from sources import SOURCES
import data_src as D

# 層の右のラベル：数字ではなく、どの塊に入るか（現場・頭脳・AIインフラ）。数字は「お金の流れ」で出典ごとに見せる
CHIP = {
    "L5": ["現場", "Front line"], "L4": ["頭脳", "Brains"], "L3": ["頭脳", "Brains"],
    "L2": ["AIインフラ（計算基盤）", "AI infra (compute platform)"], "L1": ["AIインフラ（物理）", "AI infra (physical)"],
    "L0": ["AIインフラ（物理）", "AI infra (physical)"],
}
HL = {
    "a16z": ["L5", "L3", "L2", "L1"], "sequoia": ["L1", "L2", "L5", "PC"],
    "cma": ["PA", "L1", "L2", "L3", "L4", "L5"], "menlo": ["L2", "L4", "L5", "PA"],
    "gartner": ["L1", "L2", "L3", "L4", "L5", "PC"], "bain": ["L0", "L1", "L2"],
    "ms": ["U", "L3", "L4", "L5", "PB"], "guide": ["U", "L1", "L2", "L3", "L4", "L5", "PB"],
}

def ck(v):
    return json.dumps(v, ensure_ascii=False)

used = set()
def need(s):
    if s not in SOURCES:
        raise SystemExit(f"unknown source {s}")
    used.add(s)

def need_fig(f):  # 1行に複数の出典（各社の決算の受注残など、合算しない並記）を持てる
    for s in ([f["s"]] if isinstance(f["s"], str) else f["s"]): need(s)

layers = []
for ly in D.LAYERS:
    for f in ly["figs"]: need_fig(f)
    x = dict(ly); x["chip"] = CHIP[ly["id"]]; layers.append(x)
for p in D.PILLARS:
    for f in p["figs"]: need_fig(f)
for f in D.USER["figs"]: need_fig(f)
frames = []
for f in D.FRAMEWORKS:
    need(f["s"]); x = dict(f); x["hl"] = HL[f["id"]]; frames.append(x)
for sp in D.SPEND: need(sp["s"])
for r in D.MARGINS["rows"]: need(r["s"])
for m in D.MYTHS:
    for s in m["s"]: need(s)
need("ms_ai"); need("aiguide")
bank_js = open(os.path.join(os.path.dirname(__file__), "out", "AISTACK_BANK.js"), encoding="utf-8").read()
bank = json.load(open(os.path.join(os.path.dirname(__file__), "out", "aistack-bank.json"), encoding="utf-8"))
for r in bank:
    for s in r["src"]: need(s)

src_js = {k: dict(n=v["name"], d=v["date"], u=v["url"], st=v["status"]) for k, v in SOURCES.items() if k in used}
unused = sorted(set(SOURCES) - used)

out = []
out.append("// @@nova-part 20-techhub/215-AISTACK.jsx")
out.append("// ============ AIスタック（AIを何層で捉えるか）：図解・視点・責任分界・お金の流れ・クイズ ============")
out.append("// 数値はすべて data/aistack/sources.json の台帳で出典の本文を確認したもの（2026-12-01・02、2026-12-07 に追加）。")
out.append("// 数値を直すときは台帳と一緒に直し、出典と時点（年月）を解説・図に必ず残す。生成元：data/aistack/ の build スクリプト。")
out.append("const AISTACK_SRC = " + ck(src_js) + ";")
out.append("const AISTACK_LEAD = " + ck(D.LEAD) + ";")
out.append("const AISTACK_USER = " + ck(D.USER) + ";")
out.append("const AISTACK_LAYERS = " + ck(layers) + ";")
out.append("const AISTACK_PILLARS = " + ck(D.PILLARS) + ";")
out.append("const AISTACK_LENSES = " + ck(D.LENSES) + ";")
out.append("const AISTACK_FRAMEWORKS = " + ck(frames) + ";")
out.append("const AISTACK_RESP_ROWS = " + ck(D.RESP_ROWS) + ";")
out.append("const AISTACK_AGENT_LAYERS = " + ck(D.AGENT_LAYERS) + ";")
out.append("const AISTACK_GUIDE_ROLES = " + ck(D.GUIDE_ROLES) + ";")
out.append("const AISTACK_SPEND = " + ck(D.SPEND) + ";")
out.append("const AISTACK_MARGINS = " + ck(D.MARGINS) + ";")
out.append("const AISTACK_MYTHS = " + ck(D.MYTHS) + ";")
out.append("const AISTACK_TENSIONS = " + ck(D.TENSIONS) + ";")
out.append("const AISTACK_DOMAINS = " + ck([dict(id=a, ja=b, en=c) for a, b, c in D.DOMAINS]) + ";")
out.append("// 理解度クイズ（quiz-authoring 規約：100問以上・長さの手がかりなし・正解位置は均等）。端末の記録は添字で持つので、並べ替え・削除はしない")
out.append(bank_js.rstrip("\n"))
out.append(open(os.path.join(os.path.dirname(__file__), "component.jsx"), encoding="utf-8").read().rstrip("\n"))
HERE = os.path.dirname(os.path.abspath(__file__))
PART = os.path.normpath(os.path.join(HERE, "..", "..", "nova-app", "src", "parts", "20-techhub", "215-AISTACK.jsx"))
os.makedirs(os.path.join(HERE, "out"), exist_ok=True)
text = "\n".join(out) + "\n"
open(os.path.join(HERE, "out", "215-AISTACK.jsx"), "w", encoding="utf-8").write(text)
if os.path.isdir(os.path.dirname(PART)):
    open(PART, "w", encoding="utf-8").write(text)
    print("wrote", PART)

ledger = dict(checked="2026-12-07", note="AIスタック タブ（TechHub › aistack）の出典台帳。status: verified=一次情報の本文で確認 / verified-secondary=一次情報を引く報道で確認 / unfetched=サイトが取得を拒否",
              sources={k: dict(name_ja=v["name"][0], name_en=v["name"][1], date=v["date"], url=v["url"], url_secondary=v.get("url2"), status=v["status"], facts=v["facts"], **({"note": v["note"]} if v.get("note") else {}), **({"urls": v["urls"]} if v.get("urls") else {})) for k, v in SOURCES.items()})
json.dump(ledger, open(os.path.join(HERE, "sources.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=2)
print("part bytes", len(text.encode("utf-8")), "sources used", len(used), "unused", unused)
