cd /home/claude/content-maschine/produktion/hq3d
for c in "$@"; do ( exec 6>/tmp/schau.lock; flock 6; rm -rf /home/claude/cov/b/*; python3 cover_bau.py zweimal_$c@2.87:60,520,960; cp /home/claude/cov/bogen.jpg /tmp/hx/zc_$c.jpg; bash /home/claude/laden/cov.sh zw2-$c ); done
