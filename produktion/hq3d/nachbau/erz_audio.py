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
    KS=[q['k'] for q in J['z']];DD={q['k']:q.get('dm',q['d'][l]) for q in J['z']}
    klick=lambda t,g=1.:[add(nz(.02,1800,9000)*np.exp(-160*tt(.02)),t,.5*g),add(thud(150,.10),t+.005,1.3*g),add(thud(78,.2),t+.012,1.0*g),add(nz(.02,1200,6000)*np.exp(-160*tt(.02)),t+.11,.22*g)]
    kasse=lambda t,g=.12:[add(bell(q,.45),t+i*.045,g) for i,q in enumerate((1319,1760,2217))]
    def reg2(a,b,g=.14,lo=700,hi=9500):
        y=tt(b-a);add(nz(b-a,lo,hi)*(.85+.15*np.sin(6.283*.31*y))*np.minimum(1,y*3)*np.minimum(1,((b-a)-y)*3),a,g)
        for t in np.arange(a+.05,b-.1,.1): add(nz(.02,1800,6500)*np.exp(-150*tt(.02)),t+rg.random()*.07,g*.4*rg.random())
    if f=='angebot':
        Z=lambda i:A['kn%02d'%i];herz=lambda t,g=1.:[add(thud(46,.32),t,1.5*g,mu),add(thud(42,.28),t+.24,1.0*g,mu)]
        for a,b,F,g2 in ((0,Z(5),(55,82.4,110,130.8),.06),(Z(5)-.2,Z(10),(51.9,77.8,103.8,130.8),.055),(Z(10)-.1,Z(13)+.6,(55,82.4,116.5,130.8),.065),(Z(13)+.6,Z(17),(49,73.4,98,116.5),.055),(Z(17)-.1,D,(55,82.4,110,130.8),.06)): pad(a,b,F,g2)
        t=.35
        while t<D-.8: herz(t,1.25 if Z(11)<t<Z(13)+.4 else .85);t+=.62 if Z(11)<t<Z(13)+.4 else 1.02
        for i,t in enumerate(np.arange(1.2,D-1.2,1.02*2)): add(pluck((220,261.6,246.9,207.7)[i%4],1.2),t,.05,mu)
        add(thud(38,1.4),.02,1.9);add(nz(1.4,40,320)*np.exp(-2*tt(1.4)),.02,.35);add(nz(.05,2000,7000)*np.exp(-60*tt(.05)),.25,.25);add(nz(1.2,90,140),.25,.05)
        a=Z(2)+1.5;[add(bell(1500+i*18,.03),a+1.35*(i/40)**1.3,.05) for i in range(40)];kasse(a+1.45,.13);add(whoosh(.4,700),Z(3)-.3,.3);[add(bell(q,.5),Z(3)-.02+i*.09,.13) for i,q in enumerate((988,1319))];add(nz(.25,900,5000)*np.exp(-9*tt(.25)),Z(3)+.3,.14)
        add(whoosh(.6,500),Z(4)-.3,.35);add(thud(40,1.),Z(5)-.18,1.6);reg2(Z(5)-.15,Z(10)-.15,.15);e=Z(5)+(Z(6)-Z(5))*.45;add(thud(36,1.6),e+.25,2.0);add(nz(1.6,30,240)*np.exp(-2*tt(1.6)),e+.25,.5)
        for i in (6,7,8,9): add(whoosh(.35,900),Z(i)-.25,.22)
        for t in np.arange(Z(5)+1.2,Z(9)-.2,.47): add(nz(.05,500,2600)*np.exp(-60*tt(.05)),t,.10)
        add(whoosh(.7,450),Z(10)-.25,.35);add(thud(70,.3),Z(10)+.95,1.0);add(nz(.03,1500,6000)*np.exp(-90*tt(.03)),Z(10)+.95,.2)
        add(bell(1040,.12),Z(11)+.35,.2);t0,t1=Z(12),Z(13)-.05
        for i in range(3): add(bell(980,.16),t0+(t1-t0)*i/3.06,.26);add(thud(58,.3),t0+(t1-t0)*i/3.06,1.2)
        for t in np.arange(t0,t1,.0765*(t1-t0)/3.06*2): add(bell(2100,.02),t,.03)
        y=tt(.8);add(np.sin(6.283*(520*y-300*y*y))*np.exp(-4*y),t1,.16);add(thud(44,.8),t1+.02,1.5);add(whoosh(.5,400),t1+.4,.25)
        a=Z(14)
        for i in range(46): add(bell(700+i*22,.04),a+2.15*(i/46)**.62,.045)
        add(whoosh(2.0,600),a,.22);add(thud(50,.6),a+2.15,1.2);add(whoosh(1.2,300),Z(15),.4);add(thud(37,1.5),Z(15)+.98,2.0);add(nz(.9,40,500)*np.exp(-4*tt(.9)),Z(15)+.98,.4)
        add(whoosh(.7,900),Z(16)-.1,.35);add(bell(660,.8),Z(16)+.55,.14);add(whoosh(.3,1200),Z(17)-.2,.3);add(thud(60,.4),Z(17)-.1,1.2);add(thud(60,.4),Z(18)-.05,1.0);[add(bell(q,.6),Z(18)+i*.07,.08) for i,q in enumerate((523,659,784))]
        add(thud(42,.9),Z(19)-.1,1.3);add(whoosh(.3,1700),Z(20)+.8,.22);add(bell(880,.6),Z(20)+.92,.14)
    if f=='zehn':
        Z=lambda i:A['ze%02d'%i] if i<12 else D
        AK=[(130.8,(262,330,392)),(110,(220,262,330)),(87.3,(220,262,349)),(98,(196,247,294))];beat(.1,Z(6)-.08,.5,AK,1.);pad(Z(6)-.1,Z(7)+.2,(73.4,110,146.8,174.6),.05);beat(Z(7),Z(10)-.1,.5,[AK[1],AK[2],AK[0],AK[3]],.9);pad(Z(10)-.1,Z(11)+.2,(82.4,123.5,164.8),.04);beat(Z(11),D-.2,.5,AK,1.05)
        add(whoosh(.35,1300),0,.35);pap(.12,.25);sch(.72);add(whoosh(.7,350),Z(2)+.3,.25);[add(bell(q,.9),Z(2)+.7+i*.12,.07) for i,q in enumerate((1568,1319,1047))]
        for i in range(10): pap(Z(3)+.02+i*.055,.2);add(thud(180,.05),Z(4)+i*.05,.5);pap(Z(4)+i*.05,.14)
        for i in range(60): add(thud(150+i*2,.05),Z(5)+i*.0155,.28);pap(Z(5)+i*.0155,.05)
        for k,u in ((3,.55),(4,.46),(5,.5),(8,.5),(9,.42)): t=Z(k)+(Z(k+1)-Z(k))*u;sch(t);kasse(t+.05,.13)
        for k,u in ((3,.4),(4,.46),(5,.5)): sch(Z(k)+(Z(k+1)-Z(k))*u,.2)
        for k in (3,4,5,7,8,9,10,11): sch(Z(k)-.06)
        add(thud(50,.6),Z(6),1.4);add(nz(.4,60,600)*np.exp(-8*tt(.4)),Z(6),.3);a=Z(7);L=Z(8)-Z(7);add(bell(2093,.5),a+.05,.14);sch(a+L*.24);[add(bell(660+i*110,.16),a+L*.46+.1+i*.1,.09) for i in range(6)];y=tt(.7);add(np.sin(6.283*(520*y-250*y*y))*np.exp(-4*y),a+L*.70,.16);add(thud(46,.7),a+L*.70,1.4)
        for k in (8,9):
            for t in np.arange(Z(k)+.15,Z(k+1)-.2,.485): add(thud(105,.09),t,.55);add(nz(.03,900,4000)*np.exp(-90*tt(.03)),t,.08)
        for t in np.arange(Z(10)+.3,Z(11)-.3,.62): add(thud(48,.25),t,.9);add(thud(44,.22),t+.2,.6)
        ding(Z(11)+.75,.12);add(thud(60,.4),Z(11)+.72,1.)
    if f=='milliarde':
        Z=lambda i:A['mw%02d'%i] if i<20 else D
        AK=[(98,(196,233,294)),(77.8,(196,233,311)),(87.3,(175,220,262)),(73.4,(185,220,294))];q_=lambda k,u:Z(k)+(Z(k+1)-Z(k))*u
        beat(.1,Z(3)-.1,.46,AK,1.05,1.1);beat(Z(3)+.62,Z(8)-.1,.46,AK,.85);beat(Z(8),Z(10)-.1,.46,AK,1.);pad(Z(10)-.1,Z(13)+.2,(55,82.4,98,146.8),.05);pad(Z(10),Z(13),(196,233,294),.012);beat(Z(13),Z(14)-.1,.46,AK,.9);pad(Z(14)-.2,D,(49,73.4,98,116.5),.06);beat(Z(17),D-.3,.46,AK,1.1,1.2)
        add(thud(40,1.),.02,1.7);[add(bell(1500+i*18,.03),.15+1.9*(i/46)**1.1,.05) for i in range(46)];kasse(2.05,.16);add(thud(60,.3),2.05,1.)
        for t in np.arange(.5,Z(3)-.2,1.0): add(klack_(1900) if False else bell(1900,.03),t,.06)
        sch(Z(2)-.08);pap(Z(2)+.1,.2);sch(q_(2,.52));[add(thud(46,.3),q_(2,.6)+i*.7,1.2) for i in range(2)]
        y=tt(.62);add(np.sin(6.283*np.cumsum(300+1900*y/.62)/SR)*np.sin(np.pi*y/.62),Z(3)-.02,.14);add(nz(.62,900,8000)*np.sin(np.pi*y/.62),Z(3)-.02,.3);[add(nz(.03,1500,9000)*np.exp(-90*tt(.03)),Z(3)+i*.07,.2) for i in range(8)]
        t=q_(3,.72);add(thud(70,.35),t,2.);add(nz(.1,300,3000)*np.exp(-30*tt(.1)),t,.4);y=tt(.35);add(np.sign(np.sin(6.283*150*y))*np.exp(-6*y),t+.08,.05)
        for k in (4,5,6,7,8,9,10,11,12,13,14,15,16): sch(Z(k)-.06,.22)
        for i in range(11): pap(q_(6,.36)+i*.05,.16)
        for t in np.arange(Z(7)+.05,q_(7,.44),.24): add(thud(115,.08),t,.6)
        t=q_(7,.30);y=tt(.5);add((np.sin(6.283*np.cumsum(240+90*np.sin(9*y))/SR)*nz(.5,100,2500))*np.sin(np.pi*y/.5),t,.14);pap(Z(8)-.02,.2);[add(bell(q,.3),Z(8)+.35+i*.09,.12) for i,q in enumerate((880,1175))]
        a=q_(8,.36);b=a+(Z(9)-a)*.72
        for t in np.arange(a,b,.055): add(bell(1320,.03),t,.06);add(thud(170,.03),t,.25)
        for i in range(3): add(np.sin(6.283*170*tt(.16))*np.minimum(1,(.16-tt(.16))*40),a+i*.3,.16)
        [add(bell(q,.35),Z(9)+.06+i*.08,.12) for i,q in enumerate((1319,1760))];sch(q_(9,.30));sch(q_(9,.62));[pap(q_(9,.62)+i*.07,.14) for i in range(6)]
        add(thud(44,.9),Z(10),1.7);[add(bell(q,.35),Z(10)+.02+i*.12,.10) for i,q in enumerate((988,988,1319))];sch(q_(10,.60));add(bell(196,2.),q_(10,.62),.16);add(whoosh(1.4,260),Z(11),.35);add(thud(38,1.2),Z(12)+.05,1.6)
        for t in np.arange(Z(12)+.2,q_(12,.46)-.1,.5): add(bell(1500,.05),t,.10)
        sch(q_(12,.46));pap(q_(12,.5),.2);[add(bell(q,.3),Z(13)+.1+i*.05,.10) for i,q in enumerate((1047,1319))];add(thud(75,.25),q_(13,.28),1.)
        for t in np.arange(Z(14),D-.2,.5): add(thud(44,.26),t,.8,mu);add(bell(1700,.03),t+.25,.05)
        for x in (0,.26,.52):
            t=Z(15)+.12+x*(E['mw15']-Z(15))*.9;add(thud(52,.6),t,2.4);add(thud(120,.2),t,1.4);y=tt(.8);add((np.sin(6.283*183*y)+.6*np.sin(6.283*311*y)+.4*np.sin(6.283*467*y))*np.exp(-6*y),t,.16);add(nz(.5,200,2500)*np.exp(-7*tt(.5)),t+.05,.18)
        for k in (17,18): add(thud(56,.4),Z(k)-.04,1.4);[add(bell(q,.5),Z(k)+i*.06,.10) for i,q in enumerate((523,659) if k==17 else (587,740))]
        for t in np.arange(Z(18)+.15,Z(19)-.1,.17): add(nz(.03,1500,6000)*np.exp(-90*tt(.03)),t,.18)
        add(whoosh(.4,700),Z(19)-.1,.35);add(thud(46,.8),Z(19)+.2,1.7);ding(Z(19)+.55,.12)
    if f=='juenger':
        Z=lambda i:A['ju%02d'%i];t2,t3,t4,t5,t6,t7,t8,t9,t10,t11=Z(2)-.05,Z(3)-.35,Z(4)-.08,Z(5)-.08,Z(6)-.05,Z(7)-.08,Z(8)-.08,Z(9)-.08,Z(10),Z(11)-.05
        DR=[(t2-.22,1)];se=lambda a,b,x,y:[DR.append((x+(y-x)*(i-a)/(b-a),i)) for i in range(a,b+1)];se(2,5,t4+.1,t4+(t5-t4)*.46);se(6,10,t6+.25,t6+(t7-t6)*.52);se(11,20,t8+.15,t8+(t9-t8)*.5);se(21,25,t9+.15,t9+(t10-t9)*.36)
        h=np.clip(X/.4,0,1)*np.clip((D-X)/.6,0,1);mu+=h*(.10*np.sin(6.283*46*X)+.05*np.sin(6.283*69*X+.4*np.sin(6.283*.7*X)))
        AK=[(110,(220,262,330)),(87.3,(220,262,349)),(98,(196,247,294)),(82.4,(208,247,330))]
        beat(.05,t6,60/104,AK,.62,.9);beat(t8,t11,60/104,AK,.62,.9)
        for k,t in enumerate(np.arange(t6,t8-.1,60/126)): add(thud(52,.24),t,1.15,mu);add(nz(.03,6000,14000)*np.exp(-90*tt(.03)),t+30/126,.07,mu);add(bass((55,55,65.4,49)[(k//4)%4],.2),t+30/126,.30,mu)
        for t,i in DR: klick(t,.75 if i>5 else 1.);add(pluck(880*2**((i%8)/12),.25),t+.06,.13);add(bell(1760+60*i,.18),t+.08,.07)
        kasse(t2-.12,.13);y=tt(.5);add(np.sin(6.283*(700*y-520*y*y))*np.exp(-5*y),t2+.05,.14)
        add(thud(44,.7),t2+.1,1.3);add(whoosh(.7,500),t3+.1,.3);a=t3+(t4-t3)*.5;add(thud(70,.35),a+.1,1.6);add(nz(.1,500,5000)*np.exp(-30*tt(.1)),a+.1,.3)
        [add(bell(q,.4),t5+.1+i*.08,.12) for i,q in enumerate((784,988,1175,1568))];kn=lambda t:[add(nz(.4,200,900)*np.sin(np.pi*tt(.4)/.4)*(1+.7*np.sin(6.283*23*tt(.4))),t,.14),add(thud(80,.25),t,.8)];kn(t5+(t6-t5)*.2)
        for t in np.arange(t5+(t6-t5)*.3,t6-.1,.21): add(thud(95,.1),t,.6)
        add(whoosh(.35,900),t6-.15,.3);v=lambda q:t7+(t8-t7)*q;add(whoosh(.3,1200),v(.3),.25);add(bell(620,.2),v(.38),.16);y=tt(.45);add(np.tanh(3*np.sin(6.283*118*y))*np.minimum(1,y*40)*np.minimum(1,(.45-y)*12),v(.62),.16);add(thud(58,.4),v(.62),1.2)
        for q in (t8,t9): add(whoosh(.3,1100),q-.12,.25)
        for i,T0 in ((5,DR[4][0]),(20,DR[19][0])): add(bell(494,.6),T0+.12,.14);add(thud(60,.35),T0+.1,1.)
        T0=DR[-1][0];[add(bell(q,.8),T0+.12+i*.08,.12) for i,q in enumerate((1047,1319,1568,2093,2637))]
        for i in range(3): y=tt(.22);add(np.sin(6.283*(900+500*np.sin(np.pi*y/.22)*1.0)*y)*np.sin(np.pi*y/.22),T0+.5+i*.28,.06)
        add(thud(38,1.2),t11+.12,2.0);add(whoosh(.35,600),t11-.05,.3);add(nz(.8,40,400)*np.exp(-4*tt(.8)),t11+.24,.35)
    if f=='socken':
        Z=lambda i:A['so%02d'%i];t2,t3,aus,t5,c0,t7,t8,t9=Z(2)-.35,Z(3)-.05,Z(4)+.35,Z(5)-.05,Z(6)+.75,Z(7)-.3,Z(8)-.05,Z(9)-.05;cd=(t7-.1-c0)/10
        ME=(392,494,587,494,440,523,659,523)
        for a,b,k in ((.05,aus-.05,1),(t7,D-.3,1)):
            for i,t in enumerate(np.arange(a,b,.27)): add(pluck(ME[i%8]*k,.35),t,.085,mu);(i%4==0) and add(bass((98,110)[(i//8)%2],.4),t,.16,mu);(i%2==1) and add(nz(.02,5000,12000)*np.exp(-120*tt(.02)),t,.05,mu)
        T1=Z(1)+DD['so01']*.48;add(thud(80,.2),.02,1.);add(bell(1047,.4),.05,.12);add(whoosh(.25,1500),T1-.1,.25);add(thud(66,.3),T1+.03,1.1)
        for i in range(9): y=tt(.09);add(np.tanh(3*np.sin(6.283*(196-6*i)*y))*np.minimum(1,(.09-y)*40),T1+.17+i*.09,.10);add(nz(.02,1500,6000)*np.exp(-120*tt(.02)),T1+.17+i*.09,.15)
        add(whoosh(.4,800),t2-.05,.3);add(thud(90,.25),t2+.3,1.2);add(nz(.02,2000,8000)*np.exp(-160*tt(.02)),t2+.02,.4)
        for i in range(10): y=tt(.08);add(np.sin(6.283*(420+40*i+900*y)*y)*np.exp(-30*y),t2+.75+i*.085,.2);add(np.sin(6.283*(620+40*i+900*y)*y)*np.exp(-30*y),t3+.06+i*.075,.2)
        for t in np.arange(aus-.5,aus-.02,.09): add(nz(.03,1500,6000)*np.exp(-90*tt(.03)),t,.14)
        add(nz(.03,1200,8000)*np.exp(-110*tt(.03)),aus,.8);add(thud(48,.9),aus+.01,2.0);y=tt(1.);add(np.sin(6.283*(330*y-140*y*y))*np.exp(-4*y),aus,.14)
        pad(aus,t7,(65.4,98,130.8,155.6),.055);add(thud(74,.25),t5+.3,1.);add(bell(587,.4),t5+.3,.12)
        for i in range(10):
            t=c0+i*cd;h=i>6;add(bell(1500 if h else 1100,.07),t,.2 if h else .14);add(nz(.02,2500,9000)*np.exp(-140*tt(.02)),t,.32);add(nz(.015,1800,7000)*np.exp(-160*tt(.015)),t+cd/2,.16);h and add(thud(56,.25),t,.9)
            add(thud(44,.3),t,.5,mu)
        [add(bell(q,.5),t7-.05+i*.06,.13) for i,q in enumerate((784,988,1319))];add(thud(62,.4),t7+.25,1.5);add(whoosh(.3,1300),t8-.12,.22);add(thud(80,.25),t8+.05,.9);add(bell(740,.4),t8+.05,.11);add(whoosh(.3,1700),t9-.1,.22);y=tt(.1);add(np.sin(6.283*(700+1200*y)*y)*np.exp(-24*y),t9+.1,.25)
    if f=='klein':
        Z=lambda i:(A['kl%02d'%i] if i<29 else D+.08)-.08;Bq=lambda i,u:Z(i)+(Z(i+1)-Z(i))*u;DR=[Bq(1,.24),Z(6)+.02,Bq(7,.14),Bq(7,.36),Bq(7,.58),Bq(11,.42),Bq(14,.16),Bq(19,.10),Bq(22,.12),Bq(25,.42)];wa=Bq(4,.62)
        A1=[(98,(196,247,294)),(110,(220,262,330)),(87.3,(220,262,349)),(98,(247,294,392))];A2=[(82.4,(165,196,247)),(77.8,(156,196,233)),(87.3,(175,208,262)),(73.4,(147,175,220))]
        beat(.05,Z(8),60/128,A1,.8,.9);beat(Z(8),Z(11),60/136,A2,.85,1.);beat(Z(11),Z(13),60/68,A2,.6,.8);beat(Z(13),Z(15),60/140,A2,.95,1.1);beat(Z(15),Z(16),60/128,A1,.8,.9);beat(Z(16),Bq(19,.42),60/144,A2,1.,1.15);beat(Z(20)-.1,Bq(20,.95),60/110,A1,.5,.7);beat(Z(21)+.3,Bq(26,.3),60/146,A2,1.,1.15);beat(Z(27),D-.05,60/128,A1,.85,.9)
        def schr(t,o=0):
            klick(t,1.);y=tt(.42);add(np.sin(6.283*np.cumsum(1250*np.exp(-5.2*y)+140)/SR)*np.minimum(1,y*60)*np.exp(-3.4*y),t+.05,.24);[add(bell(q,.4),t+.10+i*.05,.09) for i,q in enumerate((1319,1760,2217,2637))];add(whoosh(.3,900),t-.02,.2)
        for t in DR: schr(t)
        t=Bq(1,.46);add(whoosh(.35,1300),t-.12,.3);[add(nz(.08,1500,8000)*np.exp(-40*tt(.08)),t+.08+i*.09,.12) for i in range(int((Z(2)-t)/.09)-1)];kasse(t+.1,.14)
        for i in range(12): add(bell(900-i*38,.05),Bq(2,.12)+i*.075,.09)
        for i in range(3): add(bell(1180,.12),Z(4)-.1+i*(wa-Z(4)+.1)/3,.18)
        y=tt(.45);add(np.sin(6.283*np.cumsum(160+1500*y*y*2.2)/SR)*np.minimum(1,y*30)*np.minimum(1,(.45-y)*14),wa,.2);add(bell(1568,.5),wa+.42,.13)
        for i in (2,3,5,6,7,8,9,10,12,13,15,16,17,18,20,21,23,24,27,28): add(whoosh(.24,1100),Z(i)-.1,.18)
        add(bell(1175,.3),Z(5)+.1,.1);y=tt(.35);add(np.tanh(3*np.sin(6.283*155*y))*np.minimum(1,(.35-y)*14),Z(6)-.0,.0)
        # Katze: Schnurren, kurzer Miau
        a,b=Z(8),Z(9)-.05;y=tt(b-a);add(nz(b-a,60,420)*(np.sin(6.283*24*y)*.5+.5)**2*(.7+.3*np.sin(6.283*.6*y)),a,.55);add(thud(42,.9),a+.05,1.8)
        y=tt(.62);fq=520+260*np.sin(np.pi*np.minimum(1,y/.62)**.8);ph=6.283*np.cumsum(fq)/SR;add((np.sin(ph)+.5*np.sin(2*ph)+.3*np.sin(3*ph))*np.sin(np.pi*y/.62)**.7,Bq(8,.74),.13)
        for t in np.arange(Bq(8,.74),Z(10)-.7,.165): add(thud(120,.08),t,.5)
        add(nz(.6,400,3500)*np.sin(np.pi*tt(.6)/.6),Bq(9,.42),.3)
        for i in range(2): t=Bq(10,.18+.45*i);add(whoosh(.25,700),t,.35);add(thud(60,.3),t+.18,1.5);add(nz(.12,1500,7000)*np.exp(-18*tt(.12)),t+.2,.2)
        pad(Z(11),Z(15),(55,82.4,103.8,130.8),.045)
        def kra(a,b,v=30,g=.12):
            for t in np.arange(a,b,1/v): add(nz(.012,2200,9000)*np.exp(-240*tt(.012)),t+rg.random()*.012,g*(.6+.8*rg.random()))
        kra(Bq(12,.1),Z(13),24,.10);kra(Z(13),Z(15),34,.15);add(thud(40,1.),Z(13),2.);y=tt(.7);add(np.tanh(3*np.sin(6.283*66*y)*(1+.6*np.sin(6.283*37*y)))*np.sin(np.pi*y/.7),Z(13)+.02,.2)
        for a,b in ((Bq(13,.38),Z(14)),(Bq(14,.34),Z(15)),(Bq(16,.42),Bq(17,.34)),(Bq(21,.5),Z(22)),(Bq(22,.4),Bq(24,.26))):
            for t in np.arange(a,b,.165): add(thud(120,.08),t,.5);add(nz(.02,900,4000)*np.exp(-120*tt(.02)),t,.1)
        add(nz(.3,200,1300)*np.sin(np.pi*tt(.3)/.3),Bq(14,.55),.22);[add(bell(q,.5),Z(15)+i*.06,.11) for i,q in enumerate((784,988,1319))]
        # Staubsauger
        a,b=Z(16),Bq(19,.42);y=tt(b-a);h=np.minimum(1,(y+.15)*1.1/(max(.5,Z(17)-Z(16))))*np.minimum(1,(b-a-y)*8);add((nz(b-a,250,5200)*.8+.35*np.sin(6.283*np.cumsum(180+60*np.minimum(1,y))/SR)+.2*np.sin(6.283*np.cumsum(362+120*np.minimum(1,y))/SR))*h,a,.24);[add(bell(q,.18),Z(16)+.1+i*.14,.14) for i,q in enumerate((1047,1397))]
        for t in np.arange(Bq(17,.5),Z(19),.23): add(nz(.05,900,6500)*np.exp(-70*tt(.05)),t+rg.random()*.08,.35);add(thud(190,.05),t,.5)
        t=Bq(19,.3);y=tt(1.1);add(np.sin(6.283*np.cumsum(900*np.exp(-1.7*y)+120)/SR)*np.sin(np.pi*np.minimum(1,y/1.1)),t,.15);add(nz(1.1,300,2400)*np.sin(np.pi*tt(1.1)/1.1),t,.2);add(thud(55,.4),Bq(20,.25),1.7);add(nz(.12,300,2500)*np.exp(-25*tt(.12)),Bq(20,.25),.3)
        kra(Z(21),Bq(26,.3),40,.13);add(thud(40,1.1),Z(21),2.);y=tt(.8);add(np.tanh(3*np.sin(6.283*58*y)*(1+.7*np.sin(6.283*41*y)))*np.sin(np.pi*y/.8),Z(21)+.02,.16)
        t=Bq(24,.26);add(thud(62,.4),t,2.);add(nz(.12,900,6000)*np.exp(-26*tt(.12)),t,.4);a,b=t+.1,DR[9]-.05;y=tt(b-a);add(nz(b-a,250,2600)*(.5+.5*np.sin(6.283*5.5*y))*np.minimum(1,y*8)*np.minimum(1,((b-a)-y)*8),a,.24)
        add(whoosh(.5,1500),DR[9]+.2,.35);y=tt(.18);add(np.sin(6.283*(500+2600*y)*y)*np.sin(np.pi*y/.18),DR[9]+.25,.25);a=Bq(26,.3);add(whoosh(.9,900),a,.3);[add(bell(q,1.2),a+.25+i*.08,.10) for i,q in enumerate((784,988,1175,1568,1976))]
        kasse(Z(27)+.1,.13);[add(bell(q,.4),Bq(28,.36)+i*.05,.07) for i,q in enumerate((988,1319))]
    if f=='tempo':
        Z=lambda i:A['te%02d'%i] if i<20 else D
        AK=[(82.4,(247,330,392)),(65.4,(262,330,392)),(98,(247,294,392)),(73.4,(220,294,370))];B=60/118
        beat(.05,Z(6)-.15,B,AK,.95);beat(Z(6)+.0,Z(10)-.3,B,AK,.75,.9);beat(Z(10)-.1,Z(12)-.05,B,AK,.95);beat(Z(13)-.1,Z(15)-.1,B,AK,.75);beat(Z(15)-.1,Z(17)-.2,B,AK,1.05,1.15);beat(Z(17)-.1,D-.35,B,AK,.9)
        pad(0,Z(6),(82.4,123.5,165),.02);pad(Z(15)-.2,Z(17),(82.4,123.5,165,247),.035)
        def motor(a,b,f0,f1,g=.05): y=tt(b-a);p=np.cumsum(f0+(f1-f0)*np.minimum(1,y/max(.4,(b-a)*.35)))/SR;h=np.minimum(1,y*4)*np.minimum(1,((b-a)-y)*3);add((np.tanh(2.2*np.sin(6.283*p)+.8*np.sin(12.566*p))*.5+nz(b-a,120,900)*.6)*h,a,g)
        motor(0,Z(2)+.5,92,104,.07);RA=Z(3)-.3;an=[RA+m/(128.571/(Z(4)+.08-RA)) for m in (128.571,150,180,225)];motor(RA,an[3],70,128,.075);motor(Z(10)+.25,Z(12),80,120,.06);motor(Z(19)-.2,D-.1,84,110,.06)
        add(whoosh(.6,700),.0,.35);sch(Z(2)-.15);add(thud(70,.3),Z(2)+.55,.8);[pap(Z(2)+.45+i*.75,.18) for i in range(3)]
        for i in range(3): add(bell(660,.12),RA-.75+i*.25,.14)
        add(bell(1320,.4),RA,.2);add(whoosh(.7,900),RA,.35)
        for i,t in enumerate(an): add(whoosh(.35,1500),t-.25,.3);[add(bell(q*(1+.0*i),.6),t+j*.05,.15) for j,q in enumerate(((1319,1568),(1175,1480),(1047,1319),(880,1047,1319))[i])];add(thud(80,.2),t,.7)
        for t in np.arange(RA+.2,an[3],.32): add(bell(1500,.03),t,.035)
        for i in range(4): y=tt(.55);add(np.sin(6.283*np.cumsum(220+(620-90*i)*y/.55)/SR)*np.sin(np.pi*y/.55),Z(6)+.25+i*.12,.07);add(thud(120,.1),Z(6)+.95+i*.12,.5)
        for t in (Z(7),Z(8),Z(8)+(Z(9)-Z(8))*.52): sch(t-.02,.22);ding(t+.3,.12)
        add(whoosh(.7,1000),Z(9)-.1,.35);[add(thud(140,.1),Z(9)+.5+i*.1,.5) for i in range(3)]
        add(whoosh(.8,500),Z(10)-.35,.45);ding(Z(11)+.75,.13);t15=Z(10)+.25+(Z(11)+.75-Z(10)-.25)*1.25;ding(t15,.12)
        add(thud(55,.5),Z(12)+.02,1.4);[add(bell(q,.7),Z(12)+.05+i*.05,.15) for i,q in enumerate((784,988,1175,1568))]
        for i in range(4): add(bell(1900 if i%2 else 1500,.04),Z(12)+.35+i*.25,.09)
        add(nz(.7,900,3600)*np.exp(-3*tt(.7)),Z(13)+.35,.12)
        for t in (Z(13)+.75,Z(13)+1.7): y=tt(.32);add((np.sign(np.sin(6.283*392*y))+np.sign(np.sin(6.283*494*y)))*np.minimum(1,(.32-y)*12)*np.minimum(1,y*60),t,.028)
        sch(Z(14)-.2);[add(thud(130,.1),Z(14)+.55+i*.12,.5) for i in range(3)]
        for i in range(4): y=tt(1.1+.1*i);add(np.sin(6.283*np.cumsum(160+(300+240*i)*(y/y[-1])**2)/SR)*np.sin(np.pi*y/y[-1]),Z(15)+.1+i*.13,.07);[add(bell(900+rg.random()*1500,.08),Z(15)+.4+rg.random()*2.6,.035) for _ in range(8)]
        add(thud(48,.6),Z(15)+1.3,1.2);ding(Z(16),.1);sch(Z(17)-.25);y=tt(.9);add(np.sin(6.283*np.cumsum(300+700*y/.9)/SR)*np.sin(np.pi*y/.9),Z(17)+.4,.06);y=tt(.5);add(np.sin(6.283*np.cumsum(820-420*y/.5)/SR)*np.sin(np.pi*y/.5),Z(17)+1.45,.06)
        sch(Z(18)-.15);[pap(Z(18)+.7+i*.32,.12) for i in range(7)];add(whoosh(.8,700),Z(19)-.25,.4);[add(bell(q,1.1),Z(19)+.35+i*.07,.14) for i,q in enumerate((659,784,988,1319))];add(thud(52,.6),Z(19)+.35,1.2)
    if f=='erbe':
        Z=lambda i:A['er%02d'%i] if i<30 else D
        AK=[(73.4,(220,294,349)),(58.3,(233,294,349)),(65.4,(196,262,330)),(55,(220,277,330))];B=60/92
        beat(.05,Z(3)-.2,B,AK,.95,.9);pad(Z(3)-.2,Z(9),(73.4,110,147,175),.045);beat(Z(9)-.1,Z(12)-.1,B,AK,.9);beat(Z(12),Z(19)-.15,B,AK,.75,.85);beat(Z(19)-.05,Z(20)-.1,B,AK,1.05,1.1);pad(Z(20)-.1,Z(21)+.2,(49,73.4,98,117),.06);beat(Z(21),Z(24)-.1,B,AK,.8);pad(Z(24)-.1,Z(26),(73.4,110,147,175),.055);beat(Z(26)-.05,D-.35,B,AK,1.,1.05)
        def muenz(a,b,n): [add(bell(1700+rg.random()*1400,.09),a+rg.random()*(b-a),.05) for _ in range(n)]
        def zaehl(a,b,f0=900,f1=1700):
            for i,t in enumerate(np.arange(a,b,.05)): add(bell(f0+(f1-f0)*(t-a)/(b-a),.025),t,.05)
        add(thud(46,.8),.02,1.5);muenz(.1,Z(3)-.2,34);zaehl(.05,1.65);kasse(1.72,.15)
        sch(Z(2)-.1);pap(Z(2)+.55,.2);add(thud(75,.25),Z(2)+.55,.9);pap(Z(2)+1.35,.2);pap(Z(2)+2.1,.16)
        add(whoosh(.55,800),Z(4)-.2,.35);sch(Z(5)-.15);add(whoosh(.55,900),Z(6)-.2,.3);add(thud(70,.35),Z(6)+1.0,1.3);[add(bell(q,.7),Z(6)+1.0+i*.06,.12) for i,q in enumerate((587,740,880))]
        for q in (.35,1.05): add(thud(105,.22),Z(7)+q+.18,1.3);add(nz(.1,300,3200)*np.exp(-30*tt(.1)),Z(7)+q+.18,.35)
        sch(Z(8)-.15);[add(nz(.02,2500,9000)*np.exp(-180*tt(.02)),t,.22) for t in np.arange(Z(8)+.05,Z(8)+(Z(9)-Z(8))*.86,.062)]
        add(whoosh(.5,900),Z(9)-.2,.35);zaehl(Z(9)+.2,Z(9)+1.7);kasse(Z(9)+1.72,.13);add(thud(75,.3),Z(10)+.3,1.1);[add(klack_(1900) if False else bell(1500 if i%2 else 1200,.04),Z(10)+.6+i*.4,.10) for i in range(5)]
        zaehl(Z(11)+.05,Z(11)+1.1);q=Z(11)+(Z(12)-Z(11))*.60;add(thud(50,.8),q,2.);add(nz(.12,300,3000)*np.exp(-26*tt(.12)),q,.4)
        add(whoosh(.7,600),Z(12)-.2,.35)
        for i,k in enumerate((13,14,16)): t=Z(k)-.02;sch(t-.05,.22);add(thud(120,.15),t+.12,.8);y=tt(.2);add(np.sign(np.sin(6.283*165*y))*np.exp(-9*y),t+.12,.035)
        t=Z(15);add(thud(85,.2),t,1.);y=tt(.22);add(np.sign(np.sin(6.283*140*y))*np.exp(-8*y),t,.045)
        sch(Z(17)-.07,.22);[add(bell(q,.5),Z(17)+.1+i*.08,.13) for i,q in enumerate((988,1319))];sch(Z(18)-.07,.22);add(bell(1568,.6),Z(18)+.1,.13);add(thud(70,.3),Z(18)+.1,.9)
        add(whoosh(.6,900),Z(19)-.25,.4);zaehl(Z(19)+.1,Z(19)+1.5,900,2000);muenz(Z(19)+.1,Z(20),26);kasse(Z(19)+1.5,.15)
        t=Z(20)+(Z(21)-Z(20))*.42;add(thud(44,.9),t,2.);y=tt(.9);add(np.sin(6.283*np.cumsum(330*np.exp(-1.3*y))/SR)*np.exp(-2.2*y),t,.12)
        add(whoosh(.5,900),Z(21)-.2,.3);t=Z(21)+.95;add(thud(80,.3),t,1.8);add(nz(.12,400,3500)*np.exp(-28*tt(.12)),t,.4);[add(bell(q,.5),t+.05+i*.07,.1) for i,q in enumerate((880,1109))]
        zaehl(Z(22)+.05,Z(22)+1.0);kasse(Z(22)+1.02,.13);pap(Z(22)+1.5,.18)
        sch(Z(24)-.15);[add(thud(58,.28),Z(24)+.2+i*.62+j*.2,1.1-.3*j) for i in range(int((Z(26)-Z(24)-.4)/.62)) for j in (0,1)];add(whoosh(.5,700),Z(25)-.2,.3)
        for k,c in ((26,(659,831,988)),(27,(587,740,880))): add(whoosh(.45,900),Z(k)-.3,.35);add(thud(75,.3),Z(k)+.02,1.3);[add(bell(q,.6),Z(k)+.03+i*.05,.13) for i,q in enumerate(c)]
        pap(Z(28),.2);pap(Z(28)+.5,.18);pap(Z(29),.2);[add(bell(q,1.),D-1.15+i*.08,.12) for i,q in enumerate((587,740,880,1175))]
    if f=='raeder': # nur Stimme wie ins Handy gesprochen: leises Zimmerrauschen, Bettzeug, kurzer Klick bei den Einspielern, Finger beendet die Aufnahme
        add(nz(D-.02,60,900)*np.minimum(1,tt(D-.02)*4),0,.012);[add(nz(.5,300,2600)*np.sin(np.pi*tt(.5)/.5)*(.6+.4*np.sin(6.283*9*tt(.5))),t,g) for t,g in ((A['td02']-1.2,.05),(A['td08']-.4,.035),(A['td12']-.2,.045),(A['td16']-.15,.09))]
        add(nz(.3,150,1500)*np.exp(-9*tt(.3)),D-.42,.3);add(thud(95,.12),D-.2,.9)
    if f=='zimmer': # ruhig, Stimme fuehrt; leises Bett, viele kleine Szenengeraeusche
        Z=lambda i:A['zi%02d'%i] if i<21 else D
        pad(0,Z(6)-.1,(110,164.8,220),.03);pad(Z(6)-.1,Z(11),(98,146.8,207.7),.035);pad(Z(11)-.2,Z(16),(92.5,138.6,185),.04);pad(Z(16)-.1,Z(17),(110,164.8,220),.02);pad(Z(17)-.1,D-.2,(87.3,130.8,174.6,220),.04)
        for k,t in enumerate(np.arange(.5,Z(6)-.3,.9)): add(pluck((330,440,392,494)[k%4],.7),t,.06,mu)
        for k,t in enumerate(np.arange(Z(18),D-.6,.9)): add(pluck((262,349,330,440)[k%4],.7),t,.06,mu)
        add(whoosh(.4,900),0,.25);[add(thud(120,.06),t,.25) for t in (.35,1.1,1.8)];add(whoosh(.35,500),Z(3)-.55,.25)
        T0=Z(3)-.28
        for i in range(9): add(nz(.1,1800,7000)*np.sin(np.pi*tt(.1)/.1),T0+i*.115,.13)
        for t in (Z(4)-.02,Z(4)+(Z(5)-Z(4))*.36,Z(4)+(Z(5)-Z(4))*.68): add(thud(190,.1),t+.05,.55);add(bell(880,.12),t+.05,.05)
        y=tt(.5);add(nz(.5,500,2600)*np.sin(np.pi*y/.5)*(.6+.4*np.sin(6.283*14*y)),Z(5)+.55,.07);add(bell(2300,.15),Z(6)-.05,.06)
        for j,(q,d) in enumerate(((784,0),(622,.42))): add(bell(q,1.1),Z(6)+d,.3);add(bell(q*2,.7),Z(6)+d,.09)
        y=tt(.42);add(np.tanh(2.4*np.sin(6.283*np.cumsum(620+420*np.sin(np.pi*y/.42))/SR))*np.sin(np.pi*y/.42),Z(7)-.02,.09);add(whoosh(.5,800),Z(7)-.05,.3);add(thud(90,.18),Z(7)+.72,.8)
        for i in range(5): add(thud(105,.09),Z(8)-.3+i*.27,.55)
        o=Z(8)+(Z(9)-Z(8))*.52;y=tt(.8);add(np.sign(np.sin(6.283*np.cumsum(150+90*y+30*np.sin(6.283*9*y))/SR))*nz(.8,300,2600)*np.sin(np.pi*y/.8),o-.25,.12);add(thud(140,.08),o-.28,.6)
        add(nz(1.6,120,700)*np.sin(np.pi*tt(1.6)/1.6),Z(9)-.1,.1);add(nz(.16,1500,8000)*np.exp(-20*tt(.16)),Z(10)+.3,.25);sch(Z(11)-.12,.22)
        for i in range(4): add(nz(.12,1800,9000)*np.exp(-16*tt(.12)),Z(11)+.05+i*.12,.12)
        for t in np.arange(Z(12)+.05,Z(13)-.35,.085): add(nz(.05,2500,8000)*np.exp(-50*tt(.05)),t,.07)
        add(thud(52,.5),Z(12),.8);add(whoosh(.35,1100),Z(13)-.2,.4);add(thud(70,.35),Z(13)+.02,1.)
        for t in (Z(14)-.1,Z(15)-.05): add(whoosh(.3,900),t-.1,.16)
        y=tt(.5);add(np.tanh(1.6*np.sin(6.283*np.cumsum(520+260*np.sin(np.pi*y/.5))/SR))*np.sin(np.pi*y/.5),Z(15)+(Z(16)-Z(15))*.8,.05)
        add(bell(1047,.6),Z(16)+1.1,.08);add(thud(48,.8),Z(17)-.04,1.6);add(np.sin(6.283*np.cumsum(220*np.exp(-.8*tt(.7)))/SR)*np.exp(-3*tt(.7)),Z(17)-.02,.16)
        for i in range(5): add(thud(105,.09),Z(17)+.6+i*.26,.45)
        pap(Z(20)+.05,.16);[add(bell(q,.9),Z(20)+.05+i*.07,.1) for i,q in enumerate((698,880,1047))]
    if f=='kolosseum': # Auftrag 24: im Original nur die Stimme. Leise Stift- und Tastengeraeusche nur dort, wo man sie sieht, dezentes Zimmerrauschen
        q=lambda k,u: A['ks'+k]+u*(E['ks'+k]-A['ks'+k])
        add(nz(D-.02,60,700)*np.minimum(1,tt(D-.02)*4),0,.006)
        def kratz(a,b,g=.05):
            y=tt(max(.05,b-a));add(nz(max(.05,b-a),1400,6500)*(.55+.45*np.sin(6.283*7.5*y))*np.minimum(1,np.minimum(y*30,(y[-1]-y)*30)),a,g)
        t3=A['ks03'];kratz(t3+.35,t3+.8);kratz(t3+.85,t3+1.65);kratz(t3+1.65,A['ks04']+.05);kratz(A['ks05']-.1,A['ks05']+.5);kratz(A['ks06']+.3,A['ks06']+.7)
        for a,b in ((A['ks11']+.45,q('11',.45)),(q('11',.5),E['ks11']+.1),(E['ks11']+.2,A['ks12']+.75),(A['ks13']+.05,E['ks13']+.25),(q('14',.45),E['ks14']+.35),(A['ks15']+.1,E['ks15']-.1),(A['ks16']+.1,q('16',.36)),(q('16',.6),E['ks16']+.35),(q('17',.12),q('17',.36)),(q('17',.4),q('17',.62)),(q('17',.68),E['ks17']+.15)): kratz(a,b)
        for t in [q('07',u) for u in (.6,.72,.86)]+[q('18',.4),A['ks19']+.1]+[q('20',u) for u in (.04,.1,.16,.3,.46,.56,.66,.9)]: add(nz(.018,1800,7000)*np.exp(-220*tt(.018)),t,.2);add(thud(210,.04),t,.18)
        add(whoosh(.22,1200),q('01',.72)-.05,.12);[add(whoosh(.24,900),t-.1,.09) for t in (t3-.05,A['ks07']+.35,A['ks11']-.15,A['ks15']-.15,q('17',.02),E['ks17']+.1)]
        e=E['ks21']+.15;[add(bell(700+900*i/18,.05),e+.45+i*.055,.045) for i in range(19)];[add(bell(z,.7),e+1.5+i*.06,.09) for i,z in enumerate((659,831,988))]
    # Musik/Geraeusche unter der Stimme absenken
    en=np.convolve(np.abs(st),np.ones(4410)/4410,'same');du=1-.5*np.clip(en/.05,0,1);du=np.convolve(du,np.ones(4410)/4410,'same');mu*=du;fx*=(.55+.45*du);mu*=np.clip((D-X)/(.8 if f!='klein' else .03),0,1)
    finish(f'{f}_1_{l}',st,mu*.62+fx*.6,D)
if __name__=='__main__':
    for f in sys.argv[1:]:
        for l in os.environ.get('NUR','de,en,es,pt,fr').split(','): film(f,l)
