import sys;L=sys.argv[1:] or ['de'];sys.argv=['x','none'];exec(open(__file__.replace('graben_audio','nb_audio')).read().split("if w=='1':")[0])
D=12.6;o=buf(D);TF,TA,TB=7.15,9.15,9.95;t=.05
while t<3.1: add(o,thud(150,.08),t,.28);add(o,hat(.04),t+.04,.2);t+=.37
t=.1
while t<TB:  add(o,thud(110,.1),t,.24);t+=.7
x=tt(D);z=(np.sin(6.283*np.cumsum(85+18*np.sin(6.283*23*x))/SR)*.5+.25*np.random.default_rng(3).standard_normal(len(x)))
def st(a,b,g_):
    i,j=int(a*SR),int(b*SR);e=np.minimum(1,np.minimum(np.linspace(0,(b-a)/.06,j-i),np.linspace((b-a)/.12,0,j-i)));o[i:j]+=z[i:j]*e*g_
st(.02,3.7,.055);st(3.7,7.0,.04);add(o,thud(60,.4),3.7,.9);[add(o,bell(1900+j*170,.12),3.75+j*.21,.12) for j in range(14)]
for j in range(4):
    s=tt(.8);y=np.random.default_rng(j).standard_normal(len(s));F=np.fft.rfft(y);f=np.fft.rfftfreq(len(y),1/SR);F*=np.exp(-((f-260)/160)**2);y=np.fft.irfft(F,len(y));add(o,y/abs(y).max()*np.sin(np.pi*s/.8)**2,3.7+j*1.7,.28)
add(o,thud(45,.6),TF,1.1);[add(o,thud(130-j*14,.1),TF+j*.05,.5) for j in range(6)]
s=tt(TA-TF);add(o,np.sin(6.283*np.cumsum(1350*(1-.62*(s/s[-1])))/SR)*np.minimum(1,s*20)*.5,TF+.05,.34)
add(o,thud(70,.4),TA,.9)
for i,f in enumerate((523,659,784,1047,1319)): add(o,bell(f,1.2),TA+.05+i*.07,.38)
for j in range(12): add(o,bell(2100+(j*331)%900,.2),TA+.1+j*.07,.12)
add(o,thud(80,.3),TB,.6);add(o,bell(659,.8),TB+.05,.3);add(o,bell(784,.8),TB+.13,.3)
t=.05;q=0
while t<D-.4:
    if not TF-.02<t<TA: add(o,pluck([131,196,165,196,147,220,175,220][q%8],.2),t,.24);(q%2==0) and add(o,hat(.03),t,.12)
    q+=1;t+=.2
for l in L: out('gb_'+l,o,D)
