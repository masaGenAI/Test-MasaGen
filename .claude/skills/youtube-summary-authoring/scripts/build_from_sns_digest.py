"""sns-channel-digest 形式（JSON：channel・synthesis・items[{id,url,date,title,video_title,genre,speaker,
speaker_basis,summary,content,insight}]）の YouTube ダイジェストから、apply_yt.py が読む作業フォルダを作る。
build_from_digest.py（source-digest-report の xlsx 用）と同じ出力（skel.json・inputs/・tree.json・digest.json・theme_note.json）。

usage: python3 -I build_from_sns_digest.py <digest.json> <out_dir> <config.json> [--hub <booksummaryhub.html>]
  config.json（例: references/think.sns.json）:
    id, title, sub                     … チャンネルの id・表示名・副題（出典ツリー）
    shelf {ジャンル: 書架id}            … items[].genre → 書架
    kids {public|member|short: [id, 表示名, 副題]}  … 下位ノード（公開動画・メンバー限定・ショート）
    exclude {理由: [No, ...]}           … 入れない回（No はダイジェストの並び順、1始まり）。理由は総括の scope に書く
    summary_head                        … チャンネル総括の書き出し（synthesis の「論点の推移」の前に付ける）
    points [synthesis の見出し, ...]     … 総括の横断論点に使う見出し。caveats [見出し, ...] は留意点に使う
- 材料はダイジェストの短い3項目だけなので、全件 short 段で書く（長さを合わせるために足さない）
- メンバー限定の回・広告/PR の回は、注記「エビデンス強度と留保」に書く
"""
import collections, json, os, re, sys

SRC, W, CFG = sys.argv[1], sys.argv[2], json.load(open(sys.argv[3], encoding="utf-8"))
d = json.load(open(SRC, encoding="utf-8"))
os.makedirs(W + "/inputs", exist_ok=True)
have = set()
if "--hub" in sys.argv:
    have = set(re.findall(r'"url":"https://(?:www\.)?youtube\.com/(?:watch\?v=|shorts/)([\w-]{11})', open(sys.argv[sys.argv.index("--hub") + 1], encoding="utf-8").read()))
EXC = {n for v in CFG["exclude"].values() for n in v}
_miss = sorted({it["genre"] for it in d["items"]} - set(CFG["shelf"]))
if _miss: sys.exit("ERROR: config の shelf に無いジャンル: " + "・".join(_miss))
_bad = sorted(n for n in EXC if not 1 <= n <= len(d["items"]))
if _bad: sys.exit(f"ERROR: exclude の No が範囲外（1〜{len(d['items'])}）: {_bad}")
cid = CFG["id"]

def kind(vt):
    if vt.startswith("Shorts"): return "short"
    return "member" if "メンバー限定" in vt else "public"

skel, used, skipped = {}, set(), 0
for no, it in enumerate(d["items"], 1):
    if no in EXC: continue
    if it["id"] in have: skipped += 1; continue
    k = kind(it["video_title"]); used.add(k)
    rid = f"yt_{cid}_{k}_{no}"
    basis = it["speaker_basis"].split("読取:")[-1].strip()
    member = "メンバー限定" in it["video_title"]
    caveat = "強度 —（ダイジェストに判定なし）／根拠：" + basis
    if member: caveat += "／メンバー限定の回（視聴には有料のメンバーシップが要る）"
    if "広告・PR" in it["video_title"]: caveat += "／動画内に広告・PR枠あり（要約には含めない）"
    skel[rid] = {"id": rid, "title": it["title"], "author": "", "publisher": "", "year": it["date"][:4], "url": it["url"],
                 "srcNote": " ・ ".join(x for x in ["ショート" if k == "short" else "", "メンバー限定" if member else "", it["date"]] if x),
                 "srcPaths": [["yt", cid, k]], "themes": [it["genre"]], "shelf": CFG["shelf"][it["genre"]],
                 "notes": [{"h": "話者・登壇者", "b": it["speaker"]}, {"h": "エビデンス強度と留保", "b": caveat}], "kind": "theme"}
    json.dump({"id": rid, "channel": CFG["title"], "title": it["title"], "date": it["date"], "length": "",
               "format": it["video_title"], "theme": it["genre"], "summary": it["summary"], "content": it["content"],
               "implication": it["insight"], "speaker": it["speaker"], "source_basis": basis, "tier": "short"},
              open(f"{W}/inputs/{rid}.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)

syn = dict((h, b) for h, b in d["synthesis"])
exc_txt = "・".join(f"{r}{len(v)}本" for r, v in CFG["exclude"].items())
tree = [{"id": cid, "title": CFG["title"], "sub": CFG["sub"], "icon": "folder",
         "children": [{"id": v[0], "title": v[1], "sub": v[2]} for k, v in CFG["kids"].items() if k in used]}]
dig = {"yt/" + cid: {"summary": CFG["summary_head"] + syn.get("論点の推移", ""),
                     "scope": syn.get("対象と構成", "") + (f" このうち、{exc_txt}は収録せず、{len(skel)}本を収録した。" if EXC else ""),
                     "points": [{"h": h, "b": syn[h]} for h in CFG["points"] if h in syn],
                     "caveats": [syn[h] for h in CFG["caveats"] if h in syn]}}
for name, obj in [("skel", skel), ("tree", tree), ("digest", dig), ("theme_note", {})]:
    json.dump(obj, open(f"{W}/{name}.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print(len(skel), "records;", skipped, "already in hub;", dict(collections.Counter(r["srcPaths"][0][2] for r in skel.values())))
