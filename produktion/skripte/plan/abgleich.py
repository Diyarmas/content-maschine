# abgleich.py [N] : vergleicht die letzten N gespeicherten getScheduledPosts-Dateien (Metricool live) mit ledger.json: fehlend im Ledger, tot im Ledger, doppelte Zeiten, falsche Zeiten
import json,glob,os,sys,collections
L=json.load(open('/home/claude/hq/jahr/ledger.json'));B={'7925556':'de','8100147':'en','8382915':'es','8441257':'pt','8586907':'fr'}
N=int(sys.argv[1]) if len(sys.argv)>1 else 5
for f in sorted(glob.glob('/tmp/claude-tool-results/*/toolu_*.txt'),key=os.path.getmtime)[-N:]:
    try: d=json.load(open(f))['data']
    except Exception: continue
    if not d or 'publicationDate' not in d[0]: continue
    import re
    b=collections.Counter(m[1] for p in d if p['media'] for m in [re.search(r'/(\d+)-file',p['media'][0])] if m).most_common(1)[0][0]
    d=[p for p in d if not p['draft']];T=[p['publicationDate']['dateTime'] for p in d];a,z=min(T)[:10],max(T)[:10]
    c=collections.Counter(t[:10] for t in T);dt=[t for t,n in collections.Counter(T).items() if n>1]
    print(B[b],a,z,len(d),'Tage!=4:',{k:v for k,v in c.items() if v!=4},'doppelt:',dt)
    lu={p['uuid'] for p in d}
    for p in d:
        g=L.get(p['uuid']);t=p['publicationDate']['dateTime'][:16]
        if not g: print('  NICHT IM LEDGER',t,p['id'],p['uuid'],(p.get('youtubeData')or p.get('tiktokData')or{}).get('title'),''.join(x['network'][0] for x in p['providers']))
        elif g['t'][:16]!=t: print('  ZEIT',t,g['t'],g['n'])
    for u,g in L.items():
        if g['b']==b and a<=g['t'][:10]<=z and u not in lu and not g.get('draft'): print('  TOT',g['t'],g['n'],u)
