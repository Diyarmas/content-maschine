# lebt3.sh <folge>… : „Nur einer lebt“ rendern, je 5 Sprachen
cd /home/claude/content-maschine/produktion/hq3d; O=/home/claude/voice/out
for v in "$@"; do grep -q "^$v ok" /home/claude/b16/lebt3_ok.txt 2>/dev/null && continue
while [ $(df --output=avail / | tail -1) -lt 700000 ]; do sleep 60; done
for l in de en es pt fr; do o=$O/stm_lebt3_${v}_$l.mp4; [ -f $o ] || { python3 al_audio.py $v $l >/dev/null; node r2.mjs "nachbau/lebt3.html?v=$v&l=$l" video $O/teil_l$v$l.mp4 && ffmpeg -nostdin -v error -y -i $O/teil_l$v$l.mp4 -c:v copy -af "loudnorm=I=-14:TP=-1.5:LRA=11,aresample=44100" -c:a aac -b:a 160k -movflags +faststart $o; rm -f $O/teil_l$v$l.mp4 /home/claude/hq/w/al${v}_$l.wav; }; done
n=$(ls $O/stm_lebt3_${v}_??.mp4 | wc -l); echo "$v $n Dateien $(date +%H:%M)"; [ $n = 5 ] && echo "$v ok" >> /home/claude/b16/lebt3_ok.txt; done; echo LEBT_FERTIG
