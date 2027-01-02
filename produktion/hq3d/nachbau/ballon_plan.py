# Zaubertrick „Du landest immer hier“: 42 Ballons, Regel blau -> gruen -> rot (jeweils der naechste). Sucht eine Anordnung, bei der JEDER Start beim selben roten Ballon endet,
# auch wenn zwei Ballons aehnlich weit weg sind (Toleranz TOL) und egal ob man auf einer passenden Farbe stehen bleibt oder zur naechsten derselben Farbe weitergeht.
import random,json,math,os
TOL=1.16;F='rbgyop';Z=dict(r=6,b=8,g=7,y=7,o=7,p=7)
def nah(P,C,i,f,tol=TOL):
    o=set()
    if C[i]==f:o.add(i)
    d=sorted((math.dist(P[i],P[j]),j) for j in range(len(P)) if C[j]==f and j!=i);o|={j for a,j in d if a<=d[0][0]*tol};return o
def ende(P,C,i,tol=TOL):
    S={i}
    for f in'bgr':S=set().union(*(nah(P,C,k,f,tol) for k in S))
    return S
def wert(P,C):
    R=[j for j in range(42) if C[j]=='r'];E=[ende(P,C,i) for i in range(42)];best=min((sum(len(e-{r})+(r not in e) for e in E)+(0 if 8<=r<=33 and r%6 not in(0,5) else 6),r) for r in R)
    n=sum(C[a]==C[b] for a in range(42) for b in range(a) if math.dist(P[a],P[b])<1.9);return best[0]*10+n,best[1]
if __name__=='__main__':
    for sd in range(200):
        R=random.Random(sd);P=[((c-2.5)*1.5+R.uniform(-.16,.16),(3-r)*1.62+R.uniform(-.17,.17)) for r in range(7) for c in range(6)];C=[f for f in F for _ in range(Z[f])];R.shuffle(C);w,z=wert(P,C);T=14.
        for k in range(9000):
            a,b=R.randrange(42),R.randrange(42)
            if C[a]==C[b]:continue
            C[a],C[b]=C[b],C[a];w2,z2=wert(P,C)
            if w2<=w or R.random()<math.exp((w-w2)/T):w,z=w2,z2
            else:C[a],C[b]=C[b],C[a]
            T=max(.35,T*.9992)
        ok=all(ende(P,C,i)=={z} for i in range(42));print(sd,w,ok,flush=True)
        if ok and w<=13:
            g={j for i in range(42) for b in nah(P,C,i,'b') for j in nah(P,C,b,'g')};json.dump(dict(P=[[round(x,3),round(y,3)] for x,y in P],C=''.join(C),z=z),open(os.path.dirname(os.path.abspath(__file__))+'/ballon_plan.json','w'));print('Ziel',z,'gruene Zwischenziele',len(g));
            for r in range(7):print(' '.join(C[r*6:r*6+6]))
            break
