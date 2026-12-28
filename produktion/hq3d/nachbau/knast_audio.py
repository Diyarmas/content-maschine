# eigene Musik (durchgehend treibend, dunkel, 100 bpm) + leise Geraeusche zu knast.html (35,1 s). v 1–4 andere Tonart/Klangfarbe
import sys,os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))+'/..');from lib import *
D=35.1;N=int(D*SR)
def nz(d,lo,hi):
    n=int(d*SR);f=np.fft.rfft(rg.standard_normal(n));q=np.fft.rfftfreq(n,1/SR);f[(q<lo)|(q>hi)]=0;y=np.fft.irfft(f,n);return y/np.abs(y).max()
def bass(f,d): x=tt(d);return np.tanh(2.2*np.sin(6.283*f*x)+.5*np.sin(12.566*f*x))*np.exp(-2.4*x)*np.minimum(1,x*200)*np.minimum(1,(d-x)*60)
for v,(tr,sk) in {1:(1.,0),2:(.944,1),3:(1.122,2),4:(1.059,3)}.items():
    fx=np.zeros(N);X=np.arange(N)/SR
    def add(x,t,g=1.):
        i=int(t*SR);x=x[:max(0,N-i)];fx[i:i+len(x)]+=x*g
    B=.6;AK=[(55,(220,262,330,440)),(43.65,(175,220,262,349)),(65.4,(196,262,330,392)),(49,(196,247,294,392))]
    ME=[[0,2,3,2,1,2,3,1],[3,2,1,0,1,2,3,2],[0,1,2,3,2,1,0,1],[2,3,1,2,0,1,3,2]][sk]
    for k in range(int(D/B)+1):
        t=k*B
        if t>D-.25: break
        f,a=AK[(k//4)%4];f*=tr
        add(thud(56,.28),t,.95);
        if k%2: add(nz(.18,700,6500)*np.exp(-22*tt(.18)),t,.33);add(thud(190,.09),t,.35)
        if k%4==3: add(thud(56,.2),t+B*.75,.6)
        add(bass(f,.5),t,.5);add(bass(f,.24),t+B*.5,.38);add(bass(f*2,.14),t+B*.75,.2)
        for j in range(4): add(nz(.045,6500,15000)*np.exp(-75*tt(.045)),t+j*B/4,(.075,.035,.06,.035)[j])
        for j in range(2):
            q=a[ME[(k*2+j)%8]]*tr*2;add(pluck(q,.42),t+j*B/2,.15);add(pluck(q*1.004,.42),t+j*B/2+.012,.07)
        if k%4==0:
            y=tt(2.4)
            for q in a[:3]: add((np.sin(6.283*q*tr*y)+.35*np.sin(6.283*q*tr*2*y))*np.minimum(1,y*6)*np.minimum(1,(2.4-y)*5),t,.045)
    # Wasser
    fx+=nz(D,350,2600)*(.028+.01*np.sin(X*3))
    def klirr(t,g=.12): [add(bell(2100+rg.integers(0,1500),.07),t+i*.035,g*.5) for i in range(4)]
    for t in (.5,1.1,1.7,2.3,3.2,3.9,5.6,6.6,7.6,10.6,11.4,12.2): klirr(t)
    for t in (10.8,11.6,12.4): add(nz(.25,200,1800)*np.exp(-14*tt(.25)),t,.2)
    add(thud(62,.45),13.05,1.0);add(nz(.6,200,4000)*np.exp(-7*tt(.6)),13.05,.3)
    for t in (7.6,8.55): add(whoosh(.25,1200),t,.12)
    add(bell(1400,.2),8.62,.14);add(bell(900,.12),15.3,.14)
    add(thud(300,.06),17.55,.8);add(bell(1900,.12),17.56,.12) # Klick: Steckarm loest sich
    for t in (18.4,26.5): add(whoosh(.5,500),t-.35,.35);add(thud(44,.7),t,1.1)
    for t in (13.9,22.05,21.75): add(nz(.6,500,3500)*np.exp(-6*tt(.6)),t,.18)
    add(bell(1700,.2),21.9,.16)
    for t in np.arange(17.4,26.2,.78): add(thud(240,.07),t,.22);add(bell(760,.08),t,.05)
    for t in np.arange(26.7,32.9,.39): add(thud(230,.07),t,.24);add(bell(700,.08),t,.05)
    for t0,s in ((28.55,1.),(30.55,.944)):
        add(bell(1300,.1),t0-.12,.16);add(thud(80,.3),t0,.6)
        for i,f in enumerate((523,659,784,1047)): add(bell(f*s*tr,.8),t0+i*.06,.13)
    add(thud(52,.6),33.0,1.1);add(nz(.6,300,6000)*np.exp(-6*tt(.6)),33.0,.34);klirr(33.1,.3)
    fx*=np.minimum(1,(D-X)*8)
    for l in ('de','en','es','pt','fr'): finish(f'knast_{v}_{l}',np.zeros(N),fx.copy(),D)
