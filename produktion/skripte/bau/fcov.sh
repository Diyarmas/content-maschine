# fcov.sh <v…> : Titelbild folge_<v> bei Frage „Nummer 2“ neu, damit Figur 2 nicht zu sehen ist (Figur 1, @0.2)
cd /home/claude/content-maschine/produktion/hq3d; exec 6>/tmp/schau.lock; flock 6; rm -rf /home/claude/cov/b/*; mkdir -p /home/claude/cov/b
A=(); for v in "$@"; do A+=("folge_$v@${T:-0.2}:40,420,1000"); done
python3 cover_bau.py "${A[@]}" 2>&1 | tail -2; cp /home/claude/cov/bogen.jpg /tmp/hx/fcov.jpg; bash /home/claude/laden/cov.sh fcov-$(date +%H%M%S)
