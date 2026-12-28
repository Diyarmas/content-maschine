# wandel3.sh <v>… : 3D-Veraenderungsvideos rendern (3D einmal, 5 Sprachen)
cd /home/claude/content-maschine/produktion/hq3d; O=/home/claude/voice/out
while pgrep -f "b16/pruef4.sh" >/dev/null; do sleep 15; done
for v in "$@"; do grep -q "^$v ok" /home/claude/b16/wandel3_ok.txt 2>/dev/null && continue
while [ $(df --output=avail / | tail -1) -lt 700000 ]; do sleep 60; done
NA=$(python3 -c "import json;print(int(json.load(open('/home/claude/hq/w/wandel3.json'))['end']*30)+1)")
node cache3.mjs "nachbau/wandel3.html?v=$v&l=de" cw$v 0 1 $NA -1 | tail -1
for l in de en es pt fr; do o=$O/stm_wandel3_${v}_$l.mp4; [ -f $o ] || { node r2.mjs "nachbau/wandel3.html?v=$v&l=$l&c=cw$v" video $O/teil_w$v$l.mp4 && ffmpeg -nostdin -v error -y -i $O/teil_w$v$l.mp4 -c:v copy -af "loudnorm=I=-14:TP=-1.5:LRA=11,aresample=44100" -c:a aac -b:a 160k -movflags +faststart $o; rm -f $O/teil_w$v$l.mp4; }; done
n=$(ls $O/stm_wandel3_${v}_??.mp4 | wc -l); echo "$v $n Dateien $(date +%H:%M)"; [ $n = 5 ] && { echo "$v ok" >> /home/claude/b16/wandel3_ok.txt; rm -rf /home/claude/hq/w/cw$v; }; done; echo WANDEL_FERTIG
