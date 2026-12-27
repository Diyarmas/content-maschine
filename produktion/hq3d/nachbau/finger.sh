cd /home/claude/content-maschine/produktion/hq3d; O=/home/claude/voice/out
for v in "$@"; do for l in de en es pt fr; do F=$O/stm_finger_${v}_$l.mp4; [ -f $F ] && continue
nice -n 3 node r2.mjs "nachbau/finger.html?v=$v&l=$l" video $O/teil_fg$v$l.mp4 && ffmpeg -nostdin -v error -y -i $O/teil_fg$v$l.mp4 -c:v copy -af "loudnorm=I=-14:TP=-1.5:LRA=11,aresample=44100" -c:a aac -b:a 160k -movflags +faststart $F; rm -f $O/teil_fg$v$l.mp4; echo "$v $l $(date +%H:%M)"; done; done; echo FINGER_FERTIG
