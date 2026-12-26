# Format- und Hook-Erkennung aus Beschreibung/Titel (5 Sprachen)
import re
F=[('Buch',r'libro Hora|Buch ist da|Buch ist jetzt|book is'),('3D-Prüfung/Runden',r'3 Runden|3 rounds|3 rondas|3 manches'),
('Wähle deine Flagge/Land',r'bandera|Flagge|flag '),('Such dir einen aus',r'Such dir|Pick a|Pick one|Pick your|Elige u|Elige tu|Escolhe u|Escolhe o teu|Choisis u|Choisis ton|Wähle|Wo ist dein|Where is your|¿Dónde está tu|Onde está o teu|Où est ton'),
('Wer hat es geklaut (Kamera)',r'Kamera|camera caught|cámara|câmara|caméra|Keksdose|cookie tin|lata de galletas|boîte à biscuits|Naschkatze'),
('Stopp/Pause',r'^Stopp|Pause the|Pausa e|Stop when|Para cuando|Pára quando|Arrête quand|Mets pause'),
('Strohhalm/T-Shirt-Löcher',r'T-Shirt|camiseta|T-shirt|Löcher|buracos|trous|agujeros'),
('Murmelrennen',r'Kugel gewinnt|marble wins|berlinde|bille gagne|canica gana|país gana|país ganha|country wins|Land gewinnt'),('Monats-/Farbrennen',r'Geburtsmonat|birth month|mes de nacimiento|mês de aniv|mois de naiss|Farbe gewinnt|color wins|color gana|cor ganha|couleur gagne|Farbe entkommt'),
('Zahl fehlt',r'Zahl fehlt|number is missing|número falta|chiffre manque|nombre manque'),
('Sehtests',r'gut sind deine Augen|good are your eyes|Sehtest|eye tests|pruebas de vista|testes de visão|buena es tu vista|tua visão|vue est|tests de vue'),('Goldenes Geschenk',r'goldenen Geschenk|golden gift|regalo dorado|presente dourado|cadeau doré'),
('Split Brain',r'Split Brain|eide Kugeln|oth balls|os bolas|uas bolas|eux balles'),('Fangfragen',r'Fangfrage|Scherzfrag|trick question|joke riddles|preguntas? trampa|perguntas? r|pegadinha|questions? pièges?|devinettes|adivinanzas|charadas acertas|How many can you get|Cuántas aciertas'),
('5 Prüfungen',r'5 Prüfungen|5 tests|5 testes|5 pruebas|5 épreuves|Kartoffel|potato|patate|patata|batata|papa\?|alle 5|all 5|supera todas|passam em tod|réussissent tout|las supera'),
('Ein Strich',r'EINEM Strich|ONE line|UN solo trazo|SÓ traço|UN seul trait'),('Santa Haus',r'Haus hat der Weih|house did Santa|casa.*(Papá|Santa|Pai Natal)|maison le Père'),
('Nur einer lebt/bewegt',r'eingefroren|frozen|congelad|figé|gelé|bewegt sich|only one never|nur einer|nur EINER|ONE is alive|UNO está vivo|UM está vivo|SEUL est vivant|cookie never|galleta nunca|bolacha nunca|biscuit ne bouge'),
('Frosch springt nicht',r'Frosch|frog|rana |sapo|grenouille|springt nicht'),
('Veränderung',r'veränder|changing|cambiando|mudar|changement|chang|cambia|muda |Veränderung|cambio|mudança'),('Puzzle T/Kreis',r'dieses T|this T|esta T|este T|ce T|Kreis noch|circle still|círculo|cercle'),
('Buchstabe',r'Buchstabe kommt|letter comes|letra va|letra vem|lettre vient'),('Zahnrad/Eimer',r'Zahnr|gear|ngranaj|ngrenag|Eimer|bucket|cubo sube|balde|seau'),('Glas/Rohr',r'Glas ist|Glas wird|glass fill|vaso se llena|copo enche|verre se|torneira|grifo|tap '),
('Kinder lösen',r'Kinder lösen|Kids solve|niños lo res|Crianças|enfants'),('Uhr/Papier/Seil',r'15:15|3:15|3 h 15|Mond\?|the moon|la Luna|a Lua|la Lune|Seil um|ope around|uerda alred|orda em volta|orde autour|45 Min|45 min'),
('Wahrheit/Lügner',r'Wichtel|elf is telling|duende|lutin|lügt|lying|lies|miente|mentindo|ment |delata|exposes|denuncia|verrät'),
('Krimi/Dieb',r'Kommissar|Inspector|Delegado|Dieb|thief|ladr|voleur|Papagei|parrot|loro|papagaio|perroquet|Döner|kebab|gesteht|Diamant|diamond|gleiche[sr]? Eis|same ice|mismo hielo|mesmo gelo|glaçons|geklaut|stole|robó|roubou')]
def format_von(t):
    k=t[:160]
    for n,p in F:
        if re.search(p,k,0 if n in('Split Brain',) else re.I): return n
    return 'Geschichte/Klassiker'
HA=[('Zahl/Statistik',r'\d+ ?%|von 4|out of 4|em cada 4|de cada 4|sur 4'),('Auswahl/Mitmachen',r'^(Such|Wähle|Pick|Elige|Escolhe|Choisis|Zeichne|Draw|Dibuja|Desenha|Dessine|Folge|Follow|Sigue|Segue|Suis|Merk|Stopp|Finde)'),('Provokation',r'Genie|Genius|Genio|Génie|ehrlich|honest|sincer|honnête|Kinder|Kids|niños|Crianças|enfants|schlau'),
('Zeitdruck',r'\d+ (Sekunden|seconds|segundos|secondes|Sek|sec)'),('Rätselhafte Geschichte',r' – (warum|wie|why|how)|stirbt|tot|dead|überleb|survive|vivo|vivant'),('Direkte Frage',r'\?')]
def hook_von(t):
    s=re.split(r'\n',t.strip())[0];h=(re.match(r'.{8,110}?[?!.:](?=\s|$)',s) or [s[:90]])[0].strip()
    for n,p in HA:
        if re.search(p,h,re.I if n!='Auswahl/Mitmachen' else 0): return h,n
    return h,'Aussage'
