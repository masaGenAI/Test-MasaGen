#!/usr/bin/env python3
"""TechHub ガバナンス道場「設計レビュー」のデータを検査して、画面の定数を書く。
使い方（リポジトリのどこからでも）:
  python3 -I data/agentsec/build_reviews.py             検査して nova-app/src/parts/20-techhub/219-REVDOJO_DATA.jsx を書く
  python3 -I data/agentsec/build_reviews.py --check     検査だけ（書かない）。生成した部品と食い違っていないかも見る
  python3 -I data/agentsec/build_reviews.py --file F    別の原稿を読む（新しい図の下書きや、壊した入力で止まるかの確認用。書かない）
入力: reviews.json（構成図・欠陥・統制の案・模範解答）。欠陥の根拠 ref は facts.json の id か考え方の id。
部品と矢印の位置の数（NW・NH・PX・PY）は、画面側 219-REVDOJO.jsx の RV_G と同じ値にする。生成した部品は手で直さない。"""
import json,os,re,sys
from collections import Counter
HERE=os.path.dirname(os.path.abspath(__file__)); ROOT=os.path.abspath(os.path.join(HERE,"..",".."))
PARTS=os.path.join(ROOT,"nova-app/src/parts/20-techhub"); OUT=os.path.join(PARTS,"219-REVDOJO_DATA.jsx")
SRC=sys.argv[sys.argv.index("--file")+1] if "--file" in sys.argv else os.path.join(HERE,"reviews.json")
D=json.load(open(SRC,encoding="utf-8")); fid={f["id"] for f in json.load(open(os.path.join(HERE,"facts.json"),encoding="utf-8"))}
JA=re.compile(r"[ぁ-んァ-ヶ一-龠]"); ng=[]
def ck(p,x,lo,hi):
    if not(isinstance(x,list) and len(x)==2 and all(isinstance(v,str) and v.strip() for v in x)): ng.append(f"{p}: [日本語, 英語] でない"); return
    if not lo<=len(x[0])<=hi: ng.append(f"{p}: {len(x[0])}字（{lo}〜{hi}字）")
    if JA.search(x[1]): ng.append(f"{p}: 英語に日本語")
    for c in x[0]:
        try: c.encode("cp932")
        except UnicodeEncodeError: ng.append(f"{p}: 使えない字 {c}")
    if re.search(r"(です|ます|ません|でした|ました)[。」]",re.sub("「[^」]*」","",x[0])): ng.append(f"{p}: 敬体")
    if re.search(r"LLM(0[1-9]|10)",x[0]+x[1]): ng.append(f"{p}: OWASP の番号を書かない")
NW,NH,PX,PY=134,56,186,118
g=re.search(r"RV_G = \{ w: (\d+), h: (\d+), px: (\d+), py: (\d+)",open(os.path.join(PARTS,"219-REVDOJO.jsx"),encoding="utf-8").read())
if tuple(map(int,g.groups()))!=(NW,NH,PX,PY): ng.append("画面側 RV_G と位置の数が違う")
if len({d.get("id") for d in D})!=len(D): ng.append("図の id が重なっている")
def rect(n): x=n["c"]*PX; y=n["r"]*PY; return x,y,x+NW,y+NH
def cen(n): a=rect(n); return ((a[0]+a[2])/2,(a[1]+a[3])/2)
def clip(n,o):
    (x,y),(u,v)=cen(n),cen(o); dx,dy=u-x,v-y
    k=min((NW/2)/abs(dx) if dx else 9e9,(NH/2)/abs(dy) if dy else 9e9); return x+dx*k,y+dy*k
def hit(p,q,r,m=5):
    x0,y0,x1,y1=r[0]-m,r[1]-m,r[2]+m,r[3]+m
    for i in range(1,60):
        t=i/60; x=p[0]+(q[0]-p[0])*t; y=p[1]+(q[1]-p[1])*t
        if x0<x<x1 and y0<y<y1: return True
    return False
