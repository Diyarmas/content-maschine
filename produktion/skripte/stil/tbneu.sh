# tbneu.sh "<clip>@sek:x,y,w" : Titelbild neu bauen + hochladen -> /tmp/hx/tbn.jpg
cd /home/claude/content-maschine/produktion/hq3d; exec 6>/tmp/schau.lock; flock 6; rm -f /home/claude/cov/b/*; python3 cover_bau.py "$1"; cp /home/claude/cov/bogen.jpg /tmp/hx/tbn.jpg; c=${1%%[@:]*}; bash /home/claude/laden/cov.sh ${c//_/-}-t$(date +%H%M)
