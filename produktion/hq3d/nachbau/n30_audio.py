# eigene Musik + Geraeusche: roehren (22,83 s), springerei (48,0 s), penny (62,0 s). Aufruf: n30_audio.py [name …]
import sys,os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)));A=sys.argv[1:];sys.argv=[sys.argv[0],'keins'];exec(open(os.path.dirname(os.path.abspath(__file__))+'/n29_audio.py').read().split("if 'fremd' in ZIEL:")[0]);ZIEL=A or ['roehren','springerei','penny']
klack=lambda f=900:np.concatenate([bell(f,.05)*.5+np.pad(nz(.015,1500,9000)*np.exp(-300*tt(.015)),(0,len(bell(f,.05))-int(.015*SR)))*.8])
for VR in [x for x in ZIEL if x in('roehren','roehren_2','roehren_3','roehren_4','roehren_5')]:
    D=22.83;s=Spur(D);B=60/112;LW=[(1.9,2.9),(5.25,6.3),(8.7,9.65),(12.2,13.02),(15.5,16.4),(18.95,19.95)];CH=[(55,(220,262,330)),(43.65,(175,220,262)),(49,(196,247,294)),(41.2,(165,196,247))]
    for k in range(int(D/B)+1):
        t=k*B;f,a=CH[(k//8)%4]
        if t>=D-.2:break
        s.add(thud(50,.28),t,.6);s.add(bass(f,.4),t,.36);s.add(bass(f*(2 if k%4==3 else 1),.2),t+B/2,.24)
        if k%2: s.add(nz(.14,900,6500)*np.exp(-26*tt(.14)),t,.18)
        for j in range(4): s.add(pluck(a[(k+j)%3]*(2 if j%2 else 1),.26),t+j*B/4,.06);s.add(nz(.03,7000,15000)*np.exp(-90*tt(.03)),t+j*B/4,.035)
        if k%8==0:
            for q in a: s.add(feld(q,B*8+.1),t,.024)
    ST=[lambda k:199*k,lambda k:k**4 if k else 0,lambda k:680+83*k] if VR=='roehren' else {'2':[lambda k:15*2**k,lambda k:55*k*(k+1)//2,lambda k:1000+34*k],'3':[lambda k:201*k,lambda k:5*k**3,lambda k:600+98*k],'4':[lambda k:19*2**k,lambda k:196*k,lambda k:900+48*k],'5':[lambda k:18*2**k,lambda k:34*k*k,lambda k:199*k]}[VR[-1]]
    for q,(a,b) in enumerate(LW):
        s.add(whoosh(.8,900),a-.75,.12+.03*q)
        for j in range(3):
            n=ST[j](q+1)-ST[j](q);m=min(n,60 if j!=1 else 95)
            for i in range(m):
                t=a+(b-a)*(i+rg.random()*(1.6 if j==1 else .7))/m;s.add(klack((760,1150,620)[j]*(1+.5*i/m+rg.random()*.12)),min(t,b+.05),(.085,.1,.06)[j]*(1.25 if q==5 else 1))
        s.add(thud(120,.14),b,.3)
    s.add(thud(48,.6),20.45,1.)
    for i,f in enumerate((523,659,784,1047)): s.add(bell(f,.8),20.45+i*.07,.22)
    for i in range(19 if VR=='roehren' else 0): s.add(klack(980+rg.random()*500),20.95+i*.03+rg.random()*.06,.2);s.add(thud(210,.05),21.0+i*.03,.12)
    fertig(VR,s)

if 'springerei' in ZIEL:
    D=48.;s=Spur(D,True);B=.5;KB=[(1.2,1000),(2.5,999),(4,996),(6,940),(8,886),(10,812),(12,750),(14,675),(16,599),(18,510),(18.6,485),(20,429),(22,350),(23.5,294),(25,261),(27,244),(29,193),(31,140),(33,88),(35,26),(36.5,4),(38,2),(39.4,1)]
    CH=[(55,(220,262,330)),(55,(220,262,330)),(43.65,(175,220,262)),(49,(196,247,294))]
    for k in range(96):
        t=k*B;f,a=CH[(k//8)%4];ruhig=t>=37 and t<45.5
        if not ruhig: s.add(thud(46,.36),t,.85);s.add(bass(f,.42),t,.42);s.add(bass(f,.2),t+B/2,.3)
        else: s.add(thud(42,.4),t,.55);s.add(thud(42,.3),t+.17,.35);s.add(bass(f/1.,.3),t,.2)
        if k%2 and not ruhig: s.add(nz(.2,700,6000)*np.exp(-20*tt(.2)),t,.24)
        if not ruhig:
            for j in range(4): s.add(nz(.03,7000,15000)*np.exp(-90*tt(.03)),t+j*B/4,(.05,.025,.04,.025)[j]);s.add(pluck(a[(k*2+j)%3]*(2 if j%2 else 1),.24),t+j*B/4,.06)
        if k%8==0:
            for q in a: s.add(feld(q,4.2),t,.03)
    cur=0
    for (a,n1),(b,n2) in zip(KB[1:],KB[2:]):
        n=n1-n2;m=min(n,int((b-a)*15))
        for i in range(m):
            t=a+(b-a)*(i+rg.random())/max(1,m);s.add(thud(150+rg.random()*160,.08),t,.26);s.add(klack(1100+rg.random()*900),t+.01,.12)
            if rg.random()<.16: s.add(nz(.12,400,3000)*np.exp(-30*tt(.12)),t,.16)
    s.add(whoosh(.9,500),1.6,.35);s.add(whoosh(1.1,420),25.2,.3);s.add(whoosh(.9,520),27.7,.25);s.add(whoosh(1.2,420),36.7,.3)
    for t in (18.45,32.6): s.add(bell(660,.6),t,.2);s.add(bell(880,.6),t+.08,.2);s.add(thud(60,.4),t,.8)
    for t in (26.1,35.9): s.add(bass(98,.5),t,.6);s.add(bass(92,.6),t+.22,.6)
    s.add(thud(70,.4),27.15,1.);s.add(nz(.3,300,4000)*np.exp(-12*tt(.3)),27.15,.4)
    for i in range(44): s.add(klack(700+rg.random()*120),35.55+i*.2193,.2)
    for t in (38.6,40.6,42.3,43.8,44.9): s.add(thud(110,.14),t,.5);s.add(klack(1300),t,.2)
    s.add(thud(48,.8),45.6,1.35);s.add(nz(.6,200,5000)*np.exp(-7*tt(.6)),45.6,.6)
    for i,f in enumerate((523,659,784,1047,1319)): s.add(bell(f,.9),45.85+i*.07,.2)
    s.add(whoosh(.7,700),47.3,.25)
    fertig('springerei',s)

if 'penny' in ZIEL:
    D=62.;s=Spur(D,True);B=.5;CH=[(55,(220,262,330)),(43.65,(175,220,262)),(65.4,(196,262,330)),(49,(196,247,294))]
    for k in range(118):
        t=k*B;f,a=CH[(k//8)%4];u=k/117;ruhe=74<=k<91;hart=min(1,.35+u*.8)
        s.add(thud(44-8*u,.34+.12*u),t,(.55+.55*u)*(.75 if ruhe else 1));s.add(bass(f,.42),t,(.2+.26*u));s.add(nz(.22,60,420)*np.exp(-13*tt(.22)),t,.2+.5*u)
        s.add(bass(f,.18),t+B/2,.16+.14*u)
        if not ruhe:
            for j in range(4): s.add(nz(.03,7000,15000)*np.exp(-90*tt(.03)),t+j*B/4,(.045,.02,.035,.02)[j]*hart)
        if k%2 and k>15 and not ruhe: s.add(nz(.2,800,6000)*np.exp(-22*tt(.2)),t,.2*hart)
        for j in range(4): s.add(pluck(a[(k+j)%3]*(2 if j%2 else 1)*(2 if ruhe and j==3 else 1),.26),t+j*B/4,.055+.03*u)
        if k%8==0:
            for q in a: s.add(feld(q,4.3),t,.03+.03*u);s.add(feld(q*2,4.3),t,.012+.02*u)
        if k<34:
            for i in range(min(16,2**min(k,4))): s.add(klack(1500+rg.random()*1500),t+.03+rg.random()*.16,.16*(1 if k<16 else .55))
            if k in (0,1,2,3): s.add(muenz(.3) if False else bell(1760+110*k,.4),t,.12)
    def krach(t,g=1.):
        s.add(thud(52,.7),t,1.2*g);s.add(nz(.8,120,3500)*np.exp(-6*tt(.8)),t,.5*g)
        for i in range(26): s.add(klack(300+rg.random()*900),t+.03+rg.random()*.7,.16*g)
    krach(8.45,.8);krach(11.2,1.);s.add(thud(50,.6),11.95,1.);krach(14.95,1.25)
    for t in (13.5,18.5,23.5,45.5,54.5):
        for i,f in enumerate((523,659,784,1047)): s.add(bell(f,.8),t+i*.05,.17)
    s.add(whoosh(2.2,400),26.0,.4);s.add(whoosh(1.4,500),36.2,.3);s.add(whoosh(1.6,300),42.2,.3)
    r=tt(3.2);s.add(np.sin(2*np.pi*np.cumsum(60+260*(r/3.2)**2)/SR)*(r/3.2)**2,52.3,.16);s.add(nz(3.2,500,9000)*(tt(3.2)/3.2)**3,52.3,.22)
    s.add(thud(34,1.6),55.55,1.6);s.add(nz(1.6,40,1200)*np.exp(-2.6*tt(1.6)),55.55,.9)
    for q in (55,82.4,110,164.8): s.add(feld(q,3.),59.0,.06)
    for i,f in enumerate((440,523,659)): s.add(bell(f,1.2),59.05+i*.12,.16)
    s.add(whoosh(.6,700),61.5,.2)
    fertig('penny',s)
