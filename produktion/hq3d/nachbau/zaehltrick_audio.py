# Ton fuer zaehltrick.html (ohne Stimme): leise Musik, Zaehl-Toene hinauf/hinunter, Uhr, Aufloesung
import sys;L=sys.argv[1:] or ['1'];sys.argv=['x','none'];exec(open(__file__.replace('zaehltrick_audio','nb_audio')).read().split("if w=='1':")[0])
SK=[0,2,4,5,7,9,11,12]
for v in L:
    D=44.8;o=buf(D);RG,Z1,UM,Z2,LA,RE=4.4,10,21,26.4,37.4,41.2
    for t in(0,RG,Z1,Z2,RE): add(o,whoosh(.35,1300),max(0,t-.05),.4);add(o,bell(523,.7),t+.05,.22)
    for k in range(14): add(o,pluck(330*2**(SK[k%8]/12+(k//8)),.18),.2+k/4.2,.28)
    for k in range(7): add(o,pluck(392*2**(SK[k]/12),.25),RG+.9+k*.52,.55)
    add(o,whoosh(.8,500),UM-.1,.8);add(o,thud(70,.35),UM+.05,.8)
    for k in range(6): add(o,pluck(784*2**(-SK[k]/12),.25),UM+1.1+k*.52,.55)
    add(o,thud(110,.15),UM+2.6,.7)
    for a,b in((Z1+.2,UM),(Z2+.2,LA)):
        t=a
        while t<b-.05: add(o,pluck(1300,.03),t,.38);add(o,pluck(980,.03),t+.5,.27);t+=1
    for i in range(11): add(o,pluck(98*2**(i/12),.3),LA+i*.14,.5)
    for i,f in enumerate((523,659,784,1047,1319)): add(o,bell(f,1.4),LA+1.6+i*.07,.42)
    t=.05;q=0
    while t<D-.3:
        if not LA-.1<t<LA+1.5:
            r=[130.8,130.8,110,98][(q//16)%4]
            if q%4 in(0,3): add(o,pluck(r,.45),t,.36)
            if q%8 in(2,5): add(o,pluck(r*[3,3.75,4.5][q%3],.22),t,.16)
            if q%2: add(o,hat(.03),t,.09)
        q+=1;t+=.25
    out('zaehltrick_'+v+'_1',o,D)
