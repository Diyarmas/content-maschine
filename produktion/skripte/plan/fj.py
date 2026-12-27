# fj.py <clip> <l> <Zeit> …: fertiges info-JSON fuer den fuenften Post (ohne Facebook, EN vor 10.01. ohne YouTube)
import sys,json;from post import info,LB
A=sys.argv[1:]
for c,l,t in zip(A[::3],A[1::3],A[2::3]):
    q=info(c,l,t);q.pop('facebookData');q['providers']=[p for p in q['providers'] if p['network']!='facebook']
    if l=='en' and t<'2027-01-10': q.pop('youtubeData');q['providers']=[p for p in q['providers'] if p['network']!='youtube']
    print(LB[l],l,t);print(json.dumps(q,ensure_ascii=False,separators=(',',':')))
