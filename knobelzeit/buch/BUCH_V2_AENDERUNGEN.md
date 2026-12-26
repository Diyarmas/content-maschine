# Bücher EN/ES/PT – Version 2 (05.12.2026, Nachtschicht)

Dateien (alte Versionen bleiben unverändert liegen):
- EN: kdp/en/RiddleTime_Manuskript_KDP_v2.pdf + RiddleTime_Cover_KDP_v2.pdf, Kindle: kindle_neu/RiddleTime_Kindle_v3.epub
- ES: kdp/es/HoraDeAcertijos_*_v2.pdf, kindle_neu/HoraDeAcertijos_Kindle_v3.epub
- PT: kdp/pt/HoraDaCharada_*_v2.pdf, kindle_neu/HoraDaCharada_Kindle_v3.epub
Format unverändert: 118 Seiten, 170×244 mm, Schrift als Pfade (Ghostscript wie v1), Cover 118 S. Rücken.

## Änderungen
1. Kommissar-Name an die Sprache angepasst (alle beginnen mit B, damit das Caesar-Rätsel Fall 24 „B wird zu E“ weiter stimmt):
   EN Inspector Bradley · ES Inspector Bermúdez · PT Inspetor Barbosa · (FR später Commissaire Bernard). Auch Rückseite des Covers.
2. Fall 56 „Zahlengitter“: Schlüsselwort ist jetzt der neue Name → Geheimcode, Lösung (Gitter, Zuordnungen) und „falsche Fährte“ neu berechnet und geprüft.
3. EN Fall 26 „Four Orders at Table 4“: Logikfehler behoben – Hinweis 1 und Lösung sprachen von „pakora“, das gar nicht auf der Speisekarte steht → „bratwurst“ (wie DE/ES/PT).
4. EN einheitlich britisch: „Mom“ → „Mum“ (Buch nutzt sonst litres, maths, neighbour, €).

Nebenfiguren waren bereits lokalisiert (EN Anna/Ben/Grandma Edith…, ES Ana/Leo/Abuela Rosa…, PT Ana/Leo/Avó Rosa…).
Build: tools/rb.sh (HTML→PDF), tools/rb2.sh (Ghostscript + Cover), tools/mkepub.sh (Kindle), Arbeitskopien unter /home/claude/bk_xx.

## Nachtrag 05.12. ~00:50
5. EN Kapitel-1-Beweisbuchstaben ergaben noch „WHO TOOK BRANDTS NOTEBOOK“ → neu „WHO HAS TAKEN HIS NOTEBOOK“ (22 Buchstaben, namensneutral).
6. Figuren-Icons: umbenannter Kommissar (bradley/bermudez/barbosa → Figur „brandt“) und EN „Mum“ werden wieder erkannt.
7. FR-Buch „L'Heure des Énigmes“ in Arbeit (bk_fr): kompletter Text + UI übersetzt (aus EN), Namen: Commissaire Bernard, Manon, Hugo, Chloé, Mamie Odette, Mamie Simone, Karim/Sami, Camille, Gérard, Julien, Michel, Marcel, Inès, Yasmina/Lina …; Buchstaben-Rätsel neu (Spiegel, Caesar, Handy-Tasten PONT, Zaun DANS LA CABANE, Einkaufsliste STADE, Gitter BERNARD), Beweisbuchstaben QUI A PRIS SON VIEUX CARNET / C'ETAIT APRES VINGT HEURES DIX / LE VOLEUR EST UN GAUCHER. Offen: echter TikTok-Handle für QR (Platzhalter @lheuredesenigmes).

## PT Grammatikrunde 1 (16.12.2026) – Hora da Charada
Gelesen: alle 68 Fälle, Lösungen, Tipps (+ pyspellchecker pt). Rätsellogik stichprobenartig nachgerechnet (09, 24, 30, 31, 32, 36, 56 ok).
- Lösung 08: Tippfehler „consorveter“ → „congelador“
- Fall 38: „primeiro 20 minutos“ → „primeiros 20 minutos“
- Fall 67: „no poltrona“ → „na poltrona“, „o poltrona“ → „a poltrona“ (Bildbeschreibung)
- Fall 53 + Lösung: „a três km“ → „a 3 km“ (einheitlich)
- Wortschatz bleibt bewusst gemischt PT/BR (neutral), keine Umstellung.
Neu: kdp/pt/HoraDaCharada_Manuskript_KDP_v4.pdf (118 S., S. 1 = „Este livro pertence a“, 491.04×709.92 pt), kindle_neu/HoraDaCharada_Kindle_v5.epub (ohne doppelte Titelseite). Cover unverändert (v2). → Für den Upload 20.12. diese Dateien nehmen (nicht v2/v3 wie im Upload-Auftrag notiert).

## PT Grammatikrunde 2 (19.12.2026) – Hora da Charada
Zweite Lesung: alle 68 Fälle, Lösungen, 136 Tipps, Vorspann/Arbeitsseiten-Texte; pyspellchecker pt (nur Eigennamen/Fachwörter offen); Logik nachgerechnet (22, 25, 27, 33, 51, 55, 56 Gitter BARBOSA, 59, 60, 64, 65, 67). Runde-1-Korrekturen im Build bestätigt.
- S. 67 (Fall 51, Kino-Arbeitsseite): „Vê as cadeiras por trás.“ (tu-Form, Rest des Buchs siezt) → „Vista de trás: a cadeira 1 fica à esquerda.“
- Sonst keine Fehler. Wortschatz bleibt bewusst gemischt PT/BR (sorvete, café da manhã, prêmio).
Neu: kdp/pt/HoraDaCharada_Manuskript_KDP_v5.pdf (118 S., nur S. 67 geändert, Seitenvergleich mit v4), kindle_neu/HoraDaCharada_Kindle_v6.epub (nur p067 getauscht). Cover unverändert (v2). → Upload 20.12.: v5-PDF + Kindle v6.
Repo-Quellen src_lang/bk_pt mit Arbeitskopie /home/claude/bk_pt synchronisiert (Runde-1-Korrekturen fehlten im Repo).

