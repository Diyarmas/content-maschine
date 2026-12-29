# mixs.sh <welt> … : mix-Clips rendern (5 Sprachen), pruefen + Titelbild + hochladen
O=/home/claude/voice/out
for v in "$@"; do cd /home/claude/content-maschine/produktion/hq3d; OHNE_RAND=1 flock /tmp/r3.lock node r3.mjs "nachbau/mix.html?v=$v" "$O/stm_mix_${v}_{l}.mp4" > /tmp/hx/mix_$v.txt 2>&1
c=mix_$v; cd /home/claude/hq/jahr; bash schau.sh $c 1.4 @1.4:20,440,1040 > /tmp/hx/schau_$c.txt 2>&1; for k in 1 2; do ( cd /home/claude/laden; bash auf.sh s-mix-$v $O "stm_${c}_{l}.mp4" ) >> /tmp/hx/schau_$c.txt 2>&1; tail -1 /tmp/hx/schau_$c.txt | grep -q "5 von 5" && break; sleep 20; done; echo "FERTIG $c $(date +%H:%M)"; done; echo MIXENDE
