# fuenf_plan.py: Zeiten fuer den fuenften Post (Januar) je Sprache suchen; Regeln wie platz.py, aber Januar-Test etwas enger
import json,sys,re,datetime as D
from collections import defaultdict
sys.argv=['x','2027-01-04','2027-01-04']
src=open('platz.py').read().split('S=[];d=V0')[0];exec(src)
MIN.update(kinder=8,zahn=5,bahn=10,runde=5,blase=9)
KAND=dict(de=['17:00','19:00','12:00','14:00','10:30','21:30','22:30','15:00','07:00','23:00','14:30','23:30'],en=['22:00','16:00','10:00','04:30','19:00','13:00','23:00'],es=['17:00','23:00','14:30','12:00','05:30','23:30','11:00','15:00'],pt=['15:15','19:30','10:30','23:00','23:30','13:00','17:30'],fr=['21:30','19:00','12:00','10:30','17:00','14:30','22:30','23:00'])
PLAN=dict(l.split()[:2] for l in open('fuenf_wunsch.txt') if l.strip())
pick=lambda x:re.search('wähle (dein|deinen|deine) |elige tu |pick your|choose your|escolhe |choisis ton|choisis ta',x.lower())
for d,c in PLAN.items():
    Z={};G=[]
    for l in B:
        # eigenen alten Platz des Clips ignorieren
        al=[(k,v) for k,v in L.items() if v['b']==B[l] and v['n']==c and not v.get('draft')]
        for k,v in al:
            if F(v['t']) in P[l] : P[l].remove(F(v['t']));N[l][v['t'][:10]]={x for x in N[l][v['t'][:10]] if x[0]!=c}
        best=None
        for i,h in enumerate(KAND[l]):
            t=F(d+'T'+h)
            if ok(l,c,t):
                m=min(abs((t-x).total_seconds()) for x in P[l])/60
                s=min(m,170)-i*4
                if best is None or s>best[0]: best=(s,t,int(m))
        if best: Z[l]=best[1].isoformat()[11:16]+f'({best[2]})';P[l].append(best[1]);N[l][d].add((c,''))
        else:
            # Grund
            n=[x[0][:22] for k in range(-5,6) for x in N[l][(D.date.fromisoformat(d)+D.timedelta(k)).isoformat()] if fam(x[0],x[1])==fam(c)]
            Z[l]='--'+str(n)
        if al: G.append(l+al[0][1]['t'][5:16])
        elif not al: G.append(l+'neu')
    print(d,c,Z,'| alt:',' '.join(G))
