# pruef4.sh <v>… : rendert Folgen (3D einmal, Texte je Sprache), prueft Laenge, laedt hoch, raeumt Zwischenbilder weg
cd /home/claude/content-maschine/produktion/hq3d; O=/home/claude/voice/out
for v in "$@"; do grep -q "^$v ok" /home/claude/b16/pruef4_ok.txt 2>/dev/null && continue
NA=$(python3 -c "import json;print(int(json.load(open('/home/claude/hq/w/pruef4_$v.json'))['end']*30)+1)")
flock /tmp/r2.lock node cache3.mjs "nachbau/pruef4.html?v=$v&l=de" cp4$v 0 1 $NA -1 | tail -1
for l in de en es pt fr; do [ -f $O/stm_pruef4_${v}_$l.mp4 ] || { flock /tmp/r2.lock node r2.mjs "nachbau/pruef4.html?v=$v&l=$l&c=cp4$v" video $O/teil_$v$l.mp4 && ffmpeg -nostdin -v error -y -i $O/teil_$v$l.mp4 -c:v copy -af "loudnorm=I=-14:TP=-1.5:LRA=11,aresample=44100" -c:a aac -b:a 160k -movflags +faststart $O/tmp_$v$l.mp4 && mv $O/tmp_$v$l.mp4 $O/stm_pruef4_${v}_$l.mp4; rm -f $O/teil_$v$l.mp4; }; done
n=$(ls $O/stm_pruef4_${v}_??.mp4 | wc -l); echo "$v $n Dateien $(date +%H:%M)"; [ $n = 5 ] && { echo "$v ok" >> /home/claude/b16/pruef4_ok.txt; rm -rf /home/claude/hq/w/cp4$v; }; done; echo PRUEF4_FERTIG
