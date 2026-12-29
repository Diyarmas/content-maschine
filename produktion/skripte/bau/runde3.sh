# runde3.sh <v>… : „3 Runden“ richtig je Sprache (3D einmal als Cache, Texte je Sprache neu). LG="en es pt fr" fuer Teilmenge
cd /home/claude/content-maschine/produktion/hq3d; O=/home/claude/voice/out; W=/home/claude/hq/w; LG=${LG:-de en es pt fr}
exec 9>/tmp/runde3.lock; flock 9
for v in "$@"; do T=$(date +%s); [ -s $W/runde_${v}_fr.wav ] || python3 nachbau/runde_ton.py $v | tail -1
NA=$(python3 -c "import json;print(int(json.load(open('$W/runde_$v.json'))['end']*30)+1)"); rm -rf $W/cr$v
node cache3.mjs "nachbau/runde.html?v=$v&l=de" cr$v 0 1 $NA -1 | tail -1
for l in $LG; do node r2.mjs "nachbau/runde.html?v=$v&l=$l&c=cr$v" video $O/teil_$v$l.mp4 && ffmpeg -nostdin -v error -y -i $O/teil_$v$l.mp4 -c:v copy -af "loudnorm=I=-14:TP=-1.5:LRA=11,aresample=44100" -c:a aac -b:a 160k -movflags +faststart $O/stm_runde_${v}_$l.mp4; rm -f $O/teil_$v$l.mp4; done
rm -rf $W/cr$v $W/runde_${v}_??.wav; echo "$v ok" >> /home/claude/b16/runde3_ok.txt; grep -q "^$v ok" /home/claude/b16/runde_ok.txt || echo "$v ok" >> /home/claude/b16/runde_ok.txt; echo "$v fertig in $(( $(date +%s)-T ))s $(date +%H:%M)"; done; echo RUNDE3_FERTIG
