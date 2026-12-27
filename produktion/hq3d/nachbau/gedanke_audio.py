# Ton „Merk dir eine Karte – deine ist weg“: python3 gedanke_audio.py [l …]
import sys,json,os;H0=os.path.dirname(os.path.abspath(__file__));sys.path[:0]=[H0,H0+'/..',H0+'/../../klang']
from n28_audio import *;from effekte import fx as fk
def go(l):
    vs=[st(l,f'gd_{i}') for i in range(5)];t=.1;S=[];E=[]
    P=[.25+3.0+.35,2.5,2.0,.35,3.4]
    for x,p in zip(vs,P): S.append(round(t,3));e=t+len(x)/SR;E.append(round(e,3));t=e+p
    D=round(t*30)/30;vo=np.zeros(int(D*SR));fx=vo.copy();cd=[round(E[0]+.25+k,3) for k in range(3)];zu=round(E[0]+3.25,3);aus=round(S[2]-.95,3)
    for x,a in zip(vs,S): add(vo,x,a)
    B=.6;ch=[(110,164.8,220),(103.8,155.6,207.7),(98,146.8,196),(92.5,138.6,185)];i=0
    while i*B<aus-.3: c=ch[(i//4)%4];add(fx,pluck(c[0]/2 if i%2 else c[0],.7),i*B,.22);add(fx,pluck(c[(i*2)%3]*2,.35),i*B+B/2,.055);i+=1
    for k,c in enumerate(cd): add(fx,pluck([520,520,780][k],.22),c,.30)
    for k in range(6): add(fx,fk('papier'),zu+k*.07,.16)
    for k in range(5): add(fx,fk('woosh'),zu+.75+k*.32,.09)
    r=fk('riser1.6');add(fx,r,aus-1.6,.16)
    for k in range(5): add(fx,fk('papier'),aus+k*.13,.24)
    add(fx,fk('bass'),S[2]-.03,.40);add(fx,fk('kratzer'),S[3]-.45,.16);add(fx,fk('magie'),S[4]-.1,.13)
    j=S[4]
    while j<D-.4: add(fx,pluck(110,.6),j,.18);j+=B
    finish(f'gedanke_{l}',vo,fx,D);json.dump(dict(S=S,E=E,D=D,cd=cd,zu=zu,aus=aus),open(W+f'gedanke_{l}.json','w'));print(l,round(D,1),S,zu,aus)
for l in sys.argv[1:] or 'de en es pt fr'.split(): go(l)
