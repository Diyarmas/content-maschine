cd /home/claude/content-maschine/produktion; for n in 1 2 3 4; do python3 nachaufnahme.py /home/claude/voice/e28b$n.json --echt 2>&1 | grep -v "^$"; done; echo STIMMEFERTIG
