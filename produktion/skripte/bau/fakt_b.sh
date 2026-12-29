# fakt.sh <thema> … : Fakten-Duell rendern, pruefen, Titelbild, hochladen
O=/home/claude/voice/out
for v in "$@"; do cd /home/claude/content-maschine/produktion/hq3d; OHNE_RAND=1 flock /tmp/r3.lock node r3.mjs "nachbau/fakt.html?v=$v" "$O/stm_fakt_${v}_{l}.mp4" > /tmp/hx/fakt_$v.txt 2>&1
c=fakt_$v; cd /home/claude/hq/jahr; bash schau.sh $c 11.3 @0.4:20,440,1040 > /tmp/hx/schau_$c.txt 2>&1; for k in 1 2; do ( cd /home/claude/laden; bash auf.sh s-fakt2-$v $O "stm_${c}_{l}.mp4" ) >> /tmp/hx/schau_$c.txt 2>&1; tail -1 /tmp/hx/schau_$c.txt | grep -q "5 von 5" && break; sleep 20; done; echo "FERTIG $c $(date +%H:%M)"; done; echo FAKTENDE
