cd /home/claude/content-maschine/produktion/hq3d; O=/home/claude/voice/out
for l in de en es pt fr; do F=$O/stm_gedanke_$l.mp4; [ -f $F ] && continue
node r2.mjs "nachbau/gedanke.html?l=$l" video $O/teil_gd$l.mp4 && ffmpeg -nostdin -v error -y -i $O/teil_gd$l.mp4 -c:v copy -af "loudnorm=I=-14:TP=-1.5:LRA=11,aresample=44100" -c:a aac -b:a 160k -movflags +faststart $F; rm -f $O/teil_gd$l.mp4; echo "gedanke $l $(date +%H:%M)"; done; echo GEDANKE_FERTIG
