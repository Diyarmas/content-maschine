import sys;A=sys.argv[1:] or ['x'];sys.argv=['x','none'];exec(open(__file__.replace('robo_audio','nb_audio')).read().split("if w=='1':")[0])
import subprocess as sp,json as J;R=J.loads(sp.run(['node',__file__.replace('robo_audio.py','robo_sim.js'),'zahl',A[0]],capture_output=True,text=True).stdout);VV=23 if A[0]=='x' else R['Z']/14.78
D=19.3;T0=.9;TS=T0+R['S']/VV;TE=T0+R['Z']/VV;o=buf(D);tune(o,0,TE,.2,.14,(392,523,440,587,494,659,440,587,392,494,523,659,587,523,494,440),(98,110,87,98))
n=int((TE-T0)*SR);x=np.arange(n)/SR;m=sum(np.sin(6.283*f*x+3*np.sin(6.283*r*x)) for f,r in((118,1.3),(121,.9),(236,1.7)))*.02;s=lp(np.random.default_rng(1).standard_normal(n),1800)*.05;o[int(T0*SR):int(T0*SR)+n]+=(m+s)*np.minimum(1,x*4)
for t,f in ((TS,(659,784,1047,1319)),(TE,(523,659,784))):
    for i,q in enumerate(f): add(o,bell(q,1),t+i*.07,.34)
for a in (.4,TE+.2): add(o,whoosh(.4,1400),a,.35)
tune(o,TE+.8,D-.2,.2,.13);out('robo' if A[0]=='x' else 'robo_'+A[0],o,D)
