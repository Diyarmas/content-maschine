## **FESTE REGEL „Was verändert sich“ (Diyar 22.12., wiederholtes Feedback – hat es schon früher gesagt)**
**Problem: Man sieht nach 1–2 s, was sich ändert (Tasse 20.12. wurde „plötzlich extrem lila“) → Leute checken es sofort und wischen weg.**
**Ab jetzt gilt für JEDES Veränderungs-Video:**
- **Zielobjekt klein (≤ 3–5 % der Bildfläche) und/oder Farbwechsel mit wenig Kontrast: nur benachbarte Farbtöne (z. B. Pink→Lachs, Orange→Rot, Grün→Türkis, Gold→Orange), keine Sättigungssprünge, NIE zu knallig Lila/Blau.**
- **Änderung LINEAR und langsam, Start erst ab ca. 2 s, Ende kurz vor Ende des Countdowns = mindestens 15 s, Ziel ~20 s (Diyar: „das, was jetzt von Sekunde 1 bis 5 passiert, auf 15 Sekunden strecken“). Kein Ease, kein Sprung.**
- **Gesamt-ΔE (CIE76) des Objekts Anfang→Ende ca. 45–60, damit die Auflösung noch „Aha“ ist, aber nicht vorher auffällt.**
- **KALIBRIERUNG (Diyar 22.12. 23:13: „Aquarium ein Ticken zu schwer“): Aquarium (winziger Seestern am Boden, pink→orange, zwischen bewegten Fischen) = ZU SCHWER. Weihnachtsmarkt 24.12. (Tasse Platz 3 mitten in der Reihe, orange→rot, Endfarbe = Nachbartasse) = Richtwert. Zielobjekt also klein, aber im mittleren Bildbereich, ruhig (keine bewegten Objekte drüber) und ca. 1–3 % der Fläche statt winzig am Rand; Endzustand muss beim Vergleich Anfang/Ende klar erkennbar sein. Langsamkeit (≥15 s linear, ΔE 2→8 s < 12) bleibt.**
- **Prüfkriterium vor dem Einplanen: Stills bei 3 s, 8 s und Ende ansehen – zwischen 3 s und 8 s darf man mit bloßem Auge kaum etwas sehen. ΔE des Zielobjekts zwischen Sekunde 2 und Sekunde 8 messen: muss < 12 sein (alt Tasse/Lampe: Gesamt-ΔE ~100–120 in 15 s).**
- **Stimme: objekt-neutral aus stimmen_bib (Hook, „…hat sich die ganze Zeit verändert… ganz langsam“, „Die Lösung:“); Farben/Objekt nur als Einblendung. So sind Objekt und Farbton frei wählbar. Baukasten: skripte/wandel_v2/neutral_voice.py + remotion/src/WandelN.tsx.**
- **Optik abwechseln („die sehen alle gleich aus“): nicht immer Zimmer mit Navy-Konturen; z. B. Aquarium frontal mit Lichtstrahlen (Aquarium.tsx).**


## Metricool-Pull 23.11. (selbst gezogen, 1.–23.11.)
- DE TikTok: ab 17.11. nur noch ca. 100–500 Views (vorher 800–1.000), Einschränkung wahrscheinlich. DE Instagram stark (Papagei 4.962, Brücke 4.617, Monster 4.258, Ei 3.998). DE YouTube zweigeteilt: viele 800–1.600, einige nur 7–50 (oft Slots 15:00/18:00/19:00).
- EN TikTok: 14.–15.11. nur 4–11 Views, ab 18.11. meist 700–1.900, also gesund. EN Instagram: Kopfrechnen "left times right" 2.336 / 2.830 stark (DE dasselbe Video nur 142/144). EN YouTube stabil ca. 850–1.700, Ausreißer nach unten 66 und 364.
- Folge: Rätselart-Wirkung unterscheidet sich je Sprache/Plattform, nicht pauschal "Rechenrätsel schlecht". Nach Sprache auswerten.

