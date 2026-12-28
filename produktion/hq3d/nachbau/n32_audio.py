# eigene Musik + Kugelgeraeusche: errate_1 (Brasilien, 21,6 s), errate_2 (Mexiko, 26,4 s). Aufruf: n32_audio.py [name …]
import sys,os,math;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)));MEIN=sys.argv[1:];sys.argv=[sys.argv[0],'keins'];exec(open(os.path.dirname(os.path.abspath(__file__))+'/n30_audio.py').read().split("for VR in [x for x")[0]);ZIEL=MEIN or ['errate_1','errate_2']
def biss(s,t,g=1.):
    s.add(thud(90,.16),t,.95*g);s.add(nz(.09,900,5200)*np.exp(-45*tt(.09)),t,.5*g);s.add(klack(520),t+.012,.4*g);s.add(thud(58,.3),t+.03,.6*g)
def plopp(f,d=.09):
    x=tt(d);return np.sin(2*np.pi*np.cumsum(f*(1+.9*np.exp(-60*x)))/SR)*np.exp(-34*x)
def knall(s,t):
    s.add(thud(42,.95),t,1.3);s.add(nz(.9,150,6500)*np.exp(-5.5*tt(.9)),t,.5)
    for i in range(60): s.add(klack(700+rg.random()*1900),t+.02+rg.random()**1.5*1.1,.1)
SK=(0,2,4,7,9,12,14,16,19,21,24)
def kugeln(s,ZK,t0,t1):
    N=lambda t:next((math.exp(math.log(x)+(math.log(y)-math.log(x))*(t-a)/(b-a)) for (a,x),(b,y) in zip(ZK,ZK[1:]) if a<=t<b),ZK[-1][1])
    t=t0;alt=N(t0);k=0
    while t<t1:
        n=N(t);
        if n-alt>=max(1,n*.045):
            q=min(1,math.log(max(n,2))/math.log(ZK[-1][1]));f=392*2**((SK[int(q*7.9)]+SK[k%4])/12);s.add(plopp(f),t,.24-.1*q);k+=1;alt=n
            if n>150: s.add(klack(1500+rg.random()*1400),t+rg.random()*.03,.07)
        t+=.034
def musik(s,D,B,CH,laut,ruhe):
    for k in range(int(D/B)+1):
        t=k*B;f,a=CH[(k//8)%4]
        if t>=D-.12: break
        L=laut(t);R=ruhe(t)
        if not R: s.add(thud(50,.28),t,.42+.4*L);s.add(bass(f,.4),t,.28+.16*L);s.add(bass(f*(2 if k%4==3 else 1),.2),t+B/2,.2+.1*L)
        else: s.add(bass(f,.5),t,.2)
        if k%2 and not R: s.add(nz(.14,900,6500)*np.exp(-26*tt(.14)),t,.1+.14*L)
        for j in range(4):
            s.add(pluck(a[(k+j)%3]*(2 if j%2 else 1),.26),t+j*B/4,.05+.025*L)
            if not R: s.add(nz(.03,7000,15000)*np.exp(-90*tt(.03)),t+j*B/4,.02+.025*L)
        if k%8==0:
            for q in a: s.add(feld(q,B*8+.1),t,.02+.012*L)
bell0,pluck0,bass0,feld0,plopp0=bell,pluck,bass,feld,plopp;TR=1
bell=lambda f,*a,**k:bell0(f*TR,*a,**k)
pluck=lambda f,*a,**k:pluck0(f*TR,*a,**k)
bass=lambda f,*a,**k:bass0(f*TR,*a,**k)
feld=lambda f,*a,**k:feld0(f*TR,*a,**k)
plopp=lambda f,*a,**k:plopp0(f*TR,*a,**k)
for VN in [int(z.split('_')[1]) for z in ZIEL if z.startswith('errate_')]:
    TR=1 if VN<3 else 2**([0,2,-2,3,-3,1,-1,4][VN%8]/12)
    CH=[(55,(220,277,330)),(46.25,(185,220,277)),(36.7*2,(147*2,370,440)),(41.2*2,(165*2,208*2,247*2))]
    if VN%2:
        D=21.6;s=Spur(D);B=.45;ZK=[(0,1),(5.95,1),(6.3,2),(7,3),(8,8),(8.4,13),(8.5,19),(9,20),(10,48),(11,110),(12,272),(13,761),(14,1249),(15,1920),(15.5,2399),(15.8,2400)]
        musik(s,D,B,CH,lambda t:(t%7.2)/7.2 if t<16.2 else .9 if t<18.9 else .15,lambda t:t>18.95 and t<19.8)
        for t in (1.12,2.05,3.1,4.05,5.0): s.add(klack(430),t,.16);s.add(thud(120,.08),t,.22)
        for i in range(20): s.add(bell(1318 if i%2 else 1568,.12),i*.29+.1,.035)
        for t in (5.93,8.42,11.88,12.8,14.83): biss(s,t,1.)
        for t in (5.95,11.9,14.85): s.add(nz(.7,2500,14000)*np.exp(-6*tt(.7)),t,.26);s.add(bell(1760,.7),t,.12)
        kugeln(s,ZK,6.0,15.8);s.add(whoosh(1.3,500),14.6,.26)
        for i,f in enumerate((440,554,659,880,1109)): s.add(bell(f,1.1),16.62+i*.075,.24)
        s.add(thud(48,.7),16.62,1.);s.add(whoosh(1.4,900),16.9,.16);s.add(whoosh(.7,400),18.3,.3);knall(s,18.95)
        s.add(whoosh(.8,700),19.6,.16);s.add(bell(1318,.3),19.5,.12)
        fertig(f'errate_{VN}',s)
    else:
        D=26.4;s=Spur(D);B=.44;ZK=[(0,1),(4.75,1),(5,3),(6,4),(7,5),(8,9),(9,18),(10,35),(11,67),(12,123),(13,221),(14,383),(15,640),(16,1032),(17,1397),(18,1703),(18.7,2357),(19.4,3292),(20,3300),(20.7,4291),(21.4,4862),(21.95,5000)]
        CH=[(49,(196,247,294)),(41.2,(165,196,247)),(65.4,(262,330,392)),(36.7*2,(294,370,440))]
        musik(s,D,B,CH,lambda t:min(1,.25+t/20) if t<23.6 else .15,lambda t:t>23.6 and t<24.8)
        for i in range(15): s.add(bell(1175 if i%2 else 1568,.12),i*.31+.1,.035)
        for t,g in ((4.78,.9),(6.05,.6),(15.9,1.),(16.9,.6),(19.35,1.),(21.35,.9)): biss(s,t,g);s.add(bell(330,.3),t,.14)
        for t in (4.1,15.0,18.75,20.9): s.add(whoosh(.7,350),t,.18)
        kugeln(s,ZK,4.9,21.95)
        s.add(thud(52,.5),22.0,.95);s.add(bell(784,.8),22.02,.2)
        for i,f in enumerate((392,494,587,784)): s.add(bell(f,.9),22.4+i*.08,.18)
        s.add(whoosh(.7,400),23.0,.3);knall(s,23.65)
        for i,f in enumerate((523,659,784,1047,1319)): s.add(bell(f,1.),23.98+i*.07,.24)
        s.add(whoosh(.7,600),25.2,.16);s.add(klack(420),25.42,.4);s.add(thud(80,.2),25.42,.5);s.add(bell(1568,.3),25.6,.1)
        fertig(f'errate_{VN}',s)

