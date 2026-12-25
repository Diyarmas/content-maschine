# Lokales Belegungsbuch: liest Metricool-Ergebnisdateien ein (spart grosse Abfragen). python3 ledger.py <dateien…>
import json,sys,os
P='ledger.json';L=json.load(open(P)) if os.path.exists(P) else {}
for f in sys.argv[1:]:
    for x in json.load(open(f))['data']:
        b=x['media'][0].split('/')[-1].split('-file')[0] if x['media'] else '?'
        L[x['uuid']]=dict(b=b,t=x['publicationDate']['dateTime'][:16],id=x['id'],n=(x.get('youtubeData') or {}).get('title') or (x.get('tiktokData') or {}).get('title') or x['text'][:50],net=''.join(p['network'][0] for p in x['providers']),draft=x['draft'],txt=x['text'][:80])
json.dump(L,open(P,'w'),ensure_ascii=False,indent=0);print(len(L))
