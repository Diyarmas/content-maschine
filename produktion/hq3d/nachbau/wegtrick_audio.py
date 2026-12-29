# Ton fuer wegtrick.html (ohne Stimme): geheimnisvolle Musik, 3-2-1, Drehen, Mischen, Puff, Aufdecken, Aufloesung
import sys;L=sys.argv[1:] or ['1'];sys.argv=['x','none'];exec(open(__file__.replace('wegtrick_audio','nb_audio')).read().split("if w=='1':")[0])
D=21;o=buf(D);BL,DR,MI,WE,AU,IST,TR=3.2,5.9,6.5,8.7,10.3,11.3,15.2
add(o,whoosh(.35,1300),0,.5)
for k in range(5): add(o,pluck(392*2**([0,3,5,7,10][k]/12),.22),.25+k/2.3,.42)
for t in(BL,IST,TR): add(o,whoosh(.35,1300),t-.05,.4);add(o,bell(523,.7),t+.05,.25)
for i in range(3): add(o,bell(660 if i<2 else 880,.35),BL+.5+i*.7,.55);add(o,thud(90,.12),BL+.5+i*.7,.5)
for i in range(5): add(o,pluck(700-i*50,.05),DR+.19+i*.05,.5)
for i in range(5): add(o,whoosh(.42,700+i*120),MI+i*.4,.55)
add(o,whoosh(.7,900),WE,.9);add(o,thud(60,.5),WE+.3,.9)
for i in range(9): add(o,pluck(1200+i*160,.08),WE+.3+i*.04,.3)
for i in range(4): add(o,pluck(520+i*90,.08),AU+.19+i*.2,.6);add(o,thud(120,.08),AU+.3+i*.2,.4)
for i,f in enumerate((523,659,784,1047)): add(o,bell(f,1.2),IST+.1+i*.07,.4)
for i in range(9): add(o,pluck(440*2**([0,2,4,5,7,9,11,12,14][i]/12),.1),TR+.35+i*.12+(.5 if i>4 else 0),.45)
t=.05;q=0
while t<D-.3:
    r=[110,110,130.8,123.5][(q//16)%4]
    if q%4 in(0,3): add(o,pluck(r,.45),t,.36)
    if q%8 in(2,5): add(o,pluck(r*[3,2.997,3.567][q%3],.22),t,.18)
    if q%2: add(o,hat(.03),t,.09)
    q+=1;t+=.25
for v in L: out('wegtrick_'+v+'_1',o,D)
