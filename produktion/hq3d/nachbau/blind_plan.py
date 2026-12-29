# blind_plan.py <satz> … : „Blindes Ranking“ (29.12., eigenes Format). (Ding, unser Platz) in der Reihenfolge des Auftritts; das Beliebteste landet bewusst nicht vorn. Plan + Ton
import sys,json
from klang import Spur
SA=dict(glueck=[('pizza',3),('schlaf',4),('reise',2),('hund',1),('geld',5)],salzig=[('brezel',4),('pommes',1),('hotdog',3),('spiegelei',5),('kaese',2)],sommer=[('reise',2),('cola',5),('schlaf',1),('buch',4),('eis/0',3)],party=[('pizza',2),('schlaf',5),('kopfhoerer',1),('cola',4),('torte',3)],technik=[('fernseher',2),('uhr',5),('handy',1),('controller',4),('kopfhoerer',3)],dessert=[('torte',2),('croissant',5),('eis/0',1),('donut/0',4),('schoko',3)],freizeit=[('buch',3),('schlaf',1),('controller',4),('fernseher',5),('kopfhoerer',2)],wichtig=[('geld',4),('liebe',1),('erfolg',5),('schlaf',2),('hund',3)],essen=[('burger',2),('sushi',4),('nudeln',1),('pizza',5),('taco',3)],suess=[('donut/0',3),('eis/0',4),('schoko',5),('torte',1),('keks',2)],tier=[('hase',2),('hund',4),('fisch',3),('katz',1),('hai',5)],kraft=[('fluegel',4),('geist',2),('kraft',5),('uhr',1),('idee',3)],alltag=[('kaffee',3),('handy',5),('kopfhoerer',2),('schlaf',1),('pizza',4)],morgen=[('spiegelei',3),('croissant',4),('kaffee',5),('kaese',1),('donut/0',2)],wunsch=[('erfolg',4),('geld',5),('reise',2),('liebe',3),('schlaf',1)],snack=[('brezel',1),('pommes',4),('keks',3),('schoko',5),('kaese',2)],abend=[('buch',2),('pizza',4),('fernseher',3),('kopfhoerer',1),('controller',5)],fastfood=[('hotdog',1),('burger',4),('taco',2),('pizza',5),('pommes',3)],vorsatz=[('kraft',4),('handy',2),('schlaf',5),('buch',3),('geld',1)])
D=3.0;N=540
for w in sys.argv[1:] or SA:
    assert sorted(p for _,p in SA[w])==[1,2,3,4,5]
    json.dump(dict(d=SA[w],d1=D,n=N),open(f'/home/claude/hq/w/blind_{w}.json','w'))
    s=Spur(N/30,7);s.bett(.75,.5,((196,247,294),(220,262,330),(165,196,247),(175,220,262)))
    for i,(n,p) in enumerate(SA[w]):
        t=i*D
        if i: s.pop(t,420,.24)
        for k in range(3): s.klick(t+.15+k*.433,820+k*90,.18)
        s.schlag(t+1.45,.5)
        if p==5: s.summer(t+1.47,.32,.11)
        elif p==1: s.fanfare(t+1.47,.10)
        else: s.ding(t+1.47,1175-70*p,.13)
        s.woosh(t+1.95,.42,.15);s.pop(t+2.38,560,.24)
    s.fanfare(5*D,.13);s.pop(5*D+.3,480,.2);s.aus(f'/home/claude/hq/w/blind_{w}_1.wav');print(w)
