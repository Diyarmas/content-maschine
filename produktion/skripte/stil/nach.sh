cd /home/claude/content-maschine/produktion/hq3d; O=/home/claude/voice/out
while pgrep -f "b16/pick3w.sh" >/dev/null; do sleep 5; done
node r2.mjs "nachbau/pick3w.html?v=boot&l=de" video $O/teil_pbootde.mp4 && ffmpeg -nostdin -v error -y -i $O/teil_pbootde.mp4 -c:v copy -af "loudnorm=I=-14:TP=-1.5:LRA=11,aresample=44100" -c:a aac -b:a 160k -movflags +faststart $O/stm_pick3w_boot_de.mp4; rm -f $O/teil_pbootde.mp4
python3 nachbau/runde_ton.py mx1 | tail -1
node r2.mjs "nachbau/runde.html?v=mx1&l=es" video $O/teil_mx1es.mp4 && ffmpeg -nostdin -v error -y -i $O/teil_mx1es.mp4 -c:v copy -af "loudnorm=I=-14:TP=-1.5:LRA=11,aresample=44100" -c:a aac -b:a 160k -movflags +faststart $O/stm_runde_mx1_es.mp4; rm -f $O/teil_mx1es.mp4; rm -f /home/claude/hq/w/runde_mx1_??.wav; echo "mx1 ok" >> runde_ok.txt; echo NACH_FERTIG
