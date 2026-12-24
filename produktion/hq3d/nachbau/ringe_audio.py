import sys;A=sys.argv[1:];sys.argv=['x','none'];exec(open(__file__.replace('ringe_audio','nb_audio')).read().split("if w=='1':")[0])
D=112;TC,TG,TZ,TE=9.4,12.6,102.6,104
for v in A:
    r=0 if v=='original' else int(v[1:])%7-3;m=2**(r/12);o=buf(D);tune(o,.05,TC-.1,.26,.14)
    for i in range(3): add(o,bell(660*m,.35),TC+.2+i,.4);add(o,thud(90,.2),TC+.2+i,.5)
    for i,f in enumerate((784,1047,1319)): add(o,bell(f*m,.9),TG+i*.03,.35)
    add(o,thud(70,.4),TG,.8);S=[(262,330,392),(220,262,330),(175,220,262),(196,247,294)]
    k=0;t=TG
    while t<TZ-.05:
        c=S[(k//16)%4];hot=t>TZ-10
        add(o,pluck(c[[0,2,1,2][k%4]]*m*(2 if (k//32)%2 else 1),.3),t,.13)
        if k%4==0: add(o,pluck(c[0]*m/2,.6),t,.26);add(o,thud(56,.2),t,.4)
        if k%2: add(o,hat(.03),t,.14)
        if k%8==4: add(o,rg.standard_normal(3500)*np.exp(-np.arange(3500)/700),t,.10)
        if hot and k%2==0: add(o,pluck(1320*m,.08),t,.25)
        k+=1;t+=.25
    for a in (45,60,80): add(o,bell(988*m,.6),TG+a,.25)
    add(o,bell(330*m,1),TZ,.45);add(o,bell(247*m,1),TZ+.12,.4);add(o,thud(60,.5),TZ,.8);add(o,whoosh(.4,1500),TE-.1,.35);tune(o,TE,D-.3,.26,.14);out('ringe_'+v,o,D)
