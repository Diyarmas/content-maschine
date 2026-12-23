import sys,json,os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))+'/..')
from lib import *;import lib
P=json.load(open(W+'nb.json'));w=sys.argv[1]
def buf(d): return np.zeros(int(d*SR)+SR*3)
def add(b,x,t,g=1.):
    i=int(round(t*SR));
    if i<0: x=x[-i:];i=0
    x=x[:max(0,len(b)-i)];b[i:i+len(x)]+=x*g;return t+len(x)/SR
def wrap(b,d):
    n=int(d*SR);t=b[n:];b[:len(t)]+=t;return b[:n]
def out(n,b,d,I=-14):
    b=b[:int(d*SR)];b=b/abs(b).max()
    if n in('nb1','nb3','nb10','nb3L','nb3S'): b=np.tanh(b*2.6)
    b=b*.8/abs(b).max();q=wave.open(W+n+'.raw.wav','wb');q.setparams((1,2,SR,0,'NONE',''));q.writeframes((b*32000).astype('<i2').tobytes());q.close()
    subprocess.run(['ffmpeg','-v','error','-y','-i',W+n+'.raw.wav','-af',f'loudnorm=I={I}:TP=-1.5:LRA=9','-ar','44100','-ac','2',W+n+'.wav'],check=True);os.remove(W+n+'.raw.wav')
def lp(x,f):
    F=np.fft.rfft(x);q=np.fft.rfftfreq(len(x),1/SR);return np.fft.irfft(F/(1+(q/f)**4),len(x))
def hat(d=.05): x=tt(d);return np.diff(rg.standard_normal(len(x)+1))*np.exp(-x*90)*.4
def glass():
    x=tt(.7);y=sum(a*np.sin(6.283*f*x+p)*np.exp(-k*x) for f,a,k,p in((2310,.7,9,0),(3620,.6,12,1),(5480,.4,18,2),(7900,.25,30,.5)));return y+.7*rg.standard_normal(len(x))*np.exp(-240*x)
