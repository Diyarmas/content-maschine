cd /home/claude/content-maschine/produktion/blender;P=/home/claude/bl/v/bin/python;Z=../hq3d/nachbau/riff;T=/home/claude/riff
for i in 0 1 2 3 4 5 6 7 8 9; do $P riff.py $T/f$i.png 100 72 $i fisch; done; $P riff.py $T/fti.png 100 72 0 tinte; $P riff.py $T/fkr.png 100 72 0 krake; $P riff.py $T/fbg.png 100 80 0 bg
for i in 0 1 2 3 4 5 6 7 8 9 ti kr; do convert $T/f$i.png -channel RGB -gamma 1.1 -modulate 103,108 +channel $Z/$( [ ${#i} = 1 ] && echo i$i || echo $i ).png; done; convert $T/fbg.png -gamma 1.1 -modulate 104,112 -quality 94 $Z/bg.jpg; touch $T/done
