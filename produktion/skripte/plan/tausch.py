# tausch.py <clip> <datum> <reihe M|N|A|E> : bereits geplanten Clip X suchen, der mit clip den Platz tauschen kann (alle 5 Sprachen, Abstaende beidseitig ok)
import sys,re
c,d0,r0=sys.argv[1:4];src=open('platz.py').read().split('S=[];d=V0')[0].replace('sys.argv[1:3]',"['2027-04-01','2027-12-31']").replace('sys.argv[3:]','[]')
exec(src);MIN['pick']=2
T=lambda d,r,i:D.datetime.combine(D.date.fromisoformat(d),D.time.fromisoformat(R[r][i]))
L=json.load(open('ledger.json'));LB=dict(zip(('7925556','8100147','8382915','8441257','8586907'),('de','en','es','pt','fr')))
at={}
for u,v in L.items():
    if v.get('draft'): continue
    at[(LB[v['b']],v['t'][:16])]=v['n']
def weg(n,d):
    s=[]
    for l in B:
        for x in list(N[l][d]):
            if x[0]==n: N[l][d].discard(x);s.append((l,d,x))
    return s
def zur(s):
    for l,d,x in s: N[l][d].add(x)
res=[]
for dd in range(int(sys.argv[4]) if len(sys.argv)>4 else 250):
    d=(D.date.fromisoformat('2027-04-04')+D.timedelta(dd)).isoformat()
    for r in 'MNAE':
        ns={at.get((l,T(d,r,i).isoformat()[:16])) for i,l in enumerate(B)}
        if len(ns)!=1 or None in ns: continue
        n=ns.pop()
        if n==c or '_' not in n or ' ' in n: continue
        a=weg(c,d0);b=weg(n,d);sp={l:P[l] for l in B};ts=[T(d0,r0,i) for i in range(5)]+[T(d,r,i) for i in range(5)]
        for l in B: P[l]=[x for x in P[l] if x not in ts]
        good=all(ok(l,n,T(d0,r0,i)) for i,l in enumerate(B))
        if good:
            for i,l in enumerate(B): N[l][d0].add((n,''))
            good=all(ok(l,c,T(d,r,i)) for i,l in enumerate(B))
            for l in B: N[l][d0].discard((n,''))
        for l in B: P[l]=sp[l]
        zur(a);zur(b)
        if good: res.append((d,r,n))
print(c,len(res),res[:14])
