cd /home/claude/content-maschine/produktion/hq3d; O=/home/claude/voice/out
for v in 2 14 20 12 11 3 4 5 6 7 8 9; do [ -f $O/stm_seil_d${v}_de.mp4 ] && continue
 AF=loudnorm=I=-14:TP=-1.5:LRA=11,aresample=44100 flock /tmp/r3.lock timeout -k 5 900 node r3.mjs "nachbau/seil.html?v=d$v" "$O/teil_seil_d${v}_{l}.mp4" de > /tmp/hx/dk.log 2>&1 && mv $O/teil_seil_d${v}_de.mp4 $O/stm_seil_d${v}_de.mp4; echo "d$v $(date +%H:%M) $(ffprobe -v error -show_entries format=duration -of csv=p=0 $O/stm_seil_d${v}_de.mp4)"; done; echo DKENDE
