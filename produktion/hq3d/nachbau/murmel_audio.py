import sys;A=sys.argv[1:];sys.argv=['x','none'];exec(open(__file__.replace('murmel_audio','nb_audio')).read().split("if w=='1':")[0])
PA=dict(LT=[0,.62,1.45,2.35,3.25,4.15,5.05,5.98,6.98,8.0,9.05,10.05,11.4,12.95],rw=15.3,re=16.52,D=16.7,cta=14.6);PB=dict(LT=[.3,.75,1.15,1.55,1.95,2.55,3.2,3.85,4.45,5.75,6.95,7.9,8.85,9.75,10.88],rw=13.5,re=14.2,D=14.3667,cta=10.4)
for v in A:
    p=PA if v=='katze' else PB if v=='gorilla' else PA if len(v)%2 else PB;D=p['D'];LT=p['LT'];o=buf(D);n=len(LT)-1;r=np.random.default_rng(5)
    for i,t in enumerate(LT):
        c=min(34,2**i);sp=.006+.05*min(1,i/9)
        for j in range(c):
            f=(2600-90*i)*(1+.25*(r.random()-.5));x=tt(.12);add(o,(np.sin(6.283*f*x)+.5*np.sin(6.283*f*2.71*x))*np.exp(-x*(70-2*i)),t+abs(r.normal(0,sp)),(.75 if j==0 else .16))
        add(o,thud(150-6*i,.12),t,.55);add(o,bell(262*2**(([0,2,4,7,9][i%5]+12*(i//5))/12),.7),t,.24)
        if i<n: add(o,whoosh(min(.4,(LT[i+1]-t)*.7),900+90*i),t+.1,.1)
    for j,f in enumerate((523,659,784,1047,1319)): add(o,bell(f,1.6),LT[-1]+.04+j*.06,.32)
    k=np.arange(int(D*SR))/SR;o[:len(k)]+=(np.sin(6.283*82.4*k)+.7*np.sin(6.283*123.5*k))*.03*np.clip(k/2,0,1)
    x=tt(p['re']-p['rw']);add(o,np.sin(6.283*np.cumsum(1400-1150*x/x[-1])/SR)*.25*np.sin(np.pi*x/x[-1])**.5,p['rw'],.6)
    for i in range(12): add(o,pluck(1400-90*i,.05),p['rw']+(p['re']-p['rw'])*i/12,.3)
    o=np.tanh(o/abs(o).max()*2.6);out('mu_'+v,o,D)
