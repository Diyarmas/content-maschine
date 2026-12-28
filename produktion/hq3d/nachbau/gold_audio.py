# gold_audio.py: eigene Musik + Geraeusche zu gold.html (47 s, stumm im Sinne von: keine Sprache)
import sys,os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))+'/..');from lib import *
D=47.0;N=int(D*SR);fx=np.zeros(N);X=np.arange(N)/SR
def add(x,t,g=1.):
    if t<0: return
    i=int(t*SR);x=x[:max(0,N-i)];fx[i:i+len(x)]+=x*g
def hull(a,b,ei=.4,au=.4): return np.clip((X-a)/ei,0,1)*np.clip((b-X)/au,0,1)
def nz(d,lo,hi):
    n=int(d*SR);f=np.fft.rfft(rg.standard_normal(n));q=np.fft.rfftfreq(n,1/SR);f[(q<lo)|(q>hi)]=0;y=np.fft.irfft(f,n);return y/np.abs(y).max()
def bass(f,d): x=tt(d);return np.tanh(1.8*np.sin(6.283*f*x))*np.exp(-2.2*x)*np.minimum(1,x*150)
AK=[(55,110,165,220,262),(44,87,131,175,220),(65,131,196,262,330),(49,98,147,196,247)]
for k in range(8):
    a=AK[k%4];t0=k*4.05
    if t0>32: break
    h=hull(t0,min(t0+4.4,32.3),.7,.7)
    for j,f in enumerate(a[1:]): fx+=h*.035*(np.sin(6.283*f*X+j)+.3*np.sin(12.566*f*X))*(1+.25*np.sin(6.283*.23*X+j))
    for q in range(8): add(pluck(a[[1,3,2,4,3,2,4,3][q]]*2,.5),t0+q*.506,.085)
    add(bass(a[0],2.2),t0,.42);add(bass(a[0],1.2),t0+2.03,.25)
# Graben: Schaufelstich + Erde
for t in np.arange(.3,30.3,.748): add(thud(130,.13),t,.32);add(nz(.16,500,3800)*np.exp(-18*tt(.16)),t+.02,.13)
for t in np.arange(.5,20.3,.427): add(nz(.09,900,5200)*np.exp(-30*tt(.09)),t,.07)
def flug(t,g=.35): add(whoosh(1.2,900),t,g)
flug(8.1);add(bell(392,.7),8.05,.12);add(bell(294,.9),8.3,.12)
for t in (11.5,11.9,12.3,12.65): add(bell(1250,.18),t,.16);add(thud(210,.12),t,.5)
add(thud(70,.5),13.05,1.3);add(nz(.7,200,3000)*np.exp(-6*tt(.7)),13.05,.42)
for k in range(7): add(nz(.07,600,4000)*np.exp(-40*tt(.07)),13.4+k*.13,.16)
flug(17.0)
x=tt(1.5);add(np.sin(6.283*np.cumsum(520*np.exp(-1.3*x))/SR)*np.exp(-1.6*x),20.45,.2);add(nz(1.4,1500,7000)*np.exp(-2.5*tt(1.4)),20.6,.09)
add(whoosh(1.3,700),30.2,.4)
# Bohrer
add(thud(48,.9),32.36,1.5);n=int(1.5*SR);y=tt(1.5);dr=np.tanh(3*np.sin(6.283*np.cumsum(95+70*y)/SR))*.5+nz(1.5,300,5000)*.5;add(dr*np.minimum(1,y*12)*np.minimum(1,(1.5-y)*12),32.36,.36);add(thud(42,1.1),33.82,1.6);[add(bell(f,1.1),33.85+i*.05,.16) for i,f in enumerate((784,988,1175,1568))]
y=tt(2.3);add(nz(2.3,400,2600)*(.35+.65*y/2.3)*np.minimum(1,(2.3-y)*5),34.4,.27);add(np.sin(6.283*np.cumsum(180+190*y)/SR)*np.minimum(1,y*4)*np.minimum(1,(2.3-y)*5),34.4,.12)
for t in np.arange(34.5,36.7,.075): add(bell(1500+rg.integers(0,900),.16),t,.05)
# Beat ab Bohrer
for k,t in enumerate(np.arange(32.36,37.2,.6)): add(thud(58,.3),t,.75);add(bass(AK[0][0]*(1 if k%4<2 else 1.335),.6),t,.42)
add(thud(120,.2),37.0,.8)
for k,t in enumerate(np.arange(37.3,39.4,.3)): add(thud(60,.24),t,.95 if k%2==0 else .3);add(bass(65.4 if k<4 else 73.4,.3),t,.4);[add(pluck(f*2,.35),t,.13) for f in ((262,330,392) if k<4 else (294,370,440))]
for i,f in enumerate((523,659,784,1047)): add(bell(f,.8),37.32+i*.09,.18)
for t in np.arange(37.4,39.4,.05): add(bell(1900+rg.integers(0,1500),.12),t,.045)
# Allein in der Hoehle: leise, traurig
for i,(t,f) in enumerate(((39.6,440),(40.6,349),(41.7,330),(42.9,294),(44.0,262),(45.2,294),(46.0,220))): add(pluck(f,1.3),t,.2);add(pluck(f/2,1.4),t,.14)
h=hull(39.6,46.8,.8,1.);
for f in (110,165,220): fx+=h*.03*np.sin(6.283*f*X)
for t in (39.9,42.2): add(bell(1650,.22),t,.06)
y=tt(6.4);g_=np.where(((40.05+y)*2.2).astype(int)%7==3,.12,1.);g_=np.convolve(g_,np.ones(900)/900,'same');add(nz(6.4,1400,6500)*g_*np.minimum(1,y*6)*np.minimum(1,(6.4-y)*3),40.08,.12);add(nz(6.4,200,900)*g_,40.08,.06)
for l in ('de','en','es','pt','fr'): finish(f'gold_1_{l}',np.zeros(N),fx.copy(),D)
