# Ton „Wer wird zuerst reich?“: python3 reich_audio.py [l …]
from gipfel_audio import *
import n28_audio,gipfel_audio
D=12.9;TW,TD,TE,TS,TX,TA=2.5,4.7,6.25,7.05,9.0,9.45
def klimper(fx,t,g,i): f=2100+(i*331)%1500;add(fx,bell(f,.11),t,g);add(fx,bell(f*1.51,.07),t+.012,g*.5)
def reich(l):
    vo=np.zeros(int(D*SR));fx=vo.copy();e=add(vo,st(l,'rch_0'),.12);e1=add(vo,st(l,'rch_1'),TA+.30);print(l,round(e,2),round(e1,2))
    ch=[(146.8,220,349.2),(130.8,196,329.6),(116.5,174.6,293.7),(130.8,220,329.6)];B=.24;i=0
    while i*B<D-.3:
        t=i*B;c=ch[(i//8)%4];k=1.122 if t>TX-.2 else 1
        if not TS-.06<t<TS+.35:
            add(fx,pluck(c[0]/2*k,.45),t,.30 if i%2==0 else .15);add(fx,pluck(c[(i*2)%3]*2*k,.22),t+B/2,.09)
            if i%4==0: add(fx,thud(62,.18),t,.45)
            if i%4==2: add(fx,np.random.default_rng(i).standard_normal(2200)*np.exp(-np.arange(2200)/420),t,.07)
        i+=1
    n=0;t=.25
    while t<TA: klimper(fx,t,.055,n);n+=1;t+=max(.07,.30-.20*(t/TA)**2)      # Muenzen, werden dichter
    for j in range(16): klimper(fx,TW+j*.035,.09,j)                         # Lottogewinn
    for j,f in enumerate((784,988,1175)): add(fx,bell(f,.4),TW+j*.06,.12)
    for a in (.5,1.4,3.6,4.2,5.4,6.4): add(fx,fk('papier'),a,.13)
    for a in (.9,2.75): x=tt(1.0);add(fx,np.sin(6.283*np.cumsum(92+16*np.sin(6.283*21*x))/SR)*np.sin(np.pi*x)**2,a,.07)   # Schnarchen
    add(fx,fk('metall'),4.15,.16);add(fx,fk('woosh'),TD-.28,.3)
    for j in range(64): klimper(fx,TD+.12+j*(TE-TD)/64,.085*(1-.3*j/64),j*7)   # Truhe
    add(fx,huell(rausch(TE-TD,3400,1500,8),.1,.3),TD+.1,.10);add(fx,fk('bass'),TD+.05,.35)
    for j,f in enumerate((523,659,784)): add(fx,bell(f,.6),TE-.1+j*.08,.16)
    n=int((TX-TS)*SR);x=np.arange(n)/SR;add(fx,fk('schlag'),TS-.05,.4)
    add(fx,huell(rausch(TX-TS,900,520,4)*(.8+.2*np.sin(6.283*9*x)),.15,.25),TS,.24);add(fx,huell(np.sin(6.283*np.cumsum(np.linspace(170,300,n))/SR),.2,.2),TS,.09)
    for j in range(30): klimper(fx,TS+.1+j*.062,.05,j*5)
    add(fx,fk('riser1.6'),TA-1.6,.22)
    for j,f in enumerate((523,659,784,1047,1319)): add(fx,bell(f,1.1),TA+.02+j*.065,.30)
    add(fx,thud(60,.4),TA,.9);add(fx,fk('ding'),TA+.5,.18);add(fx,thud(80,.3),TA+1.2,.4);[add(fx,bell(f,.7),TA+1.2+j*.07,.13) for j,f in enumerate((659,784))]
    finish(f'reich_x_{l}',vo,fx,D)
if __name__=='__main__':
    for l in sys.argv[1:] or 'de en es pt fr'.split(): reich(l)
