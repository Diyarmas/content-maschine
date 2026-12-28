# eigene Musik + Geraeusche fuer fremd (16,0 s, Schleife), quetsch (29,6 s), doppelt (24,0 s, Schleife). Aufruf: n29_audio.py [name …]
import sys,os,subprocess;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))+'/..');from lib import *
ZIEL=sys.argv[1:] or ['fremd','quetsch','doppelt'];TON='/home/claude/b16/ton/'
def nz(d,lo,hi):
    n=int(d*SR);f=np.fft.rfft(rg.standard_normal(n));q=np.fft.rfftfreq(n,1/SR);f[(q<lo)|(q>hi)]=0;y=np.fft.irfft(f,n);return y/np.abs(y).max()
def bass(f,d): x=tt(d);return np.tanh(2.1*np.sin(6.283*f*x)+.45*np.sin(12.566*f*x))*np.exp(-2.2*x)*np.minimum(1,x*200)*np.minimum(1,(d-x)*60)
def feld(f,d,g=.35): x=tt(d);return (np.sin(6.283*f*x)+g*np.sin(6.283*f*2.003*x)+.5*np.sin(6.283*f*.4995*x))*np.minimum(1,x*3)*np.minimum(1,(d-x)*3)
class Spur:
    def __init__(s,D,rund=False): s.D=D;s.N=int(D*SR);s.x=np.zeros(s.N);s.r=rund
    def add(s,x,t,g=1.):
        i=int(t*SR)%s.N if s.r else int(t*SR)
        if i>=s.N:return
        n=min(len(x),s.N-i);s.x[i:i+n]+=x[:n]*g
        if s.r and n<len(x): m=min(len(x)-n,s.N);s.x[:m]+=x[n:n+m]*g
def fertig(name,s,lim=None):
    for l in ('de','en','es','pt','fr'):
        finish(f'{name}_1_{l}',np.zeros(s.N),s.x.copy(),s.D);subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-i',f'{W}{name}_1_{l}.wav','-af','alimiter=limit=0.8:level=0','-c:a','aac','-b:a','192k',f'{TON}{name}_1_{l}.m4a'],check=True)
