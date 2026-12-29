# Brandts Rätselshow Folge 2 – ENTWURF, noch nicht vertont (erst Zuschauerkurve von Folge 1 ansehen: Mo/Di 28./29.12.)
# Laufender Gag: Auf dem Pult steht nach Runde 1,2,4,5,7,9 je eine Ente mehr (1 → 7). Runde 11 fragt danach.
T=dict(
h0="Zwölf neue Runden! Und heute werde ich richtig gemein.",
h1="Wieder gilt: Zähl deine Punkte mit. Vierzehn sind möglich!",
h2="Und ja, ich habe wieder etwas versteckt. Augen auf!",
r1="Runde eins. Acht Gäste stehen vor dir. Schau sie dir gut an, denn gleich geht das Licht aus!",
q1="Wer fehlt?",
s1="Die Schnecke ist weg! Dabei ist sie sonst die Langsamste.",
r2="Runde zwei. Einundzwanzig Figuren, aber nur eine ist doppelt da. Welche?",
s2="Der grüne Roboter! Hier, und hier.",
r3="Runde drei. Eines dieser Häuser verändert sich, ganz langsam. Fünfzehn Sekunden!",
s3="Dieses Dach war es! Und du hast die ganze Zeit hingesehen.",
r4="Runde vier, die Fangfrage. Wie viele Monate haben achtundzwanzig Tage?",
s4="Alle zwölf! Die meisten haben nur noch ein paar Tage dazu.",
r5="Runde fünf. Merk dir die drei leuchtenden Kugeln. Gleich sehen alle gleich aus!",
q5="Welche drei waren es?",
s5="Alle drei gefunden? Dann schaust du besser als mein Kameramann.",
z6="Fünf Runden, fünf Punkte. Hast du sie noch alle?",
r6="Runde sechs. Einer der drei hat meinen Keks gegessen. Aber nur einer sagt die Wahrheit!",
s6a="Es war der Gelbe!",
s6b="Nur dann stimmt genau ein Satz, nämlich der vom Blauen.",
r7="Runde sieben. Welcher Schatten gehört zu dieser Katze?",
s7="Schatten drei! Achte auf den Hut.",
r8="Runde acht. Fünf Kugeln, ein Rennen. Leg dich fest, bevor es losgeht!",
s8="Und der Sieger steht fest! Hattest du ihn?",
r9="Runde neun. Links zählst du die roten Kugeln. Und rechts verfolgst du den Becher. Gleichzeitig!",
q9="Wie viele rote? Und welcher Becher?",
s9="Beides richtig? Ich hätte schon nach drei Sekunden aufgegeben.",
r10="Runde zehn. Alles dreht sich, und zwei Hüte verändern sich dabei. Findest du beide?",
s10="Der hier außen! Und der hier innen.",
r11="Runde elf. Augen zu! Wie viele Enten stehen gerade auf meinem Pult?",
s11="Sieben! Zwischen den Runden kam heimlich immer wieder eine dazu. Wann hast du es gemerkt?",
r12="Das Finale! Sechs Freunde leuchten nacheinander auf. Merk dir die Reihenfolge, dann kommen drei Fragen!",
q12a="Erste Frage: Wer hat als Erster geleuchtet?",
q12b="Zweite Frage: Wer kam direkt nach dem Uhu?",
q12c="Und die dritte: Wer hat zweimal geleuchtet?",
s12="Drei von drei? Das war stark!",
e0="Zähl zusammen! Vierzehn Punkte waren möglich.",
e1="Bis vier bist du ein Aufwärmer. Ab fünf ein Knobler. Ab neun ein Meisterknobler.",
e2="Und bei dreizehn oder vierzehn? Dann räume ich freiwillig mein Pult.",
e3="Schreib mir deine Punktzahl. Und in welcher Runde hattest du die Enten bemerkt?")
if __name__=='__main__':
    print(len(T),'Sätze',sum(map(len,T.values())),'Zeichen')
    # Runde 6: genau einer sagt die Wahrheit. Rot: "Blau war es." Blau: "Ich war es nicht." Gelb: "Ich war es nicht."
    for d in('rot','blau','gelb'):
        w=[d=='blau',d!='blau',d!='gelb'];print(d,w,'<- Lösung' if sum(w)==1 else '')
    # Enten: eine zu Beginn, je eine mehr nach Runde 1,2,4,5,7,9 -> 7 vor Runde 11
    print('Enten vor Runde 11:',1+len([1,2,4,5,7,9]))
