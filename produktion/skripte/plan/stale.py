# stale.py: Clips, deren gespeicherter Kalendertext nicht zum Clip passt (alter Stand vor einem Austausch)
import json,glob,re,sys
from post import info,LB
P={}
for f in glob.glob('/tmp/claude-tool-results/*/*.txt'):
    try: d=json.load(open(f))['data']
    except Exception: continue
    for x in d if isinstance(d,list) else []:
        if isinstance(x,dict) and 'publicationDate' in x and 'uuid' in x:
            u=str(x['uuid'])
            if u not in P or P[u]['id']<x['id']: P[u]=x
L=json.load(open('ledger.json'));R={v:k for k,v in LB.items()}
for u,e in sorted(L.items(),key=lambda q:q[1]['t']):
    if str(e['b'])!='7925556' or not e['n'] or u not in P: continue
    c=e['n'].replace('stm_','')
    try: i=info(c,'de',e['t'])
    except BaseException as z: i=None
    x=P[u]
    w=lambda s:set(re.findall(r'\w{5,}',s.lower()))-{'knobelzeit'}
    if i:
        a,b=w(i['text']),w(x['text']);s=len(a&b)/max(1,min(len(a),len(b)))
        if s<.35: print(e['t'],c,'id cache',x['id'],'ledger',e['id'],'%.2f'%s,'|',x['text'][:60].replace('\n',' '),'||',i['text'][:60].replace('\n',' '))
    elif '-v' in sys.argv: print('KEIN LOKALTEXT',e['t'],c,'|',x['text'][:70].replace('\n',' '))
