# zweiter Arbeiter: Sprachen von hinten
cd /home/claude/content-maschine/produktion/hq3d; O=/home/claude/b16/out; n=$1; c=$2
for l in fr pt es; do o=$O/neu_${n}_x_$l.mp4; [ -f $o ] || [ -f $O/teil_${n}_$l.mp4 ] && continue; node r2.mjs "nachbau/$n.html?l=$l&c=$c" video $O/teil_${n}_$l.mp4 && mv $O/teil_${n}_$l.mp4 $o && echo fertig $n $l $(date +%T); done
