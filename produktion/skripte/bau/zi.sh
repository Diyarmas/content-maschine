cd /home/claude/content-maschine/produktion/hq3d; O=/home/claude/voice/out
for l in "$@"; do OHNE_RAND=1 flock /tmp/r3.lock node r3.mjs "nachbau/zimmer.html?v=1" "$O/stm_zimmer_1_{l}.mp4" $l > /tmp/hx/zimmer_$l.txt 2>&1; echo "FERTIG $l $(ffprobe -v error -show_entries format=duration -of csv=p=0 $O/stm_zimmer_1_$l.mp4) $(date +%H:%M)"; done; echo ZIENDE
