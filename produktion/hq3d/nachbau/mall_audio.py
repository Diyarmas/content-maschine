import sys;L=sys.argv[1:] or ['x'];sys.argv=['x','none'];exec(open(__file__.replace('mall_audio','nb_audio')).read().split("if w=='1':")[0])
D=10.2;o=buf(D);x=np.arange(len(o))/SR;R=np.random.default_rng(5).standard_normal(len(x));F=np.fft.rfft(R);f=np.fft.rfftfreq(len(R),1/SR);m=np.fft.irfft(F*np.exp(-((f-480)/260)**2),len(R));o+=m/abs(m).max()*.05*(1+.4*np.sin(6.283*.7*x))
add(o,whoosh(.4,1400),0,.35);t=.05;q=0
while t<D-.3:
    add(o,pluck([262,330,392,330,294,349,440,349][q%8],.22),t,.3)
    if q%2==0: add(o,pluck([131,131,147,175][q//2%4],.3),t,.3)
    else: add(o,hat(.03),t,.14)
    q+=1;t+=.24
for a in(2.2,4.9,7.6):
    s=tt(.5);add(o,np.sin(6.283*np.cumsum(700+260*np.sin(6.283*7*s))/SR)*np.minimum(1,np.minimum(s/.04,(.5-s)/.1)),a,.13)
for l in L: out('ml_'+l,o,D)
