import json, re, statistics as st, math, sys
from collections import defaultdict
D = '/home/claude/stats2412/'
P = {  # puzzle id -> regex (all languages)
 'Küken-Tracking': r'küken|\bchick|pollito|pintinho|poussin',
 'Perlen-Tracking': r'perla|pearl|pérola|perle',
 'Nur-einer-lebt': r'nur einer von ihnen lebt|only one of them is alive|solo uno de ellos|só um deles|un seul d.entre eux est',
 'Frosch': r'frosch|\bfrog|\brana\b|sapo|grenouille',
 'Veränderung-Tasse-Bad-Lampe': r'tasse|\bmug|taza|caneca|bad verändert|baño|lampe|lamp',
 'Angler-Väter-Söhne': r'väter und zwei söhne|two fathers|dos padres|dois pais|deux pères',
 'Gato-Nacht': r'gato negro|gato preto|schwarze katze|black cat|chat noir',
 'Eisbär-Oso': r'oso|polar|eisbär|urso|\bours\b',
 'Kerzen-Apagón': r'apagón|stromausfall|blackout|coupure',
 'Brücke-Wächter': r'gardien|wächter|guard|guardia|guarda',
 'Haus-vom-Nikolaus': r'un solo trazo|einem strich|one line|um só traço|un seul trait',
 'Fluss-Servilleta': r'servilleta|serviette|guardanapo|napkin|serviette',
 'Lebkuchen-45min': r'45 minut|45 minutes|45 minutos',
 'Glas-zuerst-voll': r'zuerst voll|fills first|se llena primero|enche primeiro|remplit en premier',
 'Glas-überlaufen': r'läuft das glas|overflow|se desborda|transbord|déborde',
 'Wähl-Perle': r'perla|perle\b|\bpearl|pérola',
 'Wähl-Flagge': r'elige la bandera|flagge deines|pick your country',
 'Wähl-Küken': r'küken|chick\b|pollito|pintinho|poussin',
 'Murmelrennen': r'welche kugel gewinnt|which marble wins|berlinde ganha|quelle bille gagne|qué canica gana',
 'Länderrennen': r'país gana la carrera',
 'Nur-einer-lebt': r'nur einer .{0,20}lebt|only one of them is alive|solo uno de ellos|só um deles|un seul d.entre eux',
 'Santa-Haus': r'weihnachtsmann vergessen|santa skip|saltó papá|prenda do pai natal|père noël a-t-il oublié',
 'Veränderung-Aquarium': r'aquari|acuario|aquário',
 'Veränderung-Bad': r'\bbad\b|bathroom|baño|casa de banho|salle de bain',
 'T-Puzzle': r'dieses t |this t |esta t |este t |ce t ',
 'Buchstabe': r'welcher buchstabe|which letter|qué letra|que letra|quelle lettre',
 'Leiter-Sturz': r'leiter .{0,25}kratzer|6-meter-leiter|20-foot ladder|escalera de 6|escada de 6',
 'Santa-eingefroren': r'eingefroren|is frozen|está congelado',
 'Fisch': r'fisch|\bfish|\bpez\b|peixe|poisson',
 'T-Shirt': r't-shirt|camiseta|tee-shirt',
 'Plätzchen-bewegt-sich-nie': r'plätzchen (bewegt|wandern)|cookie never|cookies wander|galleta nunca|galletas|bolacha|biscuit ne bouge|biscuits se baladent',
 'Goldenes-Geschenk': r'golden|dorado|dourado|doré',
 'Ziegenproblem': r'ziege|goat|cabra|chèvre|monty',
 'Drei-Türen': r'tür überlebst|door do you survive|puerta te salva|porta te salva|porte te sauve|drei türen|three doors|tres puertas|três portas|trois portes',
 'Split-Brain': r'split brain|beide kugeln|both balls|dos bolas|duas bolas|deux balles',
 'Zahnrad': r'zahnr|gear|engranaje|engrenage|eimer|bucket|cubo|balde',
 'Veränderung-Küche': r'küche|kitchen|cocina|cozinha|cuisine',
 'Veränderung-Weihnachtszimmer': r'weihnachtszimmer|christmas room|salón navideño|sala de natal|salon de noël',
 'Veränderung-allgemein': r'verändert sich etwas|something is changing|algo está cambiando|algo está a mudar|quelque chose change sur|in this picture is changing|bild verändert',
 '5-Prüfungen': r'prüfung|5 tests|pruebas(?! de vista)|testes(?! de visão)|épreuves|genie oder|genius or|genio o|gênio|génie',
 '5-Sehtests': r'seh-test|eye test|pruebas de vista|testes de visão|tests de vue|gut sind deine augen|good are your eyes|buena es tu vista|visão é boa|vue est-elle',
 'Kinder-Auto-Nummer': r'auto steht|car on|número está el coche|número está o carro|voiture est-elle garée|auf welcher nummer|what number is the car',
 'Kinder-Bus': r'\bbus\b|autobús|autocarro',
 'Kinder-2581': r'2581',
 'Limo-Eis': r'limo|lemonade|limonada|limonade',
 'Hahn-Dieb': r'hahn|rooster|gallo|\bgalo\b|\bcoq\b',
 'Papagei': r'papagei|parrot|\bloro\b|papagaio',
 'Papier-Mond': r'mond\b|moon|luna|\blua\b|lune',
 'Seil-um-Erde': r'seil um die erde|rope around|cuerda alrededor|corda em volta|corde autour',
 'Fangfragen-3': r'fangfrage|trick question|preguntas? trampa|rasteir|pegadinh|questions? pièges?',
 'Scherzfragen-5': r'scherzfragen|5 riddles|devinettes|charadas acertas|adivinanzas|wie viele schaffst du|how many can you get',
 'Uhr-15:15': r'15:15|3:15',
 'Bild-beschreiben-A/B': r'beschreibe|describing|describiendo|descrever|je décris',
 'Türchen-24': r'türchen 24|door 24|puertita 24|portinha 24',
 'Brücke-vorne': r'ganz vorne|front of the bridge|primero por el puente|à frente na ponte',
 'Brücke-überqueren': r'ruby|carla|\brita\b|cross the bridge|cruza .* puente|atravessa a ponte',
 'Krokodil-Löwe-Schlange': r'krokodil|crocodile|cocodrilo|crocodilo',
 'Mönch-Abt': r'mönch|\bmonk|monje|monge|moine',
 'Gehört-dir': r'gehört dir|it\'s yours|es tuyo|é teu|c\'est à toi',
 'Keksdose': r'plätzchen genascht|cookie tin|galletas robó|quem roubou as bolachas',
 'Leiter-Sprossen': r'sprossen|rungs|escalones|degraus|barreaux',
 'Zahl-fehlt': r'zahl fehlt|number is missing|número falta|nombre manque|falta o número|qué número falta',
 'Wichtel-Wahrheit': r'wichtel|\belf\b|duende|lutin',
 'Kerzen': r'kerze|candle|\bvela|bougie',
 'Enten-suchen': r'patos|enten|ducks|canards',
 'Glas-Lügner': r'glas verrät|vaso delata|copo denuncia|glass gives',
 'Konzertkarten': r'konzertkarten|concert tickets|entradas|bilhetes',
 'Döner': r'döner|kebab',
}
def pid(t):
    t = t.lower()
    for k, rx in P.items():
        if re.search(rx, t): return k
    return None