def party(d,bpm=120,root=0):
    b=buf(d);q=60/bpm;k=0
    while k*q/2<d:
        t=k*q/2
        if k%2==0: add(b,thud(62,.25),t,.8)
        else: add(b,hat(),t,.6)
        if k%4==2: add(b,rg.standard_normal(5000)*np.exp(-np.arange(5000)/900),t,.18)
        ch=[(262,330,392),(220,262,330),(175,220,262),(196,247,294)][(k//8)%4]
        for f in ch: add(b,pluck(f*2**(root/12)*(2 if k%3==0 else 1),.3),t,.16)
        add(b,pluck(ch[0]/2*2**(root/12),.3),t,.35);k+=1
    return b
def tune(b,t0,t1,step=.25,g=.16,seq=(262,330,392,330,294,349,440,349,262,330,392,523,392,349,330,294),bass=(131,110,87,98)):
    k=0;t=t0
    while t<t1-.05:
        add(b,pluck(seq[k%len(seq)],.35),t,g)
        if k%4==0: add(b,pluck(bass[(k//8)%4],.5),t,g*1.8)
        if k%2: add(b,hat(.04),t,g*.7)
        k+=1;t+=step
if w=='1':
    F=206;hs=[];f=0
    for n in P['plug']['n']: hs.append(f+n//2);f+=n
    D=F/30;full=party(D,60*14/D)[:int(D*SR)];full/=abs(full).max();mu=lp(full,170)*.22;e=np.zeros(len(full))
    for h in hs:
        a,b=int(h/30*SR),int((h+3)/30*SR);e[a:b]=1
    e=np.convolve(np.r_[e[-300:],e,e[:300]],np.ones(300)/300,'same')[300:-300];o=buf(D);o[:len(full)]=mu*(1-e)+full*e*1.0
    for h in hs: add(o,bell(1175,.3),h/30,.16);add(o,whoosh(.35,700),h/30-.45 if h>14 else h/30-.45+D,.06);add(o,thud(150,.08),h/30,.25)
    out('nb1',wrap(o,D),D)
if w=='3':
    D=432/30;o=buf(D);tune(o,0,D,.2,.13,(196,233,294,233,196,262,311,262));Z=P['quad'];A=Z['A']
    tri=lambda p:(4*abs((p%1)-.5)-1)*A
    for i,z in enumerate(Z['z']):
        pr=None
        for f in range(432):
            s=abs(tri(z['ph']+z['k']*(f-99)/144)-z['c'])<=z['w']/2
            if s and pr is False: add(o,pluck([523,659,784,988][i],.14),f/30,.13)
            pr=s
    for f in(98,242,386):
        for k,q in enumerate((784,988,1175,1568)): add(o,bell(q,.9),f/30+k*.02,.3)
        add(o,thud(90,.3),f/30,.6)
    out('nb3',wrap(o,D),D)
if w=='10':
    D=11;o=buf(D);tune(o,0,D,.25,.11,(392,0.01,330,392,440,0.01,392,330));f=0
    for n in P['cat']['n']:
        im=n-13;fa=im-14;add(o,thud(300,.06),(f+max(2,fa*.35))/30,.3);add(o,thud(260,.06),(f+fa*.8)/30,.35)
        x=tt(14/30);add(o,np.sin(6.283*np.cumsum(1300-800*(x/x[-1])**1.3)/SR)*np.minimum(1,x*30)*.8,(f+fa)/30,.13)
        t=(f+im)/30
        for k in range(7): add(o,glass(),t+[0,.012,.03,.06,.1,.16,.24][k],.34*.75**k)
        add(o,rg.standard_normal(9000)*np.exp(-np.arange(9000)/1300),t,.5);add(o,thud(110,.2),t,.6);f+=n
    out('nb10',wrap(o,D),D)
def seg(n,a=None,b=None):
    r=subprocess.run(['ffmpeg','-v','error','-i',f'/home/claude/hq/nb/{n}.mp3','-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout;x=np.frombuffer(r,np.float32).copy()
    if b is not None: x=x[:int(b*SR)]
    if a: x=x[int(a*SR):]
    return lev(trim(x)).astype(float)
def mix(n,vo,fx,D):
    m=int(D*SR);v=vo[:m];ve=np.convolve(abs(v),np.ones(4000)/4000,'same');out(n,v+fx[:m]*(1-.6*np.minimum(1,ve/.04)),D)
def menv(x,fps=30):
    q=SR//fps;e=[float(np.sqrt((x[i:i+q]**2).mean())) for i in range(0,len(x),q)];m=max(e);return [round(min(1,a/m*1.15),2) for a in e]
if w=='2':
    S=json.load(open(W+'nb2.json'));D=8;o=buf(D);T=S['t'][S['ans']-1]
    for i,t in enumerate(T):
        x=tt(1.1);p=1+.012*(i%3)
        y=sum(a*np.sin(6.283*f*p*x)*np.exp(-k*x) for f,a,k in((2093,.9,6),(2107,.5,7),(5230,.55,11),(8870,.3,20),(11800,.15,30)));y[:900]+=.5*rg.standard_normal(900)*np.exp(-np.arange(900)/60);add(o,y,t,.6)
    out('nb2',wrap(o,D),D,-16)
if w=='4':
    D=22;vo=buf(D);fx=buf(D);add(vo,seg('k0',0,4.4),.12);sg=[(4.9,8.2),(8.2,11.5),(11.5,15.0)];v=[5.35,8.65,11.95];en=[]
    for i in range(3): x=seg(f'k{i+1}');add(vo,x,v[i]);en.append(menv(x));add(fx,thud(70,.25),sg[i][0],.8);add(fx,pluck(1400,.08),sg[i][0],.4)
    cd=[1.1,2.35,3.6]
    for i,t in enumerate(cd): add(fx,pluck([523,523,784][i],.3),t,.5)
    t=add(vo,seg('k0',4.6),15.4);setlang('de');lib.B=lib.B;t2=add(vo,lev(trim(load('schreib_es_in_die_kommentare'))),t+.1);print('Ende Stimme',t2)
    add(fx,whoosh(.5,900),14.8,.4);k=0
    while k*.5<D: add(fx,pluck([110,110,131,104][(k//4)%4],.45),k*.5,.3);add(fx,pluck([330,311][k%2]*1.0,.18),k*.5+.25,.09);k+=1
    mix('nb4',vo,fx,D);json.dump({'dur':D,'seg':sg,'v':v,'env':en,'cd':cd,'end':15.0},open(W+'nb4.json','w'))
if w=='5':
    D=8;o=buf(D);x=tt(D);o[:len(x)]+=(np.sin(6.283*55*x)+.5*np.sin(6.283*82.5*x))*.10*(1+.3*np.sin(6.283*x/2))
    for k in range(16): add(o,pluck([220,220,262,208][(k//4)%4],.3),k*.5,.16);add(o,hat(.03),k*.5+.25,.12)
    for k in range(8): add(o,pluck(1760,.06),k,.06)
    add(o,whoosh(.4,1200),7.2,.25);out('nb5',wrap(o,D),D)
if w=='6':
    J=json.load(open(W+'nb6.json'));D=38;o=buf(D);tune(o,0,D-.3,.25,.12);r=np.random.default_rng(3)
    pop=lambda k: pluck(420+520*k,.07)
    last=-1;c=J['cnt']
    for f in range(1,len(c)):
        if c[f]>c[f-1]: add(o,pop(f/len(c)),4+f/30,.12)
        if f%3==0 and f<200: add(o,thud(180+60*r.random(),.05),4+f/30,.16)
    for n,t0,T in((396,12.25,4.7),(463,18.25,5.4)):
        for i in range(0,n,4): add(o,pop(i/n),t0+.2+i*T/n,.17)
    for t in(4,12,18,26,32): add(o,whoosh(.45,1100),t-.15,.45)
    for t in(11.3,17.1): add(o,bell(880,.6),t,.3)
    for i,q in enumerate((523,659,784,1047,1319)): add(o,bell(q,1.2),24.1+i*.08,.3)
    for t in(26.5,27.3,28.2,29.4,33.4,33.6,33.8,34.8): add(o,pluck(784,.2),t,.22)
    out('nb6',wrap(o,D),D)
if w=='8':
    J=json.load(open(W+'nb8.json'));D=77.8667;o=buf(D);r=J['r'];sc=J['sc'];last=[-1]*4;al=[1]*4
    for x in r:
        t=x[0]*sc
        for i in range(4):
            h=x[7+5*i]
            if h and t-last[i]>.05: add(o,pluck([523,659,784,392][i]*(1+.0*h),.14),t,.15 if h<2 else .25);last[i]=t
            if h==3: add(o,thud(85,.3),t,.6);add(o,whoosh(.4,900),t,.4)
            if al[i] and not x[5+5*i]: al[i]=0;add(o,thud(60,.5),t,1.);add(o,pluck(196,.4),t,.4);add(o,pluck(147,.6),t+.15,.4)
    k=0
    while k*.25<D-.1:
        t=k*.25;g=.11+.05*t/D;add(o,pluck([110,110,165,110,131,131,196,131][k%8],.28),t,g)
        if k%2: add(o,hat(.04),t,.13)
        if t>43 and k%2==0: add(o,thud(58,.18),t,.28)
        k+=1
    for i,q in enumerate((784,1047,1319)): add(o,bell(q,.5),77.72+i*.02,.35)
    b=o[:int(D*SR)];b[-300:]*=np.linspace(1,0,300);out('nb8',b,D)
if w=='9':
    D=54.;setlang('de');vo=buf(D);fx=buf(D);T={'dur':D,'go':3.7,'fin':46.0,'cd':[.7,1.7,2.7],'ob':[{'k':'ice','t':9.6,'w':1000,'out':[1,10]},{'k':'water','t':16.2,'w':230,'out':[2,5]},{'k':'ball','t':22.6,'w':0,'out':[8,0]},{'k':'banana','t':28.6,'w':0,'out':[3,11]},{'k':'slime','t':34.4,'w':420,'out':[6]},{'k':'hurdle','t':39.6,'w':0,'out':[4]}]}
    cd=load('countdown_3_2_1');e=env(cd);on=np.where(e>e.max()*.07)[0];sg=np.split(on,np.where(np.diff(on)>14)[0]+1);sg=[s for s in sg if len(s)>7][:3]
    for s,t in zip(sg,T['cd']): add(vo,lev(cd[max(0,s[0]*441-600):s[-1]*441+1800].copy()),t);add(fx,pluck(520,.2),t,.3)
    add(vo,lev(trim(load('und_los'))),3.5);k=0;st=.2
    t=T['go']
    while t<T['fin']:
        sp=1.;q=[(330,392,494),(294,370,440),(262,330,392),(294,370,440)][(k//16)%4];add(fx,pluck(q[[0,1,2,1][k%4]],.22),t,.13)
        if k%4==0: add(fx,pluck(q[0]/2,.35),t,.3);add(fx,thud(62,.2),t,.45)
        if k%2: add(fx,hat(.04),t,.35)
        for _ in range(2): add(fx,rg.standard_normal(500)*np.exp(-np.arange(500)/90),t+rg.random()*.18,.03)
        k+=1;t+=st if t<40 else .17
    for o in T['ob']:
        t=o['t']
        if o['k']=='ice': add(fx,whoosh(1.2,2600),t-.6,.5);[add(fx,bell(f,.4),t-.4+i*.12,.1) for i,f in enumerate((2093,2349,2637))]
        if o['k']=='water': [add(fx,whoosh(.6,700+300*i),t-.2+i*.15,.8) for i in range(3)]
        if o['k']=='ball': add(fx,thud(48,.8),t-.6,1.);add(fx,thud(55,.6),t,1.);add(fx,whoosh(1.6,200),t-1.2,.8)
        if o['k'] in('banana','slime','hurdle'): add(fx,whoosh(.4,1200),t-.2,.5)
        for i in range(len(o['out'])):
            x=tt(.45);add(fx,np.sin(6.283*np.cumsum(700-900*x)/SR)*np.exp(-3*x),t+.1+i*.35,.22);add(fx,thud(90,.25),t+.45+i*.35,.7)
    for i,f in enumerate((523,659,784,1047,1319,1568)): add(fx,bell(f,1.3),T['fin']+i*.07,.28)
    t=T['fin']+.4;k=0
    while t<D-.4: add(fx,pluck([523,659,784,659,587,698,880,698][k%8],.3),t,.13);add(fx,pluck([131,131,147,147][(k//4)%4],.35),t,.16) if k%2==0 else None;t+=.2;k+=1
    n=rg.standard_normal(int(2.6*SR));add(fx,lp(n,2600)*np.sin(np.linspace(0,3.14,len(n)))**.7,T['fin'],.10)
    add(vo,lev(trim(load('schreib_es_in_die_kommentare'))),50.3);mix('nb9',vo,fx,D);json.dump(T,open(W+'nb9.json','w'))
if w=='3b':
    Q=json.load(open(W+'nb3b.json'));A=420;tri=lambda p:(4*abs((p%1)-.5)-1)*A
    for v in 'LS':
        F=sum(p['n'] for p in Q[v]);D=F/30;o=buf(D);f0=0
        for q,p in enumerate(Q[v]):
            st=[.17,.2,.23][q];t=f0/30;k=0;e=(f0+p['n'])/30
            while t<e-.05:
                b=[(196,233,294,233,196,262,311,262),(220,262,330,262,220,294,349,294),(262,330,392,330,294,349,440,349)][q];add(o,pluck(b[k%8],.3),t,.13)
                if k%4==0: add(o,thud(62,.2),t,.4);add(o,pluck(b[0]/2,.4),t,.22)
                if k%2: add(o,hat(.04),t,.25)
                k+=1;t+=st
            for i in range(4):
                pr=None
                for f in range(p['n']):
                    s=abs(tri(p['ph'][i]+p['sp'][i]*f/(4*A))-p['c'][i])<=p['W'][i]/2
                    if s and pr is False: add(o,pluck([523,659,784,988][i],.12),(f0+f)/30,.09)
                    pr=s
            for h in p['hits']:
                for k,x in enumerate((784,988,1175,1568)): add(o,bell(x,.8),(f0+h[0])/30+k*.02,.3)
                add(o,thud(90,.3),(f0+h[0])/30,.6)
            if q: add(o,whoosh(.6,1200),f0/30-.4,.6);[add(o,bell(x,.7),f0/30+i*.09,.22) for i,x in enumerate((523,659,784))]
            f0+=p['n']
        out('nb3'+v,wrap(o,D),D)
def cdown(l,vo,fx,ts,gt):
    setlang(l);cd=load('countdown_3_2_1');e=env(cd);on=np.where(e>e.max()*.07)[0];sg=[s for s in np.split(on,np.where(np.diff(on)>14)[0]+1) if len(s)>7][:3];assert len(sg)==3
    for s,t in zip(sg,ts): add(vo,lev(cd[max(0,s[0]*441-600):s[-1]*441+1800].copy()),t);add(fx,pluck(520,.2),t,.3)
    add(vo,lev(trim(load({'de':'und_los','en':'here_we_go','es':'vamos','pt':'vamos','fr':'c_est_parti'}[l]))),gt)
if w=='q':
    for n in sys.argv[2:]:
        J=json.load(open(W+f'sq_{n}.json'));r=J['r'];tw=r[-1][0];D=round((tw+2)*30)/30;fx=buf(D);last=[-1]*8;al=[1]*8;ho={'lava':1,'spirale':.94,'wasser':1.06,'candy':1.19,'eis':1.26}[n]
        for x in r:
            for i in range(J['N']):
                if x[6+4*i] and x[0]-last[i]>.06: add(fx,pluck([523,659,784,392,587,880][i]*ho,.13),x[0],.14);last[i]=x[0]
                if al[i] and not x[5+4*i]: al[i]=0;add(fx,thud(60,.5),x[0],1.);add(fx,pluck(196,.4),x[0],.4);add(fx,pluck(147,.6),x[0]+.15,.4)
        k=0;t=2.6;S0={'lava':.21,'spirale':.23,'wasser':.22,'candy':.2,'eis':.215}[n];sq={'lava':(110,110,165,110,131,131,196,175),'spirale':(98,147,196,147,117,175,233,175),'wasser':(131,165,196,220,147,175,220,262),'candy':(131,196,165,196,175,262,220,262),'eis':(147,220,175,220,131,196,165,196)}[n]
        while t<tw-.1:
            add(fx,pluck(sq[k%8],.28),t,.13+.05*t/tw)
            if k%2: add(fx,hat(.04),t,.2)
            if k%4==0: add(fx,thud(60,.18),t,.28)
            k+=1;t+=S0*(1-.15*t/tw)
        for i,f in enumerate((523,659,784,1047,1319)): add(fx,bell(f*ho,1.),tw+i*.06,.26)
        for l in ('de','en','es','pt','fr'):
            vo=buf(D);f2=fx.copy();ts=[.25,1.0,1.75];cdown(l,vo,f2,ts,2.45);mix(f'nbq_{n}_{l}',vo,f2,D);json.dump({'cd':ts},open(W+f'nbq_{n}_{l}.json','w'))
        print(n,D)
MO={'winter':dict(win=1,sec=11,fin=38.,ob=[('ball',8.2,0,[6,7]),('ice',14.,900,[4,2]),('hurdle',20.4,0,[5,9]),('water',25.4,230,[3,8]),('slime',30.,360,[10]),('ball',33.6,0,[0])],h=1.06),
'strand':dict(win=10,sec=6,fin=36.,ob=[('water',8.,230,[0,11]),('banana',13.2,0,[1,3]),('ball',18.6,0,[9,5]),('hurdle',23.8,0,[2,8]),('water',28.,230,[4]),('slime',31.6,360,[7])],h=1.12),
'nacht':dict(win=2,sec=7,fin=34.,ob=[('slime',7.8,420,[10,5]),('hurdle',13.2,0,[1,8]),('banana',17.8,0,[0,6]),('ball',22.6,0,[11,3]),('ice',26.4,700,[9]),('hurdle',30.6,0,[4])],h=.89),
'dschungel':dict(win=11,sec=4,fin=40.,ob=[('banana',8.4,0,[2,7]),('water',14.2,260,[1,6]),('ball',20.2,0,[10,3]),('slime',26.,420,[8,0]),('hurdle',31.2,0,[9]),('banana',35.2,0,[5])],h=.94),
'weltall':dict(win=7,sec=0,fin=38.,ob=[('ball',8.2,0,[4,9]),('slime',14.,420,[1,11]),('hurdle',19.8,0,[6,2]),('ball',25.2,0,[10,3]),('ice',29.4,700,[5]),('banana',34.,0,[8])],h=.84)}
def monat(n,l,T,ho,name):
    D=T['dur'];vo=buf(D);fx=buf(D);cdown(l,vo,fx,T['cd'],3.5);k=0;t=T['go'];fin=T['fin']
    while t<fin:
        q=[(330,392,494),(294,370,440),(262,330,392),(294,370,440)][(k//16)%4];add(fx,pluck(q[[0,1,2,1][k%4]]*ho,.22),t,.13)
        if k%4==0: add(fx,pluck(q[0]/2*ho,.35),t,.3);add(fx,thud(62,.2),t,.45)
        if k%2: add(fx,hat(.04),t,.35)
        for _ in range(2): add(fx,rg.standard_normal(500)*np.exp(-np.arange(500)/90),t+rg.random()*.18,.03)
        k+=1;t+=.2 if t<fin-6 else .17
    for o in T['ob']:
        t=o['t']
        if o['k']=='ice': add(fx,whoosh(1.2,2600),t-.6,.5)
        if o['k']=='water': [add(fx,whoosh(.6,700+300*i),t-.2+i*.15,.8) for i in range(3)]
        if o['k']=='ball': add(fx,thud(48,.8),t-.6,1.);add(fx,thud(55,.6),t,1.);add(fx,whoosh(1.6,200),t-1.2,.8)
        if o['k'] in('banana','slime','hurdle'): add(fx,whoosh(.4,1200),t-.2,.5)
        for i in range(len(o['out'])):
            x=tt(.45);add(fx,np.sin(6.283*np.cumsum(700-900*x)/SR)*np.exp(-3*x),t+.1+i*.35,.22);add(fx,thud(90,.25),t+.45+i*.35,.7)
    for i,f in enumerate((523,659,784,1047,1319,1568)): add(fx,bell(f*ho,1.3),fin+i*.07,.28)
    t=fin+.4;k=0
    while t<D-.4:
        add(fx,pluck([523,659,784,659,587,698,880,698][k%8]*ho,.3),t,.13)
        if k%2==0: add(fx,pluck([131,131,147,147][(k//4)%4]*ho,.35),t,.16)
        t+=.2;k+=1
    m=rg.standard_normal(int(2.6*SR));add(fx,lp(m,2600)*np.sin(np.linspace(0,3.14,len(m)))**.7,fin,.10);mix(name,vo,fx,D);json.dump(T,open(W+name+'.json','w'))
if w=='m':
    T0=json.load(open(W+'nb9.json'))
    for l in('en','es','pt','fr'): monat(0,l,dict(T0),1.,f'nb9_{l}')
    for n,c in MO.items():
        for l in('de','en','es','pt','fr'): monat(n,l,dict(dur=c['fin']+7,go=3.7,fin=c['fin'],cd=[.7,1.7,2.7],win=c['win'],sec=c['sec'],ob=[dict(k=a,t=b,w=d,out=e) for a,b,d,e in c['ob']]),c['h'],f'nbm_{n}_{l}')
        o=[i for q in c['ob'] for i in q[3]];assert sorted(o+[c['win'],c['sec']])==list(range(12)),(n,sorted(o))
if w=='gz':
    G=json.load(open(W+'gp.json'))
    for v in ('acht','fuenf','sieben','vier'):
        n=len(G[v]['N']);ask=3.9;sol=13.2;g=[round(sol+1.1+i*.72,2) for i in range(n)];turn=g[-1]+.6;D=round((turn+4.6)*30)/30;o=buf(D);tune(o,0,D-.4,.25,.11,(196,247,294,247,220,262,330,262))
        for i in range(8): add(o,pluck(700 if i<5 else 990,.09),ask+1.2+i*1.,.3)
        add(o,whoosh(.5,1000),sol-.2,.5)
        for i,t in enumerate(g): add(o,pluck(392*2**(i*2/12),.3),t,.4)
        x=tt(3.);add(o,np.sign(np.sin(6.283*11*x))*np.exp(-((x*11%.5)*18))*rg.standard_normal(len(x))*(1-x/3),turn,.10)
        for i,f in enumerate((523,659,784,1047) if G[v]['up'] else (784,659,784,1047)): add(o,bell(f,1.1),turn+1.1+i*.08,.3)
        out('gz_'+v,wrap(o,D),D);json.dump(dict(ask=ask,up=sol-.4,sol=sol,g=g,turn=turn,dur=D),open(W+f'gz_{v}.json','w'));print(v,D)
