import sys;L=sys.argv[1:] or ['x'];sys.argv=['x','none'];exec(open(__file__.replace('sink_audio','nb_audio')).read().split("if w=='1':")[0])
D=16.6;o=buf(D);add(o,whoosh(1.2,700),.1,.35)
for j in range(4): add(o,thud(150-j*18,.12),1.5+j*.03,.5)
add(o,pluck(900,.12),1.66,.5);add(o,pluck(780,.12),1.68,.5);add(o,bell(1047,.6),1.75,.3)
add(o,thud(80,.25),4.74,.8);add(o,bell(880,.6),4.76,.3)
for i in range(22): add(o,pluck(600+i*20,.05),5.05+i*.145,.25)
add(o,thud(75,.25),8.2,.8);add(o,bell(784,.6),8.22,.3);add(o,pluck(196,.4),8.35,.5);add(o,pluck(185,.4),8.55,.5)
add(o,whoosh(.8,500),9.0,.5)
for i in range(18): add(o,pluck(330+i*25,.06),9.95+i*.128,.35)
add(o,thud(55,.5),12.22,1);add(o,bell(1047,.9),12.25,.35);add(o,whoosh(.4,1200),12.5,.4);add(o,pluck(900,.12),13.27,.4);add(o,pluck(780,.12),13.3,.4)
add(o,whoosh(.5,900),14.4,.4)
for i,h in enumerate((523,659,784,1047,1319)): add(o,bell(h,1.3),14.7+i*.07,.42)
t=.05;q=0
while t<D-.3:
    if not 9.4<t<12.2: add(o,pluck([110,165,220,165,131,196,262,196][q%8],.24),t,.26);(q%2) and add(o,hat(.03),t,.12)
    elif q%2==0: add(o,pluck([82,98][q//4%2],.4),t,.4)
    q+=1;t+=.22
for l in L: out('sink_'+l,o,D)
