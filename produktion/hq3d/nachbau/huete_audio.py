import sys;sys.argv=['x','none'];exec(open(__file__.replace('huete_audio','nb_audio')).read().split("if w=='1':")[0])
D=33
for v,r in (('klassik',0),('gleich',3),('bunt',-2)):
    o=buf(D);m=2**(r/12);S=[220,262,330,311,294,262,247,208];k=0;t=.05
    while t<D-.4:
        if not 26.3<t<28:
            add(o,pluck(S[k%8]*m,.3),t,.15)
            if k%4==0: add(o,pluck(S[0]*m/2,.6),t,.25);add(o,thud(55,.25),t,.3)
            if k%2: add(o,hat(.03),t,.15)
        k+=1;t+=.3
    for a in (8,10.9,13.8,16,19.4,23): add(o,whoosh(.4,1300),a-.12,.35)
    for i in range(4): add(o,pluck(600+i*120,.1),2.7+i*.12,.25)
    for i,f in enumerate((523,659,784)): add(o,bell(f,.8),23.1+i*.07,.28)
    add(o,pluck(147,.6),24.75,.5);add(o,pluck(139,.6),24.95,.5)
    for i in range(3): add(o,hat(.02),26.5+i*.5,.35)
    for i in range(8): add(o,pluck([392,494,587,784][i%4],.15),28+i*.62,.3)
    out('hu_'+v,o,D)
