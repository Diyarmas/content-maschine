# qk.sh <clip>: Dateipruefung + Bogen + Tonspur (unabhaengig von spaeterem Loeschen), Abhoeren im Hintergrund -> /tmp/hx/o_<clip>.txt
exec 8>/tmp/qk.lock; flock 8
O=/home/claude/voice/out; x=$1; cd /tmp/hx
for l in de en es pt fr; do (cd /home/claude/content-maschine/produktion/klang; python3 klang.py $x $l $O/stm_${x}_$l.mp4); done # eigene Schnitt-Effekte (Diyar 27.12.)
[ -f /home/claude/b16/ohne_rand_${x%_*} ] || bash /home/claude/content-maschine/produktion/skripte/rand/rand.sh $O/stm_${x}_??.mp4 # nur Rand; Fortschrittsbalken von Diyar am 27.12. 02:46 zurueckgenommen
for l in de en es pt fr; do E=$(ffmpeg -v error -i $O/stm_${x}_$l.mp4 -f null - 2>&1 | wc -l); [ $E = 0 ] || echo "KAPUTT $l $E"; ffmpeg -v error -y -i $O/stm_${x}_$l.mp4 -vn -ac 1 -ar 16000 stm_${x}_$l.wav; done
D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 $O/stm_${x}_es.mp4); ffmpeg -v error -y -i $O/stm_${x}_es.mp4 -vf "fps=22/$D,scale=140:-1,tile=11x2" -frames:v 1 qc_$x.jpg
case $x in advent*|kiste*|oder*|fehlt*|folge*|eins*|blind*|zweimal*|regen*|stoppwas*|fakt*|mix*|leben*|memo*|bahn*|handy*|leser*) echo "$x ohne Sprecher" > /tmp/hx/o_$x.txt; echo "$x $D"; exit;; esac
while [ $(free -m | awk '/Mem/{print $7}') -lt 2600 ]; do sleep 5; done; python3 /home/claude/hq/jahr/tonref.py $x > /tmp/hx/o_$x.txt 2>&1 || { cd /home/claude/content-maschine/produktion; nohup python3 -u skripte/qc/hoer.py /tmp/hx/stm_${x}_*.wav > /tmp/hx/o_$x.txt 2>&1 & }
echo "$x $D"
