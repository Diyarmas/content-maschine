
### 28.12. 04:20–05:20
- Uhrzeiten nach Diyars Rückmeldung neu (28.12.–31.01., je Tag 5 Posts): Spanisch und Englisch 2/7/12/16/20 · Portugiesisch 1/6/11/15/20 (deutsche Zeit, mind. 4 h Abstand, zwischen 20 und 1 Uhr startet nichts). Deutsch und Französisch 6/10/14/17/20. Im Kalender 35 Tage je Sprache geprüft.
- 28.12. gilt für diese drei Sprachen einmalig 6/9:30/13/16:30/20.
- „Der Schneider“ 16.01. (letzter Slot, alle Sprachen, alle Kanäle), „7 Gänge“ 08.01., springer_2 → 23.05., 7 Rohre → 24.05.
- Neu gebaut: Zehn Millionen (angebot), Ein Jahr jünger (juenger), Socken im Dunkeln (socken), Immer kleiner (klein).
- Getauscht: Zehn Millionen 12.01. (statt Fingertrick a), Socken 16.01. (statt Waschbecken), Immer kleiner 18.01. (statt Kaffee/Ballon), Jünger 24.01. (statt Flaschen), Schlange 28.01. (statt Plus), Zauberwürfel 31.01. (statt Zählen). Die sechs ersetzten Videos kommen in die Lücken im Mai.

- 28.12. frueh: ab Februar Abendplatz 20:00 statt 21:00 (DE/ES/PT/FR), PT 17:30 -> 17:00 an Tagen mit Abendpost. klein_1 18.01., rubik_1 31.01. eingetauscht. Sechs getauschte Clips im Mai (03., 09., 17., 22., 25., 28.), knast_4 06.05., ampel_3/huepf_kaktus 13.05., huepf_schnecke 18.05.

