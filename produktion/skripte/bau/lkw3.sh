cd /home/claude/content-maschine/produktion/hq3d
for l in de es en pt fr; do o=/home/claude/b16/out/neu_lkw3_x_$l.mp4; [ -f $o ] && continue; date +%T; node r2.mjs "nachbau/lkw3.html?l=$l" video /home/claude/b16/out/teil_lkw3_$l.mp4 && mv /home/claude/b16/out/teil_lkw3_$l.mp4 $o && echo fertig $l $(date +%T); done
