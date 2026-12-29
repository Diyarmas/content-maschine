# mixstopp_plan.py <nr…> : „Stopp, wenn die Figur passt!“ (29.12., eigenes Stopp-Format): Kopf, Bauch, Fuesse wechseln einzeln, nur dreimal passt alles. Plan + Ton
import sys,json,numpy as np
from klang import Spur
SETS={'1':['eule_1','dino_0','monster_0','robo_2','kaktus_3','pilz_2','monster_9','kater_0'],'2':['robo_0','kater_6','eule_5','dino_8','kaktus_0','pilz_0','schnecke_1','tasse_3']}
D=15.6;TR=[(3.5,.40),(8.1,.34),(12.7,.28)]
def plan(v):
    rg=np.random.default_rng(100+int(v));n=len(SETS[v]);ZF=[int(x) for x in rg.permutation(n)[:3]]
    for versuch in range(20000):
        R=[];ok=True
        for r in range(3):
            L=[(0.0,int(rg.integers(n)))];t0=0
            for k,(T,w) in enumerate(TR+[(D+1,0)]):
                an=T-[0,.22,.5][(r+k)%3] if k<3 else D+.5
                b=[.50,.45,.41][r]*[1,.88,.78,.8][k];m=max(2,round((an-t0)/b))
                for i in range(1,m):
                    z=[x for x in range(n) if x!=L[-1][1] and not(i==m-1 and k<3 and x==ZF[k])];L.append((round(t0+(an-t0)*i/m+float(rg.uniform(-.05,.05)),3),int(rg.choice(z))))
                if k<3:
                    if L[-1][1]==ZF[k]: ok=False;break
                    L.append((round(an,3),ZF[k]));t0=T+w+[0,.12,.2][(2*r+k)%3]
                    z=[x for x in range(n) if x!=ZF[k]];L.append((round(t0,3),int(rg.choice(z))))
            if not ok:break
            R.append(L)
        if not ok: continue
        def st(t): return [[f for a,f in L if a<=t][-1] for L in R]
        G=[];zwei=0;N=int(D*60)
        for i in range(N):
            s=st(i/60)
            if len(set(s))==1:G.append(i/60)
            elif len(set(s))==2:zwei+=1
        if all(any(T-.03<=g<=T+w+.03 for T,w in TR) for g in G) and .38<zwei/N<.62 and all(any(abs(g-T)<.05 for g in G) for T,_ in TR): return dict(f=SETS[v],r=R,z=ZF,tr=TR,n=int(D*30)),zwei/N
    raise SystemExit('kein Plan')
for v in sys.argv[1:]:
    J,q=plan(v);json.dump(J,open(f'/home/claude/hq/w/mixstopp_{v}.json','w'));s=Spur(D,13);s.bett(.8,.42)
    for r,L in enumerate(J['r']):
        for t,_ in L[1:]:
            if t<D-.1: s.klick(t,[1180,880,620][r],.17)
    for T,w in TR: s.pop(T,760,.2);s.ding(T+w+.06,1175,.10)
    s.aus(f'/home/claude/hq/w/mixstopp_{v}_1.wav');print(v,[J['f'][z] for z in J['z']],'zwei gleich',round(q,2))
