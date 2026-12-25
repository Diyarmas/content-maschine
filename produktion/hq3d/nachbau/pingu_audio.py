import sys;L=sys.argv[1:] or ['x'];sys.argv=['x','none'];exec(open(__file__.replace('pingu_audio','nb_audio')).read().split("if w=='1':")[0])
D=6.4;o=buf(D);add(o,whoosh(.4,1500),0,.35);t=.05;q=0
while t<D-.15:
    add(o,bell([523,659,784,659,587,698,880,698][q%8],.35),t,.2);add(o,pluck([131,131,175,196][q//4%4],.25),t,.3) if q%2==0 else add(o,hat(.03),t,.14)
    q+=1;t+=.2
for k,tt_ in enumerate((1.3,2.7,3.9,5.2)): add(o,pluck(900+k*120,.09),tt_,.35);add(o,pluck(1200+k*100,.08),tt_+.09,.35)
for l in L: out('pg_'+l,o,D)
