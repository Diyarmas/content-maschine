# repar.sh : fertige, geplante Videos reparieren (Rand fuer lange Handys; pick3w zusaetzlich neuer Einstieg). Liste /home/claude/b16/repar.txt (eine Clip-Kennung je Zeile), Ergebnis hochgeladen, sha neu -> /home/claude/b16/repar_ok.txt; wiederaufnehmbar
exec 9>/tmp/repar.lock; flock -n 9 || exit
R=/home/claude/content-maschine/produktion/skripte/rand; D=/home/claude/hq/w/rep; mkdir -p $D
while :; do c=$(grep -vxFf <(cut -d' ' -f1 /home/claude/b16/repar_ok.txt) /home/claude/b16/repar.txt | head -1); [ -z "$c" ] && { echo REPAR_FERTIG; break; }
 F=0; for l in de en es pt fr; do Z=$D/stm_${c}_$l.mp4; [ -s $Z ] && ffprobe -v error -show_entries format_tags=comment -of csv=p=0 $Z | grep -q rand1 && continue
  S=$(python3 -c "import json;s=json.load(open('/home/claude/voice/shas.json')).get('stm_${c}_$l.mp4');print(s or json.load(open('/home/claude/hq/jahr/sha.json'))['$c'][0])"); curl -sf --retry 3 -o $Z https://raw.githubusercontent.com/Diyarmas/content-maschine/$S/stm_${c}_$l.mp4 || { F=1; echo "DL-FEHLER $c $l"; break; }
  case $c in pick3w_stein|pick3w_pilz) ;; pick3w_*) python3 $R/hooktausch.py $l $Z || F=1;; esac; $R/rand.sh $Z | grep FEHLER && F=1; case $c in jacke_*|springt_*) $R/oben.sh $Z | grep FEHLER && F=1;; esac; done
 [ $F = 0 ] && for l in de en es pt fr; do ffprobe -v error -show_entries format_tags=comment -of csv=p=0 $D/stm_${c}_$l.mp4 | grep -q rand1 || F=1; done
 [ $F = 0 ] && { ffmpeg -v error -y -ss 8 -i $D/stm_${c}_fr.mp4 -frames:v 1 -vf scale=270:-1 /tmp/hx/rep_$c.jpg; bash /home/claude/laden/auf.sh r-${c//_/-} $D "stm_${c}_{l}.mp4" | tail -1; H=$(python3 -c "import json;print(json.load(open('/home/claude/voice/shas.json'))['stm_${c}_de.mp4'])"); echo "$c $H" >> /home/claude/b16/repar_ok.txt; echo "$c ok $(date +%H:%M)"; } || { echo "$c FEHLER"; sed -i "/^$c\$/d" /home/claude/b16/repar.txt; echo $c >> /home/claude/b16/repar_fehler.txt; }
 rm -f $D/stm_${c}_??.mp4; done
