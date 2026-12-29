# t3.sh: Zimmer DE, Raeder je Sprache, Kolosseum je Sprache
cd /home/claude/content-maschine/produktion/hq3d; O=/home/claude/voice/out
r(){ OHNE_RAND=1 flock /tmp/r3.lock node r3.mjs "nachbau/$1.html?v=1" "$O/stm_$1_1_{l}.mp4" $2 > /tmp/hx/$1_$2.txt 2>&1; echo "FERTIG $1 $2 $(ffprobe -v error -show_entries format=duration -of csv=p=0 $O/stm_$1_1_$2.mp4) $(date +%H:%M)"; }
for a in "$@"; do r ${a%:*} ${a#*:}; done; echo T3ENDE
