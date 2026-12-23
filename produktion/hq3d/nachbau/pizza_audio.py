import sys;sys.argv=['x','none'];exec(open(__file__.replace('pizza_audio','nb_audio')).read().split("if w=='1':")[0])
TB,TC,TD=5.4,11,14;TE=TD+8*2.35;TF=TE+4.6;TH=TF+6;D=TH+6
for v,r in (('pizza',0),('torte',3)):
    o=buf(D);m=2**(r/12);S=[262,330,392,523,440,392,349,330];t=.05;k=0
    while t<D-.4:
        c=S[k%8]*m*(1.5 if t>TF else 1)
        add(o,pluck(c,.3),t,.15)
        if k%4==0: add(o,pluck(S[0]*m/2,.6),t,.24);add(o,thud(58,.2),t,.3)
        if k%2: add(o,hat(.03),t,.13)
        k+=1;t+=.26
    for i in range(4): add(o,whoosh(.5,2100),.5+i*.65,.45);add(o,thud(120,.1),1.1+i*.65,.4)
    for i in range(5): add(o,bell(900+i*60,.15),TB+.6+i,.24)
    for i in range(8): add(o,pluck(700+i*60,.08),TC+.8+i*.2,.2)
    P=[523,587,659,698,784,880,988,1047]
    for i in range(8):
        a=TD+i*2.35;add(o,whoosh(.6,1200),a+.3,.32);add(o,bell(P[i]*m,.7),a+.74*2.35,.32);add(o,thud(90,.15),a+.72*2.35,.5)
    for i,f in enumerate((523,659,784,1047)): add(o,bell(f*m,1.2),TE+.3+i*.07,.3)
    for a in (TF,TH): add(o,whoosh(.4,1500),a-.1,.35)
    out('pi_'+v,o,D)
