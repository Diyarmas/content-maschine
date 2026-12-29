cd /home/claude/hq/jahr
for c in wandel5_mspielk wandel5_mschatzr wandel5_eulek lebt3_schnee2 pruef4_ed; do bash schau.sh $c 3 > /tmp/hx/schau_$c.txt 2>&1; ( cd /home/claude/laden; bash auf.sh s-$(echo $c|tr _ -) /home/claude/voice/out "stm_${c}_{l}.mp4" ) >> /tmp/hx/schau_$c.txt 2>&1; echo "FERTIG $c $(date +%H:%M)"; done; echo AB5ENDE