muenz=lambda k=1.:bell(1980*k,.35)*.6+bell(2960*k,.35)*.45
klick=lambda:np.concatenate([thud(240,.05),thud(150,.09)*.8])
if 'fremd' in ZIEL:
    s=Spur(16.,True);B=.5;AK=[(55,(220,262,330)),(43.65,(175,220,262)),(65.4,(196,262,330)),(49,(196,247,294))]
    for k in range(32):
        t=k*B;f,a=AK[(k//8)%4]
        s.add(thud(52,.3),t,.62 if k%2==0 else .3);
        if k%4==2: s.add(nz(.16,900,6000)*np.exp(-24*tt(.16)),t,.2)
        for j in range(2): s.add(nz(.04,7000,15000)*np.exp(-80*tt(.04)),t+j*B/2,.05)
        s.add(bass(f,.42),t,.42);s.add(bass(f,.2),t+.25,.24)
        for j,q in enumerate((a[k%3],a[(k+1)%3]*2)): s.add(pluck(q*2,.5),t+j*.25,.085)
        if k%8==0:
            for q in a: s.add(feld(q,4.3),t,.028)
    for p in (1.5,5.3,6.22,8.4,10.05,11.5): s.add(klick(),p,.95);s.add(thud(70,.25),p,.5)
    for a,b in ((1.62,2.38),(5.45,6.33),(6.38,7.1),(9.3,9.93),(10.92,11.55),(12.5,13.02)): s.add(whoosh(b-a,1500),a,.1);s.add(muenz(),b,.34);s.add(muenz(1.06),b+.07,.14)
    for a in (8.75,10.35,11.85): s.add(bell(520,.3),a,.22);s.add(bell(390,.35),a+.09,.22);s.add(nz(.5,250,1200)*np.sin(np.pi*tt(.5)/.5),a,.16)
    s.add(whoosh(1.4,420),7.6,.3);s.add(whoosh(2.0,380),13.1,.3)
    for i in range(5): s.add(thud(170,.06),9.05+i*.15,.3)
    fertig('fremd',s)
if 'doppelt' in ZIEL:
    s=Spur(24.,True);DR=[.5,1.4,2.0,2.6,3.2,3.8,4.45,4.8,5.12,5.6,6.8,7.45,8.0,8.6,9.2,9.9,10.25,10.55,12.2,12.8,14.0,14.6,14.93,15.2,15.9,16.4,17.0,17.6,18.2,18.8]
    B=.5;TL=[0,2,4,7,9]
    for k in range(48):
        t=k*B;f=[49,49,58.3,65.4,55,43.65][(k//8)%6]
        s.add(thud(54,.25),t,.45);s.add(bass(f,.4),t,.34)
        if k%2: s.add(nz(.12,1200,7000)*np.exp(-28*tt(.12)),t,.16)
        for j in range(2): s.add(nz(.035,7000,15000)*np.exp(-85*tt(.035)),t+j*.25,.045);s.add(pluck(f*8*2**(TL[(k*2+j*3)%5]/12),.3),t+j*.25,.06)
    for i,t in enumerate(DR):
        n=i+1;h=2**(n*.62/12);s.add(klick(),t,.8);s.add(thud(95,.16),t,.55);s.add(pluck(294*h,.4),t,.2);s.add(bell(587*h,.35),t+.01,.1)
        m=min(26,int(1.55**min(n,8)));r2=np.random.default_rng(n)
        for j in range(m): s.add(bell(1700+r2.integers(0,1900),.09),t+.12+r2.random()*.38,.05*min(1,3/m**.5+.25))
        if n>9: s.add(nz(.6,1800,9000)*np.exp(-6*tt(.6)),t+.08,min(.3,.05+.013*n))
        if n>18: s.add(nz(.7,150,1500)*np.exp(-5*tt(.7)),t+.05,.05*(n-17)*.5)
    s.add(thud(60,.5),11.0,1.);s.add(nz(.7,200,5000)*np.exp(-6*tt(.7)),11.0,.5)
    for i in range(6): s.add(thud(260+40*i,.08),11.02+i*.05,.35)
    s.add(whoosh(.35,700),6.45,.2);s.add(whoosh(.35,700),14.95,.2);s.add(whoosh(.5,500),16.75,.2)
    s.add(thud(200,.12),18.95,.5);s.add(thud(46,.9),19.35,1.1);s.add(nz(1.6,120,5000)*np.exp(-2.6*tt(1.6)),19.35,.6)
    for i in range(16): s.add(thud(150+30*(i%5),.09),19.5+i*.11,.2)
    s.add(nz(2.6,2500,9000)*np.minimum(1,tt(2.6)*4)*np.exp(-1.3*tt(2.6)),19.5,.22);s.add(bell(1046,.5),20.8,.16)
    for i in range(5): s.add(bell(1500+60*i,.08),22.6+i*.13,.07)
    fertig('doppelt',s)
if 'quetsch' in ZIEL:
    D=29.6;s=Spur(D);B=60/104
    for k in range(int(D/B)):
        t=k*B;f=[41.2,41.2,49,43.65][(k//8)%4];
        if t>D-.4:break
        s.add(thud(48,.32),t,.8);s.add(bass(f,.45),t,.45);s.add(bass(f,.2),t+B*.5,.3)
        if k%2: s.add(nz(.15,800,6500)*np.exp(-24*tt(.15)),t,.24)
        for j in range(4): s.add(nz(.04,7000,15000)*np.exp(-80*tt(.04)),t+j*B/4,(.06,.03,.05,.03)[j])
        for j in range(2): s.add(pluck(f*8*2**([0,3,7,10,7,3,12,10][(k*2+j)%8]/12),.35),t+j*B/2,.075)
        if k%8==0:
            for q in (f*4,f*4*1.189,f*6): s.add(feld(q,B*8+.2),t,.026)
    # Uhr tickt, Maschine brummt lauter
    for i,t in enumerate(np.arange(.3,25.2,.5)): s.add(nz(.02,2500,7000)*np.exp(-160*tt(.02)),t,.14);s.add(bell(2300 if i%2 else 1900,.04),t,.05)
    X=np.arange(s.N)/SR;s.x+=(np.sin(6.283*31*X)+.6*np.sin(6.283*62.3*X)+.25*np.sin(6.283*93*X))*(.035+.05*np.clip(X/25,0,1))*(X<25.1)
    piep=lambda f=1250:bell(f,.07)
    for t in [*np.arange(.1,2.8,.24),*np.arange(9.0,11.8,.24),*np.arange(14.2,16.6,.24),*np.arange(20.3,21.5,.3)]: s.add(piep(1250+rg.integers(-1,3)*90),t,.11)
    for t in (6.6,6.85,7.1,7.35): s.add(piep(1500),t,.2)
    for t in (21.9,22.2,22.6,22.9): s.add(piep(1350),t,.14)
    for t in (2.9,11.9,16.75,23.4): s.add(bass(110,.22),t,.4);s.add(bass(92,.3),t+.2,.4)
    for t,g in ((7.75,1.),(21.55,.9)):
        for i,f in enumerate((659,880,1319)): s.add(bell(f,.5),t+i*.07,.2*g)
        s.add(nz(.5,300,2500)*np.sin(np.pi*tt(.5)/.5),t+.35,.25)
    for t,g in ((16.7,1.),(25.1,1.2)): s.add(thud(42,.8),t,1.3*g);s.add(nz(.8,120,5000)*np.exp(-6*tt(.8)),t,.55*g);s.add(bell(310,.3),t,.2)
    s.add(whoosh(1.1,300),15.6,.3);s.add(whoosh(1.,300),24.1,.35);s.add(whoosh(.5,700),21.2,.16);s.add(whoosh(.4,900),26.5,.25);s.add(thud(60,.5),26.75,.8)
    s.x*=np.minimum(1,np.maximum(0,(D-X))*3.2)
    fertig('quetsch',s)
if 'doppelt_2' in ZIEL:   # Rueckwaerts-Fassung: 10,7 Mio. 30-mal halbiert
    s=Spur(22.4);DR=[.5,1.4,2.0,2.6,3.2,3.8,4.45,4.8,5.12,5.6,6.8,7.45,8.0,8.6,9.2,9.9,10.25,10.55,12.2,12.8,14.0,14.6,14.93,15.2,15.9,16.4,17.0,17.6,18.2,18.8];PR=[19.75-d-.32 for d in DR][::-1]
    TL=[0,3,5,7,10]
    for k in range(40):
        t=k*.5;f=[55,55,49,43.65,41.2][(k//8)%5]
        s.add(thud(54,.25),t,.45);s.add(bass(f,.4),t,.34)
        if k%2: s.add(nz(.12,1200,7000)*np.exp(-28*tt(.12)),t,.16)
        for j in range(2): s.add(nz(.035,7000,15000)*np.exp(-85*tt(.035)),t+j*.25,.045);s.add(pluck(f*8*2**(TL[(k*3+j*2)%5]/12),.3),t+j*.25,.06)
    for i,t in enumerate(PR):
        n=30-i;h=2**(n*.62/12);s.add(klick(),t,.8);s.add(thud(95,.16),t,.55);s.add(pluck(294*h,.4),t,.2);s.add(bell(587*h,.35),t+.01,.1)
        m=min(26,int(1.55**min(n,8)));r2=np.random.default_rng(n)
        for j in range(m): s.add(bell(1700+r2.integers(0,1900),.09),t+.05+r2.random()*.3,.05*min(1,3/m**.5+.25))
        if n>9: x=nz(.4,1500,8000)*np.exp(-7*tt(.4));s.add(x[::-1],t+.02,min(.3,.05+.012*n))
    s.add(whoosh(.35,700),2.65,.2);s.add(whoosh(.35,700),4.5,.2);s.add(whoosh(.35,700),12.9,.2)
    s.add(bell(1320,.9),20.2,.5);s.add(bell(1760,.9),20.32,.4);s.add(bell(2640,.9),20.44,.25)
    fertig('doppelt_2',s)
