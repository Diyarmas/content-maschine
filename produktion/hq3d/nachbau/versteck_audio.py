import sys;L=sys.argv[1:] or ['de'];sys.argv=['x','none'];exec(open(__file__.replace('versteck_audio','nb_audio')).read().split("if w=='1':")[0])
D=62.3;o=buf(D);S1,S2,S3,LA,RE=30,40.6,46.6,52,55.3
for t in(0,6.2,12,22,35,42.4,48.2,RE,RE+3.4): add(o,whoosh(.4,1300),max(0,t-.05),.4);add(o,bell(523,.7),t+.05,.25)
for k in range(9): add(o,pluck(330*2**([0,2,4,5,7,9,11,12,14][k]/12),.2),.6+k/2.2,.3)
for i in range(4): add(o,pluck(440*2**(i*3/12),.2),15.2+i*.18,.4)
add(o,thud(80,.3),17.8,.5);add(o,bell(784,.6),19.2,.3)
for t in(S1,S2,S3):
    for j in(0,.14,.26,.36): add(o,thud(120-j*60,.16),t+j,.9)
    add(o,bell(147,.9),t,.35)
for a,b in((8,12),(22,30),(35.4,S2),(42.6,S3),(48.4,LA)):
    t=a
    while t<b-.05: add(o,pluck(1300,.03),t,.35);add(o,pluck(980,.03),t+.5,.25);t+=1
add(o,whoosh(1.4,500),LA,.7);[add(o,pluck(98*2**(i/12),.3),LA+.1+i*.14,.4) for i in range(9)]
for i,f in enumerate((523,659,784,1047,1319)): add(o,bell(f,1.4),LA+1.35+i*.07,.4)
t=.05;q=0
while t<D-.3:                                                   # schleichende Nachtmusik
    if not LA-.1<t<LA+1.3:
        r=[110,110,130.8,123.5][(q//16)%4];
        if q%4 in(0,3): add(o,pluck(r,.45),t,.34)
        if q%8 in(2,5): add(o,pluck(r*[3,2.997,3.567][q%3],.22),t,.16)
        if q%2: add(o,hat(.03),t,.09)
    q+=1;t+=.28
for l in L: out('vs_'+l,o,D)
