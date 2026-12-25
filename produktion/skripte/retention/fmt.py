import json,re,statistics as S,datetime as D
O=json.load(open('all.json'));O=[o for o in O if o['v']>=100 and o['t']>'2026-11-28']
F=[('Buch',r'libro|Buch ist da|book is'),('Strohhalm/T-Shirt',r'T-Shirt|camiseta|T-shirt|Löcher|buracos|trous'),
('Murmelrennen',r'Kugel gewinnt|marble wins|berlinde|bille gagne|canica gana|país gana|país ganha|country wins'),('Zahl fehlt',r'Zahl fehlt|number is missing|número falta|chiffre manque|nombre manque'),
('Sehtests',r'gut sind deine Augen|good are your eyes|vista|visão|vue est|tests de vue|olhos'),('Goldenes Geschenk',r'goldenen Geschenk|golden gift|regalo dorado|presente dourado|cadeau doré'),
('Split Brain',r'Split Brain|beide Kugeln|BEIDE Kugeln|both balls|BOTH|dos bolas|duas bolas|deux balles|DEUX'),('Scherz/Fangfragen',r'Fangfragen|Scherzfragen|trick questions|joke riddles|preguntas trampa|perguntas|questions pièges|devinettes|adivinanzas'),
('5 Prüfungen',r'5 Prüfungen|5 tests|5 testes|5 pruebas|5 épreuves|Kartoffel|potato|patate|patata|batata|Genie|Genio'),
('Ein Strich',r'EINEM Strich|ONE line|UN solo trazo|SÓ traço|UN seul trait'),('Santa Haus',r'Haus hat der Weih|house did Santa|casa.*(Papá|Santa|Pai Natal)|maison le Père'),
('Nur einer lebt/bewegt',r'eingefroren|frozen|congelad|figé|gelé|nur eins bewegt|only one never|nur einer|alive|Todas las galletas|bolachas andam|biscuits'),
('Such dir einen aus',r'Such dir|Pick a|Elige un|Escolhe um|Choisis un|Wähle'),('Frosch',r'Frosch|frog|rana|sapo|grenouille'),
('Veränderung',r'verändert|changing|cambiando|mudar|changement|change |Veränderung|cambio'),('T-/Kreis-Puzzle',r'dieses T|this T|esta T|este T|ce T|Kreis noch|circle still|círculo|cercle'),
('Buchstabe',r'Buchstabe|letter comes|letra|lettre'),('Zahnrad/Eimer',r'Zahnr|gear|Engranaj|engranaj|ngrenag|ngrenage|Eimer|bucket|cubo|balde|seau'),('Glas/Rohr',r'Glas ist|Hahn auf|glass|vaso se|copo enche|verre|torneira|grifo|tap '),
('Kinder lösen',r'Kinder lösen|Kids solve|niños lo res|Crianças|enfants'),('Uhr/Papier/Seil',r'15:15|3:15|3 h 15|Papier|paper|papel|Seil um|rope around|cuerda rodea|corda'),
('Krimi/Lügner',r'Kommissar|Inspector|Dieb|thief|ladr|voleur|Papagei|parrot|loro|papagaio|perroquet|lügt|lies|miente|mente|ment |Döner|gesteht|saqueó|pillé|diamond|Diamant|kebab|gleiche[sr]? Eis|same ice|mismo hielo|mesmo gelo|glaçons|Sevilla'),
]
import collections
for o in O:
    o['f']=next((n for n,p in F if re.search(p,o['x'],re.I if n not in('Split Brain',) else 0)),'Geschichte/Klassiker')
ml={l:S.median(o['s'] for o in O if o['l']==l) for l in 'de en es pt fr'.split()};print('Median Skip je Sprache',ml)
G=collections.defaultdict(list)
for o in O:
    o['ds']=o['s']-ml[o['l']];o['r']=min(1.5,o['w']/o['du']) if o['du']>5 else None;G[o['f']].append(o)
if __name__=='__main__':
    T=[]
    for f,L in G.items():
        r=[o['r'] for o in L if o['r'] and o['r']<1.05];T.append((S.median(o['ds'] for o in L),f,len(L),len({o['l'] for o in L}),S.median(o['s'] for o in L),S.median(o['w'] for o in L),S.median(r) if r else 0,S.median(o['v'] for o in L),S.median([o['fw'] for o in L if o['fw']>0 and o['fb']>50] or [0])))
    for d,f,n,k,s,w,r,v,fw in sorted(T): print(f"{f:22s} n{n:3d} Spr{k} Skip {s:4.0f} ({d:+5.1f}) Watch {w:4.1f}s ret {100*r:3.0f}% IG-Views {v:5.0f} FB-Watch {fw:.0f}s")
    print([o['x'][:40] for o in G['Geschichte/Klassiker']][:70])