## Metricool-Pull 23.11. 09:30 (Totals Views Nov 1-23)
- Gesamt 240.3K: DE 160.2K (TikTok 36.4K, YouTube 36.4K, Instagram 87.3K), EN 80.2K (TikTok 21.8K, YouTube 19.7K, Instagram 38.7K). Nach Kanal: TikTok 58.2K, YouTube 56.1K, Instagram 126.0K.
- TikTok DE: seit 20.11. fast nur 200-300 Views pro Video (vorher 800-1000). Hotel-Video 23.11. 07:30: Hinweis "nicht für Für-dich berechtigt" (Screenshot Diyar). TikTok EN: ab 22.11. ebenfalls ~230 Views (vorher 1500-2800) -> beide Accounts betroffen.
- Ursache-Verdacht: KI-Kennzeichnung fehlte (isAigc/isAiGenerated/isAiGeneratedContent standen bei allen Posts auf false, Standardwert). Seit 23.11. 09:00 alle geplanten Posts auf true, Pflicht in ROLLEN.md. Widerspruch muss Diyar in der App einlegen.
- Instagram DE stark: Rätsel 21.11. 1.4K-2.0K, 20.11. bis 2.2K; IG EN: 22.11. Hüte 2.8K, 88 Uhren 2.6K. Instagram ist aktuell der Haupttreiber (52% der Views).
- Link-mal-rechts-Videos: DE IG ~145, EN IG 2.4K-2.8K -> sprachabhängig. DE YT 20.11. 19:05 nur 11 Views.

## 30.11. IG-Reels-Auswertung (Metricool Nov 1–29)
- Kommentar-Treiber: Wer-lügt mit „1, 2 oder 3“ (Mias Handy 25 K, Papagei, Hotel-RT 18 K) und Entweder-oder (Zahnrad).
- Höchste Durchschau-Rate (ViewRate) bei Story mit Einsatz/Wette im Hook: RT Mönch 79,6 %, Goldkette 78,7 %, Hüte 76,9 %, Schornstein 76,6 %; KZ Goldkette 75,4 %, 30 Grad 73,9 %.
- Schwach auf IG: reine Querdenk-„Was ist passiert?“-Rätsel (Auto/Hotel, Goldfische, Ballon, Fliege): oft nur 140–300 Views, Ø-Watch 0:08–0:12, kaum Kommentare.
- ENTSCHEIDUNG: Mix ab 1.12.: ~50 % Wer-lügt (1/2/3), ~30 % Entweder-oder visuell, ~20 % Story-Klassiker mit Wette; Querdenk-„Was ist passiert?“ höchstens 1×/Woche.

## 01.12. Tagesscan (IG/FB Metricool Nov 1-30)
- ES wächst auf IG (10,7K, ~doppelt zum Vortag) und FB (2.715 Views) -> FB ist für ES der stärkste neue Hebel: ES-Archiv konsequent auf FB nachziehen.
- RT IG sehr konstant (fast alle Reels 1-2,8K), KZ IG zweigeteilt (seit 22.11. ca. die Hälfte der Reels bei 120-200 Views, Rest 1-2K) – kein Uhrzeit-Muster erkennbar; beobachten.
- Laterale „Was ist passiert?“-Rätsel weiter schwach (Goldfisch 126/276, Ballon 201/278) -> Regel max. 1/Woche bestätigt.
- Starke IG-Kommentartreiber: Wer-lügt mit 1/2/3, klare Zahl-/Entweder-oder-Fragen (Hilbert 89 K., Fluss 82, Papagei 78, Hüte 73, Löffel 71, Monster-See 50).
- Wettbewerber zeigen Lösung im Video (wie wir); Folgen-Köder-Quiz ohne Lösung erreicht viel (rtselwissen 46K) – unser Quiz-Test „3 Fangfragen“ mit Lösung passt.
- 04.12.: Multi-Prüfungs-Quiz mit „schreib dein Ergebnis/Emoji in die Kommentare“ zündet in PT/ES extrem (51k/13k TikTok-Views, 500–1000 Kommentare). Format „5 Prüfungen“ fortsetzen, Kommentar-Aufforderung früh und konkret.
- 04.12. Review-Feedback: ES Engranajes 3 Hook „Solo el 4% personas fallan esto“ grammatisch falsch. Diyar: Prozent-Hooks („nur 5 % schaffen alle“) bleiben, sie sind wichtig. Regel: fremdsprachige Hooks vor dem Vertonen grammatisch gegenlesen (ES: „el 4 % de las personas“); wo möglich echte Zahlen aus den eigenen Kommentaren nutzen.
- 04.12. Trend: Straßenumfrage „Wie viele Löcher hat dieses T-Shirt?“ (Antwort 8) 124.900 Views/17,5 h (@mit_den_jungz). Kandidat für Trickfrage #2 (neben Eier).

