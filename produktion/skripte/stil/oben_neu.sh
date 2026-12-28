# Titel in Runde 2 / Hauptbild tiefer (Akzente und Umlaute waren oben abgeschnitten): Bild neu rendern, Ton aus der fertigen Datei uebernehmen, Rand, hochladen
exec 9>/tmp/oben_neu.lock; flock -n 9 || exit
D=/home/claude/hq/w/ob; W=/home/claude/hq/w; mkdir -p $D; R=/home/claude/content-maschine/produktion/skripte/rand; cd /home/claude/content-maschine/produktion/hq3d
for c in springt_frosch springt_hase springt_ente jacke_x springt_fuchs springt_huhn jacke_frosch springt_panda jacke_hund jacke_ente springt_baer springt_katze springt_hund; do grep -q "^$c " /home/claude/b16/oben_neu_ok.txt 2>/dev/null && continue
 s=${c%_*}; v=${c#*_}; p=sp_$v; [ $s = jacke ] && p=jk_$v; [ -f $W/$p.wav ] || ffmpeg -nostdin -v error -y -i $W/$p.flac $W/$p.wav
 F=0; for l in de en es pt fr; do Z=$D/stm_${c}_$l.mp4; [ -s $Z ] && ffprobe -v error -show_entries format_tags=comment -of csv=p=0 $Z | grep -q rand1 && continue
  Q=$(python3 -c "import json;s=json.load(open('/home/claude/voice/shas.json'));print(s.get('stm_${c}_$l.mp4','')+'/stm_${c}_$l.mp4' if '$c'!='jacke_x' else s['stm_nt_jacke_$l.mp4']+'/stm_nt_jacke_$l.mp4')")
  curl -sf --retry 3 -o $D/alt_$l.mp4 https://raw.githubusercontent.com/Diyarmas/content-maschine/$Q || { F=1; echo "DL-FEHLER $c $l"; break; }
  nice -n 2 node r2.mjs "nachbau/$s.html?l=$l&v=$v" video $D/teil_$l.mp4 2>&1 | grep -v 404
  a=$(ffprobe -v error -count_packets -select_streams v -show_entries stream=nb_read_packets -of csv=p=0 $D/teil_$l.mp4); b=$(ffprobe -v error -count_packets -select_streams v -show_entries stream=nb_read_packets -of csv=p=0 $D/alt_$l.mp4); [ $((a-b)) -le 3 ] && [ $((b-a)) -le 3 ] || { F=1; echo "LAENGE $c $l $a $b"; break; }
  ffmpeg -nostdin -v error -y -i $D/teil_$l.mp4 -i $D/alt_$l.mp4 -map 0:v -map 1:a -c copy -map_metadata -1 -movflags +faststart $Z; $R/rand.sh $Z | grep FEHLER && F=1; rm -f $D/teil_$l.mp4 $D/alt_$l.mp4; done
 [ $F = 0 ] && { ffmpeg -nostdin -v error -y -ss 14 -i $D/stm_${c}_es.mp4 -frames:v 1 -vf scale=270:-1 /tmp/hx/on_$c.jpg; bash /home/claude/laden/auf.sh n-${c//_/-} $D "stm_${c}_{l}.mp4" | tail -1; echo "$c $(date +%H:%M)" >> /home/claude/b16/oben_neu_ok.txt; } || echo "$c FEHLER"; rm -f $D/*; done; echo OBEN_NEU_FERTIG
