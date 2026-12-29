cd /home/claude/content-maschine/produktion/hq3d
for a in "$@"; do ( exec 6>/tmp/schau.lock; flock 6; rm -rf /home/claude/cov/b/*; python3 cover_bau.py "$a"; cp /home/claude/cov/bogen.jpg /tmp/hx/cn_${a%%@*}.jpg; timeout 100 bash /home/claude/laden/cov.sh ${a%%@*} ) 2>&1 | tail -n 1 | sed "s/^/${a%%@*} /"; done; echo COVENDE
