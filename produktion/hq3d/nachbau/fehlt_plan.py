# fehlt_plan.py <welt …> : „Wer ist weg?“ (29.12., eigenes Format, 12 s): neun Figuren im Regal merken, Rollladen zu, auf: eine fehlt, Plaetze getauscht. 3-2-1, Aufloesung. Plan + Ton
import sys,json,numpy as np
from klang import Spur
SCHLECHT={'kater/6','monster/8'}
ZU,AUF,CD,SOL,N=4.1,5.35,6.7,8.95,354
for w in sys.argv[1:]:
    rg=np.random.default_rng(7100+sum((i+5)*ord(c) for i,c in enumerate(w)))
    B=[f'{w}/{i}' for i in range(10) if f'{w}/{i}' not in SCHLECHT];B=[B[i] for i in rg.permutation(len(B))][:9];z=int(rg.integers(9))
    while 1: # nach dem Oeffnen steht hoechstens eine Figur noch am alten Platz, und der leere Platz ist nicht der alte Platz der fehlenden
        q=[int(i) for i in rg.permutation(9)]
        if sum(q[i]==i for i in range(9))<=1 and q[z]!=z: break
    json.dump(dict(b=B,z=z,q=q,zu=ZU,auf=AUF,cd=CD,sol=SOL,n=N),open(f'/home/claude/hq/w/fehlt_{w}.json','w'))
    s=Spur(N/30,9);s.bett(.7);s.pop(0,500,.22)
    for k in range(4): s.klick(.6+k*.85,620,.07)
    s.woosh(ZU,.4,.2);s.schlag(ZU+.36,.5);s.woosh(AUF-.05,.4,.2,False);s.pop(AUF+.35,520,.2)
    for k in range(3): s.klick(CD+.75*k,880+110*k,.25)
    s.fall(SOL-.1,.3,.07);s.schlag(SOL+.16,.4);s.fanfare(SOL+.16,.15);s.aus(f'/home/claude/hq/w/fehlt_{w}_1.wav');print(w,'fehlt',B[z])