## 04.12. HQ-Look ist Standard
- Alle geplanten Videos (Zahnrad3, Parkplatz, Ei, Quiz2, Hahn, Chili, Trick1) als *HQ.tsx neu gerendert und in Metricool ersetzt.
- Ab jetzt jedes neue Video direkt im HQ-Look: Hintergrund mit Verläufen/Textur/Licht, Objekte mit Schatten (Filter `ds`), Bodenschatten unter Figuren, Körnung. Bewegung/Timing bleiben.

## 04.12. Engagement-Trigger im Video (Pflicht ab jetzt)
- Diyar: PT-Video in Brasilien ging durch Trigger ab. Jedes Video bekommt eingeblendete Trigger: Mitte (30 %) „Bist du schlau? Tippe doppelt!“, Ende (letzte 4 s) „Gelöst? Speichern & Freund schicken!“. Skript: produktion/cta_overlay.py <in> <out> <DE|EN|ES|PT> (CTA_Y=235 bei Quiz-Layout).
- PT immer pt-BR (Brasilien ist der Markt).
- Nächste Tests (je eine Variable): gesprochener Trigger in der Stimme, Kommentar-Trigger „Schreib 1 Wort“, Teilen-Trigger „Schick's dem, der das nie löst“.

## 04.12. Trigger provokant (Diyar: „Das ist das Wichtigste“)
- Trigger im Video UND in Kommentar-Antworten provokant formulieren, Ego/Stolz ansprechen: „Drück auf Speichern, wenn du schlau genug warst, das Rätsel zu lösen.“ „Nur Schlaue lösen das – tippe doppelt, wenn du's bist.“
- Kommentar-Antworten: nie nur „Danke“, immer mit Herausforderung enden (Doppeltippen/Speichern/„schick's dem, der's nicht schafft“/„beweis es im nächsten Rätsel“).
- cta_overlay.py nutzt ab jetzt die provokanten Texte.

## 04.12. 14:14 Kommentar-Antworten: Ziel = Leute kommen zurück (Diyar)
- Nicht Speichern/Doppeltippen in Antworten, sondern offene Schleife zum Wiederkommen:
  1. Herausforderung fürs nächste Rätsel: „Morgen kommt eins, das nur 2 % schaffen. Ich wette, das knackst du nicht 😏 Folg, damit du's nicht verpasst.“
  2. Gegenfrage, die eine Antwort braucht (Benachrichtigung holt sie zurück): „Und wie lange hast du gebraucht? Ehrlich 👀“
  3. Persönlich wiedererkennen: „Du schon wieder 😄 3 von 3 bisher, hältst du die Serie?“
  4. Teaser auf Serien: „Fall #3 von Kommissar Brandt kommt am Sonntag. Bist du dabei?“
- Bei falschen Antworten: Tipp geben, nicht auflösen → sie kommen zurück, um es nochmal zu versuchen.

## 04.12. 21:45 Test TikTok-Mitte-Trigger (Diyar ok)
- Grund: Metricool-Studie 2026 – Like-Aufruf −60 % Engagement, Kommentar-Aufruf +14 %.
- Ab KW50: TikTok bekommt eigene Datei mit Mitte-Trigger „Schreib deine Antwort, bevor sie kommt!“ (cta_overlay.py <in> <out> DE_TT/EN_TT/ES_TT/PT_TT, Sprechblasen-Icon). IG/YT/FB behalten „Tippe doppelt“. Ende (Speichern) überall gleich.
- Dafür TikTok als eigenen Metricool-Post anlegen (gleiche Zeit, andere Datei). Auswertung nach 4 Tagen: Kommentare pro 1.000 Views und Views TikTok vs. Vorwoche.

## 04.12. 21:50 Keine Serien-Nummern (Diyar)
- Keine „Teil 2/3“, „Parte 2“ o. Ä. in Titel, Beschreibung, Video oder Kommentar-Antworten – „keiner schaut diese Serie“. Jedes Video steht für sich, Titel = Hook/Frage („Genie oder Kartoffel? 🧠“).
- 5-Prüfungen-Folgen ohne Teaser-Satz am Ende; Intro nur „Fünf Prüfungen. Nur 5 % bestehen alle.“

