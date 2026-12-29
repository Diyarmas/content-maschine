# qc_auto.sh : fertige Clips der Fuell-Schlange der Reihe nach pruefen (Rand, Bogen, Abhoeren)
exec 9>/tmp/qca.lock; flock -n 9 || exit
while :; do for n in $(grep -v "^-" /home/claude/b16/km_ok.txt | tr ' ' '_'); do [ -f /tmp/hx/qc_$n.jpg ] || [ ! -f /home/claude/voice/out/stm_${n}_fr.mp4 ] || (cd /home/claude/hq/jahr; bash qk.sh $n </dev/null >>/tmp/hx/qca.log 2>&1); done; sleep 20; done
