# kette6.sh : „5 Pruefungen“ r–z (Diyar 26.12. 16:29: Top-Formate zuerst; „3 Runden“ pausiert bis Zahlen da sind)
cd /home/claude/content-maschine/produktion/hq3d
for v in r s t u v w x y z aa ab ac ad ae af ag ah ai aj ak al am an ao ap aq ar as at au av aw ax ay az; do
 grep -q "^$v ok" /home/claude/b16/pruef4_ok.txt || { python3 nachbau/pruef4_ton.py $v | tail -1; bash /home/claude/b16/pruef4.sh $v; rm -f /home/claude/hq/w/pruef4_${v}_??.wav; }
done
bash /home/claude/b16/runde2.sh ta4 fe4; echo KETTE6_FERTIG
