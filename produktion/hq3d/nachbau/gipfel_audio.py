# Ton „Wer kommt zuerst nach oben?“: python3 gipfel_audio.py [l …]
import sys,json,os;H0=os.path.dirname(os.path.abspath(__file__));sys.path[:0]=[H0,H0+'/..',H0+'/../../klang']
from n28_audio import *;from effekte import fx as fk
D=12.2;T0,TJ,TL,TF,TA,TB=3.2,3.9,5.15,6.9,9.3,10.25
def rausch(d,fc,bw,s=1):
    n=int(d*SR);y=np.random.default_rng(s).standard_normal(n);F=np.fft.rfft(y);f=np.fft.rfftfreq(n,1/SR);F*=np.exp(-((f-fc)/bw)**2);y=np.fft.irfft(F,n);return y/abs(y).max()
def huell(x,a=.05,b=.12): n=len(x);e=np.minimum(1,np.minimum(np.arange(n)/(a*SR),(n-np.arange(n))/(b*SR)));return x*e
def gipfel(l):
    vo=np.zeros(int(D*SR));fx=vo.copy();e=add(vo,st(l,'gip_0'),.12);e1=add(vo,st(l,'gip_1'),TA+.32);print(l,round(e,2),round(e1,2))
    ch=[(146.8,220,293.7),(174.6,220,349.2),(130.8,196,261.6),(196,247,392)];B=.25;i=0
    while i*B<D-.3:
        t=i*B;c=ch[(i//8)%4];k=1.122 if t>TF else 1
        if not TJ-.02<t<TL-.05:
            add(fx,pluck(c[0]/2*k,.5),t,.30 if i%2==0 else .16);add(fx,pluck(c[(i*2)%3]*2*k,.25),t+B/2,.10)
            if i%2==0: add(fx,thud(62,.18),t,.42)
            else: add(fx,np.random.default_rng(i).standard_normal(1500)*np.exp(-np.arange(1500)/280),t,.05)
        i+=1
    t=.1
    while t<T0: add(fx,thud(170,.07),t,.22);t+=.15          # Motivation rennt hoch
    add(fx,huell(rausch(.9,3200,1500,2),.01,.8),T0,.16);add(fx,np.sin(6.283*np.cumsum(np.linspace(520,150,int(.6*SR)))/SR)*np.linspace(1,0,int(.6*SR)),T0,.16)
    add(fx,huell(rausch(TJ-.45,420,260,3),.15,.1),.45,.13)   # Jetpack
    for j in range(5): add(fx,thud(90+j*12,.09),TJ-.5+j*.1,.5)
    n=int((TL-TJ)*SR);add(fx,np.sin(6.283*np.cumsum(np.linspace(1500,380,n))/SR)*np.minimum(1,np.arange(n)/900)*.6,TJ,.22)
    add(fx,fk('bass'),TL-.02,.5);add(fx,thud(55,.5),TL,1.)
    for j in range(5): add(fx,bell(1500+(j*337)%700,.18),TL+.25+j*.11,.07)
    t=.3
    while t<TB: add(fx,thud(230,.05),t,.16);add(fx,bell(2600,.05),t,.035);t+=.507   # Disziplin: gleichmaessige Pickel
    for a in (.4,1.65,2.9,4.15): [add(fx,bell(f,.12),a+j*.09,.06) for j,f in enumerate((1318,1047))]  # Telefon
    n=int(5.2*SR);x=np.arange(n)/SR;r=rausch(5.2,170,120,5)*(.35+.65*(np.maximum(0,np.sin(6.283*11.5*x))**2));u=np.interp(x,[0,1.1,3.6,5.2],[0,1,.85,0]);add(fx,r*u,5.6,.34)   # Hubschrauber
    add(fx,fk('klick'),TF,.4);add(fx,fk('woosh'),TF+.1,.2);rs=fk('riser1.6');add(fx,rs,TA-1.6,.2)
    for j,f in enumerate((523,659,784,1047,1319)): add(fx,bell(f,1.1),TA+.02+j*.065,.30)
    add(fx,thud(60,.4),TA,.9);add(fx,fk('ding') if 'ding' in NAM else bell(1568,.8),TA+.7,.18);add(fx,thud(80,.3),TB,.6);[add(fx,bell(f,.7),TB+.03+j*.07,.16) for j,f in enumerate((659,784))]
    finish(f'gip_x_{l}',vo,fx,D)
from effekte import NAMEN as NAM
if __name__=='__main__':
    for l in sys.argv[1:] or 'de en es pt fr'.split(): gipfel(l)
