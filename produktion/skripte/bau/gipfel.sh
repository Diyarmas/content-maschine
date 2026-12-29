cd /home/claude/content-maschine/produktion/hq3d; O=/home/claude/voice/out
for l in en de es pt fr; do F=$O/stm_gipfel_$l.mp4; [ -f $F ] && continue
nice -n 0 node r2.mjs "nachbau/gipfel.html?l=$l" video $O/teil_gip$l.mp4 && ffmpeg -nostdin -v error -y -i $O/teil_gip$l.mp4 -c:v copy -af "loudnorm=I=-14:TP=-1.5:LRA=11,aresample=44100" -c:a aac -b:a 160k -movflags +faststart $F; rm -f $O/teil_gip$l.mp4; echo "$l $(date +%H:%M)"; done; echo GIPFEL_FERTIG
