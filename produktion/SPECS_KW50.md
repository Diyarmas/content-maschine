# Bau-Specs KW50 (aus Nachtschicht 04.12., nach PLAYBOOK_MILLION.md)

Alle Videos: HQ-Look, Frage in Sekunde 0, Trigger (provokant), Untertitel-Test, Loop-Ende (letztes Bild = erstes Bild), Auflösung im Video. Sprachen: DE/EN/ES/PT(-BR).

## A) Serie „Blitz-Trickfrage“ (12–20 s) – neue Serie, täglich möglich
Aufbau: 0,0 s Frage groß + Stimme · 3 s „Du hast 3 Sekunden“ + Countdown · 6–7 s „Bist du schlau? Tippe doppelt!“-Trigger · 9 s Antwort mit Pop + Soundeffekt · 11 s 1 Satz Erklärung · 13–15 s Speichern-Trigger, Schnitt zurück auf Frage (Loop).
Optik: Brandt stellt die Frage einem Kind/Opa; Reaktion (Stirnrunzeln → Aha). 1 Szene, 3–4 Bildwechsel (Zoom, Reaktion, Antwortkarte).
| # | DE | Antwort | Logikcheck |
|---|---|---|---|
| T2 | Ein Mann läuft ohne Schirm und ohne Hut durch den Regen. Kein einziges Haar wird nass. Wie geht das? | Er hat eine Glatze (Brandt selbst! Gag) | eindeutig ✔ |
| T3 | Wenn du mich hast, willst du mich teilen. Wenn du mich teilst, hast du mich nicht mehr. Was bin ich? | Ein Geheimnis | eindeutig ✔ |
| T4 | Was wird nasser, je mehr es trocknet? | Handtuch | eindeutig ✔ |
| T5 | Marias Vater hat 5 Töchter: Lala, Lele, Lili, Lolo … wie heißt die fünfte? | Maria | eindeutig, Falle „Lulu“ ✔ |
| T6 | Welches Wort wird im Wörterbuch immer falsch geschrieben? | „falsch“ | EN „incorrectly“, ES „mal“, PT „errado“ ✔ |
Dublettencheck 04.12.: Monate (023), Schafe (Quiz01), Geburtstag (027) waren schon online → ersetzt. EN/ES/PT: alle fünf funktionieren 1:1 (Namen anpassen: EN Mary, ES María, PT Maria).
Kommentar-Aufgabe: „Schreib nur deine Antwort, bevor sie kommt 👇“. Angehefteter Kommentar: „Die Schlauen hier ⬇️“ / „Smart ones here ⬇️“ / „Aquí los inteligentes ⬇️“ / „Só os gênios aqui ⬇️“.

## B) Paradox „Das Seil um die Erde“ (40–50 s) – ersetzt „Fehlender Euro“ (017 schon online)
Story: Ein Seil liegt straff um den Äquator (40.000 km). Brandt verlängert es um nur 1 Meter und hebt es überall gleichmäßig an. Frage: Passt eine Katze darunter durch? A) Nein, nicht mal ein Blatt Papier B) Ja.
Lösung (im Video): Ja – der Abstand ist überall ca. 16 cm. Umfang = 2·π·r → 1 m mehr Umfang = 1/(2π) ≈ 0,16 m mehr Radius, egal wie groß die Kugel ist (gilt auch für einen Tennisball).
Logikcheck: Rechnung stimmt (1/6,283 = 0,159 m) ✔. Kein Additionsrätsel, sondern Intuitions-Paradox → Streit garantiert („unmöglich!“).
Optik: Erde von der Seite, Seil als gelbe Linie, Zoom auf Katze unter dem Seil, Tennisball-Vergleich. Kommentar-Aufgabe: „A oder B?“.

## C) „Wer lügt? 20 Sekunden“ (neue Kurzserie)
Fall 1: Plätzchendose leer (Vase war schon Thema), Mama kommt heim. Tim: „Ich hab draußen einen Schneemann gebaut.“ Lea: „Ich hab in meinem Zimmer gelesen – das Licht war die ganze Zeit aus.“ Ben: „Ich hab am Küchentisch Hausaufgaben gemacht.“ → Lea lügt (im Dunkeln liest man nicht).
Logikcheck: Nur Leas Aussage ist in sich unmöglich; Tim/Ben plausibel ✔. Hinweis „Licht aus“ muss gut hörbar + als Text sichtbar sein.
Kommentar-Aufgabe: „Schreib den Namen 👇“.

