import sys,json;L=sys.argv[1:] or ['x'];sys.argv=['x','none'];exec(open(__file__.replace('plus_audio','nb_audio')).read().split("if w=='1':")[0])
D=61.2;o=buf(D);K=json.load(open('/home/claude/hq/w/plus_klang.json'));K={k:[t+1.2 for t in v] for k,v in K.items()};_add=add
def add(b,x,t,g=1.): return _add(b,x,t-1.2 if t>6 else t,g)
for t in K['r1']+K['r2']: add(o,thud(170,.07),t,.5);add(o,pluck(420,.05),t,.3)          # gleicher Klang fuer weiss und schwarz
for t in(0,23.8,28.6,31.4,39.4,47.2,51.4,56.2): add(o,whoosh(.4,1300),max(0,t-.05),.4);add(o,bell(587,.6),t+.05,.22)
add(o,bell(784,.6),3.9,.4);add(o,bell(1047,.8),5.0,.4);add(o,thud(60,.5),23.8,1)
for j in range(3): add(o,pluck(880,.1),24.1+j*.8,.4)
for i,h in enumerate((659,784,1047)): add(o,bell(h,1),26.2+i*.08,.4)
add(o,pluck(196,.6),29.1,.6);add(o,pluck(185,.6),29.3,.6);[add(o,pluck(700+100*(j%2),.06),31.9+j*.5,.25) for j in range(14)]
add(o,thud(65,.5),53.6,.9);add(o,pluck(147,.7),53.6,.6)
s=tt(1.1);add(o,(np.sign(np.sin(6.283*415*s))+np.sign(np.sin(6.283*523*s)))*.2*np.minimum(1,np.minimum(s/.03,(1.1-s)/.1)),58.9,.22)
add=_add
t=.05;q=0
while t<D-.3:
    v=.22 if not 5<t<22.6 else .16
    add(o,pluck([110,165,131,165,98,147,131,147][q//2%8],.24),t,v)
    if q%2: add(o,hat(.03),t,.09)
    q+=1;t+=.24
for l in L: out('pl_'+l,o,D)