IT={"endpoint","id","net","sase","cloud","data","ops","framework"}
pos=Counter(); lg=[0,0]; lgE=[0,0]; prs=Counter(); FL=[];OK=[]
for d in D:
    w=d.get("id","?"); 
    if not re.match(r"rv-[a-z-]+$",w): ng.append(f"{w}: id は rv-英小文字")
    if d.get("lv") not in (1,2,3): ng.append(f"{w}: lv は 1〜3")
    ck(w+" t",d["t"],4,18); ck(w+" ind",d["ind"],2,8); ck(w+" brief",d["brief"],80,170); ck(w+" res",d["res"],110,220)
    N={n["id"]:n for n in d["nodes"]}; E={e["id"]:e for e in d["edges"]}; el={**N,**E}
    if len(el)!=len(d["nodes"])+len(d["edges"]): ng.append(f"{w}: id が重なっている")
    if not 6<=len(N)<=9: ng.append(f"{w}: 部品 {len(N)}（6〜9）")
    if not 6<=len(E)<=10: ng.append(f"{w}: 矢印 {len(E)}（6〜10）")
    if [e["id"] for e in d["edges"]]!=list("abcdefghij")[:len(E)]: ng.append(f"{w}: 矢印の id は a から順に")
    if len({(n['c'],n['r']) for n in d["nodes"]})!=len(N): ng.append(f"{w}: 同じ位置に2つの部品")
    for n in d["nodes"]:
        if n["k"] not in("person","ai","tool","data","ext","ctrl"): ng.append(f"{w} {n['id']}: k")
        if not(0<=n["c"]<=4 and 0<=n["r"]<=3): ng.append(f"{w} {n['id']}: 位置は c 0〜4・r 0〜3")
        ck(f"{w} {n['id']} t",n["t"],2,12); ck(f"{w} {n['id']} spec",n["spec"],28,75)
    mk=[]
    for e in d["edges"]:
        if e["from"] not in N or e["to"] not in N: ng.append(f"{w} {e['id']}: from/to"); continue
        ck(f"{w} {e['id']} t",e["t"],3,18); ck(f"{w} {e['id']} spec",e["spec"],28,75)
        p,q=clip(N[e["from"]],N[e["to"]]),clip(N[e["to"]],N[e["from"]])
        for k,n in N.items():
            if k not in(e["from"],e["to"]) and hit(p,q,rect(n)): ng.append(f"{w} 矢印{e['id']}: 部品 {k} の上を通る")
        m=e.get("m",.5); mk.append((e["id"],p[0]+(q[0]-p[0])*m,p[1]+(q[1]-p[1])*m))
    for i in range(len(mk)):
        for j in range(i):
            if abs(mk[i][1]-mk[j][1])<27 and abs(mk[i][2]-mk[j][2])<27: ng.append(f"{w}: 矢印の印 {mk[j][0]} と {mk[i][0]} が重なる（m で 0.3〜0.7 にずらす）")
        for k,n in N.items():
            r=rect(n)
            if r[0]-13<mk[i][1]<r[2]+13 and r[1]-13<mk[i][2]<r[3]+13: ng.append(f"{w}: 矢印の印 {mk[i][0]} が部品 {k} に掛かる")
    pairs=[tuple(sorted((e["from"],e["to"]))) for e in d["edges"]]
    if len(set(pairs))!=len(pairs): ng.append(f"{w}: 同じ2つの部品の間に矢印が2本（two:true で1本にまとめる）")
    if {k for p in pairs for k in p}!=set(N): ng.append(f"{w}: 矢印の無い部品 {set(N)-{k for p in pairs for k in p}}")
    for z in d["zones"]:
        ck(w+" zone",z["t"],2,14)
    F=d["flaws"]; used=[]
    if not 5<=len(F)<=7: ng.append(f"{w}: 欠陥 {len(F)}（5〜7）")
    it=[f for f in F if f["pr"]=="IT"]
    if not 1<=len(it)<=3: ng.append(f"{w}: 従来のセキュリティの欠陥（pr IT）は1〜3件（今 {len(it)}）")
    for i,f in enumerate(F):
        p=f"{w} 欠陥{i+1}"; prs[f["pr"]]+=1
        for a in f["at"]:
            if a not in el: ng.append(f"{p}: at {a} が無い"); continue
            if a in used: ng.append(f"{p}: {a} に欠陥が2つ")
            used.append(a)
        if f["pr"]=="IT":
            if f.get("it") not in IT: ng.append(f"{p}: it は {sorted(IT)} のどれか")
        elif not re.match(r"P([1-9]|10)$",f["pr"]): ng.append(f"{p}: pr")
        ck(p+" t",f["t"],10,36); ck(p+" why",f["why"],45,130); ck(p+" rest",f["rest"],18,75)
        if len(f["fix"])!=3 or sum(1 for x in f["fix"] if x["ok"])!=1: ng.append(f"{p}: fix は3つで正解1つ"); continue
        k=[x["ok"] for x in f["fix"]].index(True); pos[k]+=1
        for x in f["fix"]: ck(p+" fix",x["t"],18,62); ck(p+" fb",x["fb"],28,100)
        for (L,j) in((lg,0),(lgE,1)):
            v=[len(x["t"][j]) for x in f["fix"]]; L[1]+=1; L[0]+=v[k]==max(v) and v.index(max(v))==k
        if not f.get("ref"): ng.append(f"{p}: ref 無し")
        for r in f.get("ref",[]):
            if not(r in fid or re.match(r"(P([1-9]|10)|IT)$",r)): ng.append(f"{p}: ref {r}")
    fine=[x["at"] for x in d["fine"]]
    if len(fine)<4: ng.append(f"{w}: 問題ない所の説明 {len(fine)}（4つ以上）")
    for x in d["fine"]:
        if x["at"] not in el: ng.append(f"{w} fine: {x['at']} が無い")
        if x["at"] in used: ng.append(f"{w} fine: {x['at']} は欠陥の所")
        ck(f"{w} fine {x['at']}",x["why"],28,100)
    a=[len(v["spec"][0]) for k,v in el.items() if k in used]; b=[len(v["spec"][0]) for k,v in el.items() if k not in used]
    FL+=a; OK+=b
    # 便利さの理由（〜のため、手間を省く）が穴の側にだけ付くと、読まずに当てられる。日英とも見る
    for j,rs in ((0,re.compile("ため|よう(?!す)|手間|省[きくいけ]|しやす|早く|速さ")),(1,re.compile(r"(^|[.;:] )(To|So|For|Because) |,? so (that |[a-z])|because|\bto (save|avoid|keep|prevent|speed|let|make|cut) "))):
        ra=[k for k in used if rs.search(el[k]["spec"][j])]; rb=[k for k in el if k not in used and rs.search(el[k]["spec"][j])]
        pa,pb=len(ra)/max(1,len(used)),len(rb)/max(1,len(el)-len(used))
        if len(rb)<3 or pa-pb>.4: ng.append(f"{w} {'日英'[j]}: 理由つきの記述が穴に偏る（穴 {len(ra)}/{len(used)}・ほか {len(rb)}/{len(el)-len(used)}。ほかにも3つ以上、差は40ポイントまで）")
    # 理由の種類：便利さ（手間・費用・使いやすさ）なら穴、守り（防ぐ・追える）なら問題なし、と分かれると、これも読まずに当てられる
    conv=re.compile("手間|費用|しやす|やすい|やすく|すぐ|早く|速|待た|迷わ|困らない|柔軟|止まらない|滞ら|回るよう|済むよう|膨らまない|容量|応えられる|短い時間"); prot=re.compile("防ぐ|防ぎ|備え|漏れ|盗|追える|たどれ|確かめられる|調査|残らないよう|混ざらない|改ざん|悪用|壊れ|誤りを減ら|間違い")
    hp=[k for k in used if prot.search(el[k]["spec"][0]) and re.search("ため|よう",el[k]["spec"][0])]; fc=[k for k in el if k not in used and conv.search(el[k]["spec"][0]) and re.search("ため|よう",el[k]["spec"][0])]
    if not hp: ng.append(f"{w}: 穴の側に、守りを目的に挙げた記述が無い（1つ以上。守るつもりの作りが足りていない、という穴も混ぜる）")
    if len(fc)<2: ng.append(f"{w}: 問題ない側に、便利さ・費用を目的に挙げた記述が {len(fc)}（2つ以上）")
    # 言葉の癖：「だけ」が問題ない側にしか出ないと、それも手がかりになる
    dh=sum("だけ" in el[k]["spec"][0] for k in used); df=sum("だけ" in el[k]["spec"][0] for k in el if k not in used)
    if df-dh>3: ng.append(f"{w}: 「だけ」が問題ない側に偏る（穴 {dh}・ほか {df}。差は3まで）")
    # 外れの案の型。指示文に書く・誓約・別のAI・注意や研修・回数を増やす、だけだと消去法で解ける
    ty=re.compile("指示文|指示に|AIに.{0,20}(命じ|求め|頼)|誓約|確認書|別のAI|研修|注意書き|注意して|赤字|周知|規程に|手順書|(月|週|毎|半年|四半期).{0,14}(増や|から)|2回|増やし")
    wr=[x["t"][0] for f in F for x in f["fix"] if not x["ok"]]; h=[x for x in wr if ty.search(x)]
    if len(h)>len(wr)*.45: ng.append(f"{w}: 外れの案が決まった型に偏る（{len(h)}/{len(wr)}。45%まで）")
    if any(re.search("誓約|確認書",x) for x in wr): ng.append(f"{w}: 誓約・確認書の案は使わない（まず選ばれない）")
    neg=re.compile("ない|無い|せず|無し|未|省")
    na=sum(bool(neg.search(el[k]["spec"][0])) for k in used)/max(1,len(used)); nb=sum(bool(neg.search(v["spec"][0])) for k,v in el.items() if k not in used)/max(1,len(b))
    if na-nb>.45: ng.append(f"{w}: 「〜ない」が欠陥の記述に偏る（欠陥 {na:.0%}・ほか {nb:.0%}）")