## Kanal-Look (28.12.2026, von Diyar freigegeben: „Perfekt so, bitte immer so fuer kuenftige Produktion“)
Jedes neue Video, auch 1:1-Vorlagen: Hintergrund Kanalblau (`grund()` in nb.js, #1f4075 -> #142749, blasse Kreise), Schatten laufen ins Blau (`ton()`), Schrift Fredoka, Betonung nur Gelb #ffd23f, dazu Rot/Gruen und warmes Holz, Waende/Stein blau, Logo unten links (marke_pos.json [40,1796,96]). Umfaerben: `skripte/stil_farbe.py` (Lila/Tuerkis/Grau -> Blau, Braun gezielt). Neue Seiten in nb.js bei STIL eintragen. Nie fremde Serienlabels oder Folgennummern uebernehmen.

### 29.12. Vormittag
- **2027 mit 4 Posts am Tag je Sprache durchgeplant** (`skripte/plan/luecken.py` zaehlt fehlende Plaetze). Danach: 5. Platz erst nach der Auswertung Ende Januar.
- Trendregel angewendet: „Stopp, wenn alle 4 passen“ (vier_N) kommt oefter (vier_1–17), Zimmer-Trick DE vorgezogen, schwache Murmelrennen und Zahnraeder in Sommer/Herbst.
- Neue eigene Formate im Kanal-Look: `goldjagd` („Verlier den goldenen … nicht!“: 40 gleiche Figuren, eine leuchtet kurz golden, wird immer schneller, am Ende Nummer nennen; Stimme nur aus der Bibliothek) · `echo` („Merk dir die Reihenfolge! Leicht, Mittel, Schwer, Inferno“: vier Figuren leuchten 3/5/7/9-mal auf, jedes Mal eine Frage, am Ende eigene Stufe nennen) · `stoppwas` mit „Deine Bestie“, „Dein Urlaub“, „2028“ · `blind_vorsatz`, `eins_traum`.
- Bekannte Formate jetzt auch im Kanal-Look: blase 9–11, balken 9–11, springer 8–10.
- Doppelt belegte Uhrzeiten: vor jeder Buchung `planwacht.py` (vorher ledger.json sichern, danach zuruecksetzen).
- Rendern: `skripte/bau/nb.sh <spur 1|2> <clip>=<bogen-sek>@<titelbild-sek[:x,y,w]> …`, hoechstens zwei Spuren.

### 29.12. Mittag – Live-Abgleich 2027
- **Ganzes Jahr 2027 live gegen das Logbuch geprüft** (Wochenansicht in Metricool je Marke, dazu `abgleich.py` über gespeicherte getScheduledPosts-Dateien): jeden Tag mindestens 4 Posts je Sprache, keine doppelte Uhrzeit mehr. Absichtliche Paare „fiy + t“ (Januar, 12.03.) sind in Ordnung.
- Ursache der Doppelbelegungen: eine Reihe vom 28.12. (huepf_ei/donut/eis/pilz/kaefer, runde_go4) war angelegt, aber nur in einer Sprache eingetragen. 23 Posts nach Januar 2028 gelegt. **Regel: nach jeder Anlege-Runde alle fünf Sprachen eintragen und mit `abgleich.py` prüfen.**
- **Gleicher Clip zweimal im Jahr:** 26 Clips gefunden (`produktion/skripte/plan/doppel_2027.json`, je uuid: Clip, Sprache, Zweittermin). Schon ersetzt: 24.02. echo_8, 16.03. blase_12, 20.03. vier_18, 25.03. balken_9, 01.09. vier_19, 13.09. echo_9, 17.09. vier_20, 24.09. echo_10. Offen: Herbsttermine 26.08.–19.11., nach und nach mit `ersetz.py alt=neu` durch neue 3D-Clips der Formate, die im Januar gewinnen (danach `--log`).

### 29.12. 11:36 – 5 Videos am Tag auch ab Februar (Entscheidung Diyar)
- Wiederholungen eigener Videos sind mit gutem Abstand ausdrücklich erlaubt (hebt „nie dasselbe Rätsel zweimal“ für lange Abstände auf; mindestens etwa 4 Monate, zuerst die Gewinner). Die Herbst-Zweittermine aus `doppel_2027.json` (Abstand rund 7 Monate) dürfen damit stehen bleiben.
- 5. Platz ab 01.02.: Instagram, TikTok, YouTube; Facebook bleibt bei 4. Verteilen mit `platz5.py <von> <bis> <clips>`, Zeilen mit `neu5.py`. Februar: 01.–10.02. angelegt (41 Posts), Rest der Liste `platz5_feb1.json` ab Zeile 41, danach Lücken mit neuen Folgen (balken, springer, vier, regen, blase) füllen. Ab etwa April/Mai Wiederholungen der Dezember-Gewinner.
- Gleiche Folge-Nummer in kurzem Abstand: eigene Texte schreiben (folge_x30 EN/PT gemacht).
- CSV-Sammelimport von Metricool geprüft: keine KI-Kennzeichnung für TikTok und YouTube, deshalb nicht nutzbar.

### 29.12. 12:10 – Februar auf 5 Videos am Tag
Fünfter Platz (Instagram, TikTok, YouTube) für 01.–28.02. in allen fünf Sprachen angelegt, Restlücken DE 25.02., FR 08.02. und 20.02. folgen direkt. Neue Folgen: balken 12/13, springer 11/12, vier 21/22, zweimal x01/x05/x10, folge x01/x08, fehlt x02/x06, eins_sofa. Merker: April/Mai haben bei „schnitt“ und „25 Zahlen“ wiederholte Beschreibungen im Abstand von 8–11 Tagen, beim Titelbild-Durchgang neu texten.

### 29.12. 12:26 – TikTok hat den Hashtag #gehirntest entfernt
Nur der Hashtag, nicht das Video. Regel: #gehirntest nie wieder verwenden, Ersatz #denksport. Vorlagen (texte_var, texte_reihe) geändert, Januar in Metricool getauscht; Februar bis Dezember (rund 97 deutsche Posts, vor allem „5 Prüfungen“ und „3 Runden“) folgen mit gtag.py. Andere Sprachen beobachten (#braintest, #testcerveau, #testecerebral, #retomental): bisher keine Meldung.

## 29.12. 12:40 – Facebook-Challenge Hora de Acertijos (bis 18.01.)
- Ziel: Aufrufe auf neuen Posts bis 18.01.; Videos auf Facebook brauchen ~72 h, also zaehlt vor allem alles bis ~10.01.
- Regel: Von den 5 ES-Posts am Tag bekommen die 4 mit den auf Facebook starken Formaten den Facebook-Kanal (Such dir einen aus, Veraenderung, Nur einer lebt, Zahnrad, Alibi). 5 Pruefungen, Split Brain, Pause, Zahlen/Statistik eher nur ity.
- 31.12.-03.01. getauscht (fbtausch.py). Bei der naechsten 3-Tage-Auswertung (30.12., 02.01.) fuer 04.-10.01. genauso pruefen.

## 29.12. 12:45 – zwei Fallen
- folge_* mit Frage "Nummer 2" (mwg, schnecke, spuk, x03, x07, x10, x12, x15, x19): Titelbild IMMER bei @0.4 (erste Figur), nie @1.0 (zeigt die Loesung). Neue Bilder: Commit 47ef57f6… (x07: 458820e8…). Februar umgestellt; OFFEN in den Monatsrunden: x10/x15/x19 Mai-Juli, mwg 20.11., schnecke 20.12. (Werkzeug cov1.py).
- blind_*: neues Thema braucht Eintrag in TH in blind.html, sonst steht "undefined" im Titel (abend/fastfood neu gerendert).
- #gehirntest Februar: 4 geaendert, die 8 ohne Titelbild (03., 07., 09., 12., 15., 17., 21., 27.02.) zusammen mit der Titelbild-Runde.

## TikTok sperrt sehr kurze Schleifen (29.12.2026, 13:27)
- TikTok hat springer_1 (DE, 8 s, durchgehend dasselbe Brett) aus „Für dich“ genommen: „Nicht originale Inhalte, Inhalte niedriger Qualität“. Die Meldung nennt ausdrücklich sehr kurze Videos, statische Bilder, GIFs.
- Regel ab jetzt: Auf TikTok nichts unter etwa 12 s und nichts, bei dem sich das Bild kaum verändert. Suchvideos bekommen 3-2-1 und Auflösung im selben Video (Muster: nachbau/springerl.html, 17 s). Stopp-Spiele laufen zweimal durch (x2…).
- Erledigt: stoppvier2 (29.12./02.01.) und jahr27 (31.12.) auf doppelte Länge. Offen vor TikTok: pingu_* (6,4 s, ab 09.01.), streifen_1 19.01., krondieb 23.01., ampel_1 25.01., nt_stecker 08.02., pixel_*/haus_* (6 s, ab 18.02.), nt_glocke 26.02., springer_* ab 06.02. → springerl_*.

## 29.12. 14:50 – Suchformate mit Aufloesung, Juni auf 5 am Tag
- Lampen (ab v2), Klangjagd (ab v2), Blase und Balken (ab v13, ausser 14) haben jetzt im selben Video 3-2-1 und Aufloesung (18,6 / 21 / 19,1 s). Springer = springerl (lange Fassung), Suchbild-Gruppen = pingul (17 s mit Aufloesung), alle alten Termine getauscht (Springer 3, 9, 10 offen).
- Dauer aller geplanten Clips: dauer.py -> dauer.json. Unter 9 s auf TikTok gibt es nur noch doppelt (b16/x2.py, x2info.py); Januar getauscht, Februar beim Titelbild-Durchgang.
- Titelbild bei „Einer kommt zweimal“: nie die Loesungsfigur zeigen (Zeitpunkt aus dem Plan waehlen, Liste in offen.txt).
- Januar-/Februar-Posts koennen in Metricool eine andere id haben als im Ledger (Titelbild-Durchgang, Umzug): bei 404 per getScheduledPosts holen.


## 29.12. 15:40 – Telefonat mit Diyar: Kugel-Flaggen, Schach, Messer-Laender
- Laender IMMER passend zum Publikum je Sprache (Liste in plan/offen.txt): DE Tuerkei/Griechenland/Serbien/Kroatien/Kosovo/Deutschland, FR Frankreich + frankophones Afrika, PT Portugal/Brasilien/Argentinien, ES spanischsprachige, EN Indien/Haiti/UK/Jamaika/USA. errate.html v19-37 neu.
- springerl.html: Brett schraeg mit Schwenk (Diyar: flach von oben sieht es fuer TikTok wie ein QR-Code aus), Hintergrund Kanalblau. Logo bleibt.
- land.html?v=<land>: Messer schneidet Laenderbild, neue Motive aus laender3d.html (Three.js, press/<land>.jpg), Kanalblau statt Beige.
- 5 am Tag bis 30.06. voll (alle fuenf Marken).
- Lange YouTube-Folgen fuer Knobelzeit mit Instinct, sobald 2027 voll ist.
