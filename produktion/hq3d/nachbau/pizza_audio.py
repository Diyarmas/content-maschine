import sys;sys.argv=['x','none'];exec(open(__file__.replace('pizza_audio','nb_audio')).read().split("if w=='1':")[0])
TB,TC,TD,TS,TE,Q=4.6,10.2,16,18.6,22.4,1.55;TF=TE+8*Q+.9;D=TF+6.5
for v,r in (('pizza',0),('pilz',3)):
    o=buf(D);m=2**(r/12);S=[262,330,392,523,440,392,349,330];t=.05;k=0
    while t<D-.4:
        if not TD+.6<t<TS-.1:
            add(o,pluck(S[k%8]*m*(1.5 if t>TF else 1),.3),t,.15)
            if k%4==0: add(o,pluck(S[0]*m/2,.6),t,.24);add(o,thud(58,.2),t,.3)
            if k%2: add(o,hat(.03),t,.13)
        k+=1;t+=.26
    for i in range(4): add(o,whoosh(.4,2100),.95+i*.55,.45);add(o,thud(120,.1),1.4+i*.55,.4)
    add(o,pluck(147,.5),3.1,.4);add(o,pluck(139,.5),3.3,.4)
    for i in range(8): add(o,whoosh(.35,1300+i*60),TB+.65+i*.56,.3);add(o,pluck(520+i*55,.12),TB+1.1+i*.56,.3)
    for i in range(5): add(o,bell(900+i*60,.15),TC+.5+i,.26)
    add(o,thud(90,.3),TD+.6,.7)
    for i in range(4): add(o,pluck([300,340][i%2],.2),TD+.8+i*.45,.2)
    for i,f in enumerate((523,659,784,1047)): add(o,bell(f*m,1.2),TS+i*.07,.3)
    P=[523,587,659,698,784,880,988,1047]
    for i in range(8):
        a=TE+.3+i*Q;add(o,whoosh(.5,1200),a+.2,.3);add(o,bell(P[i]*m,.6),a+.72*Q,.32);add(o,thud(90,.15),a+.7*Q,.5)
    for a in (TB,TC,TE,TF): add(o,whoosh(.4,1500),a-.1,.3)
    out('pi_'+v,o,D)
