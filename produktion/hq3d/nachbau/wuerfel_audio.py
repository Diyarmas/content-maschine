import sys;sys.argv=['x','none'];exec(open(__file__.replace('wuerfel_audio','nb_audio')).read().split("if w=='1':")[0])
D=38.6;o=buf(D);q=np.random.default_rng(8);RU=[(0,1.5,4.6,7.2,34),(7.2,9.4,17,20.6,420),(20.6,23.8,33.4,38.6,700)]
def klack(f): x=tt(.05);return (np.sin(6.283*f*x)*np.exp(-x*110)+rg.standard_normal(len(x))*np.exp(-x*300)*.5)
for ri,(a,r,z,e,n) in enumerate(RU):
    for i in range(n):
        t=a+(r-a)*min(.98,.18+.8*q.beta(2.2,1.6));add(o,klack((900,1700,2300)[ri]*(.8+.5*q.random())),t,(.5,.13,.10)[ri]*(.5+.5*q.random()))
    if ri: add(o,whoosh(.9,900),a,.35)
    m=(0,3,5)[ri];t=r;k=0
    while t<z-.05:
        u=(t-r)/(z-r);add(o,pluck([147,175,220,262,220,175][k%6]*2**(m/12),.4),t,.2);(k%2==0) and add(o,hat(.03),t,.09);k+=1;t+=.25
    t=r
    while t<z-.1: add(o,bell(1320 if (z-t)>3 else 1760,.10),t,.10 if (z-t)>3 else .22);t+=1.0 if (z-t)>3 else .5
    add(o,whoosh(1.3,1400),z,.4)
    for j,f in enumerate((523,659,784,1047,1319)): add(o,bell(f*2**(m/12),1.3),z+1.2+j*.06,.3)
    add(o,thud(58,.35),z+1.2,.6)
t=35.6;k=0
while t<D-.3: add(o,pluck([262,330,392,523][k%4],.3),t,.14);k+=1;t+=.25
out('wf',o,D)
