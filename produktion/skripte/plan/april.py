# april.py : fertige Clips auf freie April-Plaetze verteilen (je Sprache, alle Abstandsregeln), schreibt /tmp/april.json
import json,datetime as D,itertools
from collections import defaultdict
L=json.load(open('ledger.json'));B=dict(de='7925556',en='8100147',es='8382915',pt='8441257',fr='8586907')
R=dict(M=('07:00','02:00','03:00','08:00','07:30'),N=('12:00','07:00','12:00','13:00','12:00'),A=('17:00','19:00','17:00','17:30','17:00'),E=('21:00','13:00','21:00','21:00','21:00'))
F=lambda s:D.datetime.fromisoformat(s[:16])
P={l:[F(v['t']) for v in L.values() if v['b']==b and not v.get('draft')] for l,b in B.items()}
N={l:defaultdict(set) for l in B}
for v in L.values():
    if v.get('draft'):continue
    for l,b in B.items():
        if v['b']==b:N[l][v['t'][:10]].add((str(v['n']),str(v.get('txt',''))[:60]))
def fam(n,x=''):
    s=(n+' '+x).lower()
    if n.startswith('wandel') or n.startswith('lebt3') or 'eränd' in s or 'changing' in s: return 'wl'
    if n.startswith('pick3w') or any(k in s for k in('wähle einen','pick one','elige uno','escolhe um','choisis-en','aber wo ist dein','but where is your','dónde está','onde está o t','où est le t')): return 'pick'
    return n.split('_')[0]
MIN=dict(wl=2,pick=3,bahn=10,balken=9,pruef4=5)
C=['lebt3_eule6','wandel5_monsterr','pick3w_x10','lebt3_pilz4','wandel5_mallr','lebt3_kaefer6','wandel5_raketer','pick3w_x11','pick3w_x12','bahn_4','bahn_5','balken_4','pruef4_au','pick3w_x13','pick3w_x14']
W=lambda n:''.join(c for c in n.split('_')[-1] if c.isalpha()).rstrip('kr') if fam(n)=='wl' else None
def ok(l,c,t):
    if min(abs((t-x).total_seconds()) for x in P[l])<150*60: return False
    f=fam(c);m=MIN.get(f,5)
    for k in range(-10,11):
        d=(t.date()+D.timedelta(k)).isoformat()
        for n,x in N[l][d]:
            if abs(k)<m and fam(n,x)==f: return False
            if c.startswith('pruef4') and k==0 and n.startswith('runde'): return False
            if W(c) and len(W(c))>3 and abs(k)<6 and W(c)[:5] in n: return False
    return True
S=[]
for d in range(1,31):
    for r in 'MNE': S.append((D.date(2027,4,d),r))
O=[]
for c in C:
    best=None
    for d,r in S:
        ls=[l for i,l in enumerate(B) if len([x for x in P[l] if x.date()==d])<4 and ok(l,c,D.datetime.combine(d,D.time.fromisoformat(R[r][i])))]
        if ls and (best is None or len(ls)>len(best[2])): best=(d,r,ls)
        if len(ls)==5: break
    if not best: print('kein Platz',c);continue
    rest=[l for l in B];d,r,ls=best;Z={}
    for l in ls: Z[l]=D.datetime.combine(d,D.time.fromisoformat(R[r][list(B).index(l)]))
    for l in [x for x in B if x not in ls]:
        for d2,r2 in S:
            t=D.datetime.combine(d2,D.time.fromisoformat(R[r2][list(B).index(l)]))
            if len([x for x in P[l] if x.date()==d2])<4 and ok(l,c,t): Z[l]=t;break
    for l,t in Z.items(): P[l].append(t);N[l][t.date().isoformat()].add((c,''))
    O.append((c,{l:t.isoformat()[:16] for l,t in Z.items()}));print(c,{l:t.isoformat()[5:16] for l,t in Z.items()})
json.dump(O,open('/tmp/april.json','w'))
for l in B: print(l,'frei',[f'{d:02d}:{4-len([x for x in P[l] if x.date()==D.date(2027,4,d)])}' for d in range(1,31) if len([x for x in P[l] if x.date()==D.date(2027,4,d)])<4])
