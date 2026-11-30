"""月次ソース更新の検査・差し込みで共通に使うもの。"""
import json, os, re, statistics, sys, unicodedata

CIRCLED = re.compile("[①-⑳❶-➓⓪-⓿㉑-㉟㊱-㊿]")
KEIGO = re.compile(r"(です|でした|ました|ません|[しいりきみちにびけせてえめれげぎ]ます)[。」]")
DATE = re.compile(r"^\d{4}-\d{2}-\d{2}$")


def die(msg, code=2):
    print("ERROR: " + msg, file=sys.stderr); sys.exit(code)


def load_batch(path):
    if not os.path.exists(path): die(f"{path} が無い")
    with open(path, encoding="utf-8") as f: data = json.load(f)
    return data


def bad_chars(s):
    """キリル文字と、cp932 で表せない漢字（＝簡体字などの混入）を返す。"""
    bad = []
    for ch in s or "":
        if "Ѐ" <= ch <= "ԯ": bad.append(ch)
        elif "一" <= ch <= "鿿":
            try: ch.encode("cp932")
            except UnicodeEncodeError: bad.append(ch)
    return bad


def nums(s):
    """根拠に照らす数（10以上の数・小数・％）。"""
    out = set(); n = unicodedata.normalize("NFKC", CIRCLED.sub(" ", s or ""))
    for m in re.finditer(r"\d[\d,]*(?:\.\d+)?", n):
        t = m.group(0).replace(",", ""); tail = n[m.end():m.end() + 1]
        try: v = float(t)
        except ValueError: continue
        if "." in t or tail == "%" or v >= 10: out.add(t.rstrip("0").rstrip(".") if "." in t else t)
    return out


def band(values, lo_q=0.05, hi_q=0.95, slack=0.15, floor=None):
    """既存の実測値から、許す長さの範囲（5〜95%点を少し広げたもの）を決める。"""
    v = sorted(x for x in values if x is not None)
    if len(v) < 8: return None
    q = statistics.quantiles(v, n=100, method="inclusive")
    lo, hi = q[int(lo_q * 100) - 1], q[int(hi_q * 100) - 1]
    lo = int(lo * (1 - slack)); hi = int(hi * (1 + slack)) + 1
    if floor is not None: lo = max(lo, floor)
    return (lo, hi)


def keigo_rate(texts):
    texts = [t for t in texts if t]
    return sum(1 for t in texts if KEIGO.search(t)) / max(1, len(texts))


class Report:
    def __init__(self): self.errors, self.warns = [], []
    def err(self, where, msg): self.errors.append(f"{where}: {msg}")
    def warn(self, where, msg): self.warns.append(f"{where}: {msg}")
    def finish(self, label):
        for w in self.warns: print("WARN  " + w)
        for e in self.errors: print("NG    " + e)
        if self.errors:
            print(f"{label}: 不合格 {len(self.errors)} 件（直してからもう一度）"); sys.exit(1)
        print(f"{label}: 合格（注意 {len(self.warns)} 件）")


def src_text(src_dir, item_id):
    """根拠の本文（src_dir/<id>.txt）。無ければ None。"""
    if not src_dir: return None
    p = os.path.join(src_dir, f"{item_id}.txt")
    if not os.path.exists(p): return None
    with open(p, encoding="utf-8") as f: return f.read()


def check_numbers(rep, where, text, src):
    if src is None: return
    missing = sorted(nums(text) - nums(src))
    if missing: rep.err(where, "根拠の本文に無い数: " + ", ".join(missing[:8]))
