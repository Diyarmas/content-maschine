# Stimmen-Bibliothek (wiederverwendbare Sprecher-Clips)

Ziel: Hit-Formate immer wieder neu bauen, **ohne neue ElevenLabs-Zeichen**. Alle Clips stammen aus bereits vertonten Videos (dieselben Stimmen wie immer: DE Christian, EN Eric, ES Iván, PT Matheus, FR Nicolas), unverändert geschnitten: keine Tempoänderung, kein Hall, nur 8 ms Fade-in / 30 ms Fade-out. Format FLAC, 44,1 kHz mono (verlustfrei, in ffmpeg und Remotion/Chrome abspielbar).

## Aufbau

```
stimmen_bib/<sprache>/index.json        Liste aller Clips
stimmen_bib/<sprache>/neutral/          objekt-neutral, in jedem passenden Format nutzbar
stimmen_bib/<sprache>/tracking_kueken/  nur für das Küken-Tracking (Küken, Fuchs, Eier)
stimmen_bib/<sprache>/tracking_fisch/   nur für Fisch-Tracking (Fisch, Tintenfisch)
stimmen_bib/<sprache>/tracking_perla/   (nur ES) Perlen-Tracking (Perle, Krake, Muscheln)
stimmen_bib/<sprache>/veraenderung/     Objekt-/Farbsätze aus „Was verändert sich“ (Lampe, Handtuch, Tasse …)
stimmen_bib/<sprache>/frosch/           „Welcher Frosch springt nicht“
stimmen_bib/<sprache>/nur_einer/        „Nur einer lebt“ (atmet/blinzelt)
stimmen_bib/<sprache>/farb_memory/      (nur DE) Farb-Memory
```

`index.json` je Eintrag: `datei`, `text` (Skripttext), `asr` (was faster-whisper „small“ im Clip hört), `asr_score` (0–1, Ähnlichkeit Skript↔ASR; Zahlen wie „fünfzehn“ vs. „15“ drücken den Wert, ebenso die schwache PT-Erkennung bei europäischem Akzent), `kategorie`, `formate` (wofür geeignet), `dauer_s`, `quelle` (Ursprungsaufnahme).

## Was ist neutral, was nicht?

