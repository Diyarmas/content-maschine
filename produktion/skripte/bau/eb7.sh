# eb5.sh <clip …> (eigener Zwischenname je Format): rendern, pruefen, Titelbild, hochladen
O=/home/claude/voice/out
for c in "$@"; do f=${c%%_*}; v=${c#*_}; cd /home/claude/content-maschine/produktion/hq3d; touch /home/claude/b16/ohne_rand_$f; OHNE_RAND=1 flock /tmp/r3b.lock node r3.mjs "nachbau/$f.html?v=$v" "$O/stm_${c}_{l}.mp4" > /tmp/hx/$c.txt 2>&1
case $f in advent) k="9.9 @0.1:40,372,1000";; kiste) k="11 @0.1:0,370,1080";; oder) k="12.5 @0.9:40,330,1000";; fehlt) k="11 @1.0:40,420,1000";; folge) k="11 @1.0:40,420,1000";; esac
cd /home/claude/hq/jahr; bash schau.sh $c $k > /tmp/hx/schau_$c.txt 2>&1; for q in 1 2; do ( cd /home/claude/laden; bash auf.sh s-$f-$v $O "stm_${c}_{l}.mp4" ) >> /tmp/hx/schau_$c.txt 2>&1; tail -1 /tmp/hx/schau_$c.txt | grep -q "5 von 5" && break; sleep 20; done; echo "FERTIG $c $(date +%H:%M)"; done; echo EBENDE
