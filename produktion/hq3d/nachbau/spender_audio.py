import sys;A=sys.argv[1:];sys.argv=['x','none'];exec(open(__file__.replace('spender_audio','nb_audio')).read().split("if w=='1':")[0])
SP=json.load(open(os.path.dirname(os.path.abspath(__file__))+'/spender_plan.json'));subprocess.run(['python3',os.path.dirname(os.path.abspath(__file__))+'/spender_sim.py']+A,check=True,stdout=subprocess.DEVNULL)
for v in A:
    p=SP[v];D=p['D'];RT=p['RT'];RE=p['RE'];L=p['L'];o=buf(D);r=np.random.default_rng(7);m=2**((sum(map(ord,v))%7-3)/12)
    def cl(t,g,f): x=tt(.05);add(o,np.sin(6.283*f*x)*np.exp(-x*130),t,g)
    cl(.45,.8,1800);du=lambda k:1.9 if k==RE else 1.25 if k>=RE-2 else .8
    for k in range(1,RE+1):
        for n,f0 in ((min(60,p['A']),1500),(min(150,p['M']**k-p['M']**(k-1)),2100)):
            for j in range(n): cl(RT[k-1]+.35+du(k)*r.random(),.10+.12/(1+n/40),f0*(.8+.4*r.random()))
        add(o,thud(110,.15),RT[k-1],.7);add(o,bell(392*m*2**(k/12),.6),RT[k-1],.3);add(o,whoosh(.4,1300),RT[k-1],.25)
    t=.05;k=0
    while t<D-.4:
        add(o,pluck([131,131,165,147][(k//8)%4]*m*(2 if k%2 else 1),.25),t,.15)
        if k%4==0: add(o,thud(55,.2),t,.35)
        if k%2: add(o,hat(.03),t,.15)
        k+=1;t+=.27
    TL=RT[L-1]+1.25;TE=RT[RE-1]+2.15
    for T0 in (TL,TE):
        for j,f in enumerate((523,659,784,1047)): add(o,bell(f*m,1.2),T0+j*.07,.35)
    o=np.tanh(o/np.percentile(abs(o),99.7)*1.2);out('sp_'+v,o,D)
