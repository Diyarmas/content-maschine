cd /home/claude/content-maschine/produktion/hq3d; O=/home/claude/b16/out
NA=$(python3 -c "import json;print(int(json.load(open('/home/claude/hq/w/pruef3_zeit.json'))['end']*30)+1)")
node cache3.mjs "nachbau/pruef3.html?l=de" cpr 0 1 $NA -1
for l in de en es pt fr; do node r2.mjs "nachbau/pruef3.html?l=$l&c=cpr" video $O/teil_pruef3_$l.mp4 && mv $O/teil_pruef3_$l.mp4 $O/neu_pruef3_x_$l.mp4 && echo fertig $l; done; echo PRUEF3_FERTIG
