# Ton fuer die Vorlagen 28-38 (26.12.). python3 n28_audio.py <seite> [l …]
import sys,json,os,subprocess;H0=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,H0+'/..');from lib import *
def st(l,n): 
    r=subprocess.run(['ffmpeg','-v','error','-i',f'{H0}/../../stimmen_bib/{l}/serie/{n}.flac','-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout;return lev(trim(np.frombuffer(r,np.float32).copy()))
def add(b,x,t,g=1.):
    i=int(t*SR);x=x[:max(0,len(b)-i)];b[i:i+len(x)]+=x*g;return t+len(x)/SR
def wadd(b,x,t,g,D):  # Loop: ueber das Ende hinaus vorn wieder rein
    n=int(D*SR);i=int(t*SR)%n
    for k in range(0,len(x),n): pass
    idx=(i+np.arange(len(x)))%n;np.add.at(b,idx,x*g)
def jahr27(l):
    F=243;D=F/30;v=np.zeros(int(D*SR));fx=v.copy();hs=[];f=14
    for n in (30,31,30,30,31,30,30,31): hs.append(f/30);f+=n
    add(v,st(l,'v37_0'),.12)
    B=D/16;ch=[(196,247,294,392),(165,196,247,330),(131,165,196,262),(147,185,220,294)]
    for i in range(16):
        c=ch[i//4];wadd(fx,thud(58,.2),i*B,.5,D);wadd(fx,pluck(c[0]/2,.45),i*B,.32,D)
        for k in range(2): wadd(fx,pluck(c[[1,3,2,3][(2*i+k)%4]]*2,.3),i*B+k*B/2,.13,D)
        wadd(fx,rg.standard_normal(1500)*np.exp(-np.arange(1500)/260),i*B+B/2,.05,D)
    for i,h in enumerate(hs):
        wadd(fx,whoosh(.5,700),h-.42,.18,D)
        for k,q in enumerate((784,988,1175,1568)): wadd(fx,bell(q,.7),h+k*.025,.12,D)
        b=tt(.9);n=np.convolve(rg.standard_normal(len(b)),np.ones(24)/24,'same');wadd(fx,n*np.exp(-5*b),h,.55,D);wadd(fx,thud(48,.45),h,.8,D)
        for k in range(14): wadd(fx,rg.standard_normal(260)*np.exp(-np.arange(260)/60),h+.15+rg.random()*.55,.10,D)
    finish('jahr27_'+l,v,fx,D)
def gitter(l,art):
    for v in (os.environ['V'].split(',') if ',' in os.environ.get('V','') else os.environ.get('V','1234')):
        J=json.load(open(W+f'{art}_{v}.json'));D=453/30;vo=np.zeros(int(D*SR));fx=vo.copy();add(vo,st(l,'v35_0' if art=='blase' else 'v38_0'),.12)
        R0=[196,220,174.6,233,207.7,185,246.9,164.8][(int(v)-1)%8];sc=[1,9/8,5/4,3/2,5/3,2,9/4,5/2,3];B=D/32
        for i in range(32): c=R0*[1,.75,.8409,.667][(i//4)%4];wadd(fx,pluck(c/2,.6),i*B,.26,D);wadd(fx,pluck(c*[1,1.5,2,1.5][i%4],.3),i*B+B/2,.09,D);wadd(fx,thud(60,.14),i*B,.22,D)
        for p,c in J['pops']:
            f=R0*2*sc[c%9]
            if art=='blase': x=tt(.09);wadd(fx,np.sin(6.283*np.cumsum(f*(1+1.6*x/.09))/SR)*np.exp(-28*x)+.3*rg.standard_normal(len(x))*np.exp(-160*x),p/30,.24,D)
            else: wadd(fx,bell(f*2,.35),p/30,.085,D)
        if int(v)>12 and v!='14': # 3-2-1 ab 13 s, Aufloesung ab 15,1 s (Seite: RL)
            DU=19.1;n=int(DU*SR);k=int(13*SR);r0=int(15.1*SR);q=np.concatenate([fx,fx])[:n];q[k:r0]*=.6;q[r0:]*=.3;vo=np.concatenate([vo,np.zeros(n)])[:n];fx=q;D=DU
            for i in range(3): add(fx,pluck((440,554,659)[i],.25),13+i*.7,.5)
            add(fx,whoosh(.6,700),14.95,.4);add(fx,thud(60,.4),15.1,.8)
            for i,f in enumerate((523,659,784,1047)): add(fx,bell(f,1.2),15.1+i*.06,.28)
        finish(f'{art}_{v}_{l}',vo,fx,D)
blase=lambda l:gitter(l,'blase');balken=lambda l:gitter(l,'balken')
def springer(l):
    for v in (os.environ['V'].split(',') if ',' in os.environ.get('V','') else os.environ.get('V','123')):
        J=json.load(open(W+f'springer_{v}.json'));D=8.;vo=np.zeros(int(D*SR));fx=vo.copy();add(vo,st(l,'v32_0'),.12)
        R0=[146.8,164.8,130.8,155.6,138.6,174.6,123.5][(int(v)-1)%7];B=.5
        for i in range(16): c=R0*[1,1.189,.8909,.75][i//4];wadd(fx,pluck(c,.6),i*B,.3,D);wadd(fx,pluck(c*[2,3,2.378,3][i%4],.3),i*B+B/2,.12,D);wadd(fx,thud(62,.16),i*B,.32,D)
        for z in J['z']:
            for k in range(8):
                x=tt(.035);wadd(fx,np.sin(6.283*(700+37*(z['o']%9))*x)*np.exp(-120*x),((k*30+z['o']+13)%240)/30,.06,D)
        finish(f'springer_{v}_{l}',vo,fx,D)
def rubik(l):
    R=json.load(open(H0+'/rubik_zuege.json'));vs=[st(l,f'w28_{i}') for i in range(11)];t=.1;S=[]
    for x in vs: S.append(round(t,3));t+=len(x)/SR+.28
    D=t+1.3;E=S[1:]+[D];zu=[]
    def reihe(ms,a,b):
        for k,m in enumerate(ms): zu.append([*m,round(a+(b-a)*k/len(ms),4),round((b-a)/len(ms)*.94,4)])
    d=lambda i:E[i]-S[i];q=R['ph']
    m1=S[1]+.40*d(1);reihe(R['anlauf'],S[0]+.5,m1-.35);reihe(R['kaputt'],m1+.25,E[1]-.5)
    reihe(q[0],S[5]+.3,E[5]-.35);reihe(q[1],S[6]+.15,E[6]-.35);fl=E[7]-1.15;reihe(q[2],S[7]+.1,fl-.15)
    k5=S[8]+.42*d(8);reihe(q[3],S[8]+.2,k5-.1);reihe(q[4]+q[5],k5+.15,E[8]-.25);reihe(q[6],S[9]+.15,E[9]-.45)
    v=np.zeros(int(D*SR));fx=v.copy()
    for x,a in zip(vs,S): add(v,x,a)
    for z in zu:
        n=int(min(.05,max(.02,z[4]))*SR);x=np.arange(n)/SR;c=(rg.standard_normal(n)*np.exp(-150*x)*.7+np.sin(6.283*(900+rg.random()*500)*x)*np.exp(-110*x));add(fx,c,z[3]+z[4]*.75,.16 if z[4]>.12 else .09)
    B=.5;ch=[(196,247,294),(165,196,247),(131,165,196),(147,185,220)]
    for i in range(int(D/B)): c=ch[(i//8)%4];add(fx,pluck(c[0]/2,.5),i*B,.22);add(fx,pluck(c[i%3]*2,.3),i*B+B/2,.07)
    for k,a in enumerate((m1-.3,E[5]-.3,E[6]-.3,fl-.1,k5-.05,E[8]-.2)): add(fx,bell(784+k*98,.7),a,.13)
    add(fx,whoosh(.6,600),S[3]-.1,.2);add(fx,whoosh(.7,500),fl,.25)
    for j,f0 in enumerate((784,988,1175,1568)): add(fx,bell(f0,1.),E[9]-.4+j*.07,.16)
    json.dump(dict(S=S,E=E,D=D,zu=zu,m1=m1,fl=fl,k5=k5,ab=E[9]-.45),open(W+f'rubik_{l}.json','w'));finish('rubik_'+l,v,fx,D);print(l,round(D,1),len(zu))
def winkel(l):
    vs=[st(l,f'w29_{i}') for i in range(9)];t=.1;S=[]
    for x in vs: S.append(round(t,3));t+=len(x)/SR+.22
    D=t+1.0;E=S[1:]+[D];v=np.zeros(int(D*SR));fx=v.copy()
    for x,a in zip(vs,S): add(v,x,a)
    B=.5;ch=[(174.6,220,261.6),(130.8,196,261.6),(146.8,220,293.7),(116.5,174.6,233)]
    for i in range(int(D/B)): c=ch[(i//8)%4];add(fx,pluck(c[0]/2,.55),i*B,.2);add(fx,pluck(c[(i*2)%3]*2,.3),i*B+B/2,.07)
    for a in S[1:]: add(fx,whoosh(.45,650),a-.22,.13)
    d=lambda i:E[i]-S[i];auf=S[3]+.45*d(3);p1=S[7]+.12*d(7);p2=S[7]+.60*d(7)
    for a,q in ((S[1]+.6*d(1),988),(auf+.75,784),(S[4]+.62*d(4),1175),(p1,784),(p2,1175),(p2+.1,1568)): add(fx,bell(q,.7),a,.15)
    json.dump(dict(S=S,E=E,D=D,auf=auf,p1=p1,p2=p2),open(W+f'winkel_{l}.json','w'));finish('winkel_'+l,v,fx,D);print(l,round(D,1))
def mat(m,k=0):
    if m=='H': x=tt(.22);return 1.1*(np.sin(6.283*430*x)*np.exp(-38*x)+.8*np.sin(6.283*1010*x)*np.exp(-60*x)+.5*np.sin(6.283*1730*x)*np.exp(-90*x)+.35*rg.standard_normal(len(x))*np.exp(-220*x))
    if m=='M': x=tt(1.0);return .55*sum(a*np.sin(6.283*f*x)*np.exp(-d*x) for f,a,d in((1480,1,4.2),(2390,.8,5),(3870,.6,7),(5300,.35,10)))+.2*np.exp(-300*x)*rg.standard_normal(len(x))
    x=tt(.75);n=rg.standard_normal(len(x));hp=n-np.convolve(n,np.ones(9)/9,'same');y=.9*np.sin(6.283*np.cumsum(330+900*np.minimum(1,x/.11)**2)/SR)*np.exp(-17*x)*(x<.4)+.55*hp*np.minimum(1,x/.012)*np.exp(-7*x)
    for t0,f in((.16,760),(.25,1050),(.33,880)): q=tt(.07);i=int(t0*SR);y[i:i+len(q)]+=.42*np.sin(6.283*np.cumsum(f*(1+.9*q/.07))/SR)*np.exp(-45*q)
    return y
def bahn(l):
    for v,folge in {'1':'MWH','2':'HMW','3':'WMH','4':'WHM','5':'MHW','6':'HWM','7':'HMW'}.items():
        D=352/30;R=D/2;vo=np.zeros(int(D*SR));fx=vo.copy();e=add(vo,st(l,'v30_0'),.08);assert e<3.3,e
        for r in range(2):
            for k,h in enumerate((101,130,159)): add(fx,mat(folge[k]),r*R+h/30,.62)
            for a,b in ((40/30,92/30),(113/30,121/30),(142/30,150/30)):  # leises Rollen
                n=int((b-a)*SR);y=np.convolve(rg.standard_normal(n),np.ones(30)/30,'same')*np.sin(np.linspace(0,np.pi,n));add(fx,y,r*R+a,.10)
        finish(f'bahn_{v}_{l}',vo,fx,D)
def gemaelde(l):
    for v in '123':
        D=12.;vo=np.zeros(int(D*SR));fx=vo.copy();add(vo,st(l,'v36_0'),.12);B=.75;R0={'1':110,'2':98,'3':104}[v]
        ch=[(2,2.378,3,3.564),(1.782,2.245,2.67,3.564),(1.587,2,2.378,3.175),(1.888,2.245,2.83,3.775)]
        for i in range(16):
            c=ch[(i//2)%4];add(fx,pluck(R0*c[0]/2,.7),i*B,.30)
            for k in range(3): add(fx,pluck(R0*c[[0,2,3][k]]*2,.4),i*B+k*B/3,.10+.02*(k==0))
            add(fx,rg.standard_normal(700)*np.exp(-np.arange(700)/120),i*B+B/2,.10)
        x=tt(D);pad=sum(np.sin(6.283*R0*f*x+f) for f in(1,1.189,1.498))*(.5+.5*np.sin(6.283*x/6))*.018;fx+=pad[:len(fx)]
        for t in np.arange(.5,11.5,1.55): add(fx,whoosh(1.3,420),t,.10)
        for k,f in enumerate((R0*4,R0*4.757,R0*5.993)): add(fx,bell(f,1.2),9.75+k*.09,.14)
        finish(f'gemaelde_{v}_{l}',vo,fx,D)
def cnt(l):
    setlang(l);c=load('countdown_3_2_1');e=env(c);on=np.where(e>e.max()*.07)[0];seg=[s for s in np.split(on,np.where(np.diff(on)>14)[0]+1) if len(s)>7][:3];assert len(seg)==3
    return [lev(c[max(0,s[0]*441-600):s[-1]*441+1800].copy()) for s in seg]
def summe(l):
    vo=np.zeros(60*SR);fx=vo.copy();t=add(vo,st(l,'v31_0'),.12)+.35;cd=t;k=[]
    for y in cnt(l): k.append(round(t,3));add(fx,pluck(520,.2),t,.3);t=max(add(vo,y,t)+.05,t+.8)
    cde=round(t,3);TL=round(cde+6.6,3);e=add(vo,st(l,'v31_1'),TL+.12);TE=round(max(e+1.7,TL+7.4)*30)/30
    NS=max(3,int((cde-.46)/.72));S0=-.12+(NS-1)*.72+.56
    def klack(t,g):
        for d,a in((0,1),(.055,.5),(.12,.75),(.2,.35),(.27,.2)): x=tt(.05);add(fx,(np.sin(6.283*(900+rg.random()*500)*x)*np.exp(-110*x)+.7*rg.standard_normal(len(x))*np.exp(-190*x)),max(0,t+d),g*a)
    for i in range(NS): klack(-.12+i*.72+.3,.42);add(fx,bell(1047+60*(i%4),.3),-.12+i*.72+.46+.28,.10)
    t=S0
    while t<TL-.4: u=(t-S0)/(TL-.35-S0);x=tt(.04);add(fx,(np.sin(6.283*(800+rg.random()*900)*x)*np.exp(-130*x)+.6*rg.standard_normal(len(x))*np.exp(-200*x)),t,.16+.10*u);t+=max(.022,.16*(1-u)**1.6)
    n=int((TL-.35-S0)*SR);x=np.arange(n)/SR;add(fx,np.sin(6.283*np.cumsum(160+520*(x/x[-1])**2)/SR)*np.minimum(1,x*3)*np.minimum(1,(x[-1]-x)*12),S0,.07)
    for i,f in enumerate((523,659,784,1047,1319)): add(fx,bell(f,1.1),TL-.02+i*.06,.24)
    for i in range(6): add(fx,pluck(523*2**([0,2,4,7,9,12][i]/12),.3),TL+1.5+i*.22,.24)
    B=.46;R0=146.8;i=0;tb=.05
    while tb<TE-.4: c=R0*[1,1,.8909,.75][(i//4)%4];add(fx,pluck(c/2,.5),tb,.24);add(fx,pluck(c*[1,1.5,2,1.5][i%4],.3),tb+B/2,.08);add(fx,thud(58,.15),tb,.2);i+=1;tb+=B
    finish('summe_'+l,vo,fx,TE);json.dump(dict(cd=round(cd,3),k=k,cde=cde,loes=TL,end=TE),open(W+f'summe_{l}.json','w'));print(l,cd,TL,TE)
def saege(l):
    vo=np.zeros(60*SR);fx=vo.copy();t=add(vo,st(l,'v34_0'),.12)+.3;k=[]
    for y in cnt(l): k.append(round(t,3));add(fx,pluck(520,.2),t,.3);t=max(add(vo,y,t)+.05,t+.8)
    cde=t;th=[0.]
    for j in range(1,95): th.append(th[-1]+2*np.pi/(5+j))
    # Drehwinkel(t): gleichmaessig bis Ende Countdown (rund 8,2 rad), dann beschleunigt
    t0=.42;A=8.2;w0=A/(cde-t0);D2=2.7;C=(th[-1]-A-w0*D2)/D2**2.2;T=[]
    for a in th:
        if a<=A: T.append(t0+a/w0)
        else:
            lo,hi=0,D2
            for _ in range(40):
                m=(lo+hi)/2
                if A+w0*m+C*m**2.2<a: lo=m
                else: hi=m
            T.append(cde+lo)
    TL=T[94];e=add(vo,st(l,'v34_1'),TL+.1);TE=round(max(e+.9,TL+5.2)*30)/30
    for i,h in enumerate(T):
        g=.75 if i<14 else max(.18,.6*(1-(i-14)/80));x=tt(.12);add(fx,np.sin(6.283*(210+i*3)*x)*np.exp(-42*x)+.4*rg.standard_normal(len(x))*np.exp(-160*x),h,g)
        f=523*2**(min(i,94)/94*2);add(fx,bell(f,.4),h,.20 if i<14 else .10)
    for i,f in enumerate((523,659,784,1047,1319)): add(fx,bell(f,1.1),TL+i*.06,.24)
    a=TL+.55+.5;n=int((TE-.5-a)*SR);x=np.arange(n)/SR;E=np.minimum(1,x*2.2)*np.minimum(1,(x[-1]-x)*4);q=rg.standard_normal(n);hp=q-np.convolve(q,np.ones(12)/12,'same');sa=np.sin(6.283*np.cumsum(620+260*np.minimum(1,x/.8))/SR)
    add(fx,E*(.5*hp*(.7+.3*np.sin(6.283*46*x))+.22*sa+.15*np.sin(3*6.283*np.cumsum(620+260*np.minimum(1,x/.8))/SR)),a,.17)
    B=.5;tb=.0;i=0
    while tb<TE-.4: c=130.8*[1,1.189,.8909,.75][(i//4)%4];add(fx,pluck(c,.6),tb,.2);add(fx,pluck(c*[2,3,2.378,3][i%4],.3),tb+B/2,.07);i+=1;tb+=B
    finish('saege_'+l,vo,fx,TE);json.dump(dict(T=[round(x,4) for x in T],k=k,cde=round(cde,3),end=TE),open(W+f'saege_{l}.json','w'));assert len(T)==95;print(l,round(cde,2),round(TL,2),TE)
def spirale(l):
    D=8.;fx=np.zeros(int(D*SR));B=.5;sk=[220,247,277.2,329.6,370];mel=[0,2,4,3,1,3,4,2,0,2,3,4,2,1,3,0];ba=[110,110,110,110,92.5,92.5,92.5,92.5,73.4,73.4,73.4,73.4,82.4,82.4,82.4,82.4]
    for i in range(16):
        h=i*B
        wadd(fx,thud(66,.2),h,.6,D);wadd(fx,pluck(ba[i],.6),h,.34,D);x=tt(.5);f=sk[mel[i]]*2;wadd(fx,(np.sin(6.283*f*x)+.35*np.sin(6.283*3.93*f*x)*np.exp(-22*x))*np.exp(-9*x),h,.34,D)
        wadd(fx,(np.sin(6.283*f*1.5*x)+.3*np.sin(6.283*5.9*f*x)*np.exp(-30*x))*np.exp(-12*x),h+B/2,.13,D);wadd(fx,rg.standard_normal(900)*np.exp(-np.arange(900)/150),h+B/2,.09,D);wadd(fx,whoosh(.36,900),h+.08,.07,D)
    for v in '1': finish(f'spirale_{v}_{l}',np.zeros(int(D*SR)),fx,D)
    for v,(sd,zi) in {'2':(331,13),'3':(337,7),'4':(341,18)}.items():
        r=np.random.default_rng(sd)
        while 1:
            f=[int(x)+1 for x in r.permutation(20)];i=f.index(zi)
            if not 3<=i<=8: continue
            f.insert(i+int(r.integers(9,12)),zi)
            if len(f)==21 and f[-1]!=zi and all(a!=b for a,b in zip(f,f[1:])): break
        assert sum(f.count(q)==2 for q in range(1,21))==1 and f.count(zi)==2 and len(set(f))==20
        vo=np.zeros(40*SR);fx=vo.copy();add(vo,st(l,f'v33_0'),.12);IV=.56;T=[round(.62+k*IV,3) for k in range(21)];sc=[261.6,293.7,329.6,392,440]
        for k,h in enumerate(T): add(fx,thud(90,.14),h,.45);add(fx,bell(sc[(f[k]*3)%5]*2,.5),h,.22);add(fx,whoosh(.3,1000),h+.24,.06)
        t=T[-1]+.75;fr=round(t,3);k_=[];t+=.25
        for y in cnt(l): k_.append(round(t,3));add(fx,pluck(520,.2),t,.3);t=max(add(vo,y,t)+.05,t+.8)
        L=round(t,3);setlang(l);add(vo,lev(trim(load(dict(de='die_losung',en='the_answer',es='la_solucion',pt='a_solucao',fr='la_solution')[l]))),L+.02)
        for i,q in enumerate((523,659,784,1047,1319)): add(fx,bell(q,1.1),L+i*.06,.24)
        E=round((L+3.)*30)/30;tb=.06;i=0
        while tb<E-.4: c=110*[1,1.189,.8909,1.335][(i//4)%4];add(fx,pluck(c,.55),tb,.2);i+=1;tb+=IV
        finish(f'spirale_{v}_{l}',vo,fx,E);json.dump(dict(folge=f,T=T,an=.42,frage=fr,k=k_,loes=L,end=E,ziel=zi),open(W+f'spirale_{v}_{l}.json','w'));print(l,v,zi,E)
def figur(l,art):  # taucht / starr (figur_plan.py)
    setlang(l)
    for v in os.environ.get('V','kater1').split(','):
        J=json.load(open(W+f'{art}_{v}.json'));D=J['end'];vo=np.zeros(int(D*SR));fx=vo.copy();s=sum(map(ord,v));R0=[196,174.6,220,164.8,207.7,185,233][s%7];B=[.42,.45,.40,.47][s%4]
        add(vo,st(l,'v39_0' if art=='starr' else 'v40_0'),.12)
        for x,t in zip(cnt(l),J['cd']): add(vo,x,t);add(fx,pluck(520,.2),t,.26)
        add(vo,lev(trim(load(dict(de='die_losung',en='the_answer',es='la_solucion',pt='a_solucao',fr='la_solution')[l]))),J['sol']+.03)
        sc=[1,9/8,5/4,3/2,5/3,2];mu=[0,2,4,3,1,4,2,5];i=0;t=0.
        while t<J['sol']-.1: c=R0*[1,.75,.8409,.667][(i//8)%4];add(fx,pluck(c/2,.5),t,.24*(i%2==0));add(fx,pluck(c*2*sc[mu[(i+s)%8]]/2,.3),t,.10);add(fx,rg.standard_normal(700)*np.exp(-np.arange(700)/120),t,.035*(i%4==2));i+=1;t+=B/2*1.1
        for k,e in enumerate(J['ev']):
            if art=='taucht':
                for a,b,d in e:
                    if a<J['sol']-.2: x=tt(.10);add(fx,np.sin(6.283*np.cumsum(R0*3*(1.6-.9*x/.1))/SR)*np.exp(-22*x),a+.06,.07)
                    if b<J['sol']-.2: x=tt(.08);add(fx,np.sin(6.283*np.cumsum(R0*2.4*sc[k%6]*(1+.9*x/.08))/SR)*np.exp(-26*x),b,.13)
            else:
                for a in e: x=tt(.03);add(fx,np.sin(6.283*(1500+60*k)*x)*np.exp(-150*x),a,.05)
        add(fx,whoosh(.5,700),J['sol']-.05,.18)
        for i,q in enumerate((523,659,784,1047)): add(fx,bell(q,1.1),J['sol']+.45+i*.06,.2)
        finish(f'{art}_{v}_{l}',vo,fx,D)
taucht=lambda l:figur(l,'taucht');starr=lambda l:figur(l,'starr')
def kinder(l):  # „Kinder loesen das in 5 Sekunden“ – Loecher zaehlen (kinder.html)
    CD=[4.95,5.75,6.55];SOL=7.35;D=12.4
    for v,(R0,n) in KI.items():
        if v not in os.environ.get('V','abcdefghi'): continue
        vo=np.zeros(int(D*SR));fx=vo.copy();e=add(vo,st(l,'v41_0'),.1);assert e<CD[0]-.05,(l,e);add(vo,st(l,'v42_1' if v in 'deh' else 'v44_0' if v=='g' else 'v41_1'),SOL+.25);Z0,ZD=(1.6,.21) if v in 'deh' else (1.6,.2) if v in 'g' else (1.75,.34)
        for x,t in zip(cnt(l),CD): add(vo,x,t);add(fx,pluck(520,.2),t,.26)
        for i in range(5): t=.02+i*.2;add(fx,thud(70+8*i,.2),t+.22,.42);x=tt(.06);add(fx,np.sin(6.283*(620+90*i)*x)*np.exp(-70*x),t+.22,.16)
        i=0;t=0.;ml=[0,4,7,4,9,7,4,2]
        while t<D-.5: c=R0*[1,.75,.8409,.667][(i//8)%4];add(fx,pluck(c/2,.5),t,.22*(i%2==0));add(fx,pluck(c*2**(ml[i%8]/12),.28),t,.10);add(fx,rg.standard_normal(600)*np.exp(-np.arange(600)/110),t,.035*(i%4==2));i+=1;t+=.24
        add(fx,whoosh(.45,700),SOL-.05,.2)
        for k in range(4): add(fx,bell(660*2**([0,2,4,7][k]/12),.35),SOL+.45+k*.28,.12)
        for k in range(n): x=tt(.09);h=SOL+Z0+k*ZD;f=440*2**(([0,2,4,5,7,9,11][k%7]+12*(k//7))/12);add(fx,np.sin(6.283*np.cumsum(f*(1+.5*x/.09))/SR)*np.exp(-22*x),h,.3);add(fx,bell(f*2,.5),h,.12)
        for i,q in enumerate((523,659,784,1047)): add(fx,bell(q,1.1),SOL+Z0+n*ZD+.1+i*.06,.18)
        finish(f'kinder_{v}_{l}',vo,fx,D)
KI=dict(a=(196,6),b=(174.6,5),c=(207.7,7),d=(185,13),e=(220,14),f=(174.6,8),g=(196,14),h=(207.7,12),i=(185,5),j=(196,6),k=(185,4))
def zahn(l):  # Zahnraeder (zahn.html, zahn_plan.py), nur vorhandene Stimmen a_gear_0/1/3/4
    setlang(l);dl=lev(trim(load(dict(de='die_losung',en='the_answer',es='la_solucion',pt='a_solucao',fr='la_solution')[l])))
    for v in os.environ.get('V','1,2,3,4,5,6,7,8,9,10,11,12').split(','):
        J=json.load(open(W+f'zahn_{v}.json'));D=J['end'];vo=np.zeros(int(D*SR));fx=vo.copy();k=int(v);R0=[196,174.6,220,164.8,207.7,185][k%6];B=[.42,.45,.40][k%3]
        a=add(vo,st(l,'a_gear_0'),.12);b=add(vo,st(l,'a_gear_1'),max(3.7,a+.3));assert b<J['cd'][0]-.03,(l,b)
        for x,t in zip(cnt(l),J['cd']): add(vo,x,t);add(fx,pluck(520,.2),t,.26)
        add(vo,dl,J['sol']+.03);add(vo,st(l,'a_gear_3' if J['up'] else 'a_gear_4'),J['turn']+.4)
        ml=[0,3,7,10,7,3,5,2];i=0;t=0.
        while t<D-.4: c=R0*[1,.75,.8409,.667][(i//8)%4];add(fx,pluck(c/2,.5),t,.24*(i%2==0));add(fx,pluck(c*2**(ml[(i+k)%8]/12),.28),t,.10);add(fx,rg.standard_normal(600)*np.exp(-np.arange(600)/110),t,.035*(i%4==2));i+=1;t+=B/2*1.1
        add(fx,whoosh(.5,800),J['sol']-.1,.2)
        for i,t in enumerate(J['g']): x=tt(.06);add(fx,np.sin(6.283*(900+80*i)*x)*np.exp(-70*x),t,.12);add(fx,bell(440*2**([0,2,4,5,7,9,11,12][i]/12),.4),t,.13)
        t=J['turn']
        while t<D-.6: x=tt(.03);add(fx,rg.standard_normal(len(x))*np.exp(-170*x)+np.sin(6.283*1200*x)*np.exp(-150*x),t,.10);t+=.085
        for i,q in enumerate((523,659,784,1047)): add(fx,bell(q,1.1),J['turn']+.45+i*.06,.18)
        finish(f'zahn_{v}_{l}',vo,fx,D)
if __name__=='__main__':
    for l in sys.argv[2:] or 'de en es pt fr'.split(): globals()[sys.argv[1]](l);print(sys.argv[1],l)
