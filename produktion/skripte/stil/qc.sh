# qc.sh <clip> … : vollstaendige Clips (5 Sprachen) -> Standbogen qc_neu.jpg (ES) + Abhoeren in qc_neu.txt
O=/home/claude/voice/out; F=(); a=(); n=0
for x in "$@"; do [ $(ls $O/stm_${x}_*.mp4 2>/dev/null | wc -l) = 5 ] || { echo "fehlt $x"; continue; }
 for q in $O/stm_${x}_*.mp4; do E=$(ffmpeg -v error -i $q -f null - 2>&1 | wc -l); [ $E = 0 ] && [ $(stat -c %s $q) -gt 1000000 ] || echo "KAPUTT $q ($E)"; done; F+=($O/stm_${x}_*.mp4)
 D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 $O/stm_${x}_es.mp4)
 ffmpeg -v error -y -i $O/stm_${x}_es.mp4 -vf "fps=22/$D,scale=140:-1,tile=11x2" -frames:v 1 /home/claude/b16/qc_$x.jpg; a+=(-i /home/claude/b16/qc_$x.jpg); n=$((n+1)); done
[ $n -gt 1 ] && ffmpeg -v error -y "${a[@]}" -filter_complex vstack=$n /home/claude/b16/qc_neu.jpg || cp /home/claude/b16/qc_$x.jpg /home/claude/b16/qc_neu.jpg
cd /home/claude/content-maschine/produktion; python3 -u skripte/qc/hoer.py "${F[@]}" 2>&1 | cut -c1-300
