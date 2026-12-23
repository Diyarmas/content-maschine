import sys;A=sys.argv[1:] or ['zwei','drei'];sys.argv=['x','none'];exec(open(__file__.replace('turm_audio','nb_audio')).read().split("if w=='1':")[0])
import subprocess,json as j2,os
for v,r in [(v,{'zwei':0,'drei':-3}.get(v,sum(map(ord,v))%9-4)) for v in A]:
    S=j2.loads(subprocess.run(['node','--input-type=module','-e',f"import {{sim}} from '{os.path.dirname(os.path.abspath(__file__))}/turm_sim.js';console.log(JSON.stringify(sim('{v}')))"],capture_output=True,text=True).stdout)
    TE=S['TE'];D=TE+4.2;o=buf(D);m=2**(r/12);C=[147,147,175,147,196,175,147,131];t=.05;k=0
    while t<TE-.15:
        u=t/TE;add(o,pluck(C[k%8]*m*(2 if k%2 else 1),.22),t,.13)
        if k%4==0: add(o,thud(52,.22),t,.4)
        if k%2: add(o,hat(.03),t,.13+.1*u)
        k+=1;t+=.26 if t<TE*.57 else .2 if t<TE*.85 else .13
    # Kugeltakt rechts: Einzelkugel hoerbar
    t=0.0
    while t<12: add(o,pluck(420*m,.07),t,.18*(1-t/14));t+=1/S['r']
    for i,a in enumerate([x for x in S['T'][0][1:-1] if x<TE]): 
        if a>.35 or i%3==0: add(o,thud(110,.12),a,.22)
    for i,a in enumerate([x for x in S['T'][1][1:] if x<=TE+.001]): add(o,bell(330*m*2**(i/11),.35),a,.3 if i<14 else .22);add(o,whoosh(.18,1500+60*i),a-.03,.16)
    add(o,thud(45,.6),TE,.9)
    for i,f in enumerate((523,659,784,1047,1319)): add(o,bell(f*m,1.4),TE+.05+i*.07,.28)
    t=TE+1;k=0
    while t<D-.4: add(o,pluck([262,330,392,523][k%4]*m,.3),t,.16);k+=1;t+=.26
    out('tu_'+v,o,D);print(v,TE,S['pct'],S['rest'],S['H'][:4],S['H'][-1])
