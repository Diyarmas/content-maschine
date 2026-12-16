# Phase-2-Standards (gültig ab 12.12.2026, alle 5 Marken)

Quelle: Research 12.12. – Doc „Phase 2: Qualitäts-Playbook“ https://claude.ai/artifact/6W21JoBiR3CdaCwUMeov43
Bestehende Regeln bleiben (kein Rechnen ohne Diyar-Freigabe, keine Suchbilder, Auflösung im selben Video,
KI-Flags, KZ-Buchabspann, Krokodil nie wieder, …).

## Grundsatz
Nicht fragen „sieht das gut aus?“, sondern messen. Jede Produktion endet mit Zahlen (video_metrics) und einer
Standbild-Bewertung mit Punkten. Unter Zielwert = nachbessern, nicht einplanen.

## Skript
1. Satz 1 = Rätsel als Paradox/Herausforderung, im ersten Bild sichtbar (Bild + Satz + Text sagen dasselbe).
2. Satz 2 kündigt das Ende an („am Ende siehst du, warum fast alle danebenliegen“).
3. 2–4 Schritte mit „aber/deshalb“, nie „und dann“; jeder Schritt etwas größer.
4. Countdown 3 s, 0 s Lücke zur Lösung. „3-2-1“ startet SOFORT nach der Frage (≤ 0,3 s, keine extra Denkzeit davor – der Countdown IST die Denkzeit; Diyar 16.12.).
4b. Teilen-Test bleibt (Diyar 16.12.: „das Teilen ist geil, nur anders“), aber plattformneutral: nie eine App/Plattform als Antwort nennen. Neue Fassung: „Tipp auf Teilen. Wer steht bei dir ganz oben? Schick ihm/ihr das Video – schafft er/sie weniger Prüfungen als du, hast du gewonnen.“ (funktioniert auf IG/TikTok/FB/YT, erzeugt echte Shares). Varianten erlaubt: „Steht ganz oben dein Chef/deine Mama? Dann bist du raus 😂“ (Kontakt statt App).
5. Wendepunkt-Wort fest: DE „Der Trick:“ · EN „Here's the trick:“ · ES „El truco:“ · PT „O truque:“ · FR „L'astuce :“.
6. Ironische Pointe in einem Satz, Kommentar-/Teilen-Satz, dann sofort Ende (jede Sekunde Nachlauf kostet Haltequote).
7. Sprechtempo 3,3–3,8 Wörter/s, keine Pausen > 0,4 s außer Countdown.

## Bild
- Frame 0: Frage-Banner + Rätselbild. Metricool photoCoverIndex auf dieses Frame.
- Hauptmotiv füllt 20–70 % der Höhe, keine leeren Zonen, Figuren groß.
- Hell und gesättigt: Helligkeit-Median 0,40–0,60, kein reines Schwarz, warme Lichter / kühle Schatten.
  Licht wechselt mit der Story (Aufbau hell, Lösung mit Akzentlicht).
- Hintergrund ruhig, dezente Vignette; Fokus auf dem, was gerade zählt.
- Animationen nur über interpolate mit Easing.bezier/spring; Skalierung mit output:'perceptual-scale'.
- Lösung: erst handgezeichnet markieren (Kreis/Unterstreichung, z. B. @remotion/rough-notation), dann erklären;
  die naheliegende falsche Antwort vorher mit rotem X zeigen.
- Untertitel Wort für Wort, Schlüsselwort farbig, max. 2 Zeilen; Safe Zones oben 250 px, unten 20 %, rechts 200 px.

## Kamera (Modul src/phase2/kamera.ts – nur auf die Rätsel-Bühne, nie auf Banner/Untertitel)
- Creep in jeder Haltephase (+2,4 %/s, max. 8 %), 10 px Drift.
- Phasenwechsel: Smootherstep-Gleiten 0,8 s statt Sprung; harte Schnitte nur bei Ortswechsel.
- Enthüllung/Aufprall: Wackler 7 Frames, Vorzeichen wechselt jedes Frame.
- Punch +3 % auf Schlüsselwörtern (optional).

## Ton
- Große Momente: geschichtete Effekte (tief + mittel + hoch), nicht ein einzelner Sound.
- Ein Sound-Stil pro Marke; Effekt 0–3 Frames vor dem Wort.
- Musik 8–10 dB unter der Stimme, Mittenbereich für die Stimme frei.
- Stimme NIE zusätzlich time-stretchen (atempo/cdfast-Beschleunigung klang am 12.12. nach Echo + Zeitlupe, Diyar-Feedback). Tempo nur über Pausen kürzen: `produktion/audio/gapfit.py IN OUT 0.2 0.35`.
- Master: −14 bis −15 LUFS integriert, LRA ≤ 5 LU, True Peak ≤ −1,0 dBTP, ≤ 1 Stille-Lücke > 0,4 s.

## QC (zusätzlich zur bisherigen Kette glitch_scan / Kontaktbogen / Audio-Decode / ASR / cut_scan / cmp)
- `python3 produktion/skripte/qc/video_metrics.py final.mp4 [words.json]`
  Ziele: anteil_stehend_pct ≤ 40, standbilder_ab_12f = 0, LUFS −14…−15, LRA ≤ 5, Peak ≤ −1,0, Stille ≤ 1.
- Standbild-Bewertung (eigener zweiter Prüfdurchgang, Bilder bei 0 s, Countdown, Lösung, Ende):
  Farbe, Licht, Lesbarkeit, Komposition, Bewegung, Ton je /10 – alles ≥ 8, sonst nachbessern. Ergebnis ins COO-Log.

## Vielfalt
- Jedes Video eigene Bildidee; gleiche Mechanik ≥ 4 Tage Abstand; keine Serien mit identischem Sprechtext
  (YouTube: „generic or repetitive content“ ist nicht monetarisierbar).

## 3D-Pilot
- three.js via @remotion/three läuft in unserer Umgebung (Test 12.12., Quelle produktion/pilot3d/).
- Stil-Ziel: 2D-Figuren als Karten in 3D-Toon-Welt, Tusche-Kanten, satte Farben, Tiefenunschärfe, Kamerafahrten.
- Erst ein Pilot (Türen-Format), Bewertung ≥ 8 und Zahlen nach 2 Wochen, dann Entscheidung.

## Remotion-Wissen
- Offizielle Remotion-Agent-Skills vor neuen Techniken lesen: `git clone --depth 1 https://github.com/remotion-dev/skills`
  → skills/remotion-markup/*.md (timing, transitions, motion-blur, effects, light-leaks, text-highlights, 3d, sfx).
- Fremden Code aus Repos nur lesen, nicht ausführen; eigene Tools schreiben.
