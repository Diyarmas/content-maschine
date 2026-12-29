# Ton zu springerl.html (lange Springer-Fassung, 17 s, mit Aufloesung): python3 springerl_audio.py 2 12 … ; nur Stimmen aus stimmen_bib
import sys;A=sys.argv[:];sys.argv=[A[0],'__leer__'];import os,json;HN=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,HN)
exec(open(HN+'/pick_audio.py').read().split("ME={k:0 for k in K}")[0])
_g=open(HN+'/goldjagd_audio.py').read();exec(_g[_g.index('def st(l,n)'):_g.index('def zwei(x)')])
LO=dict(de='die_losung',en='the_answer',es='la_solucion',pt='a_solucao',fr='la_solution');D=17.;CD=8.1;RV=10.3
def tw(x):return x
for l in 'de en es pt fr'.split():
    setlang(l);h=st(l,'serie/v32_0');c=cnt3();s=lev(trim(load(LO[l])));print(l,round(len(h)/SR,2),round(len(s)/SR,2))
    for v in map(int,A[1:]):
        J=json.load(open(f'/home/claude/hq/w/springer_{v}.json'));N=int(D*SR);vo=np.zeros(N);fx=np.zeros(N)
        def add(b,x,t,g=1.):
            i=int(t*SR);x=x[:max(0,len(b)-i)];b[i:i+len(x)]+=x*g
        add(vo,h,.12);[add(vo,x,CD+i*.72) for i,x in enumerate(c)];add(vo,s,RV+.05)
        R0=[146.8,164.8,130.8,155.6,138.6,174.6,123.5][(v-1)%7];B=.5
        for i in range(34):
            k=R0*[1,1.189,.8909,.75][(i//4)%4];add(fx,pluck(k,.6),i*B,.3);add(fx,pluck(k*[2,3,2.378,3][i%4],.3),i*B+B/2,.12);add(fx,thud(62,.16),i*B,.32)
        for n,z in enumerate(J['z']):
            for k in range(-1,18):
                t=(k*30+z['o']+13)/30
                if t<.02 or t>RV+.2: continue
                x=np.arange(int(.035*SR))/SR;add(fx,np.sin(6.283*(700+37*(z['o']%9))*x)*np.exp(-120*x),t,.06)
        for t in (.43,3.43,4.43,5.43): add(fx,thud(90,.12),RV+.4+t,.5)
        add(fx,thud(48,.5),RV+1.83,.8);add(fx,pluck(98,.7),RV+1.85,.5);add(fx,pluck(92.5,.7),RV+2.0,.5)
        for i in range(3): add(fx,pluck((440,554,659)[i],.25),CD+i*.72,.3)
        add(fx,whoosh(.8,700),RV-.1,.35);add(fx,thud(60,.4),RV,.6)
        for i,q in enumerate((523,659,784,1047)): add(fx,bell(q,1.2),RV+i*.06,.2)
        finish(f'springerl_{v}_{l}',vo,fx,D)
