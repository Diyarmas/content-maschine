# doppelt.py : gleiche Datei ODER gleicher Titel/erste Textzeile mehrfach je Sprache (Live-Stand n[pqrstu], Ledger ergaenzt)
import json,glob,collections,re,unicodedata,urllib.request as u
from concurrent.futures import ThreadPoolExecutor
N=dict(zip(['7925556','8100147','8382915','8441257','8586907'],['de','en','es','pt','fr']));A={}
for f in glob.glob('/home/claude/hq/jahr/roh/nv?_*.json'):
    for x in json.load(open(f))['data']:
        if x['media'] and not x['draft']: A[x['uuid']]=(N[f[-12:-5]],x['publicationDate']['dateTime'][:16],(x.get('youtubeData') or {}).get('title') or x['text'][:40],x['media'][0],x['text'][:60],x['id'])
nm=lambda s:re.sub(r'[^a-z0-9]+',' ',unicodedata.normalize('NFD',s.lower()).encode('ascii','ignore').decode()).strip()
D=collections.defaultdict(list)
for k,(l,t,n,m,tx,i) in A.items(): D[l,nm(n)].append((t,n[:60],i))
for (l,k),v in sorted(D.items(),key=lambda z:(z[0][1],z[0][0])):
    if len({x[0] for x in v})>1: print(l,k[:50],'|',sorted({x[0] for x in v}))
L=json.load(open('ledger.json'));E=collections.defaultdict(list)
kn=lambda n:re.sub(r'^(stm|neu)_|_x$|_n$','',n)
for y in L.values():
    if '2026-12-10'<=y['t']<'2027-02-01': E[N[y['b']],kn(y['n'])].append(y['t'])
print('--- Ledger-Namen');[print(k,sorted(set(v))) for k,v in sorted(E.items(),key=lambda z:(z[0][1],z[0][0])) if len(set(v))>1]
