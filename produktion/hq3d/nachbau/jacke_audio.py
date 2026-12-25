import sys,json;VA=(sys.argv[1:] or ['x'])[0];L=[VA];sys.argv=['x','none'];exec(open(__file__.replace('jacke_audio','nb_audio')).read().split("if w=='1':")[0])
J=json.load(open(f'/home/claude/hq/w/jacke_{VA}.json'));T1=J['START']+J['PER']*J['N'];D=T1+(1.7 if VA=='x' else 4.8);o=buf(D);Z=J['J'][J['ziel']['r']*11+J['ziel']['c']]
def zip_(d,auf,seed):                                            # Reissverschluss: Zahnklicks + Rauschband, steigt (zu) oder faellt (auf)
    s=tt(d);u=s/d;f=(900+1500*u) if auf else (2400-1500*u);n=np.random.default_rng(seed).standard_normal(len(s));c=np.cumsum(70+60*np.sin(np.pi*u))/SR;k=np.exp(-((c%1)*9));ph=np.cumsum(f)/SR
    y=(n*.55+np.sin(6.283*ph)*.5+np.sin(6.283*ph*1.51)*.3)*k*np.minimum(1,np.minimum(s/.02,(d-s)/.03));return y/abs(y).max()
def quak(d,k):                                                   # Frosch: schnelle Pulse, Formant steigt
    s=tt(d);u=s/d;p=(np.sin(6.283*26*s)>.1)*np.exp(-((26*s)%1)*3);y=(np.sin(6.283*np.cumsum(330+260*u)/SR)+.5*np.sin(6.283*np.cumsum(980+500*u)/SR))*p*np.sin(np.pi*u)**.5;return y/abs(y).max()
def ente_(d,k):                                                  # Ente: Saegezahn mit Nasenformant, faellt ab
    s=tt(d);u=s/d;f=np.cumsum(430-150*u)/SR;w=2*(f%1)-1;F=np.fft.rfft(w);q=np.fft.rfftfreq(len(w),1/SR);F*=np.exp(-((q-1250)/420)**2)+.35*np.exp(-((q-2600)/500)**2)+.12;y=np.fft.irfft(F,len(w))*np.minimum(1,np.minimum(s/.012,(d-s)/.09));return y/abs(y).max()
def bell_(d,k):                                                  # Hund: kurzer Beller
    d=min(d,.24);s=tt(d);u=s/d;f=np.cumsum(520*np.exp(-u*1.3)+130*np.sin(np.pi*u))/SR;w=2*(f%1)-1;n=np.random.default_rng(k).standard_normal(len(s))*.5;F=np.fft.rfft(w+n);q=np.fft.rfftfreq(len(w),1/SR);F*=np.exp(-((q-820)/520)**2)+.3*np.exp(-((q-2100)/600)**2);y=np.fft.irfft(F,len(w))*np.minimum(1,s/.008)*np.exp(-u*2.6);return y/abs(y).max()
def quietsch(d,k):                                               # Tuer: Knarzen mit springender Tonhoehe
    s=tt(d);u=s/d;f=np.cumsum((520+240*np.sin(np.pi*u*(1.6 if k%2 else 1.1))+60*np.sign(np.sin(6.283*19*s)))/SR);y=(np.sin(6.283*f)+.6*np.sin(6.283*f*2.02)+.3*np.sin(6.283*f*3.1))*(.55+.45*np.sin(6.283*43*s))*np.minimum(1,np.minimum(s/.03,(d-s)/.06));return y/abs(y).max()
KL={'x':lambda d,k:zip_(d,k%2==0,k),'frosch':quak,'ente':ente_,'hund':bell_,'tuer':quietsch}[VA]
for n in range(J['N']):
    for k,(a,d) in enumerate(Z): add(o,KL(d,k),J['START']+n*J['PER']+a,.62)
add(o,whoosh(.4,1300),0,.3);add(o,bell(659,.6),.1,.25);add(o,whoosh(.4,1300),T1-.05,.4);[add(o,bell(h,.9),T1+.05+i*.08,.35) for i,h in enumerate((523,659,784))]
if VA!='x': add(o,whoosh(.35,1300),T1+2.2,.35);[add(o,bell(h,1),T1+2.35+i*.08,.4) for i,h in enumerate((659,784,1047,1319))]
t=.05;q=0
while t<D-.2:                                                    # sehr leise Begleitung, damit der Ton klar bleibt
    v=.07 if J['START']-.1<t<T1 else .2
    add(o,pluck([131,165,196,165][q%4],.2),t,v);q+=1;t+=.425
for l in L: out('jk_'+l,o,D)
