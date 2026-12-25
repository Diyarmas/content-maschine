import sys;A=sys.argv[1:] or ['x','b','c','d'];sys.argv=['x','none'];exec(open(__file__.replace('blick_audio','nb_audio')).read().split("if w=='1':")[0])
for v in A:
    D=12.6;o=buf(D);m=2**((sum(map(ord,v))%7-3)/12);t=0;k=0
    while t<12:
        add(o,pluck([196,233,294,349,294,233][k%6]*m,.5),t,.2);
        if k%6==0: add(o,pluck(98*m,1.2),t,.35)
        if k%2: add(o,hat(.03),t,.08)
        t+=.25;k+=1
    q=np.random.default_rng(7)
    for i in range(34): add(o,bell([1568,1865,2349,2794][q.integers(4)]*m,.35),q.random()*12,.035)
    for i in range(12): add(o,thud(900,.03),i,.08+.02*i)
    for i in(9,10,11): add(o,bell(880,.3),i,.3)
    add(o,bell(1175,.7),12,.4)
    out('bl_'+v,o,D)
