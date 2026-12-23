# Zahnradkette: exakter Eingriff (Abstand = m*(N1+N2)/2), Nicht-Nachbarn beruehren sich nicht
import random,math,json
M=24;A=M*.92
def plan(Ns,left,seed):
    r=random.Random(seed)
    R=[M*n/2+A for n in Ns];P=[(26+R[0]+r.uniform(0,250),430+R[0]+r.uniform(0,250))]
    for i in range(1,len(Ns)):
        for t in range(40):
            a=r.uniform(-1.2,3.2);d=M*(Ns[i-1]+Ns[i])/2;q=(P[-1][0]+d*math.cos(a),P[-1][1]+d*math.sin(a))
            if q[0]-R[i]<24 or q[0]+R[i]>1056 or q[1]-R[i]<415 or q[1]+R[i]>1400: continue
            if all(math.dist(q,p)>R[i]+x+14 for p,x in zip(P[:-1],R)): break
        else: return None
        P.append(q)
    x,y=P[-1];e=x+(-1 if left else 1)*M*Ns[-1]*.5*.5
    if y+R[-1]>1190 or not 110<e<970: return None
    if any(abs(p[0]-e)<x_+92 and p[1]+x_>y for p,x_ in zip(P[:-1],R)): return None
    return P,e
G={}
for k,Ns,left,s1 in [('sechs',[14,10,16,10,12,14],0,1),('links',[18,10,16,14],1,-1)]:
    best=None
    for s in range(400000):
        o=plan(Ns,left,s)
        if o:
            ys=[p[1] for p in o[0]];xs=[p[0] for p in o[0]];sc=(max(xs)-min(xs))+.6*(max(ys)-min(ys))
            if best is None or sc>best[0]: best=(sc,o)
        if best and s>120000: break
    P,e=best[1];th=[0.];
    G[k]=dict(N=Ns,P=P,e=e,left=left,s=s1);print(k,[tuple(map(round,p)) for p in P],round(e))
json.dump(G,open('/home/claude/hq/w/gp.json','w'))
