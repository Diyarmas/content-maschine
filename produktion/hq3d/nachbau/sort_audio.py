import sys;A=sys.argv[1:] or ['x'];sys.argv=['x','none'];exec(open(__file__.replace('sort_audio','nb_audio')).read().split("if w=='1':")[0])
import subprocess as sp,json as J;R=J.loads(sp.run(['node',__file__.replace('sort_audio.py','sort_lauf.js'),'zahl',A[0]],capture_output=True,text=True).stdout)
T0,TM=1.2,30;D=T0+TM+2.6;rate=max(R['q'],R['m'])/TM;o=buf(D);r=np.random.default_rng(2)
S=[0,3,5,7,10,12,15,17,19,22,24]
k=0;t=T0
while t<T0+TM-.05:
    u=(t-T0)/TM;st=.125
    add(o,pluck(220*2**(S[int(u*6)+[0,2,1,3,2,4,1,3][k%8]]/12),.16),t,.16)          # steigende Folge = Fortschritt
    if k%4==0: add(o,thud(56,.2),t,.45);add(o,pluck([110,110,87.3,98][(k//16)%4],.45),t,.3)
    if k%2: add(o,hat(.03),t,.16)
    add(o,pluck(900+1500*r.random(),.02),t+.05,.05);k+=1;t+=st
for n in R['lev'][:-1]: add(o,bell(660,.35),T0+n/rate,.16);add(o,whoosh(.3,1500),T0+n/rate-.1,.18)
add(o,whoosh(.6,1200),.5,.4)
for n in (R['q'],R['m']): add(o,bell(1047,.8),T0+n/rate,.3)
for i,f in enumerate((523,659,784,1047,1319)): add(o,bell(f,1.3),T0+TM+.35+i*.07,.3)
add(o,thud(70,.4),T0+TM+.35,.7);out('sort' if A[0]=='x' else 'sort_'+A[0],o,D)
