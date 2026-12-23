import sys;A=sys.argv[1:];sys.argv=['x','none'];exec(open(__file__.replace('duell_audio','nb_audio')).read().split("if w=='1':")[0])
DV=json.loads(open(__file__.replace('duell_audio.py','duell_varianten.js')).read().split('export const DV=')[1].rstrip().rstrip(';'))
for v in A or ('fib','zwei'):
    E=DV.get(v) or dict(q=0 if v=='fib' else 2,h=1,w=1,T=52.6)
    D=[];a=b=1;s=0
    while s<111e6*E['h']:
        d=a if not E['q'] else round(E['q']**len(D));D.append(d);s+=d;a,b=b,a+b
    T0=1.4;TW=T0+E['T'];dt=(TW-T0)/(len(D) if E['w'] else len(D)-.3);DU=TW+6.3;o=buf(DU);k=0;t=.05;sc=[262,330,392,494,440,392,330,294]
    while t<TW:  # Musik zieht an
        u=t/TW;add(o,pluck(sc[k%8]*(1 if u<.75 else 1.122),.3),t,.12);
        if k%2==0: add(o,thud(58,.2),t,.35)
        if k%4==0: add(o,pluck(131 if (k//8)%2 else 98,.5),t,.2)
        if k%2: add(o,hat(.03),t,.2)
        k+=1;t+=.27-.09*u
    r=np.random.default_rng(3)
    for i in range(int(21*(TW-T0))): add(o,pluck(900+r.random()*900,.035),T0+(TW-T0)*r.random(),.035)
    for i in range(len(D) if E['w'] else len(D)-1):
        q=i/(len(D)-1);add(o,thud(150-90*q,.12+.35*q),T0+(i+1)*dt,.25+.75*q);add(o,bell(500+500*q,.3),T0+(i+1)*dt,.08+.12*q)
    for i,f in enumerate((523,659,784,1047,1319)): add(o,bell(f,1.3),TW+.05+i*.08,.35)
    add(o,rg.standard_normal(26000)*np.exp(-np.arange(26000)/5200),TW,.35);add(o,whoosh(.5,1500),TW+2.0,.4)
    for i in range(14): add(o,pluck([523,659,784,659][i%4],.35),TW+2.3+i*.27,.14)
    out('duell_'+v,o,DU);print(v,len(D),D[-1],DU)
