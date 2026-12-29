# kette10.sh : neue Welten kaefer/tasse/haus/kuerbis – erst „Such dir einen aus“, dann „Nur einer lebt“, dann „Was verändert sich“
bash /home/claude/b16/pick3w.sh kaefer tasse haus kuerbis
while pgrep -f "b16/lebt3.sh planet8" >/dev/null; do sleep 10; done
bash /home/claude/b16/lebt3.sh kaefer2 tasse3 haus1 kaefer0 tasse6 haus6 kaefer4 tasse0 haus4 kuerbis0 kuerbis2 kuerbis5
while pgrep -f "b16/wandel4.sh koffer" >/dev/null; do sleep 10; done
bash /home/claude/b16/wandel4.sh kaefer tasse haus kuerbis
