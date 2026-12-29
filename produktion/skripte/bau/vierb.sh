# vier.sh <nr> … : „Stopp, wenn alle 4 passen“ rendern, pruefen, Titelbild (Bild ohne Treffer), hochladen
O=/home/claude/voice/out
for v in "$@"; do cd /home/claude/content-maschine/produktion/hq3d; AF=anull OHNE_RAND=1 flock /tmp/r3b.lock node r3.mjs "nachbau/vier.html?v=$v" "$O/stm_vier_${v}_{l}.mp4" > /tmp/hx/vier_$v.txt 2>&1
c=vier_$v; cd /home/claude/hq/jahr; bash schau.sh $c 3.3 @1.0 > /tmp/hx/schau_$c.txt 2>&1; for k in 1 2; do ( cd /home/claude/laden; bash auf.sh s-vier-$v $O "stm_${c}_{l}.mp4" ) >> /tmp/hx/schau_$c.txt 2>&1; tail -1 /tmp/hx/schau_$c.txt | grep -q "5 von 5" && break; sleep 20; done; echo "FERTIG $c $(date +%H:%M)"; done; echo VIERENDE