## FR Grammatikrunde 1 (23.12.2026) – L'Heure des Énigmes
Gelesen: alle 68 Fälle, Lösungen, Tipps; pyspellchecker fr (nur Eigennamen/Fachwörter offen); Typografie automatisch geprüft (Leerzeichen vor ? ! : ;, « », Kommissar-Name einheitlich Bernard). Logik nachgerechnet: 05, 09, 12, 18, 24 (Caesar B→E), 29, 30, 31, 36, 38, 42, 45, 49, 56 (Gitter BERNARD), 60, 61.
- **Fall 29: Rätsel war UNLÖSBAR** – im Text standen noch die englischen Tasten (22 · 777 · 444 · 3 · 4 · 33 = BRIDGE), Lösung ist PONT → 7 · 666 · 66 · 8.
- Fall 45: Rechnung zeigte noch €118.00 / €7.00 / €125.00 → 118,00 € / 7,00 € / 125,00 €
- Fall 34: „… en 15 ? “ → „… en 15 ! “
- Lösung 56: Leerzeichen in « E NE … » ergänzt
Quellen korrigiert (Arbeitskopie /home/claude/bk_fr + Repo src_lang/bk_fr). **PDF/EPUB NOCH NICHT NEU GEBAUT** (Speicher knapp) → am 26.12. nach Runde 2 einmal bauen. KDP v3 und Kindle v4 NICHT hochladen. Upload ohnehin nur mit Diyars OK.

## FR Grammatikrunde 2 (26.12.2026) – L'Heure des Énigmes – ABGESCHLOSSEN, NEU GEBAUT
Zweite Lesung: alle 68 Fälle, Lösungen, 136 Tipps, Vorspann/Arbeitsseiten/Nachspann; Logik und Beweisbuchstaben nachgerechnet.
- **QR/Handle TikTok war falsch** → @lheure.des.nigmes (per Metricool geprüft), YouTube-QR neu; Instagram ok.
- Fall 03: Preis 9,30 € (passend zu Fall 18) · Fall 16: „depuis 18 h“ eindeutig · Fall 18, 22, 46, 59, 60, 65, 68: Formulierungen · Fall 39: Sonnenuntergang Puy de Dôme stimmte nicht → Semnoz/Annecy (16:52, passt zu Lösung und Bild) · Urkunde: enquêteur ou enquêtrice.
- Layout: S. 24 Antwortlinie fehlte (Ticket verkleinert) · S. 73 „Camille“ abgeschnitten · S. 74 „MA RÉPONSE“ fehlte · S. 77 englisch „balls“ → „billes“ · S. 84 Überlappung · S. 5 Umbruch · Titelseite Leerzeichen vor „:“ · typografische Apostrophe überall.
- Bildschilder französisch (localize_fr_schilder.py): S. 34, 41, 72.
- Cover v3: Text in KDP-Sicherheitszone (Untertitel 34), Apostrophe.
Neu: kdp/fr/HeureDesEnigmes_Manuskript_KDP_v4.pdf (118 S.), kdp/fr/HeureDesEnigmes_Cover_KDP_v3.pdf, kindle_neu/HeureDesEnigmes_Kindle_v5.epub. **Nur diese drei hochladen – und erst nach Diyars OK.**
OFFEN ES/PT (live): S. 77 „balls“ auf der Arbeitsseite, S. 24 ohne Antwortlinie → korrigierte Fassung bauen, KDP-Update nur mit Diyars OK. Antwortlinie S. 24 fehlt auch EN.

## Korrekturfassung ES/PT/EN (26.12.2026) – Diyars OK „Ja kannst machen“
ES + EN: alle 68 Fälle, Hinweise und Lösungen komplett gelesen, Logik/Beweisbuchstaben nachgerechnet; PT (16.+19.12. zweimal gelesen): alle 118 Seiten im Bild geprüft.
- S. 77 ES/PT: „balls“ → „bolas“, Linien/Kästchen neu gesetzt · S. 24 + S. 74 alle: fehlende Antwortzeile wieder da · S. 84: „Abuela Carmen“/„Grandma Maggie“ lag auf dem Zitat
- Bildschilder: S. 34/72 QUIOSCO/QUIOSQUE, Haltestelle „BUS“, S. 41 „AB 16“ → +16 / M/16 / 16+ (localize_schilder.py)
- Fall 03: 8 € → 9,30 € (passt zu Fall 18) alle · ES: „en lo de …“ → „La pizza de Luigi“, „Arqueo de caja en el puesto de Diego“; Urkunde geschlechtsneutral · EN: typografische Apostrophe, Zahlencode Fall 56 bricht nicht mehr mitten im Wort · S. 5 Sterne nicht mehr getrennt · S. 95 Überschrift Gästebuch
Neu: kdp/es/HoraDeAcertijos_Manuskript_KDP_v4.pdf · kdp/pt/HoraDaCharada_Manuskript_KDP_v6.pdf · kdp/en/RiddleTime_Manuskript_KDP_v4.pdf (Cover unverändert).
