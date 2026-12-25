import sys;L=sys.argv[1:] or ['x'];sys.argv=['x','none'];exec(open(__file__.replace('kaffee_audio','nb_audio')).read().split("if w=='1':")[0])
D=21.5;o=buf(D);x=np.arange(len(o))/SR;Z=[102/30,8,12,15.3,18.2];RS=[0,132/30,268/30,386/30,482/30]
R=np.random.default_rng(7).standard_normal(len(x));F=np.fft.rfft(R);f=np.fft.rfftfreq(len(R),1/SR)
br=np.fft.irfft(F*np.exp(-((f-420)/330)**2),len(R));br/=abs(br).max();zi=np.fft.irfft(F*np.exp(-((f-5200)/2200)**2),len(R));zi/=abs(zi).max()
e=np.full(len(x),.03)
for a,b in zip(RS,Z): m=(x>=a)&(x<b);e[m]=.03+.16*((x[m]-a)/(b-a))**2.2
VA=L[0];o+=(br if VA in('x','saft') else br*.35)*e*(1+.5*np.sin(6.283*9*x)*np.sin(6.283*3.1*x));m=x>19.2;o[m]+=(zi*np.minimum(1,np.maximum(0,(x-19.2))/.5)*np.exp(-np.maximum(0,x-19.7)/2.2)*.16)[m]
for a,b in zip(RS,Z):
    n=int((b-a)/.05);t=a+.1;                                       # Ticken wird schneller
    while t<b-.03: u=(t-a)/(b-a);add(o,pluck(500+700*u,.05),t,.18+.2*u);t+=max(.075,.42*(1-u)**.8)
for i,z in enumerate(Z):
    add(o,bell(1568,.5),z,.5);add(o,bell(2093,.5),z,.3)
    if i<4: add(o,whoosh(.35,900),z+.4,.35);add(o,thud(110,.15),RS[i+1]+.2,.4)
add(o,thud(55,.6),19.45 if VA!='ballon' else 19.15,.9 if VA!='ballon' else 1.6);VA=='ballon' and add(o,np.random.default_rng(1).standard_normal(int(.18*SR))*np.exp(-np.linspace(0,9,int(.18*SR))),19.15,.8);add(o,pluck(196,.5),19.45,.5);add(o,pluck(147,.6),19.65,.5);add(o,whoosh(.9,2600),18.6,.4)
for t in(19.7,20.1): add(o,bell(659,.8),t,.3)
t=19.9
while t<D-.3: add(o,pluck([196,247,294,247][int(round((t-19.9)/.25))%4],.2),t,.22);t+=.25
for l in L: out('kf_'+l,o,D)
