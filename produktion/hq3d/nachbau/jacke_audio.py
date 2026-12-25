import sys,json;L=sys.argv[1:] or ['x'];sys.argv=['x','none'];exec(open(__file__.replace('jacke_audio','nb_audio')).read().split("if w=='1':")[0])
J=json.load(open('/home/claude/hq/w/jacke.json'));T1=J['START']+J['PER']*J['N'];D=T1+1.7;o=buf(D);Z=J['J'][J['ziel']['r']*11+J['ziel']['c']]
def zip_(d,auf,seed):                                            # Reissverschluss: Zahnklicks + Rauschband, steigt (zu) oder faellt (auf)
    s=tt(d);u=s/d;f=(900+1500*u) if auf else (2400-1500*u);n=np.random.default_rng(seed).standard_normal(len(s));c=np.cumsum(70+60*np.sin(np.pi*u))/SR;k=np.exp(-((c%1)*9));ph=np.cumsum(f)/SR
    y=(n*.55+np.sin(6.283*ph)*.5+np.sin(6.283*ph*1.51)*.3)*k*np.minimum(1,np.minimum(s/.02,(d-s)/.03));return y/abs(y).max()
for n in range(J['N']):
    for k,(a,d) in enumerate(Z): add(o,zip_(d,k%2==0,k),J['START']+n*J['PER']+a,.62)
add(o,whoosh(.4,1300),0,.3);add(o,bell(659,.6),.1,.25);add(o,whoosh(.4,1300),T1-.05,.4);[add(o,bell(h,.9),T1+.05+i*.08,.35) for i,h in enumerate((523,659,784))]
t=.05;q=0
while t<D-.2:                                                    # sehr leise Begleitung, damit der Ton klar bleibt
    v=.07 if J['START']-.1<t<T1 else .2
    add(o,pluck([131,165,196,165][q%4],.2),t,v);q+=1;t+=.425
for l in L: out('jk_'+l,o,D)
