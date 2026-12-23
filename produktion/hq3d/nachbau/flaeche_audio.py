import sys;A=sys.argv[1:] or ['kaffee'];sys.argv=['x','none'];exec(open(__file__.replace('flaeche_audio','nb_audio')).read().split("if w=='1':")[0])
import subprocess,json as j2,os
for v in A:
    S=j2.loads(subprocess.run(['node','--input-type=module','-e',f"import {{sim,RUN}} from '{os.path.dirname(os.path.abspath(__file__))}/duo_sim.js';const s=sim(RUN['{v}'][0],false,RUN['{v}'][1]);console.log(JSON.stringify({{EV:s.EV,win:s.win}}))"],capture_output=True,text=True).stdout)
    TW=S['win']['at'];D=TW+4.6;o=buf(D);sc=([392,440,523,587,659,784],[196,220,262,294,330,392]);lt=[-9,-9];k=[0,0]
    for e in S['EV']:
        t=e[0]
        if e[1]=='hit' and t-lt[e[2]]>.055: a=e[2];add(o,pluck(sc[a][k[a]%6]*(1+.0*k[a]),.12),t,.2);k[a]+=1 if (k[a]*7)%5 else 2;lt[a]=t
        elif e[1]=='wall': add(o,thud(140,.05),t,.12)
        elif e[1]=='pick':
            for i,f in enumerate((523,784,1047) if e[2]==0 else (392,587,784)): add(o,bell(f,.6),t+i*.06,.3)
            add(o,whoosh(.35,1500),t,.35)
            if e[3] in('hole','giant','wreck'): add(o,thud(48,.6),t+.1,.8)
            if e[3]=='wave': add(o,whoosh(2.4,900),t,.5)
        elif e[1]=='shot': add(o,pluck(880,.05),t,.08)
        elif e[1]=='worm': add(o,whoosh(.2,2600),t,.35)
    t=.05;q=0
    while t<TW-.2:
        add(o,pluck([98,98,117,131][(q//8)%4],.3),t,.17)
        if q%2: add(o,hat(.03),t,.12)
        if q%4==0: add(o,thud(55,.2),t,.28)
        q+=1;t+=.25 if t<54 else .22
    for i,f in enumerate((392,523,659,784,1047)): add(o,bell(f,1.4),TW+.3+i*.08,.35)
    out('fl_'+v,o,D)
