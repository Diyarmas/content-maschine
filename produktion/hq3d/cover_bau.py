# cover_bau.py <clip>[@sek][:x,y,w] … : einheitliche Titelbilder (blau, cover.html) in 5 Sprachen -> /home/claude/cov/b/tb_<clip>_<l>.jpg ; Szene aus dem fertigen Video (lokal oder GitHub), Titel = Post-Titel ohne Emojis, 2 Zeilen. Danach cover_hoch.sh
import sys,json,re,os,subprocess as sp
sys.path.insert(0,'/home/claude/content-maschine/produktion/hq3d')
from texte_brief import X;from texte_var import XV;from texte_reihe import XR
L=('de','en','es','pt','fr');O='/home/claude/voice/out/';W='/home/claude/hq/w/';S=json.load(open('/home/claude/voice/shas.json'))
R=[('^orbit_|^murmelloch_|^einfrier_','finde',('Stopp-Challenge','Pause challenge','Reto de pausa','Desafio pausa','Défi pause')),('^taxi_','denk',('Nummer 1 bis 12?','Number 1 to 12?','¿Del 1 al 12?','De 1 a 12?','De 1 à 12 ?')),('^golf_','denk',('Nummer 1 bis 10?','Number 1 to 10?','¿Del 1 al 10?','De 1 a 10?','De 1 à 10 ?')),('^handyspion_','wer',('Nummer 1, 2, 3 oder 4?','Number 1, 2, 3 or 4?','¿1, 2, 3 o 4?','1, 2, 3 ou 4?','1, 2, 3 ou 4 ?')),('^ballon_1$','denk',('Probier es aus!','Try it yourself!','¡Pruébalo!','Experimenta!','Essaie !')),('^zahlblitz_|^vorfahrt_','wer',('A, B oder C?','A, B or C?','¿A, B o C?','A, B ou C?','A, B ou C ?')),('^damen_1$|^springerei_','sim',('Auf wen setzt du?','Who do you bet on?','¿Por quién apuestas?','Em quem apostas?','Tu paries sur qui ?')),('^kader_','pick',('Pause-Spiel','Pause game','Juego de pausa','Jogo da pausa','Jeu de pause')),('^echo_','denk',('Welche Stufe schaffst du?','Which level can you beat?','¿Qué nivel superas?','Que nível consegues?','Tu passes quel niveau ?')),('^goldjagd_|^goldfisch','finde',('Bleibst du dran?','Can you keep up?','¿Aguantas el ritmo?','Consegues acompanhar?','Tu suis jusqu’au bout ?')),('^advent_','finde',('Adventskalender','Advent calendar','Calendario de Adviento','Calendário do Advento','Calendrier de l’Avent')),('^leben_','denk',('Schätz mal!','Take a guess!','¡Adivina!','Dá um palpite!','Devine !')),('^fehlt_','finde',('Merkst du dir alle?','Can you remember all?','¿Los recuerdas todos?','Lembras-te de todos?','Tu les retiens tous ?')),('^folge_','finde',('Schaffst du die Reihenfolge?','Can you keep the order?','¿Recuerdas el orden?','Lembras-te da ordem?','Tu retiens l’ordre ?')),('^kiste_','pick',('Such dir eine Kiste aus','Pick a box','Elige una caja','Escolhe uma caixa','Choisis une boîte')),('^oder_','wer',('Nicht nachdenken!','Don’t think!','¡No lo pienses!','Não penses!','Ne réfléchis pas !')),('^regen_','finde',('Zählst du richtig?','Can you count them?','¿Cuentas bien?','Contas bem?','Tu comptes bien ?')),('^zweimal_','finde',('Wer kommt zweimal?','Who comes twice?','¿Cuál se repite?','Qual se repete?','Lequel revient ?')),('^eins_','wer',('Was muss weg?','What has to go?','¿Cuál se va?','Qual sai?','Lequel part ?')),('^blind_','wer',('Einverstanden?','Do you agree?','¿De acuerdo?','Concordas?','D’accord ?')),('^zaehlweise|^fakt_','wer',('Was meinst du?','What do you think?','¿Tú qué dices?','O que achas?','Tu dirais quoi ?')),('^mixstopp','finde',('Stopp-Challenge','Stop challenge','Reto de pausa','Desafio da pausa','Défi stop')),('^mix_|^stoppwas','finde',('Was kommt bei dir raus?','What do you get?','¿Qué te sale?','O que te sai?','Tu as quoi ?')),('mord|schneider','wer',('Wer war es?','Who did it?','¿Quién fue?','Quem foi?','C’était qui ?')),('errate','denk',('Welches Land?','Which country?','¿Qué país es?','Que país é?','Quel pays ?')),('ampel|vier_','finde',('Wie schnell bist du?','How fast are you?','¿Qué tan rápido eres?','És rápido?','Tu es rapide ?')),('haken|streifen|tennis','finde',('Siehst du es?','Can you see it?','¿Lo ves?','Consegues ver?','Tu le vois ?')),('tueren|seile|tabletten','denk',('Kannst du es lösen?','Can you solve it?','¿Lo resuelves?','Consegues resolver?','Tu peux résoudre ?')),('angebot|juenger|klein|fremd','denk',('Drückst du?','Would you press it?','¿Lo presionas?','Carregas?','Tu appuies ?')),('gaenge|penny|zehn|milliarde|erbe','denk',('Was machst du?','What do you do?','¿Qué haces?','O que fazes?','Tu fais quoi ?')),('buero|schlange|nadel|rubik|doppelt|tempo','denk',('Was sagst du?','What do you say?','¿Tú qué dices?','O que dizes?','T’en dis quoi ?')),('gold|schlaf|knast|ssp|schachjagd|kerker|quetsch|roehren|springerei','wer',('Wer gewinnt?','Who wins?','¿Quién gana?','Quem ganha?','Qui gagne ?')),('pfeil|lampen|klangjagd','finde',('Findest du es?','Can you find it?','¿Lo encuentras?','Consegues encontrar?','Tu trouves ?')),('pruef4|pruef3|dez_pruef','pruef',('5 Prüfungen','5 tests','5 pruebas','5 testes','5 tests')),('wandel|gemaelde|memo|flaggen','wandel',('Was ändert sich?','What changes?','¿Qué cambia?','O que muda?','Qu’est-ce qui change ?')),
('doppel|revier|graben|gipfel|reich|duell|turm|seil|flaeche|month|nt_|stau|fibo|xm','wer',('Wer gewinnt?','Who wins?','¿Quién gana?','Quem ganha?','Qui gagne ?')),('pick|kz_pick|kugel|raus','pick',('Such dir einen aus','Pick one','Elige uno','Escolhe um','Choisis-en un')),
('finger|gedanke|versteck|fangfeld|zaehltrick|wegtrick','trick',('Zaubertrick','Magic trick','Truco de magia','Truque de magia','Tour de magie')),('huepf|taucht|starr|leser|handy|lebt3|blase|balken|springer|springt|jacke|pingu|zaehl|blick|schatten|dieb|haus|goldfisch|goldjagd|bahn|spirale|runde|tank|streu','finde',('Findest du es?','Can you find it?','¿Lo encuentras?','Consegues encontrar?','Tu trouves ?'))]
DK=('denk',('Kommst du drauf?','Can you solve it?','¿Lo resuelves?','Consegues resolver?','Tu trouves ?'))
ZT={'lampen':.2,'klangjagd':.05,'schachjagd':.055,'mord':.03,'angebot':.03,'juenger':.03,'klein':.012,'socken':.24,'schneider':.31,'ampel':.44,'haken':.4,'streifen':.05,'tennis':.42,'tueren':.06,'seile':.03,'tabletten':.05,'gaenge':.55,'pfeil':.3,'gold':.137,'buero':.52,'schlaf':.37,'knast':.265,'ssp':.33,'nadel':.05,'schlange':.05,'rubik':.03,'huepf':.12,'zahn':.15,'raus':.05,'taucht':.21,'kinder':.2,'starr':.02,'wandelflagge':.03,'memoflagge':.03,'doppel':.56,'revier':.05,'memo_d':.64,'memo':.03,'flaggen':.03,'leser':.02,'handy':.02,'pruef4':.33,'zwei':.2,'lebt3':.09,'wandel':.22,'pick3w':.10,'spirale':.01,'schnitt':.30,'runde':.12,'reich':.44,'gipfel':.2}
EM=re.compile('[\U0001F000-\U0001FAFF\u2190-\u2BFF\uFE0F\u200d\u2600-\u27BF]')
def titel(s):
    s=re.sub('(?<=[\\w\\d%»”“])\\s*(?:'+EM.pattern+')+\\s*(?=[A-ZÀ-Ý¿¡])','. ',s);s=EM.sub('',s).strip(' –-:·');s=re.sub(r'\s+',' ',s)
    if len(s)>46:
        for z in(': ','! ','? ','. '):
            p=s.split(z)
            if len(p)>1 and 12<=len(p[0])<=44 and not re.search(r'\b(Nr|n|N|no|No)$',p[0]): s=p[0]+z.strip().replace(':','');break
    s=re.sub(r'(Nr\.|n\.º|n°|no\.) (?=\d)','\\1\u00a0',s);w=s.split(' ');b=None
    for i in range(1,len(w)):
        a,c=' '.join(w[:i]),' '.join(w[i:])
        if re.match(r'^[?!:»]',c) or a.endswith('«'): continue
        k=max(len(a),len(c))+(-7 if re.search(r'[:.!?…]$',a) else -2 if a.endswith(',') else 1.5)
        if b is None or k<b[0]: b=(k,a,c)
    return [b[1],b[2]] if b and len(s)>13 else [s,'']