if FL and OK:
    r=(sum(FL)/len(FL))/(sum(OK)/len(OK))
    if not .85<=r<=1.18: ng.append(f"欠陥の記述だけ長さが違う（比 {r:.2f}。0.85〜1.18）")
n=sum(pos.values())
if n>=10:
    for i in range(3):
        if not .22<=pos[i]/n<=.45: ng.append(f"正解の位置 {i} が {pos[i]/n:.0%}")
    for nm,L in(("日",lg),("英",lgE)):
        if not .2<=L[0]/L[1]<=.48: ng.append(f"{nm}: 最長が正解 {L[0]/L[1]:.0%}（20〜48%）")
if ng: print(f"[reviews] {len(ng)} 件の問題。何も書かずに止めます："); [print("  - "+x) for x in ng]; sys.exit(1)
print(f"[reviews] 検査 OK：構成図 {len(D)}・欠陥 {n}・考え方 {dict(sorted(prs.items()))}・正解の位置 {[pos[i] for i in range(3)]}・最長が正解 日{lg[0]/max(1,lg[1]):.0%} 英{lgE[0]/max(1,lgE[1]):.0%}")
V=[{**d,"flaws":[{k:v for k,v in f.items() if k!="ref"} for f in d["flaws"]]} for d in D]  # 根拠の id は画面に出さない
out=("// @@nova-part 20-techhub/219-REVDOJO_DATA.jsx\n// 生成物：data/agentsec/build_reviews.py が reviews.json から書く。手で直さない。\nconst REVDOJO = [\n"
     +",\n".join("  "+json.dumps(d,ensure_ascii=False,separators=(",",":")) for d in V)+"\n];\n")
if "--file" in sys.argv: sys.exit(0)
if "--check" in sys.argv:
    if not os.path.exists(OUT) or open(OUT,encoding="utf-8").read()!=out: print("[reviews] 生成した部品が reviews.json と違う。build_reviews.py を流し直す"); sys.exit(1)
else: open(OUT,"w",encoding="utf-8").write(out); print("[reviews] wrote",os.path.relpath(OUT,ROOT))
