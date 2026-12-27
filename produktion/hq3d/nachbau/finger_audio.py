# Ton „Ich weiss, wo dein Finger landet“: python3 finger_audio.py a [l …]
import sys,json,os;H0=os.path.dirname(os.path.abspath(__file__));sys.path[:0]=[H0,H0+'/..',H0+'/../../klang']
from n28_audio import *;from effekte import fx as fk
def finger(v,l):
    vs=[st(l,f'fl_{v}n_{i}' if i in(2,3) else f'fl_{v}_{i}') for i in range(7)];P=[.22,2.3,3.0,3.0,3.2,.55,3.4];t=.1;S=[];E=[]
    for x,p in zip(vs,P): S.append(round(t,3));e=t+len(x)/SR;E.append(round(e,3));t=e+p
    D=round(t*30)/30;vo=np.zeros(int(D*SR));fx=vo.copy()
    for x,a in zip(vs,S): add(vo,x,a)
    B=.5;ch=[(146.8,220,293.7),(130.8,196,261.6),(116.5,174.6,233),(130.8,196,277.2)]
    i=0
    while i*B<E[4]+1.6: c=ch[(i//4)%4];add(fx,pluck(c[0]/2,.55),i*B,.22);add(fx,pluck(c[(i*2)%3]*2,.3),i*B+B/2,.06);i+=1
    # Denkpausen: leises Ticken; je Schritt Woosh + Klick; vor der Aufloesung Spannungsaufbau, Aufloesung Bass-Schlag + Magie
    for k in (1,2,3,4):
        add(fx,fk('woosh'),S[k]-.18,.16);add(fx,fk('klick'),E[k]+.12,.30)
        for q in np.arange(E[k]+.5,S[k+1]-(1.7 if k==4 else .3),.5): add(fx,fk('klick'),q,.10)
    r=fk('riser1.6');add(fx,r,S[5]-1.6,.20);add(fx,fk('bass'),S[5]-.03,.42);add(fx,fk('magie'),S[5]+.1,.16);n=len(fk('magie'))
    for j in range(int((D-S[6])/B)): c=ch[(j//4)%2];add(fx,pluck(c[0],.5),S[6]+j*B,.2)
    zi=S[6]+2.6
    for j,f0 in enumerate((523,659,784,1047)): add(fx,bell(f0,1.),zi+j*.06,.18)
    finish(f'finger_{v}_{l}',vo,fx,D);json.dump(dict(S=S,E=E,D=D,zi=zi),open(W+f'finger_{v}_{l}.json','w'));print(l,round(D,1),S)
if __name__=='__main__':
    for l in sys.argv[2:] or 'de en es pt fr'.split(): finger(sys.argv[1],l)
