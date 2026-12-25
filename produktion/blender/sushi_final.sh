cd /home/claude/content-maschine/produktion/blender;P=/home/claude/bl/v/bin/python;Z=../hq3d/nachbau/sushi
for i in 0 1 2 3 4 5 6 7 8 9; do $P sushi.py $Z/i$i.png 100 72 $i item; done; $P sushi.py $Z/gl.png 100 72 0 glocke; $P sushi.py $Z/ka.png 100 72 0 katze; $P sushi.py /home/claude/sushi/bg.png 100 80 0 bg; convert /home/claude/sushi/bg.png -quality 95 $Z/bg.jpg; touch /home/claude/sushi/done
