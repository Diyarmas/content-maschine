# Ton zu pingul.html (17 s, mit Aufloesung): python3 nachbau/pingul_audio.py x katze …
import sys;L=sys.argv[1:] or ['x'];sys.argv=['x','none'];exec(open(__file__.replace('pingul_audio','nb_audio')).read().split("if w=='1':")[0])
D=17.;CD=8.6;RV=10.8;o=buf(D);add(o,whoosh(.4,1500),0,.35);t=.05;q=0
while t<D-.15:
    f=1.12 if CD<t<RV else 1.
    add(o,bell([523,659,784,659,587,698,880,698][q%8]*f,.35),t,.2 if t<RV else .11);add(o,pluck([131,131,175,196][q//4%4]*f,.25),t,.3) if q%2==0 else add(o,hat(.03),t,.14)
    q+=1;t+=.2
for k,tt_ in enumerate((1.3,2.7,3.9,5.2,6.6,7.7)): add(o,pluck(900+k*120,.09),tt_,.35);add(o,pluck(1200+k*100,.08),tt_+.09,.35)
for i in range(3): add(o,pluck((440,554,659)[i],.25),CD+i*.72,.5)
add(o,whoosh(.7,800),RV-.1,.4)
for k in range(4):
    for i,h in enumerate((523,659,784) if k<3 else (440,392)): add(o,bell(h*(1+.06*k),.7),RV+.25+k*.75+i*.07,.4)
for l in L: out('pgl_'+l,o,D)
