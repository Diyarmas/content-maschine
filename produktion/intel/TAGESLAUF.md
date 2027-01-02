# Tageslauf Rätsel-Intelligence
Auftrag Diyar 26.12.2026: täglich Metricool auslesen, Historie ergänzen (nie überschreiben), auswerten, Hypothesen prüfen, Empfehlungen anpassen. Geplante Videos bleiben stehen; schnell reagieren heißt: neue Variante bauen und vorziehen, geplante nach hinten schieben.
**Repo ist öffentlich: hier liegt nur Code. Zahlen, intel.db, analyse.json und Sicherungen NIE committen.** Daten liegen privat im Dashboard „Rätsel-Intelligence“ (Artefakt b30f660b-84ab-45c5-97d8-6adce46e0a55, https://claude.ai/artifact/P7Sn3v6QkLrXY5LmenzVY8).

1. **Datenbank holen**, falls `/home/claude/intel/intel.db` fehlt: db_get `sync/letzter` → `b64_id`; read_asset (id = b64_id, max_bytes 4194304). Die Antwort ist Text und wird wegen der Größe automatisch als Datei gespeichert → `python3 intel.py holen <diese Datei>` (dekodiert und importiert). ZIP-Dateien gibt read_asset nicht heraus, `zip_id` nicht mehr benutzen. Danach Videozahl mit `sync/letzter.videos` vergleichen. Stimmt sie nicht: abbrechen und melden, nichts hochladen.
2. **Startzeit merken** (`date +%s`), dann 20 Abrufe mit getAnalyticsDataByMetrics, `_save_result_to_file: true`, from = heute − 9 Tage, to = heute (montags zusätzlich ganze Historie ab 2026-11-01, bei „exceeds maximum“ Zeitraum halbieren). Marken: 7925556 de · 8100147 en · 8382915 es · 8441257 pt · 8586907 fr. Je Marke:
 - IG: IGRE02,03,04,06,07,10,11,12,21,23,24,25,27,28,29,30 + IGEV01,05,06,22,23,37,42,43,44
 - TK: TKPO02,03,05,06,07,08,09,10,11,13,14,16,17,18,19,20,21,23 + TKEV01,07,08,09,11,12,16,17
 - YT: YTVP02,04,05,06,07,08,09,10,11,12,17 + YTEV01,02,04,05,06
 - FB: FBRE02,03,05,06,07,08,10,11,12,13 + FBEV03,17,21,22,33,47,48,49
 Kommt eine Antwort direkt statt als Datei: unverändert als .txt in den Ergebnisordner legen.
3. `python3 intel.py laden <Ergebnisordner> --seit <Startzeit>` → `python3 intel.py pruefen`. Jede fehlende Marke/Plattform und jeder Fehler gehört in den Bericht. Nichts schönreden.
4. **Trends**: 2–3 Websuchen, höchstens 2 neue Funde mit `notiz.py trend` (belegt/vermutung, Quelle). Keine Wiederholungen (`notiz.py liste`).
5. `python3 analyse.py`. Offene Empfehlungen, deren Ergebnis messbar ist, mit `notiz.py ergebnis` abschließen; neue nur bei klarer Datenlage. Danach analyse.py nochmal.
5b. **Lernschritt (Diyar, 02.01.2027: die Analyse muss uns jeden Tag besser machen, ohne dass er fragt)**: `python3 lernen.py /home/claude/intel/intel.db zuordnung.json` (zuordnung.json = Feld zuordnung aus dem Dokument formate/zuordnung, nach dem Zuordnen neuer Videos). Dann das juengste Dokument der Sammlung `lernen` lesen und ein neues `lernen/<JJJJ-MM-TT>` mit Feld text schreiben, hoechstens 25 Zeilen:
   - REGELN: was HAELT, was WACKELT, was seit gestern gekippt ist (Zahlen dazu). Nur HAELT darf den Plan aendern.
   - NEU GELERNT: mindestens eine Frage untersuchen, die noch in keinem frueheren Dokument steht (z. B. erstes Wort, Anfangsbild, Emoji, Abstand zum gleichen Format, Uhrzeit je Sprache, Stimme gegen ohne Stimme, Thema, Titel). Auch „kein Unterschied“ ist ein Ergebnis. Zusammenhang nicht als Beweis verkaufen.
   - AENDERN: 1–3 konkrete Auftraege fuer schon geplante, fertige Videos (Datum, Sprache, Video, was genau: Einstieg, Titel, Tag, Plattform, Tausch) mit Grund.
   - GEPRUEFT: Auftraege frueherer Tage, deren Videos inzwischen gewertet sind: besser, gleich oder schlechter als der Normalwert des Formats? Was nichts bringt, zuruecknehmen.
   - Die zwei wichtigsten Saetze daraus auch an den Anfang des Berichts.
   - Montags zusaetzlich ZUSCHAUER (je Marke eigener Abruf, Verbindungen nie mischen): IGAG01,02,03 · IGDP01,02 · FBDP03,04 · YTDA01,02 · YTDG01,02 · YTTS01,02 (Quellen) · IGAC03,05 (Follower/Nicht-Follower) · IGPF01,04,11 (neue Follower JE VIDEO, am 02.01.2027 noch leer: jedes Mal probieren, sobald Werte kommen ist das die wichtigste Zahl). TikTok-Laender (TKDC) kamen leer. Als `zuschauer/<Datum>` ablegen, Veraenderung nennen, Folgen fuer Uhrzeit, Themen, Flaggen und Namen ableiten.
   Umgesetzt wird vom COO-Chat in der Tagesrunde; dieser Lauf aendert im Plan nichts.
6. **Sichern und Dashboard**: `python3 intel.py packen /home/claude/intel/sicherung_b64.json`. upload_asset analyse.json + sicherung_b64.json. db_get/db_write: `datasets/intel` (update: source.url, updated.at/by) und `sync/letzter` (set: b64_id, videos, messpunkte, stand, fehler). Zur Probe die neue Sicherung einmal mit read_asset lesen und mit INTEL_DIR=<leerer Ordner> `holen` testen.
7. **Bericht** (kurz, Deutsch): Stand, Konten 5, Plattformen 4, neue Videos, aktualisierte Werte, Lücken/Fehler; größte Veränderungen; beste/schwächste neue Videos (Beiträge ab 24 h, über alle Plattformen); geänderte Hypothesen; junge Ausbrecher; 1–3 konkrete Handlungen.

Regeln für die Auswertung
- Treffer = ≥ 5× Median gleicher Sprache+Plattform (9-Tage-Fenster), Videos ab 48 h. Median allein täuscht, weil wenige Ausreißer fast alle Aufrufe bringen.
- Instagram/TikTok nach 24 h bewerten (77–79 % der Aufrufe sind da), Facebook erst nach 72 h.
- Format erst als schlecht einstufen, wenn mehrere Sprachen UND Plattformen schwach sind.
- **Schnellreaktion**: Beitrag ≥ 5× normal und ≥ 1.000 Aufrufe nach 24 h auf mindestens einer Plattform, Format auch sonst mit Treffern → innerhalb von 48 h eine NEUE Variante (anderes Rätsel, andere Optik) in allen passenden Sprachen; der schwächste geplante Post dieser Tage rutscht nach hinten, nichts wird gelöscht. Entscheidung und Umsetzung macht der COO-Chat.
- Nicht lieferbar: TikTok Reichweite/Sehdauer/Completion/Saves/Quellen (leer), YouTube ~2 Tage verspätet, sekundengenaue Haltekurven, Facebook-Reels vor 29.11.
