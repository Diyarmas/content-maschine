# pickupd.py <thema…>: druckt Updates (neues Medium stm_pick_<v>_<l>) fuer alle noch geplanten Posts; Zuordnung ueber Emoji im Titel + Datum
import json,sys,io,contextlib,glob
T=sys.argv[1:];sys.argv=['x'];import upd
EM=dict(hase='🐰',geist='👻',krake='🐙',pinguin='🐧',alien='👽',hund='🐶',donut='🍩',koala='🐨',drache='🐲',sushi='🍣',affe='🐵',riff='🐠',roboter='🤖')
K=json.load(open('/home/claude/voice/shas.json'));B={'7925556':'de','8100147':'en','8441257':'pt','8586907':'fr','8382915':'es'};A={}
for f in sorted(glob.glob('/home/claude/hq/jahr/roh/*.json'),key=lambda f:'/n' in f):
    for x in json.load(open(f))['data']: A[x['uuid']]=(f.rsplit('_',1)[1][:7],x)
o=io.StringIO();n=0
for v in T:
    for u,(b,x) in A.items():
        y=(x.get('youtubeData') or {}).get('title') or ''
        if b in B and EM[v] in y and not (v=='krake' and '🐠' in y) and any(w in y for w in('Wähle','Pick your','Escolhe','Choisis','Elige')) and '2026-12-30'<x['publicationDate']['dateTime']<'2027-02-02' and not x['draft']:
            upd.A[u]=x;x['b']=b;f=f'stm_pick_{v}_{B[b]}.mp4'
            if f not in K: print('kein sha',f);continue
            i=upd.rein(x);i.pop('b',None);i['media']=[f'https://raw.githubusercontent.com/Diyarmas/content-maschine/{K[f]}/{f}']
            with contextlib.redirect_stdout(o): upd.druck(x,i)
            n+=1;print(v,B[b],x['publicationDate']['dateTime'],y,[p['network'][0] for p in x['providers']])
open('pupd.txt','a').write(o.getvalue());print(n)
