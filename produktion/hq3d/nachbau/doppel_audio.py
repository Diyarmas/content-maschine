# Ton „1 gegen 500, verdoppelt sich alle 4 s“ (doppel.html): eigene Musik, 120 bpm (1 Akkord = 4 s = 1 Verdopplung), Spannungsbogen leise -> laut, Klang bei jeder Verdopplung. python3 doppel_audio.py a [l …]
import sys,os;H0=os.path.dirname(os.path.abspath(__file__));sys.path[:0]=[H0,H0+'/..',H0+'/../../klang'];A=sys.argv[1:];sys.argv=['x']
from n28_audio import *;from effekte import fx as fk
TE=45.;D=TE+3.3;v=A[0]
CH=[(110,130.8,164.8),(87.3,110,130.8),(130.8,164.8,196),(98,123.5,146.8)]   # Am F C G
def bau():
    N=int(D*SR);f=np.zeros(N);x=np.arange(N)/SR;hu=np.interp(x,[0,12,20,30,41,45,45.4,48.3],[.20,.26,.42,.75,1,1,.45,.15])
    for k in range(12):                                   # Flaeche, weich uebergeblendet
        a,b=k*4.,min(D,k*4+4.6);i,j=int(a*SR),int(b*SR);t=x[i:j]-a;w=np.minimum(1,t/.5)*np.minimum(1,(b-a-t)/.6)
        for q in CH[k%4]:
            for m,g in ((1,.5),(2,.28),(2.007,.22),(4,.07)): f[i:j]+=w*g*.12*np.sin(6.283*q*m*x[i:j]+.5*np.sin(6.283*.3*x[i:j]))
    f*=hu
    n=0;t=0.
    while t<TE-.01:                                       # Arpeggio: Achtel -> Sechzehntel, Oktave steigt
        c=CH[int(t//4)%4];z=t/TE;st_=.25 if t<20 else .125;o=2 if t<12 else 4;q=c[[0,1,2,1,2,1,0,2][n%8]]*o*(2 if n%8==6 and t>28 else 1)
        add(f,pluck(q,.26),t,.05+.13*z);t+=st_;n+=1
    for b in range(int(TE*2)):                            # Beat
        t=b*.5;z=t/TE
        if t>=12: add(f,thud(52,.24),t,.35+.5*z)
        if t>=20: add(f,np.random.default_rng(b).standard_normal(1200)*np.exp(-np.arange(1200)/200),t+.25,.035+.06*z)
        if t>=28 and b%2: s=np.random.default_rng(b+99).standard_normal(5200)*np.exp(-np.arange(5200)/1100);add(f,s,t,.10+.10*z)
        if t>=12: add(f,pluck(CH[int(t//4)%4][0]/2,.42),t,.20+.22*z)
        if t>=36: add(f,thud(60,.12),t+.25,.4)
    sc=[523,587,659,784,880,1047,1175,1319,1568]
    for k in range(9):                                    # neun Verdopplungen: 4, 8 … 36 s
        t=4.*(k+1);add(f,fk('woosh'),t-.28,.10+.02*k);add(f,bell(sc[k],.8),t,.26);add(f,bell(sc[k]*2,.5),t+.07,.16);add(f,thud(64,.3),t,.45)
    for j in range(5): add(f,bell(1175 if j<4 else 1568,.18),TE-5+j,.24)
    add(f,fk('riser1.6'),TE-1.6,.30);add(f,fk('bass'),TE,.55);add(f,thud(50,.6),TE,1.)
    for j,q in enumerate((440,554,659,880,1109,1319)): add(f,bell(q,1.5),TE+.1+j*.07,.28)
    return f
if __name__=='__main__':
    f=bau()
    for l in A[1:] or 'de en es pt fr'.split(): vo=np.zeros(int(D*SR));e=add(vo,st(l,'rv_ball_h'),.12);e2=add(vo,st(l,'dp_r'),max(4.15,e+.3));e3=add(vo,st(l,'rv_ball_w'),TE+.3);print(l,round(e,2),round(e2,2),round(e3,2),'Ende',D);finish(f'dp_{v}_{l}',vo,f.copy(),D)
