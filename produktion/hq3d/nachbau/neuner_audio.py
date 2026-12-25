import sys;L=sys.argv[1:] or ['x'];sys.argv=['x','none'];exec(open(__file__.replace('neuner_audio','nb_audio')).read().split("if w=='1':")[0])
D=40;o=buf(D)
A=[(7,10.4,11.6,16.2,18.6,20.3,.36,.36),(4,26.2,27.2,28.2,29.4,30.9,.3,.22)]
for t in(0,6,22.2,32.3): add(o,whoosh(.4,1300),max(0,t-.05),.4);add(o,bell(659,.6),t+.05,.25)
for k in range(10): add(o,pluck(392*2**([0,2,4,5,7,9,11,12,14,16][k]/12),.2),6.52+k*.32,.4)
for n,f,tr,l,r,e,a,b in A:
    add(o,whoosh(.3,700),f,.4);add(o,thud(120,.2),f+.45,.7);add(o,pluck(220,.3),tr,.4)
    for k in range(n-1): add(o,bell(523*2**(k*2/12),.35),l+k*a,.4)
    for k in range(10-n): add(o,bell(784*2**(k*2/12),.35),r+k*b,.4)
    for i,h in enumerate((523,659,784,1047,1319)): add(o,bell(h,1.2),e+i*.06,.38)
for k in range(5): add(o,pluck(880 if k<3 else 1175,.12),34.1+k,.6);add(o,thud(90,.1),34.1+k,.4)
add(o,bell(1047,1),39.1,.45)
t=.05;q=0
while t<D-.3:
    add(o,pluck([196,247,294,247,220,262,330,262][q//2%8],.2),t,.2)
    if q%4==0: add(o,thud(95,.1),t,.25)
    if q%2: add(o,hat(.03),t,.1)
    q+=1;t+=.2
for l in L: out('nt_'+l,o,D)
