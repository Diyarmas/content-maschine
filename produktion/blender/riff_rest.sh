cd /home/claude/content-maschine/produktion/blender;P=/home/claude/bl/v/bin/python;Z=../hq3d/nachbau/riff;T=/home/claude/riff
[ -f $T/fbg.png ] || $P riff.py $T/fbg.png 100 80 0 bg
for i in 0 1 2 3 4 5 6 7 8 9 ti kr; do n=$i; [ ${#i} = 1 ] && n=i$i; convert $T/f$i.png -channel RGB -gamma 1.1 -modulate 103,108 +channel $Z/$n.png; done; convert $T/fbg.png -gamma 1.1 -modulate 104,112 -quality 94 $Z/bg.jpg; touch $T/done
