cd /home/claude/content-maschine/produktion/hq3d; O=/home/claude/voice/out
for z in "lebt3 herz3" "lebt3 kater0" "wandel5 donutk" "pick3w herz"; do set -- $z; n=$1_$2
flock /tmp/r3.lock timeout -k 5 2000 node r3.mjs "nachbau/$1.html?v=$2" "$O/stm_${n}hk_{l}.mp4" 2>&1 | grep -v 404 | tail -1
( cd /home/claude/laden; bash auf.sh s-hk-$1-$2 $O "stm_${n}hk_{l}.mp4" ); echo "FERTIG $n $(date +%H:%M)"; done; echo AB9ENDE
