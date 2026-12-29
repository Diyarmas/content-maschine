# folge_plan.py <welt …> : „Merk dir die Reihenfolge!“ (29.12., eigenes Format, ~13 s): sieben Figuren fallen nacheinander in eine Kiste, danach „Wer war Nummer k?“, vier zur Auswahl, 3-2-1, Aufloesung. Plan + Ton
import sys,json,numpy as np
from klang import Spur
SCHLECHT={'kater/6','monster/8'}
T0,S=.35,.88
for w in sys.argv[1:]:
    rg=np.random.default_rng(8300+sum((i+7)*ord(c) for i,c in enumerate(w)))
    B=[f'{w}/{i}' for i in range(10) if f'{w}/{i}' not in SCHLECHT];B=[B[i] for i in rg.permutation(len(B))][:7];k=int(rg.integers(2,6)) # gefragt: Platz k (1-basiert), nie der erste oder letzte
    A=[int(i) for i in rg.permutation([i for i in range(7) if i!=k-1])[:3]];p=int(rg.integers(4));A.insert(p,k-1)
    q0=T0+7*S+.35;cd=q0+.9;sol=cd+2.25;n=int(round((sol+2.5)*30))
    json.dump(dict(b=B,k=k,a=A,t0=T0,s=S,q0=round(q0,3),cd=round(cd,3),sol=round(sol,3),n=n),open(f'/home/claude/hq/w/folge_{w}.json','w'))
    s=Spur(n/30,13);s.bett(.7)
    for i in range(7): t=T0+i*S;s.fall(t-.3,.3,.05);s.schlag(t+.12,.34);s.pop(t+.14,400+30*i,.2)
    s.woosh(q0-.3,.35,.16);s.schlag(q0-.05,.4)
    for i in range(4): s.pop(q0+.1+.06*i,440+50*i,.13)
    for i in range(3): s.klick(cd+.75*i,880+110*i,.25)
    s.fanfare(sol,.15);s.schlag(sol,.35);s.aus(f'/home/claude/hq/w/folge_{w}_1.wav');print(w,'Nummer',k,'=','ABCD'[p],B[k-1],round(n/30,1))
