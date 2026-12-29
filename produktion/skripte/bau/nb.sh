# nb.sh <1|2> <clip>=<sek>@<titelsek[:x,y,w]> … : beliebige nachbau-Seite rendern, pruefen, Titelbild, hochladen (Spur 1 = r3.lock, 2 = r3b.lock)
O=/home/claude/voice/out; [ "$1" = 2 ] && K=/tmp/r3b.lock || K=/tmp/r3.lock; shift
for a in "$@"; do c=${a%%=*}; r=${a#*=}; k="${r%%@*} @${r#*@}"; f=${c%%_*}; v=${c#*_}; cd /home/claude/content-maschine/produktion/hq3d; OHNE_RAND=1 flock $K node r3.mjs "nachbau/$f.html?v=$v" "$O/stm_${c}_{l}.mp4" > /tmp/hx/$c.txt 2>&1
cd /home/claude/hq/jahr; bash schau.sh $c $k > /tmp/hx/schau_$c.txt 2>&1; for q in 1 2; do ( cd /home/claude/laden; bash auf.sh s-$f-$v $O "stm_${c}_{l}.mp4" ) >> /tmp/hx/schau_$c.txt 2>&1; tail -1 /tmp/hx/schau_$c.txt | grep -q "5 von 5" && break; sleep 20; done; echo "FERTIG $c $(date +%H:%M)"; done; echo NBENDE
