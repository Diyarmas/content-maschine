# Brandts Rätselshow Folge 3 – „Wer hat die Ente gestohlen? 9 Rätsel, 7 Verdächtige“ (Krimi-Bogen statt Runden-Liste)
# Faden: Jedes dritte Rätsel bringt eine Spur (Brille / kein Hut / Fliege). Nach Spur 2 bleibt scheinbar nur der Uhu, Spur 3 schließt auch ihn aus:
# Es war Herr Brandt selbst (Brille, kein Hut, Fliege), geschlafwandelt. Die Ente sitzt von Sekunde 1 an sichtbar oben auf dem Schrank hinter ihm.
T=dict(
h0="Meine Ente ist weg! Gestern Abend stand sie noch genau hier!",
h1="Neun Rätsel, sieben Verdächtige. Und jedes dritte Rätsel bringt uns eine Spur.",
h2="Zähl deine Punkte mit. Und wer vor mir weiß, wer es war, bekommt drei extra!",
v1="Schau dir die sieben gut an. Wer trägt einen Hut? Wer eine Brille? Und wer eine Fliege?",
r1="Rätsel eins, in der Küche. Etwas verändert sich hier, ganz langsam. Fünfzehn Sekunden!",
s1="Die Teekanne war es! Hättest du ihr das zugetraut?",
r2="Rätsel zwei. Drei Schalter, und im Keller eine alte Glühbirne. Du darfst nur ein einziges Mal nachsehen. Welcher Schalter ist der richtige?",
s2a="Den ersten schaltest du lange ein und wieder aus. Dann den zweiten ein. Und jetzt schnell runter!",
s2b="Brennt sie, war es der zweite. Ist sie aus, aber warm, der erste. Und kalt? Dann der dritte!",
r3="Rätsel drei. Fünf Schlüssel, ein Schloss. Welcher passt genau?",
s3="Schlüssel vier! Die Tür geht auf. Und was liegt da?",
c1="Ein Brillenputztuch! Der Dieb trägt also eine Brille. Damit sind vier von sieben raus!",
r4="Weiter in die Bibliothek! Rätsel vier, drei schnelle Fragen. Was wird nasser, je mehr es trocknet?",
s4a="Ein Handtuch! Was hat Städte, aber keine Häuser?",
s4b="Eine Landkarte! Und was gehört dir, aber andere benutzen es viel öfter?",
s4c="Dein Name! Zwei von drei reichen für den Punkt.",
r5="Rätsel fünf. Merk dir dieses Regal. Gleich geht das Licht aus, und jemand vertauscht zwei Dinge!",
q5="Welche zwei haben den Platz getauscht?",
s5="Der Globus und die Vase! Ich hätte geschworen, es war der Kaktus.",
r6="Rätsel sechs, für ganz Aufmerksame. Wie spät war es vorhin auf der Küchenuhr?",
s6="Zehn nach zehn! Hast du etwa nur auf die Teekanne geschaut?",
c2="Und hier, die Überwachungskamera! Ein Schatten, ganz ohne Hut. Dann bleibt ja nur noch einer!",
c3="Der Uhu! Brille, kein Hut. Der Fall ist gelöst! Oder etwa nicht?",
r7="Eine Spur fehlt noch. Ab auf den Dachboden! Rätsel sieben. Welches Seil führt zur Truhe?",
s7="Das grüne! Die anderen enden alle im Nichts.",
r8="Rätsel acht. Zwei Wächter, zwei Türen. Einer lügt immer, einer sagt immer die Wahrheit. Du hast nur eine Frage. Welche stellst du?",
s8a="Du fragst: Welche Tür würde der andere mir empfehlen?",
s8b="Beide zeigen dann auf die falsche Tür. Also nimmst du einfach die andere!",
r9="Rätsel neun, das letzte Schloss. Wie viele Würfel stecken in diesem Turm? Auch die, die du nicht siehst!",
s9="Sechzehn! Neun unten, fünf in der Mitte, zwei oben.",
c4="Die Truhe geht auf! Ein roter Faden. Der stammt von einer Fliege!",
c5="Moment mal. Der Uhu trägt doch gar keine Fliege. Dann war es keiner von den sieben!",
q10="Brille. Kein Hut. Und eine rote Fliege. Wer sieht denn hier so aus?",
x1="Oh. Ähm. Das bin ja ich!",
x2="Ich bin wohl wieder geschlafwandelt. Aber wo ist dann die Ente?",
x3="Da oben, auf dem Schrank hinter mir! Und zwar seit der ersten Sekunde. Hast du sie gesehen?",
e0="Zähl zusammen! Neun Rätsel, und drei Extrapunkte, wenn du mich erwischt hast.",
e1="Bis vier bist du ein Lehrling. Ab fünf ein Ermittler. Und ab zehn übernimmst du meinen Fall.",
e2="Und jetzt ehrlich: Ab wann hattest du mich im Verdacht? Schreib es mir!")
V=dict(kater=(1,1,1),robo=(1,1,0),uhu=(0,1,0),dino=(0,0,0),schnecke=(1,0,0),monster=(0,0,1),kaktus=(1,0,1)) # Hut, Brille, Fliege
BRANDT=(0,1,1)
if __name__=='__main__':
    print(len(T),'Sätze',sum(map(len,T.values())),'Zeichen, längster',max(map(len,T.values())))
    a=[k for k,v in V.items() if v[1]];b=[k for k in a if not V[k][0]];c=[k for k in b if V[k][2]]
    print('nach Brille',a,'raus',7-len(a),'| nach kein Hut',b,'| nach Fliege',c);assert len(a)==3 and b==['uhu'] and not c and BRANDT not in V.values()
    print('Würfel',9+5+2)
