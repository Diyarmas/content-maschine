# zweimal_plan.py <satz> … : „Einer kommt zweimal!“ (29.12., eigenes Format). Satz = p3-Welt (gleiche Art = schwer) oder xNN (gemischt, 13 Figuren). Plan + Ton
import sys,json,os,numpy as np
from klang import Spur
SCHLECHT={'kater/6','monster/8'}
def plan(w):
    rg=np.random.default_rng(4100+sum((i+3)*ord(c) for i,c in enumerate(w)))
    m=w[0]=='x';B=[f'{w}/{i}' for i in range(10) if f'{w}/{i}' not in SCHLECHT]
    if m:
        o=f'x{(int(w[1:])+17-1)%40+1:02d}';B+=[f'{o}/{i}' for i in (1,4,7)]
    B=[B[i] for i in rg.permutation(len(B))];n=len(B)
    while 1:
        z=int(rg.integers(n));a=int(rg.integers(1,5));b=int(rg.integers(a+4,n+1))
        if b<n: break
    r=[i for i in rg.permutation(n) if i!=z];f=[int(x) for x in r];f.insert(a,z);f.insert(b,z)
    assert f.count(z)==2 and all(f.count(i)==1 for i in range(n) if i!=z)
    andere=[int(i) for i in rg.permutation([i for i in range(n) if i!=z])[:5]];A=andere[:];A.insert(int(rg.integers(1,6)),z)
    S=.82;t0=.45;q0=t0+S*(len(f)-1)+.55;cd=q0+.9;sol=cd+2.25;N=int(round((sol+2.6)*30))
    return dict(b=B,f=f,z=z,a=A,pl=[a,b],s=S,t0=t0,q0=round(q0,3),cd=round(cd,3),sol=round(sol,3),n=N)
for w in sys.argv[1:]:
    J=plan(w);json.dump(J,open(f'/home/claude/hq/w/zweimal_{w}.json','w'));D=J['n']/30;s=Spur(D,11);s.bett(.7)
    for k in range(len(J['f'])): s.pop(J['t0']+k*J['s']-.12,360,.15);s.woosh(J['t0']+k*J['s']-.3,.3,.06)
    s.woosh(J['q0'],.4,.15)
    for k in range(6): s.pop(J['q0']+.1+.05*k,440+40*k,.12)
    for k in range(3): s.klick(J['cd']+.75*k,880+110*k,.24)
    s.fanfare(J['sol'],.15);s.schlag(J['sol'],.35);s.aus(f'/home/claude/hq/w/zweimal_{w}_1.wav');print(w,J['pl'],'Nr',J['a'].index(J['z'])+1,round(D,1))
