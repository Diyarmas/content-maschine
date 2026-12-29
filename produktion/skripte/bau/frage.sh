# frage.sh <k>… : Kurz-Fangfragen aus szenen.js (3D einmal, 5 Sprachen) -> stm_<k>3_x_<l>.mp4
cd /home/claude/content-maschine/produktion/hq3d; O=/home/claude/voice/out
for k in "$@"; do grep -qx "$k ok" /home/claude/b16/frage_ok.txt 2>/dev/null && continue
read NA NB <<< $(python3 -c "
import json;Z=[json.load(open(f'/home/claude/hq/w/gesch_f_${k}_{l}.json')) for l in ('de','en','es','pt','fr')];print(int(max(z['loes'] for z in Z)*30)+2,int(max(z['end']-z['loes'] for z in Z)*30)+2)")
node cache3.mjs "nachbau/${k}3.html?l=de" ca_$k 0 1 $NA $NB | tail -1
for l in de en es pt fr; do o=$O/stm_${k}3_x_$l.mp4; [ -f $o ] || { node r2.mjs "nachbau/${k}3.html?l=$l&c=ca_$k" video $O/teil_$k$l.mp4 && ffmpeg -nostdin -v error -y -i $O/teil_$k$l.mp4 -c:v copy -af "loudnorm=I=-14:TP=-1.5:LRA=11,aresample=44100" -c:a aac -b:a 160k -movflags +faststart $o; rm -f $O/teil_$k$l.mp4; }; done
n=$(ls $O/stm_${k}3_x_??.mp4 | wc -l); echo "$k $n Dateien $(date +%H:%M)"; [ $n = 5 ] && { echo "$k ok" >> /home/claude/b16/frage_ok.txt; rm -rf /home/claude/hq/w/ca_$k; }; done; echo FRAGE_FERTIG
