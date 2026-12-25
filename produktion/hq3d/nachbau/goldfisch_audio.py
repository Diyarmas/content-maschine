import sys;sys.argv=['x','none'];exec(open(__file__.replace('goldfisch_audio','nb_audio')).read().split("if w=='1':")[0])
D=29.3;o=buf(D);q=np.random.default_rng(5);n=lp(rg.standard_normal(int(D*SR)),260);n/=abs(n).max();x=np.arange(len(n))/SR;add(o,n*(.35+.35*np.clip(x/18,0,1))*np.clip((23-x)/1,.25,1),0,.35)
for i in range(46): a=q.random()*20;f=500+q.random()*700;d=tt(.09);add(o,np.sin(6.283*(f*d+2600*d*d))*np.exp(-d*30),a,.09*(1-a/28))
# Tiefer Puls, wird schneller
t=0;k=0
while t<20.6:
    f=[110,98,87,82][(k//4)%4]*(1-.012*t);add(o,pluck(f,.8),t,.3);
    if k%2==0: add(o,pluck(f*3,.5),t+.02,.09)
    t+=.62-.017*t;k+=1
t=13.
while t<20.4: add(o,bell(1480,.12),t,.10);t+=.62-.017*t
for a,b in((9.9,13.1),(18.3,20.5)):
    x=tt(b-a);s=(np.sin(6.283*np.cumsum(38+16*np.sin(3.14*x/(b-a)))/SR)+.5*np.sin(6.283*np.cumsum(57+20*np.sin(3.14*x/(b-a)))/SR))*np.sin(3.14*x/(b-a))**1.5;add(o,s,a,.55);add(o,whoosh(1.6,300),a+(b-a)*.3,.3)
add(o,whoosh(1.7,900),20.7,.3)
for i in range(40): add(o,pluck(600+i*14,.05),22.65+i*.011,.10)
for i,f in enumerate((440,554,659)): add(o,bell(f,.5),23+i*1.06,.4)
for i in range(6): add(o,thud(900,.03),23.5+i*.53,.12)
for i,f in enumerate((523,659,784,1047,1319)): add(o,bell(f,1.6),26.2+i*.06,.32)
add(o,thud(60,.4),26.2,.6);t=27.;k=0
while t<D-.3: add(o,pluck([262,330,392,523][k%4],.3),t,.13);t+=.24;k+=1
out('go',o,D)
