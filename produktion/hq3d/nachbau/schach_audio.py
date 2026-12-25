import sys,json;L=sys.argv[1:] or ['x'];sys.argv=['x','none'];exec(open(__file__.replace('schach_audio','nb_audio')).read().split("if w=='1':")[0])
K=json.load(open('/home/claude/hq/w/schach_klang.json'));D=K['end'];o=buf(D);S=K['sieg'];last=-1
for t,c in zip(K['T'],K['c']):
    if t-last<.052: continue
    last=t;add(o,thud(190 if not c else 120,.07),t,.42 if not c else .7);add(o,pluck(1100 if not c else 620,.04),t,.22 if not c else .4)
    if c and t<9: add(o,whoosh(.2,900),t,.3)
for i in range(5): add(o,thud(100,.12),.05+i*.13,.35)
add(o,whoosh(.9,700),2.3,.4);add(o,whoosh(.8,600),K['e1']-.9,.6);add(o,thud(50,.7),K['e1'],1);add(o,bell(330,1.2),K['e1'],.35)
add(o,thud(45,.8),S,1.2)
for i,h in enumerate((523,659,784,1047,1319)): add(o,bell(h,1.4),S+.05+i*.08,.42)
t=.05;q=0
while t<D-.3:                                                   # spannender Puls, in der Jagd schneller
    j=t>K['e1'];st=.2 if j else .25
    if not S-.05<t<S+.15:
        r=([110,110,131,110,147,110,131,123] if j else [98,98,117,98,131,98,117,110])[(q//2)%8]
        add(o,pluck(r,.2),t,.3)
        if q%4==2: add(o,pluck(r*4,.15),t,.14)
        if q%4==0: add(o,thud(70,.12),t,.32)
        if q%2: add(o,hat(.03),t,.1)
    q+=1;t+=st
for l in L: out('schach_'+l,o,D)
