# Ton fuer fangfeld.html (ohne Stimme, wie der Versteck-Treffer): leise schleichende Musik, Schrittuhr, Plattenfall, Aufloesung
import sys;L=sys.argv[1:] or ['1'];sys.argv=['x','none'];exec(open(__file__.replace('fangfeld_audio','nb_audio')).read().split("if w=='1':")[0])
for v in L:
 D=51.4;o=buf(D);S1,S2,S3,LA,RE=25,33.4,{'1':39.6,'2':38.2,'3':38.2,'4':39.6}[v],44.4,48;LE={'1':41.4,'2':40.2,'3':40.2,'4':41.4}[v]
 for t in(0,4.6,8.2,17,28,35.6,LE,RE): add(o,whoosh(.35,1300),max(0,t-.05),.4);add(o,bell(523,.7),t+.05,.22)
 for k in range(9): add(o,pluck(330*2**([0,2,4,5,7,9,11,12,14][k]/12),.2),.25+k/2.6,.32)
 for t,f in((9.4,523),(10.9,659),(12.2,784)): add(o,pluck(f,.3),t,.5)
 def fallen(t):
     add(o,np.convolve(rg.standard_normal(int(.45*SR)),np.ones(60)/60,'same')*2.2,t,.35)
     add(o,whoosh(.7,420),t+.45,.7);add(o,thud(90,.2),t+.45,.8);add(o,thud(52,.4),t+1.15,.8)
 for t in(S1,S2,S3): fallen(t)
 fallen(S1+.16);fallen(S2+.16)
 for a,b in((5.2,8.2),(17,S1),(28.4,S2),(35.8,S3),(LE,LA)):
     t=a
     while t<b-.05: add(o,pluck(1300,.03),t,.38);add(o,pluck(980,.03),t+.5,.27);t+=1
 for i in range(9): add(o,pluck(98*2**(i/12),.3),LA+i*.165,.5)
 for i,f in enumerate((523,659,784,1047,1319)): add(o,bell(f,1.4),LA+1.5+i*.07,.42)
 t=.05;q=0
 while t<D-.3:
     if not LA-.1<t<LA+1.4:
         r=[110,110,130.8,123.5][(q//16)%4]
         if q%4 in(0,3): add(o,pluck(r,.45),t,.36)
         if q%8 in(2,5): add(o,pluck(r*[3,2.997,3.567][q%3],.22),t,.18)
         if q%2: add(o,hat(.03),t,.09)
     q+=1;t+=.25
 out('fangfeld_'+v+'_1',o,D)
