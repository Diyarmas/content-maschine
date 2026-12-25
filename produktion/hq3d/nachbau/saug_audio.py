import sys;L=sys.argv[1:] or ['x'];sys.argv=['x','none'];exec(open(__file__.replace('saug_audio','nb_audio')).read().split("if w=='1':")[0])
D=56.4;o=buf(D);x=tt(D);R=np.random.default_rng(4).standard_normal(len(x));F=np.fft.rfft(R);f=np.fft.rfftfreq(len(R),1/SR);F*=np.exp(-((f-900)/700)**2);R=np.fft.irfft(F,len(R));R/=abs(R).max()
sau=(R*.7+.22*np.sin(6.283*220*x)+.12*np.sin(6.283*441*x))
def vac(a,b,v=.075):
    i,j=int(a*SR),int(b*SR);u=np.linspace(0,b-a,j-i);o[i:j]+=sau[i:j]*v*np.minimum(1,np.minimum(u/.2,(b-a-u)/.25))
for a,b in((8.6,11.3),(12.1,15.2),(16.6,18.2),(19,20.5),(25.6,28.6),(30,33.3),(34.5,37.2),(38,41.2),(49.2,54)): vac(a,b)
for t in(0,3.3,8,16,25,34,43,54.4): add(o,whoosh(.4,1300),max(0,t-.05),.4)
for i in range(4): add(o,pluck(440*2**(i*4/12),.25),.3+i*.2,.4)
for t in(3.8,5.6): add(o,bell(659,.7),t,.3)
def ja(t): [add(o,bell(h,.9),t+i*.08,.36) for i,h in enumerate((659,784,1047))]
def nein(t): add(o,pluck(196,.4),t,.6);add(o,pluck(147,.5),t+.16,.6)
for t in(15.3,18.4,33.4,37.4): ja(t)
for t in(11.5,22.4,28.8): nein(t)
for i in range(4): add(o,thud(90,.25),20.5+i*1.05,.9);add(o,bell(310,.2),20.5+i*1.05,.2)
add(o,thud(85,.35),41.2,1);nein(41.4);add(o,whoosh(.9,900),44,.4);add(o,bell(1047,1),45.1,.35)
for i in range(8): add(o,pluck(523*2**(i/12),.12),45.7+i*.2,.25)
for i,h in enumerate((523,659,784,1047,1319)): add(o,bell(h,1.4),54.4+i*.07,.4)
t=.05;q=0
while t<D-.3:
    add(o,pluck([131,165,196,165,147,175,220,175,123,147,196,147,131,165,196,247][q%16],.2),t,.2)
    if q%2: add(o,hat(.03),t,.09)
    q+=1;t+=.25
for l in L: out('sg_'+l,o,D)
