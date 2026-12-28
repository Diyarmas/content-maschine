# Ton fuer memoflagge.html (kein Sprecher, eigene Musik): Zupf-Muster, Umdreh-Woosh, Ticken beim Suchen, kurze Luecke, Akkord zur Aufloesung. python3 memo_audio.py <a|b> [l …]
import sys,os;H0=os.path.dirname(os.path.abspath(__file__));sys.path[:0]=[H0,H0+'/..',H0+'/../../klang'];A=sys.argv[1:];sys.argv=['x']
from n28_audio import *;from effekte import fx as fk
v=A[0];Z=[(2.2,2.6,1.9),(2.8,3.,1.9),(3.6,3.4,2.)];DR=.62;T=0;R=[]
for m,s,a in Z: R.append((T,T+m,T+m+DR,T+m+DR+s,T+m+DR+s+a));T=R[-1][4]
D=T+2.6;f=np.zeros(int(D*SR));B=60/112/2;tr={'a':1,'b':1.1225,'c':.944,'d':1.06,'e':.89,'f':1.19,'g':.944,'h':1.1225,'i':1.06,'j':.89,'k':1.19,'l':1.}[v];ch=[(262,330,392,523),(220,262,330,440),(175,220,262,349),(196,247,294,392)];mu=[0,2,1,3,0,2,3,1]
frei=lambda t:any(r[3]-.22<=t<r[3]+1. for r in R)
i=0
while i*B<D-.35:
    t=i*B;c=[q*tr for q in ch[(i//8)%4]];su=any(r[2]<=t<r[3] for r in R)
    if not frei(t):
        add(f,pluck(c[mu[i%8]]*2,.26),t,.15)
        if i%4==0: add(f,pluck(c[0]/2,.5),t,.34);add(f,thud(58,.16),t,.34)
        if i%2: add(f,rg.standard_normal(700)*np.exp(-np.arange(700)/130),t,.05)
        if su and i%2==0: add(f,rg.standard_normal(420)*np.exp(-np.arange(420)/60),t,.16);add(f,pluck(c[3]*4,.08),t,.10)
    i+=1
for k,(t0,tm,ts,ta,te) in enumerate(R):
    add(f,fk('papier'),tm+.02,.35);add(f,fk('woosh'),tm-.03,.30);add(f,thud(70,.2),ts-.08,.45)
    add(f,fk('papier'),ta+.32,.40);add(f,fk('woosh'),ta-.02,.26)
    for j,q in enumerate((523,659,784,1047)): add(f,bell(q*tr*(1,1.0595,1.1225)[k],1.2),ta+.56+j*.045,.30)
    add(f,thud(52,.4),ta+.56,.7);add(f,fk('magie'),ta+.62,.16)
for j,q in enumerate((523,659,784,1047,1319)): add(f,bell(q*tr,1.6),T+.1+j*.09,.26)
f[-int(.3*SR):]*=np.linspace(1,0,int(.3*SR))
for l in A[1:] or ['de']: finish(f'memof_{v}_{l}',np.zeros(int(D*SR)),f.copy(),D)
print(D)
