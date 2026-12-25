# Format-Index ueber Plattformen+Sprachen: Views / Median (Sprache x Plattform x 10-Tage-Fenster)
import json,re,datetime as D,statistics as S,collections
import fmt
P=lambda s:D.datetime.strptime(s,'%Y%m%d%H%M%S');f=lambda x:float(x) if x not in(None,'') else 0.
V=[]
for l in ['de','en','es','pt','fr']:
    for pl,i,j in(('IG',1,2),('TT',1,3),('FB',1,2),('YT',1,2)):
        try: R=json.load(open(f'{pl}_{l}.json'))['rows']
        except Exception: continue
        for r in R:
            t=P(r[0]);v=f(r[j])
            if t>=D.datetime(2026,11,28) and t<D.datetime(2026,12,24,20) and v>0: V.append(dict(l=l,p=pl,t=t,v=v,x=r[i],f=next((n for n,q in fmt.F if re.search(q,r[i],0 if n=='Split Brain' else re.I)),'Geschichte/Klassiker')))
B=collections.defaultdict(list);w=lambda t:(t-D.datetime(2026,11,28)).days//9
for o in V: B[(o['l'],o['p'],w(o['t']))].append(o['v'])
for o in V: o['i']=o['v']/S.median(B[(o['l'],o['p'],w(o['t']))])
if __name__=='__main__':
    G=collections.defaultdict(list)
    for o in V: G[o['f']].append(o)
    for m,n in sorted(((S.median(o['i'] for o in L),n) for n,L in G.items()),reverse=True):
        L=G[n];Z=collections.defaultdict(list);[Z[(o['l'],o['p'])].append(o['i']) for o in L];c=[S.median(q) for q in Z.values()]
        print(f"{n:22s} n{len(L):3d} Index {m:4.2f} | Zellen gut {sum(q>1.25 for q in c)} schlecht {sum(q<.75 for q in c)} von {len(c)} | Hits(>5x) {sum(o['i']>5 for o in L)} | "+' '.join(f"{p}{S.median([o['i'] for o in L if o['p']==p] or [0]):.1f}" for p in('IG','TT','FB','YT')))
