"""Side Work Hub のデータ（SW_DATA）を読み書きする小さな道具。benchmark.py と muse.py が使う。

SW_DATA は nova-app/src/parts/70-sidework/010-head.jsx の6行目に、1行の JSON として入っている：
    "  const SW_DATA = {...};"
書き換えは JSON として読み直して、元と同じ書き方（ensure_ascii=False・区切りに空白なし）で書き戻す。
読むときに「読んで書き直すと元と1文字も変わらない」ことを確かめ、変わるなら止める（書き方が変わった合図）。
"""
import json
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, "..", ".."))
PART = os.path.join(ROOT, "nova-app", "src", "parts", "70-sidework", "010-head.jsx")
PREFIX = "  const SW_DATA = "
FIRST = "// @@nova-part 70-sidework/010-head.jsx"


def dump(d):
    return json.dumps(d, ensure_ascii=False, separators=(",", ":"))


def die(msg):
    print("止めました：" + msg, file=sys.stderr)
    sys.exit(1)


def load(path=PART):
    with open(path, encoding="utf-8") as f:
        text = f.read()
    lines = text.split("\n")
    if not lines or lines[0] != FIRST:
        die(f"{os.path.relpath(path, ROOT)} の1行目が部品の印ではありません")
    idx = [i for i, l in enumerate(lines) if l.startswith(PREFIX)]
    if len(idx) != 1:
        die(f"SW_DATA の行が {len(idx)} 個あります（1個のはず）")
    i = idx[0]
    body = lines[i][len(PREFIX):]
    if not body.endswith(";"):
        die("SW_DATA の行が ; で終わっていません")
    raw = body[:-1]
    d = json.loads(raw)
    if dump(d) != raw:
        die("SW_DATA を読み直して書くと元と違う書き方になります。書き換えをやめます")
    return {"path": path, "lines": lines, "i": i, "raw": raw, "data": d}


def save(doc, dry_run=False):
    new = dump(doc["data"])
    json.loads(new)  # 念のため
    if new == doc["raw"]:
        print("SW_DATA：変更なし")
        return False
    lines = list(doc["lines"])
    lines[doc["i"]] = PREFIX + new + ";"
    out = "\n".join(lines)
    if dry_run:
        print(f"SW_DATA：{len(doc['raw'])} → {len(new)} 文字（--dry-run のため書き込まない）")
        return True
    with open(doc["path"], "w", encoding="utf-8") as f:
        f.write(out)
    print(f"SW_DATA：{len(doc['raw'])} → {len(new)} 文字を書き込みました（{os.path.relpath(doc['path'], ROOT)}）")
    return True
