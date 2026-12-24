import sys;A=sys.argv[1:];sys.argv=['x','none'];exec(open(__file__.replace('schulte_audio','nb_audio')).read().split("if w=='1':")[0])
D=58;TB,TG,TZ,TW,TE=7.4,11,36,37.6,50.6
for v in A:
    r=0 if v=='original' else int(v[1:])%6-2;m=2**(r/12);o=buf(D);tune(o,.05,TB-.1,.26,.14)
    for i in range(3): add(o,bell(660*m,.35),TB+.6+i,.4);add(o,thud(90,.2),TB+.6+i,.5)
    for i,f in enumerate((784,1047,1319)): add(o,bell(f*m,.9),TG+i*.03,.35)
    add(o,thud(70,.4),TG,.8)
    for k in range(50):                                    # ruhiger Puls, zieht zum Ende an
        t=TG+k*.5;add(o,pluck([110,110,131,98][(k//8)%4]*m,.4),t,.24)
        if k%2==0: add(o,pluck(1500,.04),t,.14 if k<40 else .4)
        else: add(o,hat(.03),t,.14)
        if k>=40: add(o,pluck(880*m,.09),t,.22)
    add(o,bell(330*m,1),TZ,.45);add(o,bell(247*m,1),TZ+.12,.4);add(o,thud(60,.5),TZ,.8)
    S=[0,2,4,5,7,9,11,12]
    for n in range(25): add(o,pluck(392*m*2**((S[n%7]+12*(n//7))/12)*(.5 if n>20 else 1),.3),TW+n*.48,.24);add(o,bell(392*m*2**((S[n%7]+12*(n//7))/12)/2,.3),TW+n*.48,.12)
    for i,f in enumerate((523,659,784,1047,1319)): add(o,bell(f*m,1.2),TW+24*.48+.1+i*.06,.28)
    add(o,whoosh(.4,1500),TE-.1,.35);tune(o,TE,D-.3,.26,.14);out('sch_'+v,o,D)
