# nq.sh: arbeitet /home/claude/b16/nq.txt Zeile fuer Zeile ab (r3 <seite> <v> | r2 <seite> <v>), danach Sicherheitsrand
O=/home/claude/voice/out; exec 7>/tmp/nq.lock; flock -n 7 || exit
while true; do Z=$(sed -n 1p /home/claude/b16/nq.txt); [ -z "$Z" ] && break; set -- $Z
 while pgrep -x node -a | grep -q "nachbau/gold.html"; do sleep 4; done
 cd /home/claude/content-maschine/produktion/hq3d
 if [ $1 = a3 ]; then while [ $2 != mord ] && ! grep -q ZWEIFERTIG /tmp/e28c.log; do sleep 5; done; python3 nachbau/erz_takt.py $2; python3 nachbau/erz_audio.py $2; node r3.mjs "nachbau/$2.html?v=$3" "$O/stm_$2_$3_{l}.mp4" 2>&1 | grep -v 404 | tail -3; elif [ $1 = r3s ]; then AF=anull node r3.mjs "nachbau/$2.html?v=$3" "$O/stm_$2_$3_{l}.mp4" 2>&1 | grep -v 404 | tail -3; elif [ $1 = r3 ]; then node r3.mjs "nachbau/$2.html?v=$3" "$O/stm_$2_$3_{l}.mp4" 2>&1 | grep -v 404 | tail -3; else bash /home/claude/b16/r2alle.sh $2 $3; fi
 for l in de en es pt fr; do F=$O/stm_$2_$3_$l.mp4; [ -f $F ] && ! ffprobe -v error -show_entries format_tags=comment $F | grep -q rand1 && bash /home/claude/content-maschine/produktion/skripte/rand/rand.sh $F >/dev/null 2>&1; done
 echo "$2 $3 fertig $(date +%H:%M) $(ls $O/stm_$2_$3_??.mp4 | wc -l)"; sed -i 1d /home/claude/b16/nq.txt
done
