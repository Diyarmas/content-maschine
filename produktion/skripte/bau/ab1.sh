cd /home/claude/hq/jahr
for c in pruef4_ea pruef4_eb lebt3_tasse4 wandel5_bootk lebt3_schnecke5 wandel5_pilzr lebt3_kaefer1; do
 bash /home/claude/hq/jahr/schau.sh $c 3 > /tmp/hx/schau_$c.txt 2>&1
 ( cd /home/claude/laden; bash auf.sh s-$(echo $c|tr _ -) /home/claude/voice/out "stm_${c}_{l}.mp4" ) >> /tmp/hx/schau_$c.txt 2>&1
 echo "FERTIG $c $(date +%H:%M)"
done
echo AB1ENDE
