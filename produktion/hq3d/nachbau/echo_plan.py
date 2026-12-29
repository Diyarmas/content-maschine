# echo_plan.py <nr …> : „Leicht, Mittel, Schwer, Inferno: Merk dir die Reihenfolge!“ (29.12., eigenes Format, ~26 s). Vier Figuren leuchten nacheinander auf (3, 5, 7, 9 Mal, immer schneller), nach jeder Stufe „Wer war Nummer k?“, 3-2-1, Aufloesung. Plan + Ton
import sys,json,numpy as np
from klang import Spur,SR,t_
W={1:('donut',(0,2,5,8)),2:('eule',(1,3,6,8)),3:('kater',(0,3,6,9)),4:('robo',(0,2,6,9)),5:('eis',(1,4,6,8)),6:('pilz',(0,2,5,7)),7:('monster',(1,4,6,9)),8:('kaktus',(0,4,6,8)),9:('schnecke',(1,2,5,9)),10:('auto',(0,2,3,8)),11:('dino',(0,1,2,3)),12:('ball',(0,1,2,4)),13:('tasse',(0,1,2,4)),14:('falter',(0,1,5,7)),15:('haus',(0,1,2,9)),16:('koffer',(0,1,2,3)),17:('herz',(0,2,3,6)),18:('planet',(1,3,5,6)),19:('trank',(0,1,2,3)),20:('hut',(0,3,7,8)),21:('rakete',(0,2,5,8)),22:('kaefer',(1,3,6,8)),23:('x02',(0,2,5,8)),24:('x07',(1,3,6,8)),25:('x14',(0,3,6,9)),26:('x20',(1,4,6,9)),27:('x27',(1,2,6,9)),28:('x35',(1,3,6,9))}
LN=(3,5,7,9);ST=(.62,.52,.45,.39);NO=(392,494,587,784)
for v in map(int,sys.argv[1:]):
    rg=np.random.default_rng(9100+v*17);w,ix=W[v];t=.3;S=[]
    ks=None
    while ks is None:
        R=[]
        for n in LN:
            q=[int(rg.integers(4))]
            while len(q)<n:
                x=int(rg.integers(4))
                if x!=q[-1]: q.append(x)
            k=int(rg.integers(2,n)) # nie das erste oder letzte Aufleuchten
            R.append((q,k))
        an=[q[k-1] for q,k in R]
        if len(set(an))>=3 and all(a!=b for a,b in zip(an,an[1:])) and all(len(set(q))>=min(3,len(q)) for q,_ in R) and R[1][1]!=R[2][1]!=R[3][1]: ks=R
    for i,(q,k) in enumerate(ks):
        a=t+.55;f=[round(a+j*ST[i],3) for j in range(len(q))];qe=f[-1]+ST[i]+.15;cd=qe+.45;sol=cd+1.5;t=sol+1.0
        S.append(dict(t=round(sol-1.95-len(q)*ST[i]-.15-.55,3),q=q,k=k,f=f,st=ST[i],fr=round(qe,3),cd=round(cd,3),sol=round(sol,3),e=round(t,3)))
    for i in range(1,4): S[i]['t']=S[i-1]['e']
    S[0]['t']=0;n=int(round((t+2.0)*30));json.dump(dict(w=w,i=ix,s=S,n=n,z=round(t,3)),open(f'/home/claude/hq/w/echo_{v}.json','w'))
    s=Spur(n/30,13);s.bett(.42);m=2**([0,2,-2,3,-3,1,4,-1][v%8]/12)
    for j,x in enumerate(S):
        s.woosh(x['t']+.02,.3,.13);s.schlag(x['t']+.12,.4)
        for y,b in zip(x['f'],x['q']): z=t_(.5);f=NO[b]*m;s.add((np.sin(6.283*f*z)+.45*np.sin(12.566*f*z)+.2*np.sin(6.283*3.01*f*z))*np.exp(-7*z)*np.minimum(1,z*300),y,.30)
        s.woosh(x['fr'],.25,.12)
        for c in range(3): s.klick(x['cd']+.5*c,880+110*c,.24)
        s.ding(x['sol'],784*m,.16);s.ding(x['sol']+.07,1175*m,.15)
        if j==3: s.fanfare(x['sol']+.05,.15);s.schlag(x['sol'],.4)
    s.aus(f'/home/claude/hq/w/echo_{v}_1.wav');print(v,w,round(n/30,1),[f"{'ABCD'[q[k-1]]} (Nr. {k} von {len(q)})" for q,k in ks])
