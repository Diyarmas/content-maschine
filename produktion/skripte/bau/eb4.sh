# eb.sh <eins_satz|blind_satz> … : rendern, pruefen, Titelbild, hochladen (eins: Titelbild ab Bild 1; blind: Bild 12,4 s mit halbvoller Liste)
O=/home/claude/voice/out
for c in "$@"; do f=${c%%_*}; v=${c#*_}; cd /home/claude/content-maschine/produktion/hq3d; OHNE_RAND=1 flock /tmp/r3.lock node r3.mjs "nachbau/$f.html?v=$v" "$O/stm_${c}_{l}.mp4" > /tmp/hx/$c.txt 2>&1
case $f in eins) k="9.6 @0.1:0,345,1080";; blind) k="13 @12.4:60,340,960";; regen) k="13 @2.6:20,372,1040";; zweimal) k="11 @2.05:60,520,960";; esac
cd /home/claude/hq/jahr; bash schau.sh $c $k > /tmp/hx/schau_$c.txt 2>&1; for q in 1 2; do ( cd /home/claude/laden; bash auf.sh s-$f-$v $O "stm_${c}_{l}.mp4" ) >> /tmp/hx/schau_$c.txt 2>&1; tail -1 /tmp/hx/schau_$c.txt | grep -q "5 von 5" && break; sleep 20; done; echo "FERTIG $c $(date +%H:%M)"; done; echo EBENDE
