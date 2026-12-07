"""Liberal Arts Hub のデータ（nova-app/public/liberal-arts.html の1行 `window.LA_DATA = {...};`）を読み書きする。
書き戻しは json.dumps(ensure_ascii=False, separators=(',', ':')) で、元の書式と1文字も違わない（2026-12 に確認）。"""
import json, os

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "..", "..", ".."))
HTML = os.path.join(ROOT, "nova-app", "public", "liberal-arts.html")
QUOTES = os.path.join(ROOT, "nova-app", "public", "liberal-arts-quotes.js")
HEAD = "window.LA_DATA = "


def load(path=HTML):
    h = open(path, encoding="utf-8").read()
    i = h.index(HEAD); j = h.index("\n", i)
    body = h[i + len(HEAD):j]
    if body.endswith(";"): body = body[:-1]
    return json.loads(body)


def save(D, path=HTML):
    h = open(path, encoding="utf-8").read()
    i = h.index(HEAD); j = h.index("\n", i)
    js = json.dumps(D, ensure_ascii=False, separators=(",", ":"))
    open(path, "w", encoding="utf-8").write(h[:i] + HEAD + js + ";" + h[j:])
