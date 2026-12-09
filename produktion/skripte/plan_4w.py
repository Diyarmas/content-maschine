import json
B={'de':('7925556','knobelzeit/Knobelzeit'),'en':('8100147','riddletime/RiddleTime'),'es':('8382915','horadeacertijos/HoraDeAcertijos'),'pt':('8441257','horadacharada/HoraDaCharada'),'fr':('8586907','heuredesenigmes/HeureDesEnigmes')}
SLOT={'de':{'am':'07:30','mid':'14:00','pm':'20:00'},'en':{'am':'07:00','mid':'13:00','pm':'19:00'},'es':{'am':'08:00','mid':'14:00','pm':'20:00'},'pt':{'am':'08:00','mid':'13:00','pm':'21:00'},'fr':{'am':'08:00','pm':'19:00'}}
HT={'de':'#rätsel #logikrätsel #denksport #knobelzeit','en':'#riddle #brainteaser #puzzle #riddletime','es':'#acertijos #acertijo #retomental #horadeacertijos','pt':'#charada #desafio #enigma #horadacharada','fr':'#énigme #devinette #cassetête #heuredesenigmes'}
TAGS={'de':['rätsel','logikrätsel','denksport'],'en':['riddle','brainteaser','puzzle'],'es':['acertijos','acertijo','retomental'],'pt':['charada','desafio','enigma'],'fr':['énigme','devinette','cassetête']}
# file suffix, title, caption, first comment
F={
'k_eins':('Kinder5Sek_EinsGleichFuenf',{'de':('Wenn 1 = 5, was ist dann 5? 🤔','Kinder schaffen das in 5 Sekunden – Erwachsene rechnen ewig. Schreib deine Antwort VOR der Lösung 👇','Deine Antwort ⬇️ Ehrlich: in 5 Sekunden? ⏱️'),
 'en':('If 1 = 5, what is 5? 🤔','Kids solve this in 5 seconds – adults keep calculating. Comment your answer BEFORE the reveal 👇','Your answer ⬇️ Be honest: in 5 seconds? ⏱️'),
 'es':('Si 1 = 5, ¿cuánto es 5? 🤔','Los niños lo resuelven en 5 segundos, los adultos siguen calculando. ¡Escribe tu respuesta ANTES de la solución! 👇','Tu respuesta ⬇️ Sé sincero: ¿en 5 segundos? ⏱️'),
 'pt':('Se 1 = 5, quanto é 5? 🤔','As crianças resolvem em 5 segundos, os adultos continuam a calcular. Escreve a tua resposta ANTES da solução 👇','A tua resposta ⬇️ Sê sincero: em 5 segundos? ⏱️'),
 'fr':('Si 1 = 5, combien fait 5 ? 🤔','Les enfants trouvent en 5 secondes, les adultes calculent encore. Écris ta réponse AVANT la solution 👇','Ta réponse ⬇️ Sois honnête : en 5 secondes ? ⏱️')}),
'k_zahlwort':('Kinder5Sek_Buchstaben',{'de':('Welcher Buchstabe kommt als Nächstes? 🔤','E Z D V F S S … ? Kinder sehen es sofort. Schreib den Buchstaben in die Kommentare 👇','Dein Buchstabe ⬇️'),
 'en':('Which letter comes next? 🔤','O T T F F S S … ? Kids see it instantly. Comment the letter 👇','Your letter ⬇️'),
 'es':('¿Qué letra va después? 🔤','U D T C C S S … ? Los niños lo ven al instante. ¡Escribe la letra en los comentarios! 👇','Tu letra ⬇️'),
 'pt':('Que letra vem a seguir? 🔤','U D T Q C S S … ? As crianças veem logo. Escreve a letra nos comentários 👇','A tua letra ⬇️'),
 'fr':('Quelle lettre vient ensuite ? 🔤','U D T Q C S S … ? Les enfants voient tout de suite. Écris la lettre en commentaire 👇','Ta lettre ⬇️')}),
'k_monate':('Kinder5Sek_28Tage',{'de':('Wie viele Monate haben 28 Tage? 📅','Fast alle Erwachsenen antworten zu schnell. Du hast 5 Sekunden – schreib deine Zahl 👇','Deine Zahl ⬇️ Und: zu schnell geantwortet? 😏'),
 'en':('How many months have 28 days? 📅','Almost every adult answers too fast. You have 5 seconds – comment your number 👇','Your number ⬇️ Answered too fast? 😏'),
 'es':('¿Cuántos meses tienen 28 días? 📅','Casi todos los adultos responden demasiado rápido. Tienes 5 segundos: ¡escribe tu número! 👇','Tu número ⬇️ ¿Respondiste muy rápido? 😏'),
 'pt':('Quantos meses têm 28 dias? 📅','Quase todos os adultos respondem rápido demais. Tens 5 segundos – escreve o teu número 👇','O teu número ⬇️ Respondeste rápido demais? 😏'),
 'fr':('Combien de mois ont 28 jours ? 📅','Presque tous les adultes répondent trop vite. Tu as 5 secondes – écris ton nombre 👇','Ton nombre ⬇️ Répondu trop vite ? 😏')}),
'k_quadrate':('Kinder5Sek_Quadrate',{'de':('Wie viele Quadrate siehst du? 🟦','Die meisten sagen 9 – stimmt das? Schreib deine Zahl VOR der Lösung 👇','Deine Zahl ⬇️'),
 'en':('How many squares do you see? 🟦','Most people say 9 – are they right? Comment your number BEFORE the reveal 👇','Your number ⬇️'),
 'es':('¿Cuántos cuadrados ves? 🟦','Casi todos dicen 9… ¿tienen razón? ¡Escribe tu número ANTES de la solución! 👇','Tu número ⬇️'),
 'pt':('Quantos quadrados vês? 🟦','Quase todos dizem 9 – será? Escreve o teu número ANTES da solução 👇','O teu número ⬇️'),
 'fr':('Combien de carrés vois-tu ? 🟦','La plupart disent 9 – vraiment ? Écris ton nombre AVANT la solution 👇','Ton nombre ⬇️')}),
}
SBT={'de':('Split Brain Level {n} 🧠','Schaffst du beide Kugeln – oben UND unten gleichzeitig? Schreib deine Nummern 👇\n\nTippe doppelt, wenn du beide hattest 🧠','Oben ? · Unten ? ⬇️'),
 'en':('Split Brain Level {n} 🧠','Can you track both balls – top AND bottom at once? Comment your numbers 👇\n\nDouble tap if you got both 🧠','Top ? · Bottom ? ⬇️'),
 'es':('Split Brain Nivel {n} 🧠','¿Puedes seguir las dos bolas, arriba Y abajo a la vez? ¡Escribe tus números! 👇\n\nToca dos veces si acertaste las dos 🧠','Arriba ? · Abajo ? ⬇️'),
 'pt':('Split Brain Nível {n} 🧠','Consegues seguir as duas bolas, em cima E em baixo ao mesmo tempo? Escreve os teus números 👇\n\nToca duas vezes se acertaste as duas 🧠','Cima ? · Baixo ? ⬇️'),
 'fr':('Split Brain Niveau {n} 🧠','Tu suis les deux balles, en haut ET en bas en même temps ? Écris tes numéros 👇\n\nTape deux fois si tu as les deux 🧠','Haut ? · Bas ? ⬇️')}
