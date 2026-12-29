# Schaltplan (450 Bilder, Schleife) + Ton fuer lampen: jede Lampe ausser der festen geht staendig aus (laengste Leuchtdauer 1,2 s), Klicken + kurzer Ton, kein Sprecher
import sys,os,json;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))+'/..');from lib import *
import random
def nz(d,lo,hi):
    n=int(d*SR);f=np.fft.rfft(rg.standard_normal(n));q=np.fft.rfftfreq(n,1/SR);f[(q<lo)|(q>hi)]=0;y=np.fft.irfft(f,n);return y/np.abs(y).max()
for v,fx in ((1,(5,6)),(2,(2,3)),(3,(6,8)),(4,(4,5)),(5,(1,3)),(6,(5,2)),(7,(2,7)),(8,(3,5)),(9,(1,6)),(10,(6,4))):
    R=random.Random(80+v);M=[];fest=fx[1]*8+fx[0]
    for k in range(80):
        if k==fest: M.append([1]*450);continue
        s=[];
        while sum(a for _,a in s)<450:
            s.append((1,round(30*min(1.2,max(.2,R.lognormvariate(-.62,.5))))));s.append((0,round(30*min(.8,max(.1,R.lognormvariate(-1.35,.5))))))
        d=sum(a for _,a in s)-450 # kuerzen, damit die Schleife aufgeht
        while d>0:
            i=R.randrange(len(s))
            if s[i][1]>4: s[i]=(s[i][0],s[i][1]-1);d-=1
        z=[w for w,a in s for _ in range(a)];o=R.randrange(450);M.append(z[o:]+z[:o])
    fr=[''.join(str(M[k][f]) for k in range(80)) for f in range(450)]
    an=[sum(m) for m in M];lg=[max(len(q) for q in ''.join(map(str,m+m)).split('0')) for k,m in enumerate(M) if k!=fest]
    print(v,'ABCDEFGH'[fx[0]]+str(fx[1]+1),'laengste andere Leuchtdauer %.2f s'%(max(lg)/30),'im Schnitt an',sum(map(sum,M))/450)
    json.dump(fr,open(f'/home/claude/hq/w/lampen_{v}.json','w'))
    DU=15. if v==1 else 18.6;CD=11.;y=np.zeros(int(DU*SR));X=np.arange(len(y))/SR
    def add(x,t,a):
        i=int(t*SR);x=x[:len(y)-i];y[i:i+len(x)]+=x*a
    K=[nz(.018,1500+300*j,9000)*np.exp(-170*tt(.018)) for j in range(6)]
    for f in range(450 if v==1 else int(30*(CD+2.1))):
        n=sum(a!=b for a,b in zip(fr[f],fr[f-1]))
        for q in range(min(2,n//3+(n>0))): add(K[R.randrange(6)],f/30+R.random()*.028,.10+.16*R.random())
    y+=.05*(np.sin(6.283*100*X)+.5*np.sin(6.283*200*X)+.3*np.sin(6.283*300*X)) # Trafo-Summen, ganzzahlig auf 15 s
    for t in (0.03,7.53): add(bell(1318,.7),t,.3);add(bell(1976,.6),t+.05,.18)
    if v>1:
        for i in range(3): add(pluck((440,554,659)[i],.25),CD+i*.7,.5)
        add(whoosh(.7,700),CD+2.0,.5);add(thud(60,.4),CD+2.1,.8)
        for i,q in enumerate((523,659,784,1047)): add(bell(q,1.2),CD+2.1+i*.06,.3)
    for l in ('de','en','es','pt','fr'): finish(f'lampen_{v}_{l}',np.zeros(len(y)),y.copy(),DU)
