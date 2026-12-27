# zahn_plan.py : Zahnradketten fuer zahn.html (27.12. abends; Zahnraeder = 20 % Trefferquote). Verbindung zum naechsten Rad: z Eingriff, r offener Riemen, x gekreuzter Riemen -> /home/claude/hq/w/zahn_<v>.json
import numpy as np,json,math,sys
W='/home/claude/hq/w/'
V={ # v: Zaehne, Verbindungen, Seil links?, Startrichtung (1 = im Uhrzeigersinn), Modul, Figur, Farbe
'1':([16,10,14,12,16],'zzzz',1,1,20,'kater0','gold'),'2':([12,16,10,14,10,16],'zzzzz',0,1,19,'robo2','stahl'),'3':([18,12,16,14],'zrz',0,-1,20,'eule1','kupfer'),
'4':([14,10,16,12,10,14,16],'zzzzzz',1,-1,18,'monster3','rosa'),'5':([16,12,14,18],'zxz',1,1,20,'dino0','gruen'),'6':([12,14,10,16,12,14],'zzrzz',1,1,18,'kater6','blau'),
'7':([14,12,10,16,10,14,12,16],'zzzzzzz',0,-1,17,'robo5','gold'),'8':([16,10,16,12,14],'zxzz',0,-1,19,'monster6','stahl'),'9':([14,12,16,10,14,16],'zrzxz',1,-1,17,'schnecke3','kupfer'),
'10':([10,16,12,14,10,16],'zzzzz',1,-1,19,'dino4','rosa'),'11':([16,14,12,16],'xzz',0,1,20,'eule5','gruen'),'12':([12,10,14,12,16,10,14],'zzzrzz',0,1,17,'kater4','blau'),
'13':([14,16,10,12,14],'zzrz',1,1,19,'monster1','kupfer'),'14':([16,12,10,14,12,16],'zxzzz',0,-1,18,'schnecke5','blau'),'15':([10,14,16,12],'zzx',1,-1,20,'robo3','rosa'),'16':([12,16,10,14,12,10,16],'zzrzzz',0,-1,17,'eule2','gold'),
'17':([16,12,16,10,14],'rzzz',0,1,19,'dino7','stahl'),'18':([14,10,12,16,12,14],'zzzzx',1,-1,18,'kater1','gruen'),'19':([12,18,12,14],'zzz',1,1,20,'pilz1','kupfer'),'20':([10,14,12,16,10,12,14,16],'zzzzzxz',0,1,16,'kaktus2','gold')}
def plan(N,L,left,M,seed,tries):
    r=np.random.default_rng(seed);best=None;A=M*.92;R=[M*n/2+A for n in N];n=len(N)
    for q in range(tries):
        P=[(60+R[0]+r.uniform(0,980-2*R[0]),470+R[0]+r.uniform(0,420))];ok=1
        for i in range(1,n):
            for t in range(24):
                a=r.uniform(-1.3,4.4);z=L[i-1]=='z';d=M*(N[i-1]+N[i])/2 if z else R[i-1]+R[i]+r.uniform(34,130);p=(P[-1][0]+d*math.cos(a),P[-1][1]+d*math.sin(a))
                if p[0]-R[i]<48 or p[0]+R[i]>1032 or p[1]-R[i]<462 or p[1]+R[i]>1330: continue
                if all(math.dist(p,o)>R[i]+x+16 for o,x in zip(P[:-1],R)): break
            else: ok=0;break
            P.append(p)
        if not ok: continue
        x,y=P[-1];e=x+(-1 if left else 1)*M*N[-1]*.25
        if y+R[-1]>1190 or not 150<e<930: continue
        if any(abs(o[0]-e)<x_+150 and o[1]+x_>y for o,x_ in zip(P[:-1],R)): continue
        # Riemen darf kein fremdes Rad schneiden
        bad=0
        for i,c in enumerate(L):
            if c!='z':
                a,b=np.array(P[i]),np.array(P[i+1])
                for j in range(n):
                    if j in(i,i+1): continue
                    u=np.clip(np.dot(np.array(P[j])-a,b-a)/np.dot(b-a,b-a),0,1)
                    if np.linalg.norm(a+u*(b-a)-P[j])<R[j]+.5*M*max(N[i],N[i+1])/2: bad=1
        if bad: continue
        xs=[p[0] for p in P];ys=[p[1] for p in P];sc=(max(xs)-min(xs))+.55*(max(ys)-min(ys))
        if best is None or sc>best[0]: best=(sc,P,e)
    return best
for v in sys.argv[1:] or V:
    N,L,left,s,M,fig,fa=V[v];assert len(L)==len(N)-1
    for M in (M,M-1,M-2):
        b=plan(N,L,left,M,int(v)*7,60000)
        if b: break
    if not b: print(v,'NICHTS');continue
    S=[s]
    for c in L: S.append(S[-1]*(1 if c=='r' else -1))
    up=(S[-1]==1) if left else (S[-1]==-1);n=len(N);SOL=9.6;g=[round(SOL+.95+i*.42,2) for i in range(n)];turn=round(g[-1]+.55,2);D=round((turn+3.6)*30)/30
    json.dump(dict(N=N,L=L,P=[[round(q,1) for q in p] for p in b[1]],e=round(b[2],1),left=left,S=S,up=up,M=M,fig=fig,fa=fa,cd=[7.2,8.0,8.8],sol=SOL,g=g,turn=turn,end=D),open(W+f'zahn_{v}.json','w'));print(v,'HOCH' if up else 'RUNTER',M,round(b[0]),D)