for v,n in [('cup',2),('chest',3),('gift',4),('bucket',5)]:
    F['sb_'+v]=('SplitBrain_'+v.capitalize(),{l:(a.format(n=n),b,c) for l,(a,b,c) in SBT.items()})
GT={'de':('Welches Glas ist zuerst voll? 💧','{h} Schreib deine Zahl in die Kommentare 👇\n\nDrück auf Speichern, wenn du es hattest 💾','Deine Zahl ⬇️'),
 'en':('Which glass fills first? 💧','{h} Comment your number 👇\n\nHit save if you got it 💾','Your number ⬇️'),
 'es':('¿Qué vaso se llena primero? 💧','{h} ¡Escribe tu número en los comentarios! 👇\n\nGuárdalo si lo acertaste 💾','Tu número ⬇️'),
 'pt':('Qual copo enche primeiro? 💧','{h} Escreve o teu número nos comentários 👇\n\nGuarda se acertaste 💾','O teu número ⬇️'),
 'fr':('Quel verre se remplit en premier ? 💧','{h} Écris ton numéro en commentaire 👇\n\nEnregistre si tu as trouvé 💾','Ton numéro ⬇️')}
GH={'block':{'de':'Achtung: Zwei Rohre sind verstopft.','en':'Careful: two pipes are blocked.','es':'Cuidado: dos tubos están tapados.','pt':'Atenção: dois canos estão entupidos.','fr':'Attention : deux tuyaux sont bouchés.'},
 'up':{'de':'Schau dir die Rohre ganz genau an.','en':'Look at the pipes very closely.','es':'Mira los tubos con mucha atención.','pt':'Olha bem para os canos.','fr':'Regarde bien les tuyaux.'},
 'u':{'de':'Achtung: Zwei Gläser sind unten verbunden.','en':'Careful: two glasses are connected at the bottom.','es':'Cuidado: dos vasos están unidos por abajo.','pt':'Atenção: dois copos estão ligados por baixo.','fr':'Attention : deux verres sont reliés par le bas.'},
 'combo':{'de':'Level schwer: Hier stecken drei Fallen drin.','en':'Hard level: there are three traps in here.','es':'Nivel difícil: aquí hay tres trampas.','pt':'Nível difícil: aqui há três armadilhas.','fr':'Niveau difficile : il y a trois pièges.'}}
