cd /home/claude/hq/jahr
for c in lebt3_tasse8 pruef4_ee; do bash schau.sh $c 3 > /tmp/hx/schau_$c.txt 2>&1; ( cd /home/claude/laden; bash auf.sh s-$(echo $c|tr _ -) /home/claude/voice/out "stm_${c}_{l}.mp4" ) >> /tmp/hx/schau_$c.txt 2>&1; echo "FERTIG $c $(date +%H:%M)"; done; echo AB5ENDE
