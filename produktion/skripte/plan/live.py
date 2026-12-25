# live.py <blogId> <teil> <datei> … : Metricool-Ergebnisse gegen Ledger pruefen und als roh/n<teil>_<blogId>.json ablegen
import json,sys,collections
N=dict(zip(['7925556','8100147','8382915','8441257','8586907'],['DE','EN','ES','PT','FR']));A=sys.argv[1:]
L=json.load(open('ledger.json'));C=collections.defaultdict(list);bad=[];pz=[];U=set()
for b,p,f in zip(A[::3],A[1::3],A[2::3]):
    d=json.loads(open(f).read());json.dump(d,open(f'roh/n{p}_{b}.json','w'))
    for x in d['data']:
        t=x['publicationDate']['dateTime'][:16];C[b,t[:10]].append(t[11:]);U.add(x['uuid'])
        if not((x.get('instagramData') or {}).get('isAiGenerated') and (x.get('youtubeData') or {}).get('isAiGeneratedContent') and (x.get('tiktokData') or {}).get('isAigc') and len(x['providers'])==4 and not x['draft']): bad.append((N[b],t,((x.get('youtubeData') or {}).get('title') or x['text'][:30])))
        if '5 %' in x['text'] or '5%' in x['text']: pz.append((N[b],t,x['id'],x['uuid']))
        y=L.get(x['uuid'])
        if not y: print('nicht im Ledger',N[b],t,((x.get('youtubeData') or {}).get('title') or x['text'][:30]))
        elif y['b']!=b or y['t'][:16]!=t: print('weicht ab',N[b],y['t'],t,((x.get('youtubeData') or {}).get('title') or x['text'][:30])[:30])
        else: y['id']=x['id']
DD=[k[1] for k in C]
for u,y in L.items():
    if min(DD)<=y['t'][:10]<=max(DD) and u not in U and y['b'] in A: print('nur im Ledger',y)
for b in N: print(N[b],' '.join(f"{d[8:]}:{len(v)}" for (bb,d),v in sorted(C.items()) if bb==b),'| Luecken',[(d[8:],sorted(v)) for (bb,d),v in sorted(C.items()) if bb==b and len(v)<4])
print('Kennzeichen fehlt',bad);print('5%-Texte',pz);json.dump(L,open('ledger.json','w'),ensure_ascii=False,indent=0);print(len(L),dict(collections.Counter(N[x['b']] for x in L.values())))
