# eins_plan.py <satz> … : „Eins muss fuer immer weg!“ (29.12., eigenes Format): vier Dinge, Klappe, Zuschauer entscheidet. Plan + Ton
import sys,json
from klang import Spur
SA=dict(kino='pizza cola pommes schoko',salzig='brezel pommes kaese hotdog',ohne='handy kaffee schlaf geld',party='pizza cola torte kopfhoerer',wochenende='schlaf pizza controller reise',sommer='sonne eis/0 reise cola',hobby='buch controller reise kopfhoerer',snack='schoko keks brezel eis/0',mittag='pommes nudeln taco sushi',glueck='liebe geld glueck schlaf',haus='hund katz handy fernseher',brunch='kaffee croissant spiegelei schoko',fast='pizza burger pommes nudeln',suess='schoko eis/0 donut/0 keks',geraet='handy fernseher kopfhoerer controller',jahreszeit='sonne schneeflocke blatt blume',tier='hund katz hase fisch',morgen='kaffee spiegelei croissant kaese',abend='pommes brezel schoko kaese',welt='sushi taco pizza burger',kuchen='torte donut/0 croissant eis/0',frei='schlaf reise kopfhoerer controller',imbiss='hotdog burger taco pommes',traum='reise geld liebe erfolg',sofa='fernseher buch controller kopfhoerer',luxus='geld handy reise schlaf',macht='fluegel uhr geist kraft')
S0,D,N=.9,1.9,330
for w in sys.argv[1:] or SA:
    json.dump(dict(d=SA[w].split(),s0=S0,d1=D,n=N),open(f'/home/claude/hq/w/eins_{w}.json','w'))
    s=Spur(N/30);s.bett(.8);s.pop(0,500,.25)
    for i in range(4):
        t=S0+i*D;s.woosh(t-.05,.3,.14);s.klick(t+.24,700);s.klick(t+.34,760);s.summer(t+.42,.3,.11);s.schlag(t+.42,.35);s.fall(t+.68,.55,.10);s.schlag(t+1.15,.45);s.pop(t+1.52,430,.22)
    e=S0+4*D;s.fanfare(e,.10)
    for k in range(3): s.pop(e+.8*k+.2,520,.12)
    s.aus(f'/home/claude/hq/w/eins_{w}_1.wav');print(w)
