# Ton „1 gegen 500“ (revier.html), eigene Klaenge: Spannung steigt mit der Zeit, Fress-Plopps aus der Simulation. python3 revier_audio.py dino <seed> [l …]
import sys,json,os,subprocess;H0=os.path.dirname(os.path.abspath(__file__));sys.path[:0]=[H0,H0+'/..',H0+'/../../klang'];A=sys.argv[1:];sys.argv=['x']
from n28_audio import *;from effekte import fx as fk
v=A[0];sd=A[1];T0=.35;DD=26;TE=T0+DD;D=TE+3.6
S=json.loads(subprocess.run(['node','--input-type=module','-e',f"import {{sim}} from '{H0}/revier_sim.js';const s=sim({sd},26,false,{{vs:7.5,g:.9,e:.6,r1:3.2,v1:55,p1:80}});console.log(JSON.stringify({{e:s.EV.filter(q=>q[1]===-1).map(q=>q[0]),f:s.EV.filter(q=>q[1]>0).map(q=>q[0]),A:s.A.filter((_,i)=>i%6===0),end:s.end}}))"],capture_output=True,text=True).stdout);print('Ende',S['end'],len(S['e']))
def bau():
    f=np.zeros(int(D*SR));n=int((DD+T0)*SR);x=np.arange(n)/SR;u=np.clip(x/TE,0,1)
    for q,a in ((55,.5),(82.4,.34),(110,.26),(164.8,.12)): f[:n]+=np.sin(6.283*q*x+.6*np.sin(6.283*.21*x*(1+q/300)))*a*(.05+.16*u**1.6)   # Spannungsflaeche
    t=.0;i=0
    while t<TE-.05:
        z=t/TE;B=.5 if z<.42 else .375 if z<.75 else .25
        add(f,thud(52,.22),t,.30+.4*z);add(f,pluck([110,110,131,98][(i//8)%4]*(2 if i%4==3 else 1),.18),t+B/2,.07+.12*z)
        if z>.5: add(f,np.random.default_rng(i).standard_normal(1300)*np.exp(-np.arange(1300)/240),t+B/2,.03+.05*z)
        t+=B;i+=1
    l=-9;k=0;sc=[392,440,523,587,659,784,880,1047]
    for e in S['e']:
        e+=T0
        if e-l>.7:k=0
        if e-l<.05: continue
        add(f,pluck(sc[min(7,k)]*1.0,.09),e,.13);add(f,thud(210,.04),e,.12);l=e;k+=1
    l=-9
    for e in S['f']:
        if e-l>.12: add(f,thud(120,.05),e+T0,.10);l=e
    for j in range(5): add(f,bell(1175 if j<4 else 1568,.18),TE-5+j,.20)
    rs=fk('riser1.6');add(f,rs,TE-1.6,.28);add(f,fk('bass'),TE,.6);add(f,thud(50,.6),TE,1.)
    for j,q in enumerate((523,659,784,1047,1319)): add(f,bell(q,1.2),TE+.12+j*.07,.28)
    add(f,fk('woosh'),T0+8.2-.35+.1,.22);add(f,fk('woosh'),14.4,.22)
    return f
if __name__=='__main__':
    f=bau()
    for l in A[2:] or 'de en es pt fr'.split(): vo=np.zeros(int(D*SR));e=[add(vo,st(l,f'rv_{v}_h'),.12),add(vo,st(l,f'rv_{v}_m'),8.6),add(vo,st(l,f'rv_{v}_w'),TE+.35)];print(l,[round(q,2) for q in e]);finish(f'rv_{v}_{l}',vo,f.copy(),D)
