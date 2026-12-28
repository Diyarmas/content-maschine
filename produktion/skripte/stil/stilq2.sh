# stilq.sh: 1:1-Vorlagen in Kanalfarben neu rendern (Liste stilq.txt: "<seite> <v> [titelbildzusatz]"), Ton = fertiger alter Ton (b16/ton). Danach QC-Blatt, Titelbild, Upload (Branch s-…), DE nach zeig
exec 7>/tmp/stilq2.lock; flock -n 7 || exit; O=/home/claude/voice/out; H=/home/claude/content-maschine/produktion/hq3d
while true; do Z=$(sed -n 1p /home/claude/b16/stilq2.txt); [ -z "$Z" ] && break; set -- $Z; c=$1; v=$2; n=${c}_$v; T0=$(date +%s)
 for l in de en es pt fr; do ffmpeg -nostdin -v error -y -i /home/claude/b16/ton/${n}_$l.m4a -ar 44100 /home/claude/hq/w/${n}_$l.wav; done
 rm -f $O/stm_${n}_??.mp4; cd $H; [ -f /home/claude/b16/ohne_rand_$c ] && export OHNE_RAND=1 || unset OHNE_RAND; for k in 1 2 3; do AF=anull node r3.mjs "nachbau/$c.html?v=$v" "$O/stm_${n}_{l}.mp4" > /tmp/r3_$c$v.log 2>&1; R=$?; grep -v 404 /tmp/r3_$c$v.log | tail -2; [ $R = 0 ] && break; [ $R = 3 ] && break; pkill -P $$ -x ffmpeg; rm -f $O/stm_${n}_??.mp4; sleep 40; done
 [ $(ls $O/stm_${n}_??.mp4 2>/dev/null | wc -l) = 5 ] || { rm -f $O/stm_${n}_??.mp4; bash /home/claude/b16/r2alle.sh $c $v; }
 for l in de en es pt fr; do F=$O/stm_${n}_$l.mp4; [ -f $F ] && [ ! -f /home/claude/b16/ohne_rand_$c ] && ! ffprobe -v error -show_entries format_tags=comment $F | grep -q rand1 && bash /home/claude/content-maschine/produktion/skripte/rand/rand.sh $F >/dev/null 2>&1; done
 cd /home/claude/hq/jahr; bash schau.sh $n 3 "${3:-}" 2>&1 | tail -1; cp $O/stm_${n}_de.mp4 /home/claude/zeig/ 2>/dev/null
 cd /home/claude/laden; bash auf.sh s-${n//_/-} $O "stm_${n}_{l}.mp4" | tail -1; rm -f /home/claude/hq/w/${n}_??.wav
 echo "FERTIG $n $(date +%H:%M) $(( $(date +%s)-T0 ))s"; sed -i 1d /home/claude/b16/stilq2.txt; done; echo STILQENDE
