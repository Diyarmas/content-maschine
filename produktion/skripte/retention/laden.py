import json,glob,subprocess,os,sys
B={'7925556':'de','8100147':'en','8382915':'es','8441257':'pt','8586907':'fr'};P={}
for p in glob.glob('/home/claude/hq/jahr/roh/*.json'):
    d=json.load(open(p));L=d if isinstance(d,list) else d.get('data',d)
    b=next((x for x in B if x in p),None)
    for x in L:
        if not isinstance(x,dict) or x.get('draft') or not x.get('media'): continue
        t=x['publicationDate']['dateTime']
        if t<'2026-12-25T17': continue
        P[x['uuid']]=dict(l=B.get(b,'?'),t=t,id=x['id'],uuid=x['uuid'],m=x['media'][0],x=x['text'][:60],pro=[q['network'] for q in x['providers']])
json.dump(P,open('posts.json','w'),ensure_ascii=False)
import collections;print(collections.Counter(v['l'] for v in P.values()),min(v['t'] for v in P.values()),max(v['t'] for v in P.values()))
