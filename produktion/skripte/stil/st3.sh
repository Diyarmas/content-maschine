cd /home/claude/content-maschine/produktion
for n in a b c; do python3 nachaufnahme.py /home/claude/b16/st_neu_$n.json --echt; done; echo STFERTIG
