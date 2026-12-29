exec 6>/tmp/schau.lock; flock 6
cd /home/claude/content-maschine/produktion/hq3d; rm -f /home/claude/cov/b/*; python3 cover_bau.py pruef4_eb@31 | tail -1; cp /home/claude/cov/bogen.jpg /tmp/hx/eb.jpg; bash /home/claude/laden/cov.sh pruef4_eb3
flock -u 6
cd /home/claude/hq/jahr
for c in pruef4_ec lebt3_kuerbis6 lebt3_kaktus1 lebt3_falter5; do bash schau.sh $c 3 > /tmp/hx/schau_$c.txt 2>&1; ( cd /home/claude/laden; bash auf.sh s-$(echo $c|tr _ -) /home/claude/voice/out "stm_${c}_{l}.mp4" ) >> /tmp/hx/schau_$c.txt 2>&1; echo "FERTIG $c $(date +%H:%M)"; done; echo AB4ENDE