def quelle(c,l):
    f=f'stm_{c}_{l}.mp4'
    return O+f if os.path.exists(O+f) else f'https://raw.githubusercontent.com/Diyarmas/content-maschine/{S.get(f,0)}/{f}'
CR={('raus',False):[66,505,948],('balken',True):[66,428,948],('pruef4',True):[90,575,900],('pruef4',False):[45,520,990],('finger',True):[80,560,920],('reich',True):[66,560,948],('gipfel',True):[66,560,948],('lebt3',True):[66,500,948]}
J=[]
for a in sys.argv[1:]:
    m=re.match(r'(\w+)(?:@([\d.]+))?(?::([\d,]+))?$',a);c=m[1];q=XV.get(c) or XR.get(c) or X.get(c) or json.load(open('cov_extra.json')).get(c)
    if not q: print('KEIN TEXT',c);continue
    k,p=next(((k,p) for r,k,p in R if re.match(r'(stm_)?('+r+')',c)),DK)
    for i,l in enumerate(L):
        u=quelle(c,l);b=f'{W}cov_{c}_{l}.jpg'
        inf=json.loads(sp.run(['ffprobe','-v','error','-show_entries','format=duration:format_tags=comment','-of','json',u],capture_output=True,text=True).stdout or '{}').get('format',{})
        if not inf: print('VIDEO FEHLT',c,l);continue
        d=float(inf['duration']);rd='rand1' in str(inf.get('tags'));t=float(m[2]) if m[2] else d*next((v for r,v in ZT.items() if c.startswith(r)),.22)
        sp.run(['ffmpeg','-nostdin','-v','error','-y','-ss',f'{t:.2f}','-i',u,'-frames:v','1','-q:v','2',b])
        J.append(dict(q=dict(t=titel(q[l][0]),k=k,r=p[i],b='/w/'+os.path.basename(b),c=[float(x) for x in m[3].split(',')] if m[3] else CR.get((c.split('_')[0],rd),[66,470,948] if rd else [20,400,1040]),s='viral'),o=f'/home/claude/cov/b/tb_{c}_{l}.jpg'))
json.dump(J,open('/home/claude/cov/l.json','w'));print(sp.run(['node','cover.mjs','/home/claude/cov/l.json'],cwd='/home/claude/content-maschine/produktion/hq3d',capture_output=True,text=True).stderr[-300:])
from PIL import Image
cs=[a.split('@')[0].split(':')[0] for a in sys.argv[1:]];B=Image.new('RGB',(5*216,len(cs)*288),'white')
for y,c in enumerate(cs):
    for x,l in enumerate(L):
        f=f'/home/claude/cov/b/tb_{c}_{l}.jpg'
        if os.path.exists(f): B.paste(Image.open(f).crop((0,240,1080,1680)).resize((214,285)),(x*216,y*288))
B.save('/home/claude/cov/bogen.jpg',quality=88);[os.remove(W+f'cov_{c}_{l}.jpg') for c in cs for l in L if os.path.exists(W+f'cov_{c}_{l}.jpg')]