## 04./05.12. Nachtschicht – Kernerkenntnisse (Details: PLAYBOOK_MILLION.md)
- Nur „5 Prüfungen“ hat bisher die TikTok-Testgruppe verlassen (PT 51K, ES 13,5K), in DE/EN nicht (KZ 268, RT 721). Alles andere bleibt bei ~250 (KZ) bzw. ~700–1.800 (RT).
- In allen 4 Märkten am stärksten: Tests, die man sofort am eigenen Körper macht (Auge zu, Handy näher, Daumen hoch), optische Täuschungen, „Das kann nicht sein“-Paradoxe. Reine Logikrätsel sind selten viral.
- DE: Paradoxe/Mathe-Wunder, Topologie-Tricks, „Teste dich“-Persönlichkeitstests, Fangfragen mit Personen. BR: „Quantas você acerta“-Charadas (Wortwitz), Seh-Tests. ES: optische Täuschungen.
- Kommentar-Motoren: „Eu: …“-Antworten (BR), unlösbares schwarzes Finale (Witze), Punktzahl „9/10“, Lager („Team 🧠/🥔“).
- Erstes Bild: großes Gesicht mit Reaktion oder starkes Muster + große Frage oben.
- IG-Skip-Rate KZ: schwache Reels 48,9 %, starke 39,9 %; 5 Prüfungen PT 23,8 %, ES 18,3 %.
- Like-Aufruf auf TikTok laut Metricool −60 % Engagement → TikTok-Test mit Kommentar-Aufruf (cta_overlay *_TT).
- Keine Serien-Nummern (Diyar). Dublettencheck gegen Dateiliste vor jedem Bau.

## 04.12. 23:46 Französisch + Namen (Diyar)
- Neue Marke „L'Heure des Énigmes“ (Metricool „Riddle France“, blogId 8586907; TT/IG/YT/FB). Start Sa 05.12., 2 Videos/Tag (08:00 + 19:00), danach Ramp-up nach Zahlen. Stimme: ElevenLabs-Library „Nicolas – Narrator“ (aQROLel5sQbj1vuIVi6B), Paris, eleven_v3, language_code fr. Ordner heuredesenigmes/.
- Namen IMMER zur Sprache passend (alle 5 Sprachen), auch der Kommissar. Feste Zuordnung:
  - DE Kommissar Brandt · EN Inspector Bradley · ES Inspector Bermúdez · PT Delegado Barbosa (Videos, BR) / Inspetor Barbosa (Buch, neutral). Alle Namen mit B, weil Buch-Rätsel Fall 24 (Caesar „B→E“) und Fall 56 (Gitter-Schlüssel = Name) daran hängen · FR Commissaire Bernard
  - Nebenfiguren je Sprache landestypisch (keine türkischen/deutschen Namen auf ES/PT/FR/EN-Kanälen).
- Buch: EN-Upload nach Reset (So 0 Uhr/Mo), dann wöchentlich ES → PT → FR; bis dahin 2×/Woche Grammatik-Review der übersetzten Bücher.
- ElevenLabs sparsam: ~700 Zeichen pro Video, Stand 04.12. 23:50: 91.390/197.197, Reset 25.12.

## 05.12. Signal „Kinder lösen das in 5 Sekunden“
- Parkplatz-Rätsel (Umdrehen) in ES/PT stark (ES 6,5k in 4 h), DE/EN schwach. Hypothese: ES/PT-Publikum liebt schnelle Visual-Tricks mit „Kinder vs. Erwachsene“-Hook. Nächste: Bus-Richtung (ES/PT/FR), weitere 5-Sek.-Visualtricks nur für ES/PT/FR priorisieren; DE/EN lieber Paradoxe/Selbsttests.

