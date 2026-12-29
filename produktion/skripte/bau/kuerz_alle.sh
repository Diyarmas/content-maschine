# kuerz_alle.sh : Glaeser/Zahnrad auf 3-2-1 kuerzen + Rand, Ergebnis stm_kz_<n>_<l>.mp4 (wiederaufnehmbar)
exec 9>/tmp/kuerz.lock; flock -n 9 || exit
cd /home/claude/content-maschine; O=/home/claude/voice/out; R=produktion/skripte/rand; D=/home/claude/hq/w/kz; mkdir -p $D
declare -A P=([de]=knobelzeit/Knobelzeit [en]=riddletime/RiddleTime [es]=horadeacertijos/HoraDeAcertijos [pt]=horadacharada/HoraDaCharada [fr]=heuredesenigmes/HeureDesEnigmes)
for n in Glaeser_Verstopft Glaeser_DreiFallen Zahnrad_Riemen Zahnrad_Riesenrad Glaeser_Verbunden Zahnrad_Sechs Zahnrad_Linkshaenger Zahnrad_Doppelriemen Zahnrad_Kreuzriemen Zahnrad_Zweikreuz; do for l in es de en pt fr; do
 [ $n = Glaeser_Verstopft ] && [ $l != es ] && continue; Z=$O/stm_kz_${n}_$l.mp4; [ -s $Z ] || [ -e $D/fertig_${n}_$l ] && continue
 p=${P[$l]}_$n.mp4; c=$(grep " $p$" /home/claude/b16/kz_quellen.txt | cut -d' ' -f1); git show $c:$p > $D/q.mp4 && python3 $R/kuerz.py $l $D/q.mp4 $D/t.mp4 && $R/rand.sh $D/t.mp4 && mv $D/t.mp4 $Z && touch $D/fertig_${n}_$l; echo "$n $l $(date +%H:%M)"; done; done; echo KUERZ_FERTIG