## D) „Wahrnehmungs-Test – 4 Level“ (40–55 s, sprachunabhängig)
L1 Müller-Lyer: Welche Linie ist länger? → gleich lang (Lineal blendet ein).
L2 Ebbinghaus: Welcher orange Kreis ist größer? → gleich groß.
L3 Schattenfeld: Sind Feld A und B gleich hell? → ja (Verbindungsbalken zeigt es).
L4 Café-Wand-Täuschung: Sind die Linien schief? → alle parallel (Lineal-Overlay). (Zählen-Rätsel gestrichen: Quadrate 037 war schon online.)
Level-Zähler oben („Level 2/4“), Countdown je 3 s, Kommentar: „Wie viele Level hast du geschafft? 0–4“.

## E) 5 Prüfungen #2 (Montag) – Specs in BACKLOG_KW50.md (B)
Zusätzlich: Level-Zähler, Doppeltipp-Prüfung als Level 3 (wie Original), Untertitel, Loop.
Bauplan muss neu geschrieben werden (Pruef.tsx verloren) → anhand der 4 Original-MP4 nachbauen und SOFORT committen.

## Reihenfolge (Vorschlag)
Mo: 5 Prüfungen #2 (alle 4) + Blitz T2 · Di: Wer lügt 20 s + Blitz T3 · Mi: Seil um die Erde + Blitz T4 · Do: 5 Prüfungen #3 + Blitz T5 · Fr: Wahrnehmungs-Test + Blitz T6.

## F) „Das kann nicht sein!“-Paradoxe für DE (aus DE-Markt-Analyse 04.12. 22:00) – je 50–70 s, Brandt erklärt mit Animation
1. **Papier bis zum Mond:** Wie oft musst du ein Blatt (0,1 mm) falten, damit es bis zum Mond reicht? A) 1 Million B) 42. Lösung 42: 0,1 mm · 2^42 ≈ 440.000 km > 384.400 km ✔ (Hinweis im Video: rein theoretisch, praktisch geht's nur ~7×).
2. **Seil um die Erde** (siehe B).
3. **0,999… = 1?** Ja: 1/3 = 0,333…, mal 3 → 0,999… = 1 ✔ – Streit-Garantie in den Kommentaren.
4. **Kürzester Flug Frankfurt → Los Angeles führt über Grönland** – auf der Karte gekrümmt, auf dem Globus gerade (Großkreis) ✔.
5. **Figuren-Fangfrage:** Brandt fragt Opa „Wie viele Tiere passen in eine leere Kiste? – Eins, danach ist sie nicht mehr leer.“ Opa fällt rein (Reaktion), Zuschauer soll es besser wissen. Vorher gegen Dublettenliste prüfen.
Nur DE/EN zuerst (KZ/RT), ES/PT bleiben bei 5 Prüfungen.

## G) Neue Formate aus Kommentar-Analyse (04.12. 22:45)
1. **PT „5 charadas – quantas você acerta?“** (Wortwitz-Scherzfragen, 45–60 s, Countdown je 3 s, Antwort + Lacher). Nur bekannte Volks-Charadas, jede vor Bau auf pt-BR-Verständlichkeit prüfen. Beispiele: O que é, o que é: cai em pé e corre deitado? (a chuva) · Qual é o rei dos queijos? (o requeijão) · O que o tomate foi fazer no banco? (tirar extrato) · Qual é o doce preferido do átomo? (pé de molécula) · Por que a múmia chega atrasada? (porque se enrola).
2. **DE „5 Scherzfragen – wie viele schaffst du?“** (Klopfsalat-Typ, kein Logikrätsel) – Gegenstück für KZ.
3. **DE „Finger runter, wenn …“** (10 Finger, Persönlichkeit/Kindheit, Ergebnis in Kommentare „x/10“).
4. **Seh-Test 2 mit schwarzem Finale** (ehrliche Auflösung „da war nichts 😂“).
