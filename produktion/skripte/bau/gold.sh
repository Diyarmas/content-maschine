# gold.sh <v> … : Goldjagd rendern (Spur 1), pruefen, Titelbild (goldene Figur sichtbar, Anfang), hochladen
O=/home/claude/voice/out
for v in "$@"; do c=goldjagd_$v; cd /home/claude/content-maschine/produktion/hq3d; OHNE_RAND=1 flock /tmp/r3.lock node r3.mjs "nachbau/goldjagd.html?v=$v" "$O/stm_${c}_{l}.mp4" > /tmp/hx/$c.txt 2>&1
cd /home/claude/hq/jahr; bash schau.sh $c 14 @0.9:60,330,960 > /tmp/hx/schau_$c.txt 2>&1; for q in 1 2; do ( cd /home/claude/laden; bash auf.sh s-gold-$v $O "stm_${c}_{l}.mp4" ) >> /tmp/hx/schau_$c.txt 2>&1; tail -1 /tmp/hx/schau_$c.txt | grep -q "5 von 5" && break; sleep 20; done; echo "FERTIG $c $(date +%H:%M)"; done; echo EBENDE