- **neutral/**: Hooks und Abläufe ohne Objekt („Auf diesem Bild… verändert sich etwas.“, „Du hast fünfzehn Sekunden.“, „Schau genau hin!“, „Und los!“, „Die Lösung:“, Countdown „Drei. Zwei. Eins.“, „Zeit ist um!“, „Schreib die Koordinate/Nummer in die Kommentare!“, „Dann tippe doppelt!“, „Dann drück auf Speichern!“, „Nur einer von ihnen lebt!“, „Findest du ihn?“, „Fünf Prüfungen.“, „Prüfung eins: … Letzte Prüfung:“, „Halte den Kommentar-Button gedrückt.“ usw.).
  - Achtung Genus/Bezug: Es gibt Varianten mit er/sie/es bzw. ihn/es („Lass ihn/es nicht aus den Augen!“, „Er/Sie/Es hat sich die ganze Zeit verändert… ganz langsam.“, ES lo/la, FR le/la, PT o). Den Clip wählen, der zum neuen Objekt passt.
- **Format-Ordner**: nennen ein bestimmtes Tier/Objekt/eine Farbe. Nur für eine neue Variante **desselben** Formats mit **demselben** Objekt nutzen (z. B. neue Fisch-Tracking-Runde mit anderer Bahn: alle Fisch-Clips + neutrale Clips; die Lösungsnummer wird nur eingeblendet, nicht gesprochen).
- Bewusst **nicht** aufgenommen: Lösungs-Ansagen („E drei!“, „C drei!“, „Seil sechs!“, „Nummer acht“), einmalige Rätselfragen (Seil/Zahnrad/Name/„Lies laut vor“), Fakten-Sätze. Lösungen in neuen Varianten als Text/Grafik zeigen oder nach dem 25.12. kurz neu einsprechen.
- Buch-Abspann: nicht hier – der wird weiter mit `skripte/buchabspann/append_s.sh` (DE) bzw. `append_es.sh` (ES) angehängt.

## So baust du ein Video aus Clips

1. Szene/Animation planen und die Clip-Reihenfolge als Liste festlegen (Dateinamen aus `index.json`).
2. Tonspur zusammensetzen, mit Pausen aus Stille (keine Clips strecken!):
   ```bash
   L=de; B=produktion/stimmen_bib/$L
   # liste.txt: je Zeile "datei pause_danach_s"
   python3 - <<'PY'
   import subprocess
   parts=[l.split() for l in open('liste.txt') if l.strip()]
   inp=[];flt=[]
   for i,(f,p) in enumerate(parts):
       inp+=['-i',f'produktion/stimmen_bib/de/{f}']
       flt.append(f'[{i}]apad=pad_dur={p}[a{i}]')
   flt.append(''.join(f'[a{i}]' for i in range(len(parts)))+f'concat=n={len(parts)}:v=0:a=1[o]')
   subprocess.run(['ffmpeg','-y',*inp,'-filter_complex',';'.join(flt),'-map','[o]','-ar','44100','voice_tight.wav'],check=True)
   PY
   ```
3. Für Remotion-Timing die Startzeiten aus den Clip-Dauern + Pausen ableiten (Dauer steht in `index.json`), oder `words.json` neu per ASR erzeugen (`skripte/buchabspann/asr.py`).
4. Danach die normale Pipeline: Render → Kontaktbogen → Mix mit SFX/Musik (gleiche Lautheitskette wie immer) → ASR-Check der fertigen Tonspur → ggf. Buch-Abspann.

## Sofort baubar (ohne neue TTS)

| Format | Sprachen | Wie |
|---|---|---|
| Was verändert sich | DE EN ES PT FR | Neue Szene/neuer Ort, sich veränderndes Objekt = Lampe, Handtuch oder Tasse (dafür gibt es Farb-Sätze: Lampe rot→blau, Handtuch pink→türkis, Tasse orange→lila). Anderes Objekt → Auflösung nur als Einblendung, gesprochen nur der neutrale Teil („…hat sich die ganze Zeit verändert… ganz langsam. Das nennt man Veränderungsblindheit.“). |
| Tracking Fisch / Küken | DE EN ES PT FR | Neue Runde mit neuen Bahnen/Farben/Hintergrund; Nummer der Lösung nur eingeblendet. |
| Tracking Perle | ES | wie oben (Perlen-Clips nur auf Spanisch). |
| Nur einer lebt | DE EN ES PT FR | Jedes Tier/jede Figur (Hook ist neutral: „Nur einer von ihnen lebt! Findest du ihn?“); „Er atmet und blinzelt“ passt für männliche Nomen (DE), sonst weglassen; Koordinate nur einblenden. |
| Welcher Frosch springt nicht | DE EN ES PT FR | Frosch-Varianten komplett; für andere „bewegt sich nicht“-Motive fehlt nur der Hook (siehe unten). |
| 5 Prüfungen | DE EN ES PT | Rahmen (Intro, „Prüfung eins…Letzte Prüfung“, Emoji-Prüfung, Abschluss-CTA) ist da; die Fragen der einzelnen Prüfungen müssen als Text/Bild laufen oder neu eingesprochen werden. FR fehlt komplett. |
| Farb-Memory | DE | Rahmen + „Wie viele hattest du richtig?“; Farbfragen sind objekt-spezifisch und fehlen. |

## Nach dem 25.12. einmal neutral einsprechen (ca. 1.000 Zeichen gesamt)

- DE (176): „Welcher bewegt sich nicht?“ · „Merk dir deinen Favoriten!“ · „Wo ist er jetzt?“ · „Schau, was sich verändert hat!“ · „Die Lösung steht im Bild.“ · „A. B. C. D. E. F.“ · „Eins. Zwei. Drei. Vier. Fünf. Sechs.“
- EN (154): „Which one isn't moving?“ · „Remember your favorite!“ · „Where is it now?“ · „Look what changed!“ · „The answer is on screen.“ · „A. B. C. D. E. F.“ · „One. Two. Three. Four. Five. Six.“
- ES (161): „¿Cuál no se mueve?“ · „¡Recuerda tu favorito!“ · „¿Dónde está ahora?“ · „¡Mira lo que cambió!“ · „La solución está en la imagen.“ · „A. B. C. D. E. F.“ · „Uno. Dos. Tres. Cuatro. Cinco. Seis.“
- PT (156): „Qual deles não se mexe?“ · „Memoriza o teu favorito!“ · „Onde está agora?“ · „Vê o que mudou!“ · „A solução está na imagem.“ · „A. B. C. D. E. F.“ · „Um. Dois. Três. Quatro. Cinco. Seis.“
- FR (367, inkl. 5-Prüfungen-Rahmen): die 7 Sätze analog + „Cinq épreuves. Seuls cinq pour cent les réussissent toutes. Épreuve un : … Dernière épreuve :“ + „Reste appuyé sur le bouton commentaire. Et choisis ton emoji.“

Buchstaben/Zahlen einzeln einsprechen lassen und danach per Wort-Zeitstempel in Einzelclips schneiden → Lösungen wie „C drei“ ab dann frei kombinierbar.

## Neu generieren

Skripte in `_tools/` (Quellen = `voice_tight.wav` + `words.json` der Projektordner im Arbeitsverzeichnis, Pfade oben in `extract.py`): `extract.py` (Sätze + Wortzeiten) → `build.py` (Schnitt, Kategorien, bis zu 3 Varianten je Satz) → `verify.py` (ASR aller Varianten) → beste Variante je Satz behalten → `reverify.py` (ASR mit 0,5 s Vorlauf für schwache Werte). Logik: Satzgrenzen aus `log.txt`/`voice.txt`, Schnitt an Wort-Zeitstempeln mit halber Pause als Rand (max. 0,18 s davor / 0,22 s danach), Instanzen mit kollabierten Zeitstempeln werden verworfen.
