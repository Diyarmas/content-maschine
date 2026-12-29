cd /home/claude/content-maschine/produktion/hq3d; O=/home/claude/voice/out
exec 8>/tmp/r3.lock; flock 8
for l in en es fr; do for q in 1 2; do OHNE_RAND=1 node r3.mjs "nachbau/raeder.html?v=1" "$O/stm_raeder_1_{l}.mp4" $l > /tmp/hx/raeder_$l.txt 2>&1 && break; sleep 5; done; echo "FERTIG $l $(ffprobe -v error -show_entries format=duration -of csv=p=0 $O/stm_raeder_1_$l.mp4) $(date +%H:%M)"; done; echo RAEENDE
