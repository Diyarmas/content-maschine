O=/home/claude/voice/out; bash /home/claude/b16/r2alle.sh rubik 1
for l in de en es pt fr; do F=$O/stm_rubik_1_$l.mp4; [ -f $F ] && ! ffprobe -v error -show_entries format_tags=comment $F | grep -q rand1 && bash /home/claude/content-maschine/produktion/skripte/rand/rand.sh $F >/dev/null 2>&1; done; echo RUBIKFERTIG
