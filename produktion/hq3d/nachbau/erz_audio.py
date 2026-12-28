# erz_audio.py <film> : Stimme an die Satzanfaenge + eigene Musik je Stimmung + Schnitt-/Szenengeraeusche. Takt aus hq/w/erz_<film>.json (je Sprache)
import sys,os,json;H=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,H+'/..');from lib import *
import soundfile as sf
sys.path.insert(0,H);from straff import lade
from scipy.signal import resample_poly
def nz(d,lo,hi):
    n=int(d*SR);f=np.fft.rfft(rg.standard_normal(n));q=np.fft.rfftfreq(n,1/SR);f[(q<lo)|(q>hi)]=0;y=np.fft.irfft(f,n);return y/np.abs(y).max()
def bass(f,d): x=tt(d);return np.tanh(2*np.sin(6.283*f*x))*np.exp(-3*x)*np.minimum(1,x*200)
def film(f,l):
    J=json.load(open(f'/home/claude/hq/w/erz_{f}.json'));D=J['dur'][l];N=int(D*SR);fx=np.zeros(N);mu=np.zeros(N);st=np.zeros(N);X=np.arange(N)/SR;A={q['k']:q['a'][l] for q in J['z']};E={q['k']:q['a'][l]+q['d'][l] for q in J['z']}
    def add(x,t,g=1.,z=None):
        z=fx if z is None else z;i=max(0,int(t*SR));x=x[:max(0,N-i)];z[i:i+len(x)]+=x*g
    for q in J['z']:
        x,s=lade(f"/home/claude/content-maschine/produktion/stimmen_bib/{l}/serie/e28_{q['k']}.flac",q['k']);x=resample_poly(x,SR,s) if s!=SR else x;add(x/(np.sqrt((x[np.abs(x)>.02]**2).mean())+1e-6)*.16,q['a'][l],1.,st)
    def pad(a,b,F,g=.03):
        h=np.clip((X-a)/.6,0,1)*np.clip((b-X)/.6,0,1)
        for j,q in enumerate(F): mu[:]+=h*g*(np.sin(6.283*q*X+j)+.25*np.sin(12.566*q*X))*(1+.2*np.sin(6.283*.21*X+j))
    def beat(a,b,B,AK,g=1.,hart=1.,ME=(0,2,1,2,0,1,2,1)):
        k=0;t=a
        while t<b-.05:
            f0,q=AK[(k//4)%len(AK)];add(thud(56,.22),t,.5*g*hart,mu);add(bass(f0/2,.35),t,.24*g,mu);add(bass(f0/2,.2),t+B*.5,.16*g,mu)
            if k%2: add(nz(.09,1200,8000)*np.exp(-35*tt(.09)),t,.1*g*hart,mu)
            for j in range(4): add(nz(.03,7000,15000)*np.exp(-90*tt(.03)),t+j*B/4,.028*g,mu);add(pluck(q[ME[(k*4+j)%8]%len(q)]*(2 if j%2 else 1),.3),t+j*B/4,.07*g,mu)
            k+=1;t=a+k*B
    pap=lambda t,g=.16:add(nz(.12,1500,9000)*np.exp(-28*tt(.12)),t,g);ding=lambda t,g=.14:[add(bell(q,.7),t+i*.05,g) for i,q in enumerate((1047,1319,1568))];sch=lambda t,g=.26:add(whoosh(.32,1100),t-.16,g)
    if f=='nadel':
        AK=[(110,(220,262,330)),(98,(196,247,294)),(87,(220,262,349)),(82.4,(208,247,330))];beat(.35,A['nd10']-.1,60/112,AK,.9);beat(A['nd13'],D-.4,60/112,AK,1.);pad(A['nd10']-.2,A['nd13'],(110,165,220),.045)
        add(whoosh(.35,1400),.0,.4);add(thud(60,.5),.32,1.3);[add(bell(q,.9),.36+i*.05,.12) for i,q in enumerate((1568,2093,2637))];[pap(.5+i*.11,.1) for i in range(9)];ding(1.0,.13);add(whoosh(.4,800),A['nd02']-1.4,.25);add(bell(2100,.5),A['nd02']-.75,.12)
        for k in ('nd02','nd03','nd04','nd05','nd06','nd07','nd08','nd09','nd13','nd14','nd15'): sch(A[k]-.12)
        for i in range(5): add(bell(660+i*90,.15),A['nd02']+.3+i*.14,.1)
        for t in np.arange(A['nd03'],A['nd04']-.2,.35): add(bell(1500 if int(round((t-A['nd03'])/.35))%2 else 1150,.05),t,.07)
        add(thud(90,.3),A['nd04']+(A['nd05']-A['nd04'])*.52+.2,.9);y=tt(A['nd06']-A['nd05']);add((np.sin(6.283*142*y)+.6*np.sin(6.283*213*y))*nz(len(y)/SR,60,2500)[:len(y)]*np.minimum(1,y*4),A['nd05'],.09)
        for i in range(6): add(np.sin(6.283*1850*tt(.09))*np.minimum(1,(.09-tt(.09))*60),A['nd06']+1.2+i*.27,.11)
        for t in np.arange(A['nd07'],A['nd08']-.4,.33): add(nz(.1,300,2200)*np.exp(-30*tt(.1)),t,.1)
        fh=lambda t:[add((np.sin(6.283*147*tt(.9))+.7*np.sin(6.283*196*tt(.9)))*np.minimum(1,tt(.9)*8)*np.minimum(1,(.9-tt(.9))*6),t,.14)];fh(A['nd08']+(A['nd09']-A['nd08'])*.5)
        L=A['nd10']-A['nd09']
        for w in (.36,.56,.76): add(np.sign(np.sin(6.283*165*tt(.28)))*np.exp(-6*tt(.28)),A['nd09']-.12+L*w,.07);add(thud(110,.12),A['nd09']-.12+L*w,.5)
        ding(A['nd10'],.06);b0=A['nd10']+(A['nd11']-A['nd10'])*.52;[pap(b0+i*.09,.2) for i in range(10)];add(thud(70,.35),A['nd11']-.1,1.)
        for t in np.arange(A['nd12']-.1,A['nd13']-.15,.12): add(bell(1760,.07),t,.09)
        for i in range(16): add(bell(1300+rg.integers(0,900),.12),A['nd13']+.1+i*.13,.04)
        add(thud(58,.4),A['nd14']-.1,.9);[add(nz(.03,2500,9000)*np.exp(-90*tt(.03)),A['nd15']+.4+i*.07,.09) for i in range(14)];ls=A['nd15']-.12+(D-A['nd15'])*.42;add(whoosh(.3,1800),ls,.2);ding(ls+.1,.15)
    if f=='schlange':
        F1,F2=(73.4,110,146.8,174.6),(69.3,103.8,138.6,164.8);b=[0,A['sl04'],A['sl07'],A['sl09'],A['sl11']]
        for i in range(4): pad(b[i],b[i+1]+.5,F1 if i%2==0 else F2,.05)
        pad(A['sl11'],A['sl13'],(82.4,123.5,164.8,196),.045);pad(A['sl13'],A['sl15'],(98,146.8,196,246.9),.045);pad(A['sl15'],A['sl16'],F2,.045);pad(A['sl16'],D,(87.3,130.8,174.6,220),.05)
        ME=(293.7,349.2,440,349.2,277.2,329.6,440,329.6)
        for k,t in enumerate(np.arange(.6,D-1,.62)): add(pluck(ME[k%8]*(1 if k%16<8 else .944),.9),t,.075,mu)
        for t in np.arange(A['sl07'],A['sl11']-.3,.62): add(thud(48,.22),t,.6,mu);add(thud(46,.18),t+.2,.4,mu)
        add(whoosh(.5,600),0,.35);add(thud(52,.5),.44,1.3);add(nz(.5,150,1500)*np.exp(-7*tt(.5)),.44,.3)
        def zisch(t,g=.12): y=tt(.55);add(nz(.55,4200,12000)*np.sin(np.pi*y/.55)*(.6+.4*np.sin(6.283*21*y)),t,g)
        for t in (1.2,A['sl04']-.1,A['sl05']-.3,A['sl08']+1,A['sl10']-.1,A['sl16']+1.6): zisch(t)
        for i in range(26): add(bell(2300+rg.integers(0,1300),.05),A['sl02']+i*.09+rg.random()*.05,.03)
        for k in ('sl04','sl06','sl07','sl08','sl09','sl10','sl11','sl13','sl15','sl16','sl17'): add(thud(50,.4),A[k]-.12,.75);sch(A[k]-.12,.14)
        for i in range(5): add(bell(2700-i*120,.06),A['sl09']+1.5+i*.45,.05)
        a,bb=A['sl13'],A['sl14'];y=tt(1.1);add(np.tanh(3*np.sin(6.283*np.cumsum(95-25*y)/SR)*(1+.6*np.sin(6.283*31*y)))*np.sin(np.pi*y/1.1),bb-.1,.13)
        for t in np.arange(a+(bb-a)*.62,bb+.3,.16): add(thud(85,.1),t,.35)
        ab=A['sl15']+(A['sl16']-A['sl15'])*.4;add(nz(1.3,120,3000)*np.exp(-2.2*tt(1.3))*np.minimum(1,tt(1.3)*9),ab,.3);add(thud(44,.7),ab,1.1)
    if f=='rubik':
        AK=[(131,(262,330,392)),(110,(262,330,440)),(87,(262,349,440)),(98,(247,294,392))];beat(.1,D-.35,60/120,AK,.85,.9,(0,1,2,1,2,1,0,2))
        def kl(t,g=.16): add(nz(.045,1400,6500)*np.exp(-75*tt(.045)),t,g);add(thud(330,.04),t,.25)
        Z=lambda k:A[k]-.12
        def zug(a,b,n,g=.15): [kl(a+(b-a)*(i+.45)/n,g) for i in range(n)]
        E1=Z('ru03');zug(.15,E1-.4,42);ding(E1-.4,.13);L=Z('ru04')-Z('ru03');zug(E1+L*.12,E1+L*.54,8);zug(E1+L*.62,E1+L*.86,3,.2);ding(E1+L*.86,.1)
        L=Z('ru05')-Z('ru04');zug(Z('ru04')+.25,Z('ru04')+.25+L*.8,7);[add(bell(700+i*130,.2),Z('ru05')+.2+i*.12,.1) for i in range(4)]
        L=Z('ru07')-Z('ru06');zug(Z('ru06')+L*.12,Z('ru06')+L*.57,5);ding(Z('ru06')+L*.57,.09);L=Z('ru08')-Z('ru07');zug(Z('ru07')+L*.08,Z('ru07')+L*.94,16);[add(bell(988+i*110,.35),Z('ru07')+L*(.08+.86*(i+1)/4),.12) for i in range(4)]
        L=Z('ru09')-Z('ru08');[(sch(Z('ru08')+L*q,.16),kl(Z('ru08')+L*q+.25,.22)) for q in (.22,.48,.76)]
        L=Z('ru10')-Z('ru09');zug(Z('ru09')+L*.1,Z('ru09')+L*.65,7);ding(Z('ru09')+L*.62,.1);L=Z('ru11')-Z('ru10');zug(Z('ru10')+L*.08,Z('ru10')+L*.68,14);ding(Z('ru10')+L*.7,.16)
        L=Z('ru12')-Z('ru11');[add(bell(1500+i*12,.04),Z('ru11')+.05+i*.016,.03) for i in range(78)];sch(Z('ru11')+L*.5,.25);ding(Z('ru11')+L*.5+.85,.13)
        for k in ('ru03','ru05','ru06','ru09','ru11','ru12'): sch(Z(k),.2)
        for k,q in (('ru12',.6),('ru13',.75)):
            n={'ru12':'ru13','ru13':'ru14'}[k];L=Z(n)-Z(k)
            for t in np.arange(Z(k),Z(k)+L*q,.07): add(bell(1900,.03),t,.035)
        ding(Z('ru13')+(Z('ru14')-Z('ru13'))*.75,.14);zug(Z('ru14')+.1,Z('ru14')+2.61,42,.13);[add(bell(q,1.2),Z('ru14')+2.62+i*.06,.17) for i,q in enumerate((523,659,784,1047,1319))];add(thud(60,.4),Z('ru14')+2.61,1.);zug(Z('ru15'),min(D-.3,Z('ru15')+6),36,.09)
    if f=='tueren':
        Z=lambda k:A[k]
        tu3,tu4,tu5,tu6,tu8,tu9=[Z(k) for k in ('tu03','tu04','tu05','tu06','tu08','tu09')];tu3-=.15;tu4-=.25;tu5-=.15;tu6-=.2;tu8-=.12;tu9-=.1;EN=A['tu09']+J['z'][-1]['dm']+.35;o1=tu3+(tu4-tu3)*.24;o2=tu4+(tu5-tu4)*.28;o3=tu5+(tu6-tu5)*.18;c0=tu6+.75;cd=(tu8-.25-c0)/5
        pad(0,tu8,(55,82.4,110,130.8),.06);pad(tu3,tu8,(65.4,98,155.6),.03)
        for t in np.arange(.1,tu6,1.0): add(thud(40,.35),t,.5,mu);add(thud(38,.3),t+.28,.3,mu)
        add(thud(50,1.),.02,1.2);add(nz(1.2,60,400)*np.exp(-2.4*tt(1.2)),.02,.3);[add(bell(q,.4),tu3-1.05+i*.12,.12) for i,q in enumerate((660,740,880))]
        for a in (tu3,tu4,tu5): add(whoosh(.45,800),a-.02,.35)
        kn=lambda t:[add(nz(.5,180,900)*np.sin(np.pi*tt(.5)/.5)*(1+.7*np.sin(6.283*23*tt(.5))),t,.16),add(thud(70,.35),t+.02,.9),add(bell(320,.25),t,.08)]
        for a in (o1,o2,o3,tu8+.45): kn(a)
        n=int((tu4+.2-o1)*SR);y=nz(n/SR,40,3500)*(.7+.3*np.abs(np.sin(6.283*3.1*tt(n/SR))))*np.minimum(1,tt(n/SR)*3)*np.minimum(1,(n/SR-tt(n/SR))*4);add(y,o1,.3)
        for i in range(int((tu4-o1)*9)): add(nz(.03,1500,8000)*np.exp(-120*tt(.03)),o1+.2+rg.random()*(tu4-o1-.2),.18)
        y=tt(1.9);gr=(np.tanh(3*np.sin(6.283*(62*y-6*y*y))*(1+.8*np.sin(6.283*27*y)))+.5*nz(1.9,80,900))*np.sin(np.pi*np.minimum(1,y/1.9))**.8;add(gr,o2+.55,.26);add(gr[:int(1.3*SR)]*np.linspace(1,0,int(1.3*SR)),o2+3.0,.16)
        n=int((tu6-o3)*SR);X2=tt(n/SR);add(nz(n/SR,60,700)*(.6+.4*np.sin(6.283*.7*X2))*np.minimum(1,X2*3)*np.minimum(1,(n/SR-X2)*4),o3,.32)
        for i in range(int((tu6-o3)*6)): q=300+rg.random()*500;d=.09;add(np.sin(6.283*(q*tt(d)+q*4*tt(d)**2))*np.exp(-22*tt(d)),o3+.2+rg.random()*(tu6-o3-.3),.12)
        [add(bell(q,.3),tu6+.45+i*.13,.1) for i,q in enumerate((520,620,780))]
        for i in range(5): add(bell(1250 if i<4 else 1700,.16),c0+i*cd,.22);add(thud(52,.3),c0+i*cd,.9);add(nz(.02,3000,9000),c0+(i+.5)*cd,.06)
        pad(c0,tu8,(116.5,174.6,233),.05);[add(thud(62,.3),tu8+.05+i*.12,1.) for i in range(2)];ding(tu8+1.38,.2);add(thud(58,.6),tu8+1.36,1.2)
        beat(tu8+1.4,D-.5,60/112,[(130.8,(523,659,784)),(98,(494,587,784)),(110,(440,523,659)),(87.3,(440,523,698))],.85)
        for i in range(24): add(bell(1300+i*14,.03),tu9+1.0+i*(EN-tu9-1.6)/24,.05)
        ding(tu9+1.0+(EN-tu9-1.6),.12);add(whoosh(.35,1200),EN-.05,.25);[add(bell(q,.35),EN+.3+i*.2,.13) for i,q in enumerate((523,659,784))]
    if f=='seile':
        Z=lambda k:A[k]-.12
        for i,(a,b,F) in enumerate(((0,Z('se02'),(73.4,110,146.8,174.6)),(Z('se02'),Z('se04'),(65.4,98,130.8,155.6)),(Z('se04'),Z('se05'),(77.8,116.5,155.6,185)),(Z('se05'),Z('se07'),(73.4,110,146.8,174.6)),(Z('se07'),Z('se09'),(58.3,87.3,116.5,146.8)),(Z('se09'),Z('se10'),(55,82.4,110,130.8)),(Z('se10'),Z('se11'),(87.3,130.8,174.6,220)),(Z('se11'),D,(73.4,110,146.8,174.6)))): pad(a,b,F,.06)
        ME=(293.7,349.2,440,349.2,311.1,369.9,440,369.9)
        for i,t in enumerate(np.arange(.1,D-.6,.52)):
            add(pluck(ME[i%8]*(.5 if (i//8)%2 else 1),.5),t,.085,mu)
            if i%2==0: add(thud(48,.25),t,.42,mu)
            if i%4==3: add(nz(.05,3000,9000)*np.exp(-60*tt(.05)),t,.05,mu)
        def was(a,b,g=.16):
            n=int((b-a)*SR);y=tt(n/SR);add(nz(n/SR,300,3200)*(.7+.3*np.sin(6.283*1.7*y)*np.sin(6.283*.6*y))*np.minimum(1,y*4)*np.minimum(1,(n/SR-y)*4),a,g)
            for t in np.arange(a+.1,b-.15,.17): q=280+rg.random()*420;add(np.sin(6.283*(q*tt(.08)+q*4*tt(.08)**2))*np.exp(-26*tt(.08)),t+rg.random()*.08,g*.45)
        c2=Z('se02')+(Z('se03')-Z('se02'))*.62;c9=Z('se08')+(Z('se09')-Z('se08'))*.55
        was(0,Z('se02'));was(c2,Z('se04'),.2);was(Z('se05'),Z('se07'));was(Z('se08'),c9,.14);was(Z('se09'),Z('se10'),.24);was(Z('se11'),D-.1,.15);add(thud(46,.8),.02,1.2)
        wind=lambda a,b:add(nz(b-a,150,900)*(.6+.4*np.sin(6.283*.5*tt(b-a)))*np.minimum(1,tt(b-a)*4)*np.minimum(1,((b-a)-tt(b-a))*4),a,.12);wind(Z('se02'),c2);wind(Z('se04'),Z('se05'));wind(Z('se10'),Z('se11'))
        for t in np.arange(Z('se04')+.3,Z('se05')-.3,.5): add(bell(2100,.08),t,.07);add(bell(1650,.07),t+.09,.05)
        for k in ('se02','se03','se04','se05','se06','se07','se08','se09','se10','se11'): sch(Z(k),.24)
        sch(c2,.18);sch(c9,.18);add(whoosh(.35,1500),Z('se07')+.1,.3)
        for i in range(5): t=Z('se07')+.75+i*.75;add(bell(1900,.09),t,.1);add(nz(.03,2500,9000)*np.exp(-90*tt(.03)),t,.14)
        kna=lambda t,g=.12:add(nz(.32,200,1100)*np.sin(np.pi*tt(.32)/.32)*(1+.8*np.sin(6.283*31*tt(.32))),t,g)
        for a,b in ((Z('se05')+.5,Z('se06')),(Z('se06'),Z('se07')),(Z('se08'),Z('se09'))):
            for t in np.arange(a,b-.3,.62): kna(t)
        add(thud(66,.4),c9+.5,.9);add(whoosh(.6,700),Z('se10'),.3);[add(bell(q,1.),Z('se10')+.35+i*.08,.12) for i,q in enumerate((587,740,880,1175))];[add(bell(q,.5),Z('se11')+.05+i*.1,.1) for i,q in enumerate((587,698,880))]
    if f=='tabletten':
        Z=lambda k:A[k]-.1
        ME=(329.6,392,493.9,392,293.7,349.2,440,349.2,261.6,329.6,392,329.6,246.9,293.7,370,293.7);BA=(82.4,73.4,65.4,61.7)
        def lauf(a,b,g,h=1):
            for i,t in enumerate(np.arange(a,b-.2,.4)): add(pluck(ME[i%16]*h,.7),t,.11*g,mu);(i%4==0) and add(bass(BA[(i//4)%4],.8),t,.16*g,mu);(i%2==0) and add(bell(ME[(i+2)%16]*2*h,.5),t+.2,.02*g,mu)
        lauf(.1,Z('ta11'),1.);lauf(Z('ta11')+.6,Z('ta13'),1.15,1.26);lauf(Z('ta13'),D-.4,1.)
        for i in range(4): t=i*.32+.5;add(thud(210,.09),t,.6);add(nz(.03,1500,7000)*np.exp(-100*tt(.03)),t,.22);t2=Z('ta07')+(i*.32+.5)/1.15;add(thud(210,.09),t2,.6);add(nz(.03,1500,7000)*np.exp(-100*tt(.03)),t2,.22)
        add(bell(988,.5),1.92,.13)
        def wi(a,b,g=.13): y=tt(b-a);add(nz(b-a,180,1100)*(.55+.45*np.sin(6.283*.43*y+1))*np.minimum(1,y*4)*np.minimum(1,((b-a)-y)*4),a,g)
        wi(Z('ta02'),Z('ta03'));wi(Z('ta08'),Z('ta09'),.3);wi(Z('ta10'),Z('ta11'),.15)
        for t in np.arange(Z('ta02')+.15,Z('ta03')-.2,.56): add(nz(.13,700,4200)*np.sin(np.pi*tt(.13)/.13)**2,t,.17)
        for i in range(4): add(bell(1300+80*i,.1),Z('ta03')+.65+i*.22,.12)
        for t,o in ((A['ta04']+1.0,1),(A['ta05']+.15,0),(A['ta05']+.7,0),(A['ta06']+.1,0)): ding(t,.12) if o else (add(bell(196,.35),t,.2),add(thud(80,.2),t,.6))
        t=Z('ta08')+.45;add(thud(52,.7),t,1.8);add(nz(.35,90,2200)*np.exp(-11*tt(.35)),t,.6);[add(nz(.03,1200,6000)*np.exp(-90*tt(.03)),t+.15+i*.13,.16) for i in range(9)]
        d=J['z'][[q['k'] for q in J['z']].index('ta09')]['dm'];[add(bell(880,.18),A['ta09']+.05+i*d/3,.13) for i in range(3)]
        for i in (0,.1): add(thud(70,.3),Z('ta10')+.5+i,.9)
        add(whoosh(1.0,900),Z('ta11')+.1,.22);[add(bell(q,1.1),Z('ta11')+.5+i*.09,.1) for i,q in enumerate((523,659,784,1047))]
        for i in range(5): add(np.sin(6.283*(2600*tt(.1)+3000*tt(.1)**2))*np.sin(np.pi*tt(.1)/.1),Z('ta11')+1.2+i*.31,.05)
        add(bell(220,.6),Z('ta12')+.7,.12)
        for k in ('ta02','ta03','ta04','ta07','ta09','ta10','ta12','ta13','ta14'): sch(Z(k),.2)
        for k in ('ta13','ta14'): add(bell(740,.3),Z(k)+.05,.12)
        add(whoosh(.3,1900),Z('ta14')+.5,.2);add(bell(1175,.4),Z('ta14')+.62,.1)
    if f=='mord':
        Z=lambda k:A[k]-.12
        def reg(a,b,g=.1,lo=900,hi=9000):
            y=tt(b-a);add(nz(b-a,lo,hi)*(.85+.15*np.sin(6.283*.3*y))*np.minimum(1,y*3)*np.minimum(1,((b-a)-y)*3),a,g)
        def don(t,g=1.):
            y=tt(2.6);add(nz(2.6,28,260)*np.exp(-1.5*y)*(1+.6*np.sin(6.283*2.3*y)*np.exp(-y)),t,.6*g);add(nz(.18,800,9000)*np.exp(-22*tt(.18)),t,.5*g);add(thud(38,1.2),t+.03,1.5*g)
        reg(0,Z('mo03'),.07);reg(Z('mo03'),Z('mo06'),.2,600,10000);reg(Z('mo06'),Z('mo08'),.06);reg(Z('mo08'),Z('mo10'),.035);reg(Z('mo10'),Z('mo12'),.2,600,10000);reg(Z('mo12'),D-.2,.05)
        don(.03,.8);don(Z('mo04')+.55,1.3);don(Z('mo17')+.05,.55)
        y=tt(.5);add(np.sin(6.283*(420*y-700*y*y))*np.exp(-5*y),Z('mo04')+.62,.16);h=Z('mo05')+1.15
        for i in range(6): add(nz(.03,2000,8000)*np.exp(-90*tt(.03)),h+i*.075,.14)
        [add(bell(q,.5),h+.1+i*.06,.09) for i,q in enumerate((660,880))]
        MI=(220,261.6,329.6,311.1,293.7,261.6,246.9,207.7);BA=(55,55,51.9,49,46.2,49,51.9,51.9)
        def kr(a,b,B=.5,g=1.):
            for i,t in enumerate(np.arange(a,b-.2,B)): add(pluck(MI[i%8]*2,.35),t,.075*g,mu);add(bass(BA[(i//2)%8],.42),t,.17*g,mu) if i%2==0 else add(nz(.05,4000,12000)*np.exp(-70*tt(.05)),t,.045*g,mu)
        kr(.1,Z('mo04')+.4);kr(Z('mo05')+1.3,Z('mo12'));kr(Z('mo14'),D-.5)
        for t in np.arange(.2,Z('mo03')-.2,1.03): add(nz(.02,1800,5000)*np.exp(-140*tt(.02)),t,.14)
        for i in range(4): add(bell(520+90*i,.2),Z('mo02')+.25+i*.16,.14);add(bell(520+90*i,.2),Z('mo07')+.3+i*.12,.1)
        add(thud(60,.5),Z('mo02')+.7,1.2);add(thud(48,.9),Z('mo06')+.05,1.4)
        e8=Z('mo10');y=tt(e8-Z('mo08'));add(nz(len(y)/SR,150,700)*(.8+.2*np.sin(6.283*9*y))*np.minimum(1,y*4)*np.minimum(1,(y[-1]-y)*4),Z('mo08'),.12)
        for t in np.arange(Z('mo08')+.2,e8-.2,.13): q=240+rg.random()*160;add(np.sin(6.283*q*tt(.06))*np.exp(-40*tt(.06)),t+rg.random()*.05,.12)
        for t in np.arange(Z('mo10')+.4,Z('mo12')-.3,1.9): add(nz(.22,2500,11000)*(np.sign(np.sin(6.283*47*tt(.22)))*.5+.5)*np.exp(-6*tt(.22)),t,.24)
        # Grammofon: eigener kleiner Walzer mit Knistern
        a0,b0=Z('mo12')+.1,Z('mo14');W=(523.3,659.3,784,784,698.5,659.3,587.3,698.5,880,880,784,698.5);CH=((261.6,329.6,392),(246.9,349.2,392))
        for i,t in enumerate(np.arange(a0,b0-.2,.27)):
            if i%3==0: x=tt(.75);add((np.sin(6.283*W[(i//3)%12]*x*(1+.004*np.sin(6.283*5.5*x)))+.35*np.sin(12.566*W[(i//3)%12]*x))*np.minimum(1,x*25)*np.exp(-2.4*x),t,.12);add(bass(CH[(i//12)%2][0]/2,.3),t,.2)
            else: [add(pluck(q,.2),t,.045) for q in CH[(i//12)%2]]
        for i in range(int((b0-a0)*13)): add(nz(.006,1500,9000),a0+rg.random()*(b0-a0),.05+.05*rg.random())
        k=A['mo15']-.12+.1;y=tt(1.12);add((np.sign(np.sin(6.283*27*y))*.5+.5)*(np.sin(6.283*1980*y)+.7*np.sin(6.283*2510*y)+.4*np.sin(6.283*3990*y))*np.minimum(1,y*60)*np.minimum(1,(1.12-y)*30),k,.15)
        for i in range(4): add(thud(85,.13),k+1.5+i*.36,.5)
        for q in ('mo03','mo06','mo07','mo08','mo10','mo12','mo14','mo16'): sch(Z(q),.22)
        add(whoosh(1.3,500),Z('mo16')+(Z('mo17')-Z('mo16'))*.42,.25);[add(bell(600+90*i,.22),Z('mo17')+.7+i*.12,.14) for i in range(4)];add(thud(54,.6),Z('mo17')+.3,1.3);ding(Z('mo18')+.15,.13);add(bell(990,.3),Z('mo18')+.62,.13)
    if f=='schneider':
        Z=lambda k:A[k]-.12;KS=[q['k'] for q in J['z']];DD={q['k']:q['dm'] for q in J['z']};NX={k:(A[KS[i+1]] if i+1<len(KS) else D) for i,k in enumerate(KS)};tl=lambda k,q:Z(k)+(NX[k]-A[k])*q
        def reg(a,b,g=.17,lo=600,hi=10000):
            y=tt(b-a);add(nz(b-a,lo,hi)*(.85+.15*np.sin(6.283*.31*y))*np.minimum(1,y*5)*np.minimum(1,((b-a)-y)*5),a,g)
            for t in np.arange(a+.05,b-.1,.09): add(nz(.02,1800,6500)*np.exp(-150*tt(.02)),t+rg.random()*.07,g*.4*rg.random())
        def don(t,g=1.): y=tt(2.4);add(nz(2.4,28,240)*np.exp(-1.6*y),t,.55*g);add(thud(38,1.2),t+.03,1.3*g)
        for a,b,g in ((1.15,Z('sc02'),.2),(Z('sc02'),Z('sc03'),.05),(Z('sc07'),tl('sc07',.34),.09),(tl('sc07',.34),Z('sc08'),.22),(Z('sc08'),tl('sc08',.2),.09),(tl('sc08',.56),Z('sc09'),.22),(Z('sc09'),tl('sc09',.3),.09),(tl('sc09',.3),Z('sc10'),.22),(Z('sc10'),tl('sc10',.26),.09),(tl('sc10',.6),D-.1,.17)): reg(a,b,g)
        don(.02,.9);don(tl('sc01',.72),.6);don(Z('sc11'),1.)
        a,b=1.45,1.15+(tl('sc01',.72)-1.15)*.95
        for i in range(26): t=a+(b-a)*(i/26)**.8;add(bell(500+40*i,.05),t,.07)
        ding(b,.12)
        a,b=Z('sc02'),tl('sc02',.55)
        for t in np.arange(a+.05,b-.05,.185/2): add(nz(.035,900,5200)*np.exp(-75*tt(.035)),t,.17);add(thud(115,.04),t+.03,.3)
        y=tt(b-a);add((np.sin(6.283*92*y)+.5*np.sin(6.283*184*y))*np.minimum(1,y*8)*np.minimum(1,((b-a)-y)*9),a,.09);add(thud(50,.8),b+.02,1.3)
        a,b=Z('sc03'),Z('sc04');y=tt(b-a);add(nz(b-a,120,900)*(.5+.5*np.sin(6.283*.33*y))*np.minimum(1,y*3)*np.minimum(1,((b-a)-y)*3),a,.2)
        for t in (a+.7,a+1.25,a+2.3): x=tt(.32);add(np.sin(6.283*(1150*x-650*x*x)+2.2*np.sin(6.283*30*x))*np.sin(np.pi*x/.32),t,.055)
        for i in (0,.35): add(thud(120,.18),Z('sc04')+(tl('sc04',.55)-Z('sc04'))*.35+i,1.);add(nz(.05,1200,6000)*np.exp(-50*tt(.05)),Z('sc04')+(tl('sc04',.55)-Z('sc04'))*.35+i,.2)
        for i in range(4): add(nz(.2,2200,6500)*np.sin(np.pi*tt(.2)/.2)*(.5+.5*np.sin(6.283*19*tt(.2))),tl('sc04',.55)+.27+i*.16,.1)
        add(thud(90,.3),Z('sc05')+(Z('sc06')-Z('sc05'))*.3,1.);add(bell(196,.6),Z('sc05')+(Z('sc06')-Z('sc05'))*.3,.13)
        for t in np.arange(Z('sc06')+.2,tl('sc06',.36),.43): add(bell(2500+rg.random()*900,.18),t,.05)
        a,b=tl('sc06',.36),tl('sc06',.78);y=tt(b-a);add(nz(b-a,220,1300)*(.5+.5*np.abs(np.sin(6.283*3.1*y)*np.sin(6.283*1.7*y)))*np.minimum(1,y*6)*np.minimum(1,((b-a)-y)*6),a,.2)
        for t in (a+.35,a+1.05,a+1.5): add(thud(75,.22),t,1.1)
        t=tl('sc06',.78)+.02;add(nz(.35,2600,11000)*np.exp(-9*tt(.35)),t,.24);[add(bell(q,.35),t+i*.05,.08) for i,q in enumerate((2900,3500,2500))]
        for k in ('sc07','sc08','sc09','sc10'): add(whoosh(.3,900),Z(k),.22);add(thud(70,.3),Z(k)+.32,.9);add(bell(1300,.12),Z(k)+.34,.08);add(bell(1300,.12),Z(k)+.4,.05)
        t=tl('sc07',.34);add(nz(.6,250,3000)*(np.sign(np.sin(6.283*21*tt(.6)))*.4+.6)*np.minimum(1,(.6-tt(.6))*8),t,.2);add(thud(60,.3),t+.58,1.)
        y=tt(1.4);add(np.tanh(2*np.sin(6.283*48*y+2*np.sin(6.283*24*y)))*np.minimum(1,y*3)*np.minimum(1,(1.4-y)*3),tl('sc09',.3)+.1,.12);add(np.tanh(2*np.sin(6.283*55*y+2*np.sin(6.283*27*y)))*np.minimum(1,y*3)*np.minimum(1,(1.4-y)*3),tl('sc10',.26)+.1,.12)
        MI=(196,233.1,293.7,277.2,261.6,233.1,220,185);BA=(49,49,46.2,43.7,41.2,43.7,46.2,46.2)
        for a,b,g in ((.1,Z('sc02'),1.),(Z('sc02'),Z('sc06'),.8),(Z('sc06'),tl('sc06',.36),.5),(Z('sc07'),D-.4,1.)):
            for i,t in enumerate(np.arange(a,b-.2,.46)):
                add(pluck(MI[i%8]*2,.4),t,.075*g,mu)
                if i%2==0: add(bass(BA[(i//2)%8],.45),t,.17*g,mu);add(thud(50,.2),t,.3*g,mu)
                else: add(nz(.05,4000,12000)*np.exp(-70*tt(.05)),t,.045*g,mu)
        for i in range(4): add(bell(560+90*i,.2),Z('sc11')+(Z('sc12')-Z('sc11'))*(.35)+i*.12,.13)
        for i in range(22): t=Z('sc12')+.3+1.5*(i/22)**1.2;add(bell(1400-40*i,.05),t,.07)
        add(bell(147,.8),Z('sc12')+1.8,.2);add(whoosh(.3,1900),Z('sc12')+1.7,.2);t=A['sc12']+DD['sc12']*.72;add(thud(58,.5),t+.16,1.7);add(nz(.08,400,4000)*np.exp(-40*tt(.08)),t+.16,.35)
    if f=='gaenge':
        Z=lambda k:A[k]-.12;KS=[q['k'] for q in J['z']];DD={q['k']:q['dm'] for q in J['z']};NX={k:(A[KS[i+1]] if i+1<len(KS) else D) for i,k in enumerate(KS)};tl=lambda k,q:Z(k)+DD[k]*q
        def raum(a,b,F,g=.03):
            y=tt(b-a);h=np.minimum(1,y*2)*np.minimum(1,((b-a)-y)*3)
            for j,q in enumerate(F): add(np.sin(6.283*q*y+j)*h*(1+.3*np.sin(6.283*.17*y+j)),a,g,mu)
        raum(0,Z('ga10'),(98,147,196),.03);raum(Z('ga11'),D,(65.4,98,103.8),.045);add(nz(D,60,220)*.5,0,.05,mu)
        ME=(392,493.9,587.3,493.9,440,523.3,659.3,523.3,349.2,440,523.3,440,392,493.9,587.3,659.3)
        def fr(a,b,g=1.,B=.31):
            for i,t in enumerate(np.arange(a,b-.2,B)): add(pluck(ME[i%16]*(2 if i%4==3 else 1),.35),t,.075*g,mu);(i%4==0) and add(bass((98,110,87.3,98)[(i//4)%4],.5),t,.17*g,mu);(i%4==2) and add(nz(.05,3500,12000)*np.exp(-65*tt(.05)),t,.05*g,mu)
        def du(a,b,g=1.,B=.6):
            for i,t in enumerate(np.arange(a,b-.2,B)): add(thud(44,.4),t,.75*g,mu);add(thud(41,.35),t+.22,.45*g,mu);add(pluck((130.8,155.6,146.8,123.5)[i%4]*2,.6),t+B/2,.05*g,mu)
        fr(.1,tl('ga03',.42));du(tl('ga03',.42),Z('ga07'),.75);fr(Z('ga07'),Z('ga11')-.1,1.1,.27);du(tl('ga11',.45),Z('ga13'),.9,.5);du(Z('ga13'),Z('ga14')-.1,1.15,.3);du(Z('ga14')+1.2,Z('ga18'),.6,.75);du(Z('ga18'),D-.3,1.,.42)
        def ro(a,b,g=.09):
            y=tt(b-a);add(nz(b-a,500,3800)*(.6+.4*np.sign(np.sin(6.283*11*y)))*np.minimum(1,y*6)*np.minimum(1,((b-a)-y)*6),a,g)
            for t in np.arange(a+.1,b-.1,.27): add(bell(2300+rg.random()*900,.05),t,.03)
        ro(0,Z('ga02'),.08);ro(tl('ga03',.42),Z('ga04'),.05);ro(Z('ga07'),tl('ga08',.15),.09)
        for a in (tl('ga02',.48),tl('ga08',.68)): add(thud(62,.4),a+.05,1.1);add(nz(.3,150,1200)*np.exp(-10*tt(.3)),a+.05,.25)
        for i in range(24): t=tl('ga08',.68)+.3+i*.045;add(thud(150+rg.random()*120,.09),t,.45);add(nz(.03,1200,6500)*np.exp(-90*tt(.03)),t,.12)
        for i in range(7): t=Z('ga04')+(Z('ga05')-Z('ga04'))*(.42+.56*i/7);add(thud(80,.2),t,1.);add(bell(330-18*i,.25),t,.12)
        a,b=Z('ga05'),tl('ga05',.5);y=tt(b-a);add(nz(b-a,120,2600)*(.55+.45*np.sign(np.sin(6.283*13*y)))*np.minimum(1,y*6)*np.minimum(1,((b-a)-y)*7),a,.2)
        for t in np.arange(a,b-.2,.57): add(bell(880,.25),t,.12);add(bell(660,.25),t+.28,.1)
        for i in range(3): add(bell(1245,.16),tl('ga05',.5)+.1+i*.22,.16)
        t=tl('ga06',.42)+(Z('ga07')-tl('ga06',.42))*.45+.25;add(thud(70,.35),t,1.8);add(nz(.06,900,6000)*np.exp(-50*tt(.06)),t,.35);y=tt(.7);add(np.sign(np.sin(6.283*110*y))*np.exp(-4*y),t+.05,.07)
        ding(tl('ga08',.15)+.1,.13);add(whoosh(.35,1300),tl('ga08',.15)-.05,.28)
        for i in range(8): add(bell((523,659,784,1047)[i%4]*(1+i//4),.1),tl('ga08',.4)+.1+i*.09,.07)
        add(nz(.4,1800,9000)*np.exp(-6*tt(.4))*(.6+.4*np.sin(6.283*24*tt(.4))),Z('ga09')+.2,.18);add(nz(.05,1500,8000)*np.exp(-70*tt(.05)),Z('ga09')+(Z('ga10')-Z('ga09'))*.55,.4);add(whoosh(.3,1800),Z('ga09')+(Z('ga10')-Z('ga09'))*.55,.25)
        for i,t in enumerate(np.arange(Z('ga10')+.2,Z('ga11')-.2,.19)): add(np.sign(np.sin(6.283*(330,415,494,659)[(i*3)%4]*tt(.08)))*np.exp(-30*tt(.08)),t,.035)
        a=Z('ga11');y=tt(1.1);add(nz(1.1,900,5200)*np.minimum(1,y*30)*np.exp(-1.6*y)*(.4+.6*(rg.random(len(y))>.5)),a,.26);[add(bell(q,.8),a+.9+i*.32,.2) for i,q in enumerate((784,622,523))]
        for t in np.arange(tl('ga11',.45)+.4,Z('ga14')-.1,.9): y=tt(.42);add((np.sin(6.283*620*y)+.4*np.sin(6.283*1240*y))*np.minimum(1,y*50)*np.minimum(1,(.42-y)*20),t,.09)
        for t in np.arange(Z('ga13')+.05,Z('ga14')-.15,.19): add(thud(105,.09),t,.7);add(nz(.05,700,4200)*np.exp(-60*tt(.05)),t,.15)
        ro(Z('ga13'),Z('ga14')-.1,.15)
        for t in (.55,.85,1.15): add(thud(135,.16),Z('ga14')+t,2.0);add(thud(88,.25),Z('ga14')+t,1.4);add(nz(.05,350,2200)*np.exp(-55*tt(.05)),Z('ga14')+t,.35)
        a=Z('ga15')+.45;b=tl('ga15',.62);y=tt(b-a);add(nz(b-a,120,1500)*(.6+.4*np.sin(6.283*9*y))*np.minimum(1,y*6)*np.minimum(1,((b-a)-y)*6),a,.26);add(nz(.5,2200,8000)*np.sin(np.pi*tt(.5)/.5),tl('ga15',.62)+.15,.12)
        add(nz(.3,2500,9000)*np.exp(-9*tt(.3)),Z('ga16')+.05,.2)
        for t in (.0,.2,.4): add(thud(110,.14),Z('ga16')+2.2+t,.8)
        [add(bell(q,.2),Z('ga17')+.2+i*.09,.12) for i,q in enumerate((880,1109,1319))];t=Z('ga17')+(Z('ga18')-Z('ga17'))*.42;add(thud(60,.4),t,1.2);[add(bell(q,.5),t+i*.05,.1) for i,q in enumerate((659,988,1319))]
        for t in np.arange(Z('ga14')+1.6,D-.2,1.0): add(bell(1500,.05),t,.1);add(nz(.015,2500,8000),t,.05)
        for t in (A['ga19']+.1,A['ga19']+DD['ga19']*.5): add(thud(64,.35),t+.05,1.2);add(bell(740,.3),t+.05,.12)
        ding(Z('ga20')+.1,.13)
        for k in ('ga02','ga04','ga06','ga08','ga10','ga12','ga17','ga19'): sch(Z(k),.18)
    # Musik/Geraeusche unter der Stimme absenken
    en=np.convolve(np.abs(st),np.ones(4410)/4410,'same');du=1-.5*np.clip(en/.05,0,1);du=np.convolve(du,np.ones(4410)/4410,'same');mu*=du;fx*=(.55+.45*du);mu*=np.clip((D-X)/.8,0,1)
    finish(f'{f}_1_{l}',st,mu*.62+fx*.6,D)
if __name__=='__main__':
    for f in sys.argv[1:]:
        for l in ('de','en','es','pt','fr'): film(f,l)