for v,nm in [('block','Verstopft'),('up','RohrNachOben'),('u','Verbunden'),('combo','DreiFallen')]:
    F['g_'+v]=('Glaeser_'+nm,{l:(a,b.format(h=GH[v][l]),c) for l,(a,b,c) in GT.items()})
WT={'de':('Findest du die Veränderung? 👀','Auf diesem Bild verändert sich etwas – ganz langsam. Findest du es in 15 Sekunden? Schreib es, sobald du es siehst 👇\n\nSchick es einem Freund 👀','Was hat sich verändert? ⬇️'),
 'en':('Can you spot the change? 👀','Something in this picture is changing – really slowly. Can you spot it in 15 seconds? Comment the second you see it 👇\n\nSend it to a friend 👀','What changed? ⬇️'),
 'es':('¿Ves el cambio? 👀','Algo en esta imagen está cambiando, muy despacio. ¿Lo encuentras en 15 segundos? ¡Coméntalo en cuanto lo veas! 👇\n\nMándaselo a un amigo 👀','¿Qué cambió? ⬇️'),
 'pt':('Consegues ver a mudança? 👀','Algo nesta imagem está a mudar, muito devagar. Encontras em 15 segundos? Comenta assim que vires 👇\n\nEnvia a um amigo 👀','O que mudou? ⬇️'),
 'fr':('Tu vois le changement ? 👀','Quelque chose change sur cette image, très lentement. Tu le trouves en 15 secondes ? Commente dès que tu le vois 👇\n\nEnvoie ça à un ami 👀',"Qu'est-ce qui a changé ? ⬇️")}
for v,nm in [('lampe','Lampe'),('tuer','Haustuer'),('tasse','Tasse'),('handtuch','Handtuch')]:
    F['w_'+v]=('Veraenderungsblindheit_'+nm,WT)
ZT={'de':('Geht der Eimer hoch oder runter? ⚙️','{h} Schreib hoch oder runter in die Kommentare 👇\n\nDrück auf Speichern, wenn du es hattest 💾','Hoch oder runter? ⬇️'),
 'en':('Does the bucket go up or down? ⚙️','{h} Comment up or down 👇\n\nHit save if you got it 💾','Up or down? ⬇️'),
 'es':('¿El cubo sube o baja? ⚙️','{h} ¡Escribe sube o baja en los comentarios! 👇\n\nGuárdalo si lo acertaste 💾','¿Sube o baja? ⬇️'),
 'pt':('O balde sobe ou desce? ⚙️','{h} Escreve sobe ou desce nos comentários 👇\n\nGuarda se acertaste 💾','Sobe ou desce? ⬇️'),
 'fr':('Le seau monte ou descend ? ⚙️','{h} Écris monte ou descend en commentaire 👇\n\nEnregistre si tu as trouvé 💾','Monte ou descend ? ⬇️')}
