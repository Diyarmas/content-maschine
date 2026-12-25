# A/B-Tests Rätselkanäle (Start 13.12.2026)

## Methode (verbindlich)
- Pro Test genau EINE Variable ändern, gleiches Rätsel, gleicher Wochentag-Slot (A diese Woche, B nächste Woche oder A/B am selben Tag in zwei Sprachen, dann in der Folgewoche getauscht).
- Mindestens 3 Paare pro Test, bevor entschieden wird (Ausreißer wie der ES-Hit mit 153k verzerren sonst alles).
- Messung: Views nach 48 h (alle Plattformen), Kommentare pro 1.000 Views, Shares/Saves, Watchtime/Retention wo Metricool sie liefert.
- Entscheidung über den Median, nicht über ein Einzelvideo. Maximal 2 Tests gleichzeitig.
- Ergebnisse unten eintragen; Gewinner wird Standard in STANDARDS_PHASE2.md.

## Warteschlange
| # | Test | A | B | Kostet Stimme? | Status |
|---|------|---|---|---|---|
| 1 | Länge | 15–20 s Kurzschnitt | 35–50 s Original | nein (Schnitt aus bestehenden Videos) | geplant |
| 2 | Stimme | mit Sprecher | nur Text + Musik/SFX | nein | geplant |
| 3 | Countdown | 3 s | 6 s mit „Pausiere jetzt“ | nein | geplant |
| 4 | Hook | Frage zuerst | Behauptung zuerst („Nur 4 % sehen es“) | ja | nach 25.12. |
| 5 | Ende | CTA am Ende | Loop-Ende (springt nahtlos zum Anfang) | teilweise | nach 25.12. |
| 6 | CTA | Antwort kommentieren | Emoji-Challenge / Speichern | nein (Text/Caption) | geplant |
| 7 | Schwierigkeit | normal | mit Warnung „extra schwer“ | nein (Text) | geplant |
| 8 | Sprechtempo | Standard | ElevenLabs speed höher | ja | wartet auf Diyars OK |
| 9 | Caption | Frage | Zahl/Prozent | nein | geplant |
| 10 | Uhrzeit | Slot A | Slot B, gleicher Inhalt | nein | geplant |

## Start KW 51 (in den neuen Wochenplan eingebaut, Diyar 13.12. 17:43)
- Läuft parallel im normalen Plan, keine Extra-Slots: max. 2 Tests gleichzeitig.
- KW 51: Test 1 Länge (Hinschau-Reihe: Fisch-Variante als 25-s-Schnitt vs. 40-s-Version, A/B über Sprachen, Folgewoche getauscht) + Test 6 CTA (Caption/erster Kommentar: „Nummer kommentieren“ vs. Emoji-Challenge).
- KW 52: Test 3 Countdown + Test 10 Uhrzeit. Ab 26.12. (Credits): Test 4 Hook, Test 5 Loop-Ende.
- Auswertung jeden Sonntag im Wochen-Review (48-h-Views, Kommentare/1.000 Views, Retention).

## Ergebnisse
(noch keine)

## Test: TikTok „Werbeinhalt“-Label / Buch-Abspann (Diyar-OK 15.12. 17:50)
- Frage: Kostet das TikTok-Label „Werbeinhalt“ (commercialContentOwnBrand) + Buch-Abspann Reichweite?
- Aufbau: 20.–26.12., KZ + HdA. Jeden 2. Post: TikTok als EIGENER Post (gleiche Zeit) mit Video OHNE Buch-Abspann und commercialContentOwnBrand=false; Haupt-Post (IG/YT/FB) bleibt mit Abspann. Gegenstück: TikTok mit Abspann + Label. Je Sprache mind. 4 vs 4, ähnliche Formate.
- Messen nach 7 Tagen je Video: TikTok-Views (TKEV02), Durchschauquote, Follower-Zuwachs.
- Entscheidung: ohne Label klar besser (>20 % Views) → auf TikTok Abspann weglassen, Buch nur über Bio.

## Fahrplan neu (15.12. 17:54, Diyar „Top“) – KW51-Tests waren noch NICHT eingebaut
- CTA-Test ab 17.12. (Caption/erster Kommentar, beim täglichen Umbau der Posts mit einbauen, je Sprache A/B im Wechsel).
- Längen-Test 20.–26.12. (25-s-Schnitt vs. normal, über Sprachen getauscht) – beim Abspann-Rollout mitbauen.
- TikTok-Label-Test 20.–26.12. nur mit Videos außerhalb des Längen-Tests.
- KW52 danach: Countdown + Uhrzeit; ab 26.12. Hook + Loop-Ende. Auswertung So 20.12. im Wochen-Review.