## 13.12. Diyar-Erkenntnis (bestätigt durch Fisch-Hit)
- Die Videos, die Diyar als virale Vorlage schickt (Fisch „Where is your fish“, 5 Prüfungen/PT-Hit), sind unsere viralsten. → Viral-Research (YouTube Shorts, IG Reels, TikTok nach Views) ist der wichtigste Hebel, nicht eigene Rätselideen.
- Kürzere Videos laufen allgemein besser (Fisch 34 s). → Standard ab jetzt 20–40 s, Hook in Sekunde 1, Auflösung im selben Video; lange Story-Rätsel nur noch als Ausnahme/A-B-Test.
- Regel: Jede Produktionsrunde mindestens die Hälfte der Videos = eigene Neuauflage einer nachweislich viralen Mechanik (eigener Look, eigene Figuren, keine Kopie), Research vor jeder Runde, Quelle + Views im COO-Log notieren.
- 17:22 Diyar: Retention beim Fisch (ES/PT) fast bis zum Ende. Leute lieben „Hinschau“-Formate, bei denen man auf dem Screen kleben bleibt (verfolgen, merken, Veränderung finden). → Format-Familie „Wähle dein X und verfolge es“ ausbauen und regelmäßig bringen (mind. 1 Hinschau-Video pro Tag und Sprache, Mechanik-Abstand ≥2,5 Tage pro Variante); längere Knobel-Rätsel nur noch ca. 1–2×/Woche.

## 18.12. – Skip-Rate (Instagram „Reel Skip Rate“, IGRE30) ab sofort Pflicht-Kennzahl
Analyse 1.–16.12. (IG KZ/RT/ES, 87 Reels): Skip <35 % → Median ~1.660 Views; Skip >50 % → Median ~390. Kommentare/1k Views bei den schwächsten Videos HÖHER (4,0) als bei den stärksten (1,9) → Kommentare treiben keine Reichweite. Treiber: niedrige Skip-Rate + Teilen (ES 5 pruebas TikTok: 191k Views, 15.427 Shares).
Formate nach Skip (Median): 5 Prüfungen 35 %, Zahnrad 36 %, Fisch/Küken 36 %, Veränderung 37 %, Detektiv/Lügner 40 %, Kinder-5-Sek 41 %, Split Brain 50 %, Folge-dem-Geschenk 60 %, „Welche Zahl fehlt“ 63–66 %.
Beste Hooks (18–22 %): Story-Konflikt im ersten Satz mit Figur + Einsatz („Wer verliert, putzt ein Jahr lang das Kloster“, „Ein Papagei ist verschwunden“, „gleiche Limo, gleiches Eis – nur Ali…“). Schlechteste (62–82 %): abstrakte Frage/Zahlenraster ohne Bewegung im 1. Bild („Wie oft Papier falten“, „Welche Zahl fehlt“, „Wie gut sind deine Augen“).
REGELN: (1) Bei jeder Wochenauswertung Skip-Rate je Video + Format ziehen (IGRE30, dazu IGRE24 Ø-Watchtime). (2) Erstes Bild = Bewegung/Figur + Konflikt, nie ein statisches Raster oder Textwand. (3) Formate mit Skip-Median >50 % nur mit neuem Hook neu bauen. (4) Teilen-Trigger in mehr Formate.

## 18.12. 01:00 – Kreuzauswertung Sprache × Plattform (Pflicht in jedem Wochen-Review)
Skript produktion/skripte/analyse/cross.py (Daten 27.11.–16.12., 5 Marken × IG/FB/YT/TT, 1.024 Posts, 779 Rätseln zugeordnet). Index = Views ÷ Median der jeweiligen Marke+Plattform; Urteil nur, wenn ein Rätsel in VIELEN Zellen gleich abschneidet. Ergebnis: produktion/skripte/analyse/cross_2026-12-18.txt.
DURCHGEHEND STARK (Index >3, in den meisten Zellen ≥1,3): Fisch, 5 Prüfungen, Zahnrad, Glas zuerst voll, 3 Fangfragen, Kinder-Auto-Nummer (+ Ziegenproblem, Wichtel – wenige Zellen).
DURCHGEHEND SCHWACH (Index <0,75, kaum „gut“-Zellen): Hahn-Dieb, Brücke-vorne, Veränderung-allgemein, T-Shirt-Löcher, Seil um Erde, Brücke-überqueren, Scherzfragen-5, Uhr 15:15, 5 Sehtests, Kinder-2581, Drei Türen, Papier-Mond, Goldenes Geschenk, Zahl fehlt (Skip IG 66 %).
FOLGEN: „Zahl fehlt 47“ (20.12.) auf Entwurf gesetzt. Strohhalm-Topologie (26.12.) ähnelt T-Shirt (schwach) → vor Vertonung neu bewerten. Spiegel-Uhr ähnelt Uhr 15:15 (schwach) → nur mit starkem Hook. Neue Videos bevorzugt aus den starken Mechaniken.
Weitere Daten: IG Skip-Rate/View-Rate/Ø-Watchtime/Shares/Saves; FB Ø-Watchtime; YT Ø-Wiedergabedauer + Traffic-Quellen; TikTok (Privatkonten) nur Views/Likes/Kommentare/Shares. Swipe-Rate YouTube Shorts und TikTok-Retention nur in YouTube Studio / TikTok-App sichtbar (nicht in Metricool).

