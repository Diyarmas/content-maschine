import sys;A=sys.argv[1:];sys.argv=['x','none'];exec(open(__file__.replace('seil_audio','nb_audio')).read().split("if w=='1':")[0])
for v in A:
    S=json.load(open(os.path.dirname(os.path.abspath(__file__))+f'/seil/{v}.json'));TF=S['F']/30;D=TF+(5.2 if S.get('liebe') else 3.1);o=buf(D);m=2**((int(v[1:])%7-3)/12);sc=[[262,330,392],[294,370,440],[196,247,294]];lt=[-9]*3;lc=-9;k=0;t=.05
    while t<TF-.1:
        u=t/TF;add(o,pluck([110,110,131,98][(k//8)%4]*m,.25),t,.24)
        if k%4==0: add(o,thud(54,.2),t,.5)
        if k%2: add(o,hat(.03),t,.2)
        if k%8==4: add(o,rg.standard_normal(4000)*np.exp(-np.arange(4000)/700),t,.12)
        k+=1;t+=.25-.05*u
    for f,a,b,i,x,y in S['e']:
        t=f/30
        if a==0 and f>0 and t-lt[b]>.04: add(o,pluck(sc[b][i%3]*2*m,.25),t,.34);lt[b]=t
        if a==1 and t-lc>.045: add(o,pluck(1500+(i*37)%600,.05),t,.16);lc=t
        if a==2:
            add(o,thud(60,.5),t,1.);add(o,rg.standard_normal(16000)*np.exp(-np.arange(16000)/3000),t,.35);add(o,pluck(147,.6),t+.1,.3);add(o,pluck(139,.6),t+.3,.3)
    if S.get('liebe'):
        # Herzschlag, dann warmer Akkord, wenn alle drei zusammenkommen
        for h in(.80,1.02): add(o,thud(56,.32),TF+h,1.)
        for q in(262,330,392,523): add(o,bell(q*m,2.6),TF+1.45,.22)
        for j,f in enumerate((523,659,784,1047,1319,1568)): add(o,bell(f*m,1.6),TF+2.0+j*.09,.30)
        for j in range(12): add(o,pluck([523,659,784,1047,784,659][j%6]*m,.35),TF+2.7+j*.2,.16)
    else:
        for j,f in enumerate((523,659,784,1047,1319)): add(o,bell(f*m,1.4),TF+.25+j*.08,.34)
        for j in range(8): add(o,pluck([523,659,784,1047][j%4]*m,.3),TF+.9+j*.24,.18)
    o=np.tanh(o/np.percentile(abs(o),99.7)*1.2);out('se_'+v,o,D)