def load(net, brand):
    d = json.load(open(f'{D}{net}_{brand}.json'))
    cols = d['headers'][0]['columns']; out = []
    for r in d['rows']:
        m = dict(zip(cols, r)); f = lambda k: float(m[k]) if m.get(k) not in (None, '') else None
        if net == 'ig': out.append(dict(dt=m['IGRE02'], t=m['IGRE03'] or '', v=f('IGRE23'), skip=f('IGRE30'), awt=None, sh=None))
        if net == 'fb': out.append(dict(dt=m['FBRE02'], t=m['FBRE05'] or '', v=f('FBRE10'), awt=None))
        if net == 'yt': out.append(dict(dt=m['YTVP02'], t=m['YTVP17'] or '', v=f('YTVP06'), avd=None))
        if net == 'tt': out.append(dict(dt=m['TKPO02'], t=m['TKPO05'] or '', v=f('TKPO07'), sh=None))
    return [x for x in out if x['v'] is not None and x['dt'] >= '20261130']
cells = defaultdict(list); unmatched = 0; total = 0
for brand in ['KZ', 'RT', 'ES', 'PT', 'FR']:
    for net in ['ig', 'fb', 'yt', 'tt']:
        posts = load(net, brand)
        if len(posts) < 5: continue
        med = st.median([p['v'] for p in posts]) or 1
        for p in posts:
            total += 1; k = pid(p['t'])
            if not k: unmatched += 1; continue
            cells[k].append(dict(cell=f'{brand}-{net.upper()}', idx=(p['v'] + 1) / (med + 1), v=p['v'], skip=p.get('skip'), dt=p['dt'][:8]))
rows = []
for k, cs in cells.items():
    # best per cell (reposts) -> take max per cell
    by = {}
    for c in cs: by[c['cell']] = max(by.get(c['cell'], 0), c['idx'])
    if len(by) < 3: continue
    g = math.exp(st.mean([math.log(x) for x in by.values()]))
    good = sum(1 for x in by.values() if x >= 1.3); bad = sum(1 for x in by.values() if x < 0.7)
    sk = [c['skip'] for c in cs if c['skip']]
    rows.append((k, len(by), g, good, bad, st.median(sk) if sk else None, st.median([c['v'] for c in cs])))
rows.sort(key=lambda r: -r[2])
print(f'Posts gesamt {total}, zugeordnet {total-unmatched}')
print(f"{'Rätsel':30} Zellen Index  gut schlecht Skip(IG)")
for r in rows:
    print(f"{r[0]:30} {r[1]:5} {r[2]:5.2f}  {r[3]:3} {r[4]:3}   {'' if r[5] is None else f'{r[5]:.0f}%'}")
json.dump({k: v for k, v in cells.items()}, open(D + 'cells.json', 'w'))
