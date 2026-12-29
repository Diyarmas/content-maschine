# sw.sh <satz> … : „Stopp! Was bekommst du?“ rendern, pruefen, Titelbild, hochladen
O=/home/claude/voice/out
for v in "$@"; do cd /home/claude/content-maschine/produktion/hq3d; OHNE_RAND=1 flock /tmp/r3.lock node r3.mjs "nachbau/stoppwas.html?v=$v" "$O/stm_stoppwas_${v}_{l}.mp4" > /tmp/hx/stoppwas_$v.txt 2>&1
c=stoppwas_$v; cd /home/claude/hq/jahr; bash schau.sh $c 3.27 @0.433:130,480,820 > /tmp/hx/schau_$c.txt 2>&1; for k in 1 2; do ( cd /home/claude/laden; bash auf.sh s-stoppwas-$v $O "stm_${c}_{l}.mp4" ) >> /tmp/hx/schau_$c.txt 2>&1; tail -1 /tmp/hx/schau_$c.txt | grep -q "5 von 5" && break; sleep 20; done; echo "FERTIG $c $(date +%H:%M)"; done; echo SWENDE
