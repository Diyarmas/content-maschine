# errate.sh <nr> … : je Land rendern (5 Sprachen), pruefen + Titelbild + hochladen
O=/home/claude/voice/out
for v in "$@"; do cd /home/claude/content-maschine/produktion/hq3d; AF=anull OHNE_RAND=1 flock /tmp/r3.lock node r3.mjs "nachbau/errate.html?v=$v" "$O/stm_errate_${v}_{l}.mp4" > /tmp/hx/err_$v.txt 2>&1
c=errate_$v; cd /home/claude/hq/jahr; bash schau.sh $c 5 @9.5:20,250,1040 > /tmp/hx/schau_$c.txt 2>&1; for k in 1 2; do ( cd /home/claude/laden; bash auf.sh s-errate-$v $O "stm_${c}_{l}.mp4" ) >> /tmp/hx/schau_$c.txt 2>&1; tail -1 /tmp/hx/schau_$c.txt | grep -q "5 von 5" && break; sleep 20; done; echo "FERTIG $c $(date +%H:%M)"; done; echo ERRENDE
