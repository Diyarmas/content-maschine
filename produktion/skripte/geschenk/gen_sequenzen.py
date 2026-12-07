import json, random
# ---- A: Geschenk ----
rnd=random.Random(7)
COLS,ROWS=3,4
def nb(s):
    r,c=divmod(s,COLS);out=[]
    for dr,dc in [(0,1),(1,0),(1,1),(1,-1),(0,-1),(-1,0)]:
        rr,cc=r+dr,c+dc
        if 0<=rr<ROWS and 0<=cc<COLS: out.append(rr*COLS+cc)
    return out
start=4; pos=start; steps=[]
N=16
for k in range(N):
    dur=round(0.62-0.016*k,3)
    used=set(); pairs=[]
    if rnd.random()<0.62:
        o=rnd.choice(nb(pos)); pairs.append([pos,o]); used|={pos,o}
    nextra=1 if k<5 else 2
    tries=0
    while len(pairs)<nextra+ (1 if pairs and pairs[0][0]==pos else 0) and tries<50:
        tries+=1;a=rnd.randrange(12);b=rnd.choice(nb(a))
        if a in used or b in used: continue
        pairs.append([a,b]); used|={a,b}
    for a,b in pairs:
        if pos==a: pos=b
        elif pos==b: pos=a
    steps.append({'d':dur,'p':pairs})
gap=0.1
total=sum(s['d']+gap for s in steps)
print('A final slot',pos,'number',pos+1,'total',round(total,2),'target moves',sum(1 for s in steps if any(start in p for p in s['p'])))
json.dump({'cols':COLS,'rows':ROWS,'start':start,'final':pos,'gap':gap,'steps':steps,'total':round(total,3)},open('geschenk_seq.json','w'))
# ---- B: Plätzchen ----
rnd=random.Random(11)
C,R=6,8; TYPES=['star','tree','man','heart','moon']
tgt=(2,4); ttype='tree'   # C5
F=30; frames=[]
prev=None
for f in range(F):
    while True:
        g={}
        cells=[(c,r) for c in range(C) for r in range(R) if (c,r)!=tgt]
        rnd.shuffle(cells)
        for cell in cells[:21]: g[cell]=rnd.choice(TYPES)
        ok=True
        if prev:
            for cell,t in g.items():
                if prev.get(cell)==t: ok=False;break
        if ok: break
    g[tgt]=ttype; frames.append(g); prev={k:v for k,v in g.items() if k!=tgt}
# check: no other cell same type in consecutive frames
bad=0
for a,b in zip(frames,frames[1:]):
    for cell,t in a.items():
        if cell!=tgt and b.get(cell)==t: bad+=1
print('B bad',bad)
json.dump({'cols':C,'rows':R,'tgt':list(tgt),'ttype':ttype,'frames':[[[c,r,t] for (c,r),t in fr.items()] for fr in frames]},open('plaetzchen_seq.json','w'))
