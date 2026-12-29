# advent_plan.py <tag …> : Adventskalender 1–24 (29.12., eigenes Format, 11,8 s): Kamera faehrt auf Tuerchen N, es schwingt in 3D auf, dahinter ein Mini-Raetsel, 3-2-1, Aufloesung. Plan + Ton
# Arten: D = was ist doppelt, Z = wie viele X, S = wem gehoert der Schatten, A = eins ist anders (Farbe), M = was war vorhin nicht da
import sys,json,numpy as np
from klang import Spur
AUF,CD,SOL,N=1.15,6.2,8.45,354
PR=['baum','glocke','stange','lebk','kerze','strumpf','stern'];KU=[f'ku{i}' for i in range(8)];PA=[f'pa{i}' for i in range(6)];W=lambda w,o=():[f'{w}/{i}' for i in range(10) if i not in o]
MW=[f'mwinter/{i}' for i in(0,1,2,3,4,6,8,9)]
T={1:('D',PR+['ku0','pa0','schnee/0','mwinter/3','tasse/0'],12),2:('Z','ku',['stern','lebk','baum']),3:('S',W('schnee')),4:('A','ku0',12,34),5:('M',PR+['ku1','pa1','mwinter/2']),
6:('D',W('tasse'),9),7:('Z','stange',['strumpf','kerze','glocke']),8:('S',PR+['mwinter/3','mwinter/8','pa3']),9:('A','tasse/1',12,-30),10:('M',MW+['schnee/2']),
11:('D',W('schnee'),9),12:('Z','pa',['baum','lebk','mwinter/0']),13:('S',W('eule')),14:('A','lebk',16,28),15:('M',KU),
16:('D',KU+PR+['pa2','pa3'],12),17:('Z','stern',['glocke','ku4','tasse/2']),18:('S',W('dino')),19:('A','baum',16,-26),20:('M',PR+PA[:3]),
21:('D',MW+PR+['pa4'],12),22:('Z','schnee',['mwinter/2','ku5','pa4']),23:('S',W('hut')),24:('A','pa0',16,-24)}
VER=[24,7,13,2, 10,18,5,21, 3,15,23,9, 17,1,12,19, 8,22,4,14, 20,11,16,6] # Lage der Nummern im Kalender (4x6)
for a in sys.argv[1:]:
    n=int(a);c=T[n];rg=np.random.default_rng(9900+n*17);J=dict(nr=n,art=c[0],ver=VER,auf=AUF,cd=CD,sol=SOL,n=N)
    if c[0]=='D':
        k=c[2];sp=3;m=[c[1][i] for i in rg.permutation(len(c[1]))][:k-1];d=m[0];z=m+[d]
        while 1:
            q=[z[i] for i in rg.permutation(k)];p=[i for i in range(k) if q[i]==d];e=[(i//sp,i%sp) for i in p]
            if abs(e[0][0]-e[1][0])+abs(e[0][1]-e[1][1])>=3: break
        J.update(b=q,l=p,loes=d)
    elif c[0]=='Z':
        G=24;x=int(rg.integers(7,12));fam=dict(ku=KU,pa=PA,schnee=W('schnee')).get(c[1],[c[1]]);A=[fam[int(rg.integers(len(fam)))] for _ in range(x)]+[c[2][int(i)] for i in rg.integers(len(c[2]),size=G-x)]
        q=[A[i] for i in rg.permutation(G)];J.update(b=q,l=[i for i in range(G) if q[i] in fam],loes=x,x=c[1],jx=[round(float(v),3) for v in rg.uniform(-1,1,G)],jy=[round(float(v),3) for v in rg.uniform(-1,1,G)],jr=[round(float(v),3) for v in rg.uniform(-.3,.3,G)])
    elif c[0]=='S': m=[c[1][i] for i in rg.permutation(len(c[1]))][:4];r=int(rg.integers(4));J.update(b=m,l=[r],loes='ABCD'[r])
    elif c[0]=='A': k=c[2];sp=4 if k==16 else 3;z=int(rg.integers(sp,k-sp));J.update(b=[c[1]]*k,l=[z],loes=z+1,dreh=c[3])
    else:
        m=[c[1][i] for i in rg.permutation(len(c[1]))][:6];zeig=m[:5];neu=m[5];o=[zeig[i] for i in rg.permutation(5)[:3]]+[neu];o=[o[i] for i in rg.permutation(4)];J.update(b=zeig,o=o,l=[o.index(neu)],loes='ABCD'[o.index(neu)]+' '+neu,zu=3.95,auf2=4.75)
    json.dump(J,open(f'/home/claude/hq/w/advent_{n}.json','w'))
    s=Spur(N/30,20+n);s.bett(.62,AK=((262,330,392),(220,262,330),(175,220,262),(196,247,294)))
    for k in range(12): # leises Schellengelaeut
        for f in(3150,4230,5400): s.ding(.25*k+.02,f,.012 if k%2 else .02)
    s.woosh(.5,.6,.16);s.schlag(AUF-.03,.3);s.woosh(AUF,.45,.18,False);s.fanfare(AUF+.32,.07)
    if c[0]=='M': s.woosh(3.95,.35,.18);s.schlag(4.3,.5);s.woosh(4.75,.4,.18,False)
    for k in range(3): s.klick(CD+.75*k,880+110*k,.25)
    s.schlag(SOL,.4);s.fanfare(SOL,.15);s.aus(f'/home/claude/hq/w/advent_{n}_1.wav');print(n,c[0],J['loes'])