## 18.12. 01:15 – Zielgruppen (Metricool-Demografie, Zeitraum 18.11.–17.12.)
Verfügbar: YouTube Alter/Geschlecht/Land (Zuschauer), Instagram Alter/Geschlecht/Land (nur ab 100 Followern → nur KZ), Facebook nur Land (Alter von Meta abgeschaltet), TikTok nichts (Privatkonten). Alles nur je Kanal, NICHT je Video.
- KZ: DE 83 % · AT 9 % · CH 6 %. YT-Alter 35–44 29 %, 25–34 17 %, 45–54 17 %, 13–17 13 %, 55+ 19 %; 58 % männlich. IG-Follower 45+ ≈ 42 % → älteste Zielgruppe.
- RT (EN): YT GB 13 %, Philippinen 11 %, USA 9 %, Malaysia 5 %, Irland 5 %, Australien 5 %, Indien 3 % → global/Asien; YT 13–17 18 % (jüngste), 25–44 52 %.
- ES: FB Mexiko 43 %, Kolumbien 13 %, Argentinien 5 %, Peru 5 %, Venezuela 4 %, Spanien nur 2 %; YT MX 22 %, ES 19 %, AR 14 % → Lateinamerika. YT 25–44 59 %, 55+ nur 8 %, 50/50 m/w.
- FR: YT Frankreich 51 %, Elfenbeinküste 7 %, Belgien 5 %, Senegal 4 %, Kanada 3 % → ~25 % frankophones Afrika; 35–44 30 %.
FOLGEN: (1) ES-Postingzeiten passen nicht: 08/14/20 Uhr Berlin = 01/07/13 Uhr Mexiko → Uhrzeit-Test (AB #10) zuerst bei ES: Slot 02:00–04:00 Berlin (19–21 Uhr Mexiko) gegen bisherige. (2) ES-Namen/Orte ABWECHSELN (Diyar 18.12.): Mexiko (CDMX, Guadalajara), Kolumbien (Bogotá, Cartagena, Medellín), Argentinien, und immer wieder auch Spanien (Madrid, Sevilla). Namen genauso gemischt (z. B. Diego, Valentina, Camila, Santiago, Lucía, Javier). Nie 2 Videos hintereinander aus demselben Land. Anrede neutral: „ustedes“ statt „vosotros“, keine Länder-Slang-Wörter. (3) RT: Namen international, Uhrzeit-Test UK-Abend/Manila-Morgen. (4) FR: Namen auch afrikanisch-frankophon. (5) KZ-Ton für 35+ (klassische Logik/Familie) beibehalten.

## Diyar 19.12. 10:25 – „Was verändert sich“-Videos
- Nicht immer gleiches Wohnzimmer/Sofa-Bild. Jede neue Folge: anderer Ort (Küche, Büro, Straße, Strand, Weltraum, Supermarkt, Klassenzimmer, Weihnachtsmarkt …), deutlich MEHR Objekte (15–30), komplexere Szene, gern auch schwierigere/subtilere Veränderung. Vor dem Bau gegen die letzten Veränderung-Videos prüfen: Ort + Stil müssen sich klar unterscheiden.

## Diyar 20.12. 02:03 – Strategie: bewährte Viral-Vorlagen vor Eigenideen
- Fast alle Hits sind Nachbauten von Diyars viralen Vorlagen (Bildveränderung Wohnzimmer, Fisch/Küken-Tracking, 68-Zahl, Lampe, Weihnachtsmann-Lieferung); von meinen Eigenideen nur Sevilla-Alibi.
- Ab jetzt: Produktion zuerst aus BEWIESEN viralen Formaten (fremde Videos mit ≥1 Mio. Views als Mechanik-Vorlage, eigene Grafik/Story) und eigenen Hits (Reposts + neue Varianten). Eigene Rätselideen nur noch als kleiner Anteil (max. ~1 von 5).

## 25.12.2026 – RETENTION-ANALYSE (Diyar 13:49: „Retention-Daten für die Produktion anschauen“) – PFLICHT vor jedem neuen Format
Basis: 528 Instagram-Reels aller 5 Marken ab 1.11. (Skip-Rate 3 s, Ø-Watchtime), davon 399 ab 28.11. mit ≥100 Views; Länge über TikTok-Zwilling, FB-Watchtime DE/EN/ES. Skripte: skripte/retention (j.py, fmt.py). TikTok liefert KEINE Watchtime über Metricool, YouTube nur Ø-Dauer. Skip je Sprache normal unterschiedlich (Median DE 47, FR 42, EN 40, PT 36, ES 35) → immer gegen den Sprach-Median vergleichen.
- **Skip-Rate entscheidet:** <30 % → 51 % der Reels über 1.000 Views · 30–40 % → 42 % · 40–50 % → 31 % · >50 % → nur 9 %.
- **Watchtime entscheidet:** <8 s → 4 % über 1.000 Views · 8–13 s → 15 % · 13–18 s → 38 % · >18 s → 52 %.
- **Länge:** bis 20 s nur ~8 s Watchtime, 30–45 s ~16 s (43 % gesehen), über 45 s sinkt der Anteil auf 32–35 %. Ziel für Reichweiten-Videos: 30–45 s. Unter 15 s nur Pause-/Suchclips mit Wiederholung.
- **Bester Einstieg (Skip unter Median):** Mensch + konkretes Problem in Satz 1 (Kloster-Wette, Limo, Papagei, Brücke nachts), Frosch, Krimi/Lügner, 5 Prüfungen, Kinder-5-Sek.
- **Schlechtester Einstieg:** Zahl fehlt (+21), Goldenes Geschenk (+20), Murmelrennen 23.12. (+18), T-/Kreis-Puzzle (+12), Ein-Strich (+12), Buchstabe (+7), Sehtests (+7), Split Brain (+6), Fangfragen (+5). Gemeinsam: abstrakte Fläche, keine Figur, Countdown vor dem Start, viele davon STUMM. (Zusammenhang, kein Beweis: Stimme/Format/Datum sind vermischt → A/B-Test.)
- **Meiste Views:** „Such dir einen aus“ (Median 6.940) und „Veränderung“ (1.871) – beide durch lange Watchtime (16–18 s), nicht durch niedrige Skip-Rate.
- „Nur 5 %“-Texte bringen nichts (Skip +3,7) → weglassen.
REGELN: (1) Stimme ab 0,1 s. (2) Ab Bild 1 bewegt sich die Hauptsache, kein Standbild, kein 3-2-1 vor dem Start. (3) Erster Satz = Aufgabe oder Figur + Problem, keine Titelkarte. (4) Nach der Lösung max. 2–3 s. (5) Pro Tag und Sprache mind. 1 „Such dir einen aus“/„Veränderung“/Verfolgen + 1 Figuren-Geschichte; abstrakte Formate max. 1 pro Tag und nur mit Stimme.
UMGESETZT 25.12.: Plus + Zählen (Kugeln rollen ab Bild 1, Vorlauf −1,2 s), Tür (klappert ab Bild 1, −1 s), Flaschen (Kamerafahrt aus der roten Flasche), Fangfragen (ohne Titelkarte), Wer war es (Verdächtige ab Bild 1).
TON-PRÜFUNG: skripte/retention/laden.py + pruef.py erkennt stumme geplante Videos (Sprach-Erkennung auf dem Metricool-Medium). Stand: 26.12.–16.01. ~20 stumme Titel, Sprechzeilen in stimmen_retro.json, Zeiten dez_* in stimmen_zeiten.json; stumme Pausen-/Hörclips (Musik ist die Lösung) bleiben ohne Stimme.
