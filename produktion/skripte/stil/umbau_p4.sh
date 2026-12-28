# umbau_p4.sh: 5-Pruefungen-Folgen, die mit den Bechern anfingen, neu mit Emoji zuerst (Diyar 27.12. 14:48). Ueberspringt Fertige.
cd /home/claude/content-maschine/produktion/hq3d
for v in k m v ad al at au av; do grep -q "^$v ok" /home/claude/b16/pruef4_ok.txt && continue
 python3 nachbau/pruef4_ton.py $v | tail -1; bash /home/claude/b16/pruef4.sh $v; rm -f /home/claude/hq/w/pruef4_${v}_??.wav; done; echo UMBAU_FERTIG
