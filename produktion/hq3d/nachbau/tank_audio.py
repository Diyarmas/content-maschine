import sys;A=sys.argv[1:];sys.argv=['x','none'];exec(open(__file__.replace('tank_audio','nb_audio')).read().split("if w=='1':")[0])
D=29;TP=8.2;TE=23
TV=json.loads(open(__file__.replace('tank_audio.py','tank_varianten.js')).read().split('export const TV=')[1].rstrip().rstrip(';'))
for n,(v,root) in enumerate([('duo',0),('drei',2),('bauch',-2)]+[(k,x['r']) for k,x in TV.items()]):
    if A and v not in A: continue
    o=buf(D);k=0;t=.05;S=[262,330,392,330,294,349,440,349];m=2**(root/12)
    while t<D-.6:
        add(o,pluck(S[k%8]*m*(2 if k%16>11 else 1),.35),t,.13)
        if k%4==0: add(o,pluck(S[(k//4)%4]*m/2,.55),t,.2);add(o,thud(58,.2),t,.3)
        if k%4==2: add(o,hat(.04),t,.22)
        k+=1;t+=.27
    for i in range(3): add(o,bell(880,.3),5.2+i,.3)
    add(o,thud(200,.1),TP,.9);add(o,pluck(180,.12),TP,.6)
    N=int((TE-TP)*SR);x=rg.standard_normal(N);F=np.fft.rfft(x);q=np.fft.rfftfreq(N,1/SR);F*=np.exp(-((np.log(q+1)-np.log(1500))/.8)**2);w=np.fft.irfft(F,N);w/=abs(w).max();u=np.linspace(1,0,N);add(o,w*np.sqrt(u)*(.8+.2*np.sin(np.arange(N)/SR*37)),TP,.34)
    r=np.random.default_rng(n)
    for i in range(70): add(o,np.sin(6.283*(500+r.random()*700)*tt(.05)*(1+tt(.05)*6))*np.exp(-60*tt(.05)),TP+r.random()*(TE-TP),.10)
    for a in (14,19): add(o,whoosh(.4,1400),a-.1,.3)
    for i in range(6): add(o,pluck(784,.08),TE-1.5+i*.25,.2)
    for i,f in enumerate((523,659,784,1047,1319)): add(o,bell(f*m,1.2),TE+.05+i*.07,.3)
    out('tank_'+v,o,D)
