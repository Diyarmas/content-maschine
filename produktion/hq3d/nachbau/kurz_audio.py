# Ton fuer haken (digital still), ampel, streifen, tennis – eigene Musik/Geraeusche, keine Sprache
import sys,os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))+'/..');from lib import *
import wave
def nz(d,lo,hi):
    n=int(d*SR);f=np.fft.rfft(rg.standard_normal(n));q=np.fft.rfftfreq(n,1/SR);f[(q<lo)|(q>hi)]=0;y=np.fft.irfft(f,n);return y/np.abs(y).max()
def bass(f,d): x=tt(d);return np.tanh(2*np.sin(6.283*f*x))*np.exp(-3*x)*np.minimum(1,x*200)
L=('de','en','es','pt','fr')
def still(n,D):
    for l in L:
        w=wave.open(f'/home/claude/hq/w/{n}_{l}.wav','wb');w.setparams((2,2,44100,0,'NONE',''));w.writeframes(b'\0'*int(D*44100)*4);w.close()
class Sp:
    def __init__(s,D): s.D=D;s.N=int(D*SR);s.y=np.zeros(s.N);s.X=np.arange(s.N)/SR
    def add(s,x,t,g=1.):
        i=max(0,int(t*SR));x=x[:max(0,s.N-i)];s.y[i:i+len(x)]+=x*g
    def pad(s,a,b,F,g=.05):
        h=np.clip((s.X-a)/.5,0,1)*np.clip((b-s.X)/.5,0,1)
        for j,q in enumerate(F): s.y+=h*g*(np.sin(6.283*q*s.X+j)+.3*np.sin(12.566*q*s.X))*(1+.2*np.sin(6.283*.3*s.X+j))
    def beat(s,a,b,B,AK,g=1.):
        k=0;t=a
        while t<b-.05:
            f,q=AK[(k//4)%len(AK)];s.add(thud(56,.22),t,.7*g);s.add(bass(f/2,.35),t,.3*g);s.add(bass(f/2,.2),t+B*.5,.2*g)
            if k%2: s.add(nz(.1,1200,8000)*np.exp(-32*tt(.1)),t,.16*g)
            for j in range(4): s.add(nz(.03,7000,15000)*np.exp(-90*tt(.03)),t+j*B/4,.04*g);s.add(pluck(q[(k*4+j*2)%3]*(2 if j%2 else 1),.28),t+j*B/4,.09*g)
            k+=1;t=a+k*B
    def fertig(s,n):
        for l in L: finish(f'{n}_{l}',np.zeros(s.N),s.y.copy(),s.D)
if 'haken' in sys.argv: still('haken_1',15.0);still('haken_2',15.0)
if 'ampel' in sys.argv:
    for v,A in ((1,5.867),(2,6.733),(3,5.2)):
        s=Sp(10.6);s.pad(0,A,(55,82.5,110,164.8),.09)
        for t in np.arange(.2,A-.05,.4): s.add(thud(44,.2),t,.35)
        for i in range(5): t=1.2+i*.8*(.88 if A<5.5 else 1);s.add(bell(440,.5),t,.22);s.add(thud(90,.15),t,.7);s.add(nz(.02,2000,9000),t,.12)
        s.add(np.sin(6.283*880*tt(.55))*np.minimum(1,tt(.55)*200)*np.exp(-4*tt(.55)),A,.35);s.add(thud(46,.7),A,1.4);s.add(nz(.5,1200,9000)*np.exp(-7*tt(.5)),A,.28)
        for t in np.arange(A+.1,8.2,.1): s.add(bell(2400,.02),t,.06)
        s.beat(A+.05,10.3,60/126,[(110,(440,523,659)),(87,(349,440,523))],.8)
        for i,q in enumerate((659,784,1047)): s.add(bell(q,.9),8.3+i*.07,.16)
        s.y*=np.clip((10.55-s.X)*4,0,1);s.fertig(f'ampel_{v}')
if 'streifen' in sys.argv:
    s=Sp(10.0);F=[(110,165,220,277),(98,147,196,247),(87,131,175,220),(98,147,196,247)]
    for i in range(4): s.pad(i*2.5,i*2.5+2.7,F[i],.05)
    M=(554,659,440,659,494,587,392,587,440,523,349,523,494,587,392,494)
    for i in range(16): s.add(pluck(M[i],.9),i*.625,.12)
    for t in (0,1,2): s.add(bell(1200,.05),t,.08)
    s.add(whoosh(1.4,700),3.0,.22);s.add(whoosh(.9,1500),4.65,.2);[s.add(bell(q,.8),5.7+i*.05,.14) for i,q in enumerate((784,988,1175))];s.add(whoosh(.8,900),6.05,.14);s.add(thud(80,.25),6.85,.7);s.add(bell(988,.5),6.9,.12);s.add(whoosh(.9,700),9.0,.18)
    for v in (1,2): s.fertig(f'streifen_{v}')
if 'tennis' in sys.argv:
    import json
    for v in (1,2):
        J=json.load(open(f'/home/claude/hq/w/tennis_{v}.json'));s=Sp(15.0)
        def pock(t,g,f=170): s.add(thud(f,.12),t,g);s.add(nz(.05,700,5200)*np.exp(-70*tt(.05)),t,g*.45)
        for t in (.62,1.3,1.98): pock(t,1.1,120);s.add(bell(660,.3),t,.12)
        for b in J['gelb']:
            for t,x in b['h']:
                if 2.35<t<12.68: pock(t,.22,230)
        for t in J['treff']: pock(t,.85,125)
        s.beat(2.4,12.7,60/128,[(110,(440,523,659)),(98,(392,494,587)),(87,(349,440,523)),(98,(392,494,587))],.62)
        s.pad(0,2.4,(110,165,220),.05);s.add(whoosh(.4,900),2.15,.4);s.add(thud(48,.5),2.4,1.2)
        for i in range(10): t=2.4+i*1.03;s.add(bell(1500,.04),t,.06)
        for i in range(3): s.add(bell(1500,.05),11.7+i*.33,.12)
        s.add(whoosh(.35,700),12.5,.35);s.add(thud(44,.8),12.72,1.4);s.pad(12.8,15,(98,146.8,196),.07);s.add(thud(60,.3),14.45,1.0);s.add(bell(523,.7),14.46,.2);s.add(bell(370,.7),14.6,.2)
        s.fertig(f'tennis_{v}')
