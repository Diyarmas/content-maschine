# fbvier.py : liest alle gespeicherten Kalender (Jan), schreibt /tmp/hx/jan.json, frischt ledger.net auf, zeigt Tage mit >4 Facebook-Posts
import json,glob
from collections import defaultdict
P={}
for f in glob.glob('/tmp/claude-tool-results/*/toolu_*.txt'):
    try: D=json.load(open(f))['data']
    except Exception: continue
    if not isinstance(D,list): continue
    for p in D:
        if 'providers' in p and '2026-12-28'<=p['publicationDate']['dateTime'][:10]<='2027-01-31': P[p['uuid']]=p
L=json.load(open('ledger.json'));B={'7925556':'de','8100147':'en','8382915':'es','8441257':'pt','8586907':'fr'}
D=defaultdict(lambda:defaultdict(list));ohne=defaultdict(dict)
for u,p in P.items():
    if p['draft'] or u not in L: 
        if not p['draft']: print('nicht im ledger',p['publicationDate']['dateTime'],p['text'][:40])
        continue
    n=''.join(q['network'][0] for q in p['providers']);b=p['b']=L[u]['b'];L[u]['net']=n;L[u]['id']=p['id'];d=p['publicationDate']['dateTime']
    if 'f' in n: D[d[:10]][B[b]].append((d[11:16],L[u]['n'][:26]))
    elif n!='t': ohne[L[u]['n']][B[b]]=d[:10]
json.dump(P,open('/tmp/hx/jan.json','w'),ensure_ascii=False);json.dump(L,open('ledger.json','w'),ensure_ascii=False,indent=0)
for d in sorted(D):
    for l in D[d]:
        if len(D[d][l])>4: print(d,l,[f'{a} {b}' for a,b in sorted(D[d][l])])
print({k:''.join(v) for k,v in ohne.items()})
