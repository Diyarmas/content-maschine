# oder_plan.py [satz …] : „A oder B? Nicht nachdenken!“ (29.12., eigenes Format, 14,6 s): sechs Blitz-Entscheidungen, am Ende sechs Buchstaben in die Kommentare. Keine Loesung. Plan + Ton
import sys,json
from klang import Spur
SA=dict(strand='eis/0 cola|boot/1 sonne|buch kopfhoerer|fisch hai|pommes hotdog|reise schlaf',zukunft='robo/1 dino/0|rakete/0 auto/0|geld liebe|fluegel uhr|erfolg glueck|planet/0 haus/0',retten='handy buch|pizza schoko|kaffee cola|hund katz|sonne schneeflocke|fernseher controller',sommer='eis/0 cola|boot/5 auto/0|sonne schlaf|hotdog burger|controller buch|hund katz',nacht='schlaf fernseher|pizza nudeln|geist monster/3|kaffee cola|handy buch|eule/1 kater/3',geld='geld liebe|erfolg glueck|auto/0 haus/0|reise handy|schoko torte|robo/1 dino/3',couch='fernseher controller|pizza burger|cola kaffee|keks schoko|handy schlaf|hund katz',duell='eule/2 kater/5|dino/3 monster/2|robo/2 spuk/3|hai hase|hund katz|schnecke/4 kaefer/1',ferien='sonne schneeflocke|boot/1 koffer/3|buch kopfhoerer|eis/0 cola|hund katz|reise geld',fantasie='geist idee|dino/3 robo/2|planet/0 boot/5|fluegel kraft|spuk/3 monster/5|uhr geld',essen='pizza burger|sushi taco|pommes nudeln|schoko eis/0|kaffee cola|torte donut/0',alltag='handy fernseher|kopfhoerer buch|hund katz|sonne schneeflocke|reise schlaf|geld liebe',
kraft='fluegel geist|uhr idee|kraft glueck|erfolg geld|liebe reise|schlaf controller',tiere='hund katz|hase fisch|dino/3 monster/2|eule/2 schnecke/4|robo/2 hai|kaefer/1 falter/2',
naschen='schoko keks|eis/0 torte|donut/0 croissant|cola kaffee|brezel kaese|pizza pommes',freizeit='controller buch|fernseher kopfhoerer|reise geld|ball/0 boot/1|sonne schlaf|kaffee handy',
reise='boot/1 rakete/0|sonne schneeflocke|koffer/3 schlaf|auto/0 boot/5|pizza sushi|planet/0 haus/0',morgen='kaffee cola|spiegelei croissant|kaese schoko|schlaf handy|brezel keks|sonne kopfhoerer',
wild='hai dino/1|monster/5 spuk/3|robo/0 kater/5|rakete/1 fluegel|geist uhr|kaktus/3 pilz/3',herz='liebe geld|glueck erfolg|hund liebe|torte blume|schlaf reise|schoko pizza',
imbiss='hotdog burger|taco pizza|pommes brezel|cola eis/0|brokkoli spiegelei|nudeln sushi',date='liebe schoko|torte sushi|reise schlaf|fernseher kopfhoerer|kaffee cola|buch controller',party='pizza taco|cola torte|kopfhoerer controller|ball/0 schlaf|dino/3 robo/2|geld glueck',traum='fluegel uhr|rakete/0 boot/1|liebe erfolg|haus/0 reise|kraft geist|sonne schneeflocke',herbst='blatt blume|kaffee schoko|buch fernseher|croissant torte|schlaf reise|eule/3 kater/3')
D0,D,N=1.75,1.72,None
if __name__=='__main__':
    for w in sys.argv[1:] or SA:
        r=[x.split() for x in SA[w].split('|')];assert len(r)==6;e=6*D+.15;n=int(round((e+4.1)*30))
        json.dump(dict(r=r,d=D,e=round(e,3),n=n),open(f'/home/claude/hq/w/oder_{w}.json','w'))
        s=Spur(n/30);s.bett(.8);s.pop(0,500,.25)
        for k in range(6):
            if k: s.woosh(k*D-.12,.3,.17);s.schlag(k*D,.28)
            for i in range(3): s.klick(k*D+.35+.42*i,760+90*i,.14)
            s.summer(k*D+D-.2,.14,.06)
        s.fanfare(e,.13)
        for k in range(6): s.pop(e+.1+.07*k,430+50*k,.13)
        s.aus(f'/home/claude/hq/w/oder_{w}_1.wav');print(w,round(n/30,1))
