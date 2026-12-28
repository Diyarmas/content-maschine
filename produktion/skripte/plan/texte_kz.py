# Texte fuer gekuerzte Glaeser-/Zahnrad-Videos (27.12.): je Clip l:(Zusatzsatz)
Z=dict(
Zahnrad_Riemen=dict(de='Rad 2 und 3 hängen an einem Riemen.',en='Gears 2 and 3 are joined by a belt.',es='El 2 y el 3 van unidos por una correa.',pt='A 2 e a 3 estão ligadas por uma correia.',fr='Le 2 et le 3 sont reliés par une courroie.'),
Zahnrad_Riesenrad=dict(de='Sieben Zahnräder, und eins davon ist ein Riese.',en='Seven gears, and one of them is a giant.',es='Siete engranajes, y uno de ellos es gigante.',pt='Sete engrenagens, e uma delas é gigante.',fr='Sept engrenages, dont un géant.'),
Zahnrad_Sechs=dict(de='Sechs Zahnräder greifen ineinander.',en='Six gears, all locked together.',es='Seis engranajes encajados uno tras otro.',pt='Seis engrenagens encaixadas umas nas outras.',fr="Six engrenages imbriqués l'un dans l'autre."),
Zahnrad_Linkshaenger=dict(de='Achtung: Der Eimer hängt diesmal links.',en='Careful: this time the bucket hangs on the left.',es='Ojo: esta vez el cubo cuelga a la izquierda.',pt='Atenção: desta vez o balde está à esquerda.',fr='Attention : cette fois, le seau pend à gauche.'),
Zahnrad_Doppelriemen=dict(de='Hier sind gleich zwei Riemen im Spiel.',en='This time there are two belts.',es='Esta vez hay dos correas.',pt='Desta vez há duas correias.',fr='Cette fois, il y a deux courroies.'),
Zahnrad_Kreuzriemen=dict(de='Ein Riemen ist über Kreuz gespannt.',en='One belt is crossed.',es='Una correa va cruzada.',pt='Uma correia está cruzada.',fr='Une courroie est croisée.'),
Zahnrad_Zweikreuz=dict(de='Zwei Riemen sind über Kreuz gespannt.',en='Two belts are crossed.',es='Dos correas van cruzadas.',pt='Duas correias estão cruzadas.',fr='Deux courroies sont croisées.'))
G=dict(de=('Geht der Eimer hoch oder runter? ⚙️','Schreib deine Antwort VOR der Auflösung 👇','Hoch oder runter? ⬇️',['rätsel','zahnrad','logikrätsel','knobelzeit']),
en=('Does the bucket go up or down? ⚙️','Comment up or down BEFORE the answer 👇','Up or down? ⬇️',['riddle','brainteaser','puzzle','riddletime']),
es=('¿El cubo sube o baja? ⚙️','¡Escribe «sube» o «baja» ANTES de la solución! 👇','¿Sube o baja? ⬇️',['acertijos','engranajes','retomental','horadeacertijos']),
pt=('O balde sobe ou desce? ⚙️','Escreve sobe ou desce ANTES da resposta 👇','Sobe ou desce? ⬇️',['charada','desafio','enigma','horadacharada']),
fr=('Le seau monte ou descend ? ⚙️','Écris monte ou descend AVANT la solution 👇','Monte ou descend ? ⬇️',['énigme','engrenages','cassetête','lheuredesenigmes']))
U={'Zahnrad_Riemen':('2027-01-08',['3055673658844464842','2985219881381938224','1533230683141260533','7183884778636789531','-6552813576908027595'],['20:00','19:00','20:00','21:00','19:00']),
'Zahnrad_Riesenrad':('2027-01-17',['-151094468581438450','269165736481408344','4279161438640360097','7925748961266582554','7563726224118663766'],['20:00','19:00','20:00','21:00','19:00']),
'Zahnrad_Sechs':('2027-01-25',['6996385463795928435','-6994402162786154114','-6933595264763410304','7283177464415601196','-3739214771688815341'],['20:00','19:00','20:00','21:00','19:00']),
'Zahnrad_Linkshaenger':('2027-01-29',['-7772852049534106902','7617367112981761458','-92385431929536266','7029499166222667718','-2211281972008105491'],['20:00','19:00','20:00','21:00','19:00']),
'Zahnrad_Doppelriemen':('2027-02-02',['1511970896331030661','7055325198972568309','1490217666804335333','-2675144806917584709','-8364660270446589897'],['20:00','19:00','20:00','21:00','19:00']),
'Zahnrad_Kreuzriemen':('2027-03-05',['-1797042023988442442','1395411158780758715','5065207969431046365','-6634531488063535969','-5227221915364079036'],['12:00','07:00','12:00','13:00','12:00']),
'Zahnrad_Zweikreuz':('2027-03-14',['-6992040405010071424','6597822724921446348','-5690700402159367671','-6260671145753296102','7514709019954267950'],['12:00','07:00','12:00','13:00','12:00'])}
if __name__=='__main__':
    import json,sys;from post import LB
    L=json.load(open('ledger.json'));s=json.load(open('/home/claude/voice/shas.json'))
    for c in sys.argv[1:]:
        d,us,ts=U[c]
        for l,u,t in zip(('de','en','es','pt','fr'),us,ts):
            e=L[u];f=f'stm_kz_{c}_{l}.mp4';a,b,k,h=G[l];assert e['t']==f'{d}T{t}',(c,l,e['t']);i={"autoPublish":True,"draft":False,"firstCommentText":k,"media":[f"https://raw.githubusercontent.com/Diyarmas/content-maschine/{s[f]}/{f}"],"providers":[{"network":n} for n in("facebook","instagram","youtube","tiktok")],"publicationDate":{"dateTime":f'{d}T{t}:00',"timezone":"Europe/Berlin"},"text":f"{a} {Z[c][l]} {b}\n\n"+' '.join('#'+x for x in h),"facebookData":{"type":"REEL"},"instagramData":{"type":"REEL","showReelOnFeed":True,"isAiGenerated":True},"youtubeData":{"title":a,"type":"short","privacy":"public","tags":h,"madeForKids":False,"isAiGeneratedContent":True},"tiktokData":{"privacyOption":"PUBLIC_TO_EVERYONE","title":a,"isAigc":True}}
            print(c,l,'| id',e['id'],'| uuid',u,'| blog',LB[l],len(i['text']));print(json.dumps(i,ensure_ascii=False,separators=(',',':')))
