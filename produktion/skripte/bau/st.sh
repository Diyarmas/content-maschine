cd /home/claude/content-maschine/produktion
for n in ze mw1 mw2; do python3 nachaufnahme.py /home/claude/b16/st_$n.json --echt; done; echo STFERTIG