## 24.12.2026 – Auswertung JE PLATTFORM (Diyar 08:59: viele A/B-Tests, später je Plattform schauen, was passt)
Index = Views / Median des jeweiligen Kanals, Median über alle Sprachen, Videos ab 03.12. (skripte/analyse/plattform.py). >1,3 = passt, <0,8 = schwach.
| Format | Instagram | TikTok | Facebook | YouTube |
|---|---|---|---|---|
| Such dir einen aus (Fisch/Perle/Küken/Flagge) | **11,4** | **1,4** | **1,5** | 1,0 |
| Was verändert sich | **2,3** | 1,2 | 1,0 | 1,2 |
| Zahnrad | **1,8** | 0,9 | 0,9 | 1,0 |
| Nur einer lebt/bewegt sich nicht | 1,1 | **2,1** | **2,6** | 1,1 |
| Fangfragen | 0,9 | 0,9 | 0,9 | **1,5** |
| Zahl/Buchstabe fehlt | 0,8 | 0,7 | **1,5** | **2,5** (nur 5 Videos) |
| Split Brain | 0,8 | 1,0 | 0,9 | 0,9 |
| 5 Prüfungen | 0,9 | 0,8 | 1,0 | 1,0 (Schnitt durch Ausreißer hoch) |
| Murmelrennen (erst 11 h) | 0,9 | 1,0 | 9,6 (winzige Basis) | – |
Skip IG hoch = Einstieg schwach: Zahl fehlt 64 %, Murmelrennen 60 %, 5 Sehtests 59 %, Goldenes Geschenk 56 %.
Nächste Tests, sobald Diyar die neuen Formate freigibt (gleicher Slot, zwei Sprachen getauscht, je ≥3 Paare): (A) Kugel im Blick gegen Split Brain; (B) Schulte 25 s gegen Ringe 90 s = Länge; (C) Murmelrennen mit Startknall in Sekunde 0 gegen Original; (D) mit/ohne Countdown.

## 25.12.2026 23:00 – GROSSE AUSWERTUNG (IG/TT/FB/YT × 5 Sprachen, 28.11.–24.12., Skripte skripte/retention/ab.py, idx.py, fmt.py)
Wichtig: Das sind Vergleiche aus dem Bestand (kein sauberes A/B), Format/Uhrzeit/Datum sind vermischt. YouTube-Zahlen nur bis 22.12.
| Frage | Ergebnis | Entscheidung |
|---|---|---|
| Laenge | <30 s: Watch ~9 s, Skip 45–51 %, Index 0,9 · 30–45 s: Watch 16 s, Skip 38 %, Index 1,07 · 45–60 s: 0,99 | Ziel 30–45 s (entschieden) |
| „Nur X %“ im Text | IG 0,94 / TT 0,99 / FB 1,0 / YT 1,12 | bringt nichts, weglassen (entschieden) |
| Textlaenge 100–200 gegen laenger | IG 0,99 zu 1,00 · TT 0,98 zu 1,01 · FB 0,99 zu 1,0 | kein Unterschied messbar; 100–200 bleibt (Diyar) |
| Wochentag | alle 0,94–1,03 | egal |
| Uhrzeit | EN 07:00 Berlin 1,5 · PT 13:00 1,28 · Rest ~1,0 (18:00 ES/PT hoch, aber dort lief „Such dir einen aus“) | EN 07:00 und PT 13:00 mit starken Formaten belegen; ES-Nachtslot 03:00 laeuft ab 26.12. als Test |
| Formate | „Such dir einen aus“ 2,24 · Frosch springt nicht 1,51 · Nur einer lebt 1,27 · Veraenderung 1,10 (20 Hits von 88) | ausbauen |
| | Zahnrad 1,01 (IG 1,5) · Glas 1,21 · Kinder-5-Sek (TT 2,2) | halten |
| | Split Brain 1,00, 1 Hit aus 70, Watch 9 s | aus Januar/Februar tauschen |
| | Zahl fehlt (Skip +21), Goldenes Geschenk (+20), T-/Kreis-Puzzle (+12), Ein Strich (+12), Buchstabe (+7) | KILL |
| 5 Pruefungen | laengste Watchtime aller Formate (19,3 s), Skip 4 Punkte unter Median, aber Views nur Mittel (10 Hits von 90) | neuer 3D-Look + Einstiegs-Test, siehe unten |
YouTube-Alter (25.11.–25.12.): 35–44 ist ueberall gross (DE 31, EN 28, ES 29, FR 32 %), ES juenger (25–34 30 %, 13–17 nur 7 %), EN/DE 13–17 mit 19/15 %. PT keine Daten. Alter gibt es nur je Kanal, nicht je Video.

## TEST 11: „5 Pruefungen“ – welcher Einstieg zieht? (Diyar 25.12. 22:43) – Start 27.12.
- Baukasten hq3d/nachbau/pruef4 (3 Raetsel + Emoji + Teilen, 3D). Einstieg = erste Pruefung; alle ausser c/i ohne Titelkarte.
- becher: a, k · wort/farbe: b · emoji mit Titel: c, i (+ pruef3 20.01.) · pause: d, l · wuerfel: e · simon: f · fehlt: g · anders: h · gold: j
- Messen: IG Skip-Rate gegen Sprach-Median, IG/FB Watchtime, Views-Index je Plattform. Urteil je Einstieg erst ab 2 Folgen ODER 1 Folge × 5 Sprachen mit gleichem Bild (≥4 von 5 besser). Gewinner-Einstieg wird Standard, Verlierer kommt nach hinten.
