import sys;sys.argv=['x','none'];exec(open(__file__.replace('pizza_audio','nb_audio')).read().split("if w=='1':")[0])
TB,TC,TC2,TD,TE,TF,TH,D=3.6,8,14.4,21,37.8,44,53,60;Q=2.1
for v,r in (('pizza',0),):
    o=buf(D);m=2**(r/12);S=[262,330,392,523,440,392,349,330];t=.05;k=0
    while t<D-.4:
        c=S[k%8]*m*(1.5 if t>TF else 1)
        add(o,pluck(c,.3),t,.15)
        if k%4==0: add(o,pluck(S[0]*m/2,.6),t,.24);add(o,thud(58,.2),t,.3)
        if k%2: add(o,hat(.03),t,.13)
        k+=1;t+=.26
    for i in range(4): add(o,whoosh(.5,2100),.5+i*.65,.45);add(o,thud(120,.1),1.1+i*.65,.4)
    for i in range(3): add(o,bell(900+i*60,.15),TB+1.2+i,.24)
    for i in range(8): add(o,pluck(700+i*60,.08),TC2+.7+i*.55,.25)
    P=[523,587,659,698,784,880,988,1047]
    for i in range(8):
        a=TD+i*Q;add(o,whoosh(.6,1200),a+.3,.32);add(o,bell(P[i]*m,.7),a+.74*Q,.32);add(o,thud(90,.15),a+.72*Q,.5)
    for i,f in enumerate((523,659,784,1047)): add(o,bell(f*m,1.2),TE+.3+i*.07,.3)
    add(o,whoosh(.9,900),TC+.2,.45);add(o,whoosh(.9,1200),TC+4.2,.4);add(o,whoosh(.8,1500),TE+2.2,.4);add(o,bell(1047,1),TE+3.2,.3)
    for a in (TC2,TF,TH): add(o,whoosh(.4,1500),a-.1,.35)
    out('pi_'+v,o,D)