ZH={'kette':{'de':'Fünf Zahnräder, Rad 1 dreht im Uhrzeigersinn.','en':'Five gears, gear 1 turns clockwise.','es':'Cinco engranajes, el 1 gira en sentido horario.','pt':'Cinco engrenagens, a 1 gira no sentido horário.','fr':"Cinq engrenages, le 1 tourne dans le sens horaire."},
 'riemen':{'de':'Rad 2 und 3 hängen an einem Riemen.','en':'Gears 2 and 3 are joined by a belt.','es':'El 2 y el 3 van con una correa.','pt':'A 2 e a 3 estão ligadas por uma correia.','fr':'Le 2 et le 3 sont reliés par une courroie.'}}
for v,nm in [('kette','Kette'),('riemen','Riemen')]:
    F['z_'+v]=('Zahnrad_'+nm,{l:(a,b.format(h=ZH[v][l]),c) for l,(a,b,c) in ZT.items()})
# Wochenplan: (Datum, Slot, Item); FR eigene Termine
P=[('2026-12-14','am','k_eins'),('2026-12-15','am','sb_cup'),('2026-12-16','pm','g_block'),('2026-12-18','pm','w_lampe'),
   ('2026-12-21','am','sb_gift'),('2026-12-22','pm','z_kette'),('2026-12-23','am','k_zahlwort'),('2026-12-24','pm','w_tuer'),('2026-12-26','pm','g_up'),
   ('2026-12-28','am','sb_chest'),('2026-12-30','pm','g_u'),('2026-12-31','am','k_monate'),('2027-01-02','pm','w_tasse'),
   ('2027-01-04','am','k_quadrate'),('2027-01-05','am','sb_bucket'),('2027-01-06','pm','g_combo'),('2027-01-08','pm','z_riemen'),('2027-01-09','pm','w_handtuch')]
FRD={'k_eins':('2026-12-17','am'),'sb_cup':('2026-12-19','am'),'g_block':('2026-12-16','pm')}
def posts():
    out=[]
    for d,sl,it in P:
        for l in B:
            dd,ss=(d,sl)
            if l=='fr':
                dd,ss=FRD.get(it,(d,'am' if sl=='am' else 'pm'))
            fn,T=F[it];title,cap,fc=T[l]
            out.append(dict(item=it,lang=l,blog=B[l][0],date=dd,time=SLOT[l][ss],file=f'{B[l][1]}_{fn}.mp4',title=title,text=(f'{cap}' if it.startswith('sb_') else f'{title} {cap}')+f'\n\n{HT[l]}',fc=fc,tags=TAGS[l]))
    return out
if __name__=='__main__':
    ps=posts();json.dump(ps,open('/home/claude/plan/posts.json','w'),ensure_ascii=False,indent=0)
    md=['# 4-Wochen-Plan Wochenformate (KW51–KW1)','','Erstellt 09.12.2026. Dateien im Repo, Captions in produktion/plan_4w.json. Tagesrunde: Einträge der nächsten 3 Tage einplanen (Upload-Check cmp!), dann hier abhaken.','','| Datum | Slot | Format | Datei-Suffix |','|---|---|---|---|']
    for d,sl,it in P: md.append(f'| {d} | {sl} | {it} | {F[it][0]} |')
    md+=['','FR abweichend: '+', '.join(f'{k} → {v[0]} {v[1]}' for k,v in FRD.items())+'; sonst gleicher Tag (am→08:00, pm→19:00).','','Lösungen: k_eins=1 · k_zahlwort=A/E/O/O/H · k_monate=12 · k_quadrate=14 · g_block=5 · g_up=6 · g_u=3 · g_combo=4 · z_kette=runter · z_riemen=hoch · Sofa: lampe rot→blau, tuer blau→grün, tasse orange→lila, handtuch pink→türkis · Split Brain: siehe sb_solutions unten.']
    open('/home/claude/plan/PLAN.md','w').write('\n'.join(md)+'\n');print(len(ps))
