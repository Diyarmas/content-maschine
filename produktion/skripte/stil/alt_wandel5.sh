# wandel5.sh <welt>… : Wimmelbild-Veraenderung rendern, je 5 Sprachen
cd /home/claude/content-maschine/produktion/hq3d; O=/home/claude/voice/out
for v in "$@"; do grep -q "^$v ok" /home/claude/b16/wandel5_ok.txt 2>/dev/null && continue
while [ $(df --output=avail / | tail -1) -lt 700000 ]; do sleep 60; done
for l in de en es pt fr; do o=$O/stm_wandel5_${v}_$l.mp4; [ -f $o ] || { node r2.mjs "nachbau/wandel5.html?v=$v&l=$l" video $O/teil_5$v$l.mp4 && ffmpeg -nostdin -v error -y -i $O/teil_5$v$l.mp4 -c:v copy -af "loudnorm=I=-14:TP=-1.5:LRA=11,aresample=44100" -c:a aac -b:a 160k -movflags +faststart $o; rm -f $O/teil_5$v$l.mp4; }; done
n=$(ls $O/stm_wandel5_${v}_??.mp4 | wc -l); echo "$v $n Dateien $(date +%H:%M)"; [ $n = 5 ] && echo "$v ok" >> /home/claude/b16/wandel5_ok.txt; done; echo W5_FERTIG
