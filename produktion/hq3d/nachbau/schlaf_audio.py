# eigene Musik + Geraeusche zu schlaf.html (12,0 s)
import sys,os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))+'/..');from lib import *
D=12.0;N=int(D*SR);fx=np.zeros(N)
def add(x,t,g=1.):
    i=int(t*SR);x=x[:max(0,N-i)];fx[i:i+len(x)]+=x*g
def nz(d,lo,hi):
    n=int(d*SR);f=np.fft.rfft(rg.standard_normal(n));q=np.fft.rfftfreq(n,1/SR);f[(q<lo)|(q>hi)]=0;y=np.fft.irfft(f,n);return y/np.abs(y).max()
def bass(f,d): x=tt(d);return np.tanh(2*np.sin(6.283*f*x))*np.exp(-5*x)*np.minimum(1,x*200)
B=60/128
AK=[(98,(392,466,587)),(78,(392,466,622)),(117,(466,587,698)),(87,(440,523,698))]
for k in range(int(9/B)):
    t=k*B;f,a=AK[(k//4)%4]
    if t>8.8: break
    add(thud(60,.22),t,.85)
    if k%2: add(nz(.13,900,6000)*np.exp(-28*tt(.13)),t,.24)
    add(bass(f/2,.24),t+B/2,.45);add(bass(f/2,.2),t+B*.75,.3)
    for j in range(4): add(nz(.04,6000,14000)*np.exp(-80*tt(.04)),t+j*B/4,.03+.03*(j==2));add(pluck(a[(k*4+j)%3]*(2 if j%2 else 1),.18),t+j*B/4,.09)
for t in np.arange(.15,3.3,.45): add(bell(1700,.09),t,.05);add(thud(170,.09),t,.3)
for t in np.arange(.3,9.2,.5): add(nz(.09,700,4500)*np.exp(-30*tt(.09)),t,.1)
y=tt(3.3);add(nz(3.3,150,900)*(.5+.5*np.sign(np.sin(6.283*17*y))),0,.1)
def br(t):
    add(thud(68,.4),t,1.1);add(nz(.5,300,5000)*np.exp(-8*tt(.5)),t,.36)
    for i in range(5): add(bell(900+rg.integers(0,900),.1),t+.06+i*.05,.06)
for t in (1.2,1.36,2.7,3.32,6.16): br(t)
add(nz(.8,60,300)*np.exp(-3*tt(.8)),3.42,.5) # Donner
for t,f in ((3.4,330),(3.6,262),(3.8,196)): add(pluck(f,.5),t,.2)
add(thud(120,.15),3.96,.8)
add(bell(1568,.2),7.45,.1);br(7.72)
y=tt(1.25);add(np.sin(6.283*np.cumsum(1300*np.exp(-1.1*y))/SR)*np.minimum(1,y*20)*np.minimum(1,(1.25-y)*20),7.74,.15);add(whoosh(1.2,900),7.72,.4)
add(thud(52,.6),8.95,1.3);add(nz(.5,1500,8000)*np.exp(-7*tt(.5)),8.95,.25)
for i,f in enumerate((523,659,784,1047,1319)): add(bell(f,1.1),9.0+i*.07,.2)
add(bell(880,.6),9.85,.16);add(bell(1109,.6),9.93,.14)
for t in np.arange(9.4,11.9,B): add(thud(60,.2),t,.45);[add(pluck(f,.5),t,.08) for f in (392,494,587)]
for t in (10.0,11.1): y=tt(.8);add(nz(.8,120,420)*np.sin(np.pi*y/.8)**2,t,.13)
for l in ('de','en','es','pt','fr'): finish(f'schlaf_1_{l}',np.zeros(N),fx.copy(),D)
