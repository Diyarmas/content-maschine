# rakete.sh : Bausteinrakete in Vollaufloesung (setzt nach Abbruch fort), danach Ton + Zusammenbau DE
exec 8>/tmp/rakete.lock; flock -n 8 || exit 0
[ -f /home/claude/rk/Rakete_Pause_DE.mp4 ] && exit 0
B=/home/claude/content-maschine/produktion/blender
/home/claude/bl/v/bin/python3 $B/rakete.py /home/claude/rk/voll 0 252 75 12 8>&- >> /home/claude/rk/voll.log 2>&1
[ $(ls /home/claude/rk/voll/????.jpg | wc -l) = 252 ] && python3 $B/rakete_ton.py /home/claude/rk/ton.wav && python3 $B/rakete_bau.py /home/claude/rk/voll /home/claude/rk/ton.wav /home/claude/rk/fertig.tmp.mp4 de && mv /home/claude/rk/fertig.tmp.mp4 /home/claude/rk/Rakete_Pause_DE.mp4
