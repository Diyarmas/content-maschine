import json,random
W='/home/claude/hq/w/'
# Genau ein Loeffel passt: Zielrhythmus (s), 6 Schlaege in 8 s; alle anderen weichen klar ab
T=[.70,1.45,1.75,3.05,4.60,4.90,6.35];ANS=7
r=random.Random(12);out=[]
def dist(a,b):  # wie viele Toene haben KEIN Gegenstueck +-0,20 s (beide Richtungen)
    m=lambda p,q:sum(min(abs(x-y) for y in q)>.2 for x in p);return m(a,b),m(b,a)
for k in range(12):
    if k==ANS-1: out.append(T);continue
    while 1:
        n=r.choice([4,5,5,6]);c=sorted(round(r.uniform(.4,7.4),2) for _ in range(n))
        if min(b-a for a,b in zip(c,c[1:]))<.28: continue
        d=dist(T,c)
        if d[0]>=5 and d[1]>=n-2 and all(sum(min(abs(x-y) for y in o)>.12 for x in c)>=3 for o in out): out.append(c);break
json.dump({'t':[[round(round(x*30)/30,4) for x in c] for c in out],'ans':ANS},open(W+'nb2.json','w'))
for i,c in enumerate(out): print(i+1,c,dist(T,c))
