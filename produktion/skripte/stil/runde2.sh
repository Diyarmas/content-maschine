# runde2.sh <v>… : wie runde.sh, erzeugt Ton erst kurz vorher und loescht WAVs danach (Platz)
cd /home/claude/content-maschine/produktion/hq3d; O=/home/claude/voice/out; W=/home/claude/hq/w
while pgrep -f "b16/runde.sh" >/dev/null; do sleep 20; done
for v in "$@"; do grep -q "^$v ok" /home/claude/b16/runde_ok.txt 2>/dev/null && continue
exec 9>/tmp/runde_$v.lock; flock -n 9 || { echo "$v laeuft schon"; continue; }; grep -q "^$v ok" /home/claude/b16/runde_ok.txt && continue
while [ $(df --output=avail / | tail -1) -lt 700000 ]; do sleep 60; done
python3 nachbau/runde_ton.py $v | tail -1
NA=$(python3 -c "import json;print(int(json.load(open('$W/runde_$v.json'))['end']*30)+1)")
node cache3.mjs "nachbau/runde.html?v=$v&l=de" cr$v 0 1 $NA -1 | tail -1
for l in de en es pt fr; do [ -f $O/stm_runde_${v}_$l.mp4 ] || { node r2.mjs "nachbau/runde.html?v=$v&l=$l&c=cr$v" video $O/teil_$v$l.mp4 && ffmpeg -nostdin -v error -y -i $O/teil_$v$l.mp4 -c:v copy -af "loudnorm=I=-14:TP=-1.5:LRA=11,aresample=44100" -c:a aac -b:a 160k -movflags +faststart $O/stm_runde_${v}_$l.mp4; rm -f $O/teil_$v$l.mp4; }; done
n=$(ls $O/stm_runde_${v}_??.mp4 | wc -l); echo "$v $n Dateien $(date +%H:%M)"; [ $n = 5 ] && { echo "$v ok" >> /home/claude/b16/runde_ok.txt; rm -rf $W/cr$v $W/runde_${v}_??.wav; }; done; echo RUNDE2_FERTIG
