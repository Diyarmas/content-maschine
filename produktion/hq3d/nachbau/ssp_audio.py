# eigene Musik + Geraeusche zu ssp.html (38,7 s): tiefer Schlag je Umwandlung aus den Simulationsdaten
import sys,os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))+'/..');from lib import *
D=38.7;N=int(D*SR);X=np.arange(N)/SR
def nz(d,lo,hi):
    n=int(d*SR);f=np.fft.rfft(rg.standard_normal(n));q=np.fft.rfftfreq(n,1/SR);f[(q<lo)|(q>hi)]=0;y=np.fft.irfft(f,n);return y/np.abs(y).max()
def bass(f,d): x=tt(d);return np.tanh(2*np.sin(6.283*f*x))*np.exp(-3*x)*np.minimum(1,x*200)
for v,TC,TE in ((1,17.4,27.6),(2,18.4,28.2),(3,26.8,36.4)):
    fx=np.zeros(N);SL=TC+.12
    def add(x,t,g=1.):
        i=int(t*SR);x=x[:max(0,N-i)];fx[i:i+len(x)]+=x*g
    b=np.fromfile(f'/home/claude/hq/w/ssp_{v}.bin',np.uint8).reshape(-1,736)[:,630:735].astype(int);dz=(b[1:]!=b[:-1])
    art=[bell(0+520,.09),nz(.05,1500,7000)*np.exp(-60*tt(.05)),bell(2400,.06)]
    last=-1
    for f in np.where(dz.any(1))[0]:
        s=f/60
        if s<SL: t=2.92+s/SL*22.63
        elif s<SL+.42: continue
        elif s<TE: t=29.15+(s-SL-.42)/(TE-SL-.42)*5.6
        else: continue
        n=dz[f].sum();k=b[f+1][np.where(dz[f])[0][0]]
        if t-last<.045: continue
        last=t;add(thud(52+6*k,.2),t,min(.75,.36+.08*n));add(art[k],t,(.05,.16,.06)[k]*min(2,.7+.3*n))
    # Musik: 104 bpm, leise treibend
    B=60/104;AK=[(110,(220,262,330)),(87,(220,262,349)),(131,(196,262,330)),(98,(196,247,294))]
    def spur(a,e,g):
        k=0;t=a
        while t<e-.1:
            f,q=AK[(k//4)%4];add(bass(f/2,.4),t,.3*g);add(bass(f/2,.2),t+B*.75,.2*g)
            if k%2: add(nz(.1,1500,9000)*np.exp(-35*tt(.1)),t,.13*g)
            for j in range(4): add(nz(.03,7000,15000)*np.exp(-90*tt(.03)),t+j*B/4,.035*g);add(pluck(q[(k*4+j*[1,2][k%2])%3]*(2 if j%2 else 1),.25),t+j*B/4,.075*g)
            k+=1;t=a+k*B
    spur(2.95,25.5,1.);spur(29.2,35.05,1.35);spur(35.2,38.2,1.1)
    # Zeitlupe
    for t0,d in ((0.0,2.2),(25.6,3.55)):
        add(thud(38,1.0),t0+.12 if t0<1 else 26.5,1.5);y=tt(d);add((np.sin(6.283*82*y)+.6*np.sin(6.283*123*y)+.4*np.sin(6.283*164.8*y))*np.minimum(1,y*4)*np.minimum(1,(d-y)*5),t0,.13)
        for q in np.arange(.5,d-.2,.86): add(thud(48,.16),t0+q,.7);add(thud(46,.16),t0+q+.2,.5) # Herzschlag
        add(bell(1175,1.2),t0+.35,.07)
    y=tt(.72);add(np.sin(6.283*np.cumsum(300+1500*(y/.72))/SR)*(.5+.5*np.sign(np.sin(6.283*26*y)))*np.minimum(1,(.72-y)*20),2.2,.09);add(nz(.72,800,6000)*(y/.72),2.2,.16);add(thud(60,.35),2.94,1.1)
    y=tt(.5);add(nz(.5,500,7000)*(y/.5)**2,28.6,.25);add(thud(44,.7),29.12,1.5)
    add(thud(42,.9),34.85,1.5);add(nz(.5,1500,9000)*np.exp(-7*tt(.5)),35.15,.26);add(thud(56,.4),35.15,1.2)
    for i,f in enumerate((523,659,784,1047,1319)): add(bell(f,1.4),35.2+i*.07,.2)
    fx*=np.clip((38.65-X)*2.4,0,1)
    for l in ('de','en','es','pt','fr'): finish(f'ssp_{v}_{l}',np.zeros(N),fx.copy(),D)
