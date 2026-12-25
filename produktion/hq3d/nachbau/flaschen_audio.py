import sys;L=sys.argv[1:] or ['x'];sys.argv=['x','none'];exec(open(__file__.replace('flaschen_audio','nb_audio')).read().split("if w=='1':")[0])
D=81.6;o=buf(D)
for t in(0,6.4,9.4,15.4,19,22.4,26.6,31,37.4,43.2,47.4,54,59.6,71.2,76.6): add(o,whoosh(.4,1300),max(0,t-.05),.35);add(o,bell(587,.6),t+.05,.22)
for i in range(26): add(o,pluck(500+i*30,.05),9.8+i*.13,.25)
add(o,pluck(196,.5),13.3,.6);add(o,pluck(147,.6),13.5,.6)
for i in range(10): add(o,bell(523*2**([0,2,4,5,7,9,11,12,14,16][i]/12),.5),15.75+i*.09,.35)
for i in range(4): add(o,pluck(440*2**(i*3/12),.2),19.2+i*.12,.4);add(o,bell(660+i*110,.4),22.75+i*.35,.3);add(o,bell(523*2**(i*5/12),.7),37.75+i*.75,.45)
for i in range(8): add(o,whoosh(.25,1800),26.9+i*.35,.2)
[add(o,bell(h,1),31.85+i*.08,.35) for i,h in enumerate((659,784,1047))]
for i in range(24): add(o,pluck(700+(i*97)%500,.04),43.4+i*.13,.18)
for i in range(10): add(o,pluck(600+60*i,.08),47.9+i*.12,.35)
add(o,bell(1047,.8),50.8,.4)
for i in range(10): add(o,pluck(880 if '1010011010'[i]=='1' else 330,.2),60.5+i,.6);add(o,thud(90,.15),60.5+i,.5)
for i,h in enumerate((523,659,784,1047,1319)): add(o,bell(h,1.3),71.2+i*.07,.4)
t=.05;q=0
while t<D-.3:
    add(o,pluck([131,196,165,196,110,165,131,165,147,220,175,220,123,196,147,196][q//2%16],.22),t,.2)
    if q%2: add(o,hat(.03),t,.09)
    if q%8==0: add(o,thud(80,.12),t,.25)
    q+=1;t+=.22
for l in L: out('fl10_'+l,o,D)
