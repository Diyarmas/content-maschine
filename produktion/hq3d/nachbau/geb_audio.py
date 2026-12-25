import sys;sys.argv=['x','none'];exec(open(__file__.replace('geb_audio','nb_audio')).read().split("if w=='1':")[0])
D=json.load(open(W+'geb/run.json'));F1=D['ziel'][0];S0=F1-.55;S1=F1+.12;SL=.38
warp=lambda s: s if s<S0 else S0+(s-S0)/SL if s<S1 else S0+(S1-S0)/SL+(s-S1)
TP=warp(D['ziel'][2])+.75;END=TP+6.2;o=buf(END);r=random.Random(3);OP=D['open'];TO=D['tor']
def ton(f,d=.1): x=tt(d);return np.sin(6.283*f*x)*np.exp(-34*x)*np.minimum(1,x*700)
def pop(f): x=tt(.12);return np.sin(6.283*(f*x+f*2.6*x*x))*np.exp(-30*x)
def clap(): n=rg.standard_normal(int(.16*SR));return (n-np.roll(n,1))*np.exp(-np.arange(len(n))/1500)*.5
def riser(d): x=tt(d);n=lp(rg.standard_normal(len(x)),2500);return n*(x/d)**2.2*.5+np.sin(6.283*(200*x+260*x*x/d))*(x/d)**2*.25
# Musik: Marimba, Tempo steigt je Etappe; waehrend des Haltens ausgeduennt
SEQ=[(392,494,587),(330,392,494),(262,330,392),(294,370,440)];t=.05;k=0
while t<S0:
    st=0 if t<OP[0] else 1 if t<TO[0] else 2 if t<TO[1] else 3 if t<TO[2] else 4
    halt=any(a<=t<b for a,b in zip(TO,OP[1:])) or t<OP[0];q=[.25,.2,.19,.18,.165][st];c=SEQ[(k//16)%4];m=2**([0,0,2,4,5][st]/12)
    f=c[[0,1,2,1,2,0,1,2][k%8]]*m;add(o,pluck(f*(2 if k%4==2 else 1),.22),t,.12 if halt else .15)
    if k%4==0: add(o,thud(56,.24),t,.5 if not halt else .3);add(o,pluck(c[0]/2*m,.35),t,.2)
    if not halt and k%4==2: add(o,clap(),t,.16)
    if k%2: add(o,hat(.03),t,.12)
    k+=1;t+=q
# Kugeln: Klackern, dichter = leiser
last=-1;PENT=[784,880,988,1175,1319,1568,1760]
for e in D['ev']:
    s=e[1];T=warp(s)
    if e[0] in 'hk' and T-last>.03 and T<TP: 
        z=min(1,e[3]/900);add(o,ton(r.choice(PENT)*(1.5 if e[0]=='k' else 1),.05),T,.05+.1*z);last=T
lb=-1
for e in D['ev']:
    T=warp(e[1])
    if e[0]=='b' and T-lb>.05: add(o,bell(660+60*(e[2]%7),.22),T,.13);lb=T
n=0
for e in D['ev']:
    T=warp(e[1])
    if e[0]=='r1': 
        n+=1
        if n%2: add(o,pop(300-40*(n%4)),T,.16)
    if e[0]=='w1' and e[3]%2: add(o,bell(1047+3*e[3],.18),T,.07)
    if e[0] in('w2','w3'): add(o,bell(523*2**(e[3]/(24 if e[0]=='w2' else 9)),.25),T,.2)
    if e[0]=='z' and e[3]<=3: add(o,bell([1047,880,784][int(e[3])-1],1.),T,.35)
add(o,whoosh(.5,1400),OP[0]-.12,.6);add(o,thud(60,.4),OP[0],.8)
for a in OP[1:]: add(o,riser(.8),a-.8,.35);add(o,thud(70,.3),a,.8);add(o,whoosh(.4,1800),a-.05,.5)
for a in TO[1:]:
    add(o,thud(48,.5),a,1.);add(o,glass(),a,.12)
    for i in range(14): add(o,pop(420+20*(i*7%9)),a+.28+i*.055,.17)
for i in range(4): add(o,thud(46,.35),S0+(S1-S0)/SL*i/4,.7)
add(o,riser(TP-warp(S0)),warp(S0),.3)
# Podium
add(o,thud(44,.6),TP,.8)
for i,(d,f) in enumerate(((.05,392),(.25,494),(.5,587))): add(o,bell(f,.5),TP+d+.2,.3);add(o,thud(80,.2),TP+d+.1,.5)
for i,f in enumerate((523,659,784,1047,1319,1568)): add(o,bell(f,1.6),TP+.78+i*.07,.28)
for i in range(60): add(o,clap(),TP+.9+r.random()*3.6,.05+.05*r.random())
t=TP+1.35;k=0
while t<END-.3: add(o,pluck([523,659,784,659,587,784,988,784][k%8],.3),t,.17);(k%4==0) and add(o,thud(56,.24),t,.45);(k%4==2) and add(o,clap(),t,.14);k+=1;t+=.17
out('geb',o,END);print(round(TP,2),round(END,2))
