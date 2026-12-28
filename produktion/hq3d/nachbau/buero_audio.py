# eigene Musik + Geraeusche zu buero.html (12,6 s, Schleife, 120 bpm)
import sys,os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))+'/..');from lib import *
D=12.6;N=int(D*SR);fx=np.zeros(N)
def add(x,t,g=1.):
    i=int(t*SR);x=x[:max(0,N-i)];fx[i:i+len(x)]+=x*g
def nz(d,lo,hi):
    n=int(d*SR);f=np.fft.rfft(rg.standard_normal(n));q=np.fft.rfftfreq(n,1/SR);f[(q<lo)|(q>hi)]=0;y=np.fft.irfft(f,n);return y/np.abs(y).max()
def bass(f,d): x=tt(d);return np.tanh(2*np.sin(6.283*f*x))*np.exp(-5*x)*np.minimum(1,x*200)
def hat(g=.07,t=0): add(nz(.05,6000,14000)*np.exp(-70*tt(.05)),t,g)
def clap(t): add(nz(.14,900,6000)*np.exp(-26*tt(.14)),t,.26)
AK=[(110,(440,554,659)),(147,(440,587,740)),(82.4,(415,494,659)),(110,(440,554,659))]
for k in range(25):
    t=k*.5
    if 8.15<t<9.6: continue
    if t>9.6: t=9.62+(k-20)*.5
    if t>D-.1: break
    f,a=AK[(k//4)%4];add(thud(58,.22),t,.85)
    if k%2==1: clap(t)
    add(bass(f/2,.3),t,.5);add(bass(f/2,.2),t+.25,.34);hat(.06,t+.25);hat(.03,t+.125);hat(.03,t+.375)
    for q in a: add(pluck(q,.22),t+.25,.09)
    add(pluck(a[k%3]*2,.2),t,.07);add(pluck(a[(k+1)%3]*2,.2),t+.375,.05)
P_=lambda t,g=.16:add(nz(.1,1500,8000)*np.exp(-30*tt(.1)),t,g) # Papier
for t in np.arange(.23,2.95,.6): P_(t);add(thud(150,.08),t,.2)
for t in np.arange(4.95,7.1,.6): P_(t);add(thud(150,.08),t,.2)
add(whoosh(.35,900),3.9,.35);add(thud(75,.3),4.28,.9);P_(4.28,.3);add(bell(330,.4),4.42,.12);add(bell(262,.5),4.55,.12)
for t in (5.5,6.3): y=tt(.7);add(nz(.7,120,420)*np.sin(np.pi*y/.7)**2,t,.09) # Schnarchen leise
add(whoosh(.3,1200),7.05,.3);add(thud(62,.35),7.38,1.1);add(thud(62,.35),7.44,.9)
for i,f in enumerate((1568,2093,2637)): add(bell(f,.5),7.4+i*.05,.14)
add(thud(120,.12),7.44,.5);add(whoosh(.5,500),8.0,.3)
for t,f in ((8.35,233),(8.75,220),(9.15,196)): add(pluck(f,.7),t,.2)
y=tt(.9);add(nz(.9,800,7000)*(y/.9)**2.5,8.7,.17)
add(thud(46,.7),9.62,1.3);add(nz(.5,2000,9000)*np.exp(-7*tt(.5)),9.62,.22)
add(bell(880,.2),10.35,.2);add(bell(1175,.3),10.45,.2)
for l in ('de','en','es','pt','fr'): finish(f'buero_1_{l}',np.zeros(N),fx.copy(),D)
