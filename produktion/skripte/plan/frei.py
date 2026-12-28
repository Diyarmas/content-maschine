# frei.py : hochgeladene Clips, die in keiner Sprache geplant/gepostet sind (Abgleich ueber Name UND Titel/Text)
import json,re,sys
from post import info
L=json.load(open('ledger.json'));S=json.load(open('/home/claude/voice/shas.json'));B=dict(de='7925556',en='8100147',es='8382915',pt='8441257',fr='8586907')
names=sorted({re.sub(r'_(de|en|es|pt|fr)\.mp4$','',k).replace('stm_','') for k in S})
nz=lambda s:re.sub(r'\W+','',str(s).lower())
P={l:[(nz(v['n']),nz(v.get('txt','')),v['t'][:10],v['n']) for v in L.values() if v['b']==b] for l,b in B.items()}
out={}
for n in names:
    r={}
    for l in B:
        a=nz(n);h=[t for m,x,t,_ in P[l] if m in(a,'stm'+a)]
        if h: r[l]=('n',h);continue
        try:q=info(n,l,'2027-12-01T07:00')
        except Exception as e: r[l]=('?',str(e)[:40]);continue
        ti=nz(q['youtubeData']['title']);tx=nz(q['text'])[:22]
        h=[t for m,x,t,_ in P[l] if m==ti or (x and x[:22]==tx)]
        r[l]=('t',h) if h else ('frei',[])
    out[n]=r
json.dump(out,open('frei.json','w'))
f=[n for n,r in out.items() if all(x[0]=='frei' for x in r.values())];q=[n for n,r in out.items() if any(x[0]=='?' for x in r.values())];t=[n for n,r in out.items() if any(x[0]=='t' for x in r.values())]
print('ganz frei',len(f),' '.join(f));print('ohne Text',len(q),' '.join(q)[:1500]);print('ueber Titel',len(t),[(n,out[n]['de']) for n in t][:12])
