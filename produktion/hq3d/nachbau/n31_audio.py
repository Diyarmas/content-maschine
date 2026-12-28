# eigene Musik + Geraeusche: kerker (16,0 s, ohne Sprecher). Aufruf: n31_audio.py [name …]
import sys,os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)));A=sys.argv[1:];sys.argv=[sys.argv[0],'keins'];exec(open(os.path.dirname(os.path.abspath(__file__))+'/n29_audio.py').read().split("if 'fremd' in ZIEL:")[0]);ZIEL=A or ['kerker']
eisen=lambda f=1500,d=.35:(bell(f,d)*.5+bell(f*1.47,d)*.35+bell(f*2.13,d)*.2)
schritt=lambda:thud(150,.09)
if 'kerker' in ZIEL:
    D=16.;s=Spur(D);B=60/124;CH=[(55,(220,262,330)),(55,(220,262,330)),(43.65,(175,220,262)),(41.2,(165,208,247))]
    for k in range(int(11.7/B)+1):
        t=k*B;f,a=CH[(k//8)%4]
        if t>=11.15:break
        s.add(thud(52,.24),t,.42);s.add(bass(f*(1 if k%4<3 else 1.5),.28),t,.3);s.add(pluck(a[(k*2)%3],.22),t,.09);s.add(pluck(a[(k*2+1)%3]*2,.2),t+B/2,.075)
        if k%2: s.add(nz(.1,1400,8000)*np.exp(-34*tt(.1)),t,.13)
        s.add(nz(.03,7000,15000)*np.exp(-90*tt(.03)),t+B/2,.035)
        if k%16==0: [s.add(feld(q,B*16+.1),t,.02) for q in a]
    [s.add(schritt(),t,.3) for t in(.08,.24,.4)]
    s.add(eisen(900,.4),.54,.42);s.add(nz(.12,900,6000)*np.exp(-30*tt(.12)),.54,.4);s.add(whoosh(.3,900),.55,.25);s.add(thud(70,.35),.93,1.);[s.add(bell(q,.3),1.12+i*.07,.13) for i,q in enumerate((2100,1800,2350))]
    k=0
    while True:
        t=.66*(k+.68)-.1;k+=1
        if t>8.3:break
        if t<4.95: s.add(eisen(1250+60*(k%3),.3),t,.24);s.add(thud(120,.12),t,.4)
        else: s.add(thud(170,.1),t,.42);s.add(nz(.05,400,2500)*np.exp(-60*tt(.05)),t,.1)
    s.add(whoosh(.35,1300),4.92,.3);s.add(eisen(700,.5),5.5,.4);s.add(thud(100,.2),5.5,.6);s.add(nz(.06,800,4000)*np.exp(-50*tt(.06)),5.8,.2)
    t=.1
    while t<14.2: s.add(nz(.2,2600,7500)*np.sin(np.pi*tt(.2)/.2)**2*(1+.5*np.sin(6.283*70*tt(.2))),t,.03 if t<11.7 else .012);t+=.4363
    t=.5
    while t<11.4: s.add(nz(.9,90,420)*np.sin(np.pi*tt(.9)/.9)**2*(1+.8*np.sin(6.283*26*tt(.9))),t,.07);t+=2.417
    for i,t in enumerate(np.arange(8.6,11.1,.35)): s.add(eisen(520+i*24,.16),t,.13);s.add(nz(.22,120,700)*np.sin(np.pi*tt(.22)/.22),t,.12+.02*i)
    for i in range(9): s.add(nz(.05,700,5000)*np.exp(-70*tt(.05)),9.95+i*.14,.1+.03*i)
    x=tt(1.3);s.add(nz(1.3,40,900)*np.exp(-3.4*x),11.18,.95);s.add(thud(42,.8),11.18,1.35);[s.add(thud(110+rg.random()*120,.08),11.5+i*.09+rg.random()*.05,.3) for i in range(9)]
    for i,q in enumerate((1319,1568,2093,2637)): s.add(bell(q,.9),11.86+i*.07,.17)
    for q in (330,415,494): s.add(feld(q,2.9),11.8,.026)
    for i,q in enumerate((330,415,494,659,494,415)*1): s.add(pluck(q,.4),12.0+i*.42,.1)
    s.add(whoosh(.25,1500),12.28,.18);[s.add(eisen(2300+i*500,.12),12.58+i*.08,.26) for i in(0,1)];s.add(eisen(800,.3),12.74,.25)
    for i in range(7): s.add(schritt(),13.2+i*.19,.28);s.add(nz(.05,300,2000)*np.exp(-60*tt(.05)),13.2+i*.19,.08)
    s.add(eisen(1700,.3),14.35,.2)
    for i,q in enumerate((523,659,784,1047)): s.add(pluck(q,.55),14.62+i*.055,.3);s.add(bell(q*2,.9),14.62+i*.055,.14)
    for q in (262,330,392,523): s.add(feld(q,1.3),14.7,.05)
    s.add(thud(55,.5),14.62,1.)
    for i,q in enumerate((880,1047,1319)): s.add(pluck(q,.18),14.9+i*.07,.16)
    fertig('kerker',s)
