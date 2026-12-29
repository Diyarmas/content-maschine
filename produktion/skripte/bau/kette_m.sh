# kette_m.sh : Fuell-Schlange ab Maerz 2027 (27.12.). Zeilen in liste_m.txt „<serie> <folge>“, der Reihe nach, Anhaengen genuegt; pruef4 mit eigener Tonspur
exec 9>/tmp/km.lock; flock -n 9 || exit
while :; do n=$(grep -vxFf /home/claude/b16/km_ok.txt /home/claude/b16/liste_m.txt | head -1); [ -z "$n" ] && { sleep 20; continue; }
set -- $n; if [ $1 = pruef4 ]; then cd /home/claude/content-maschine/produktion/hq3d; python3 nachbau/pruef4_ton.py $2 | tail -1; bash /home/claude/b16/pruef4.sh $2; rm -f /home/claude/hq/w/pruef4_${2}_??.wav; else bash /home/claude/b16/alle5.sh $n; fi
grep -q "^$2 ok" /home/claude/b16/$1_ok.txt && echo "$n" >> /home/claude/b16/km_ok.txt || { echo "$n FEHLER" >> /home/claude/b16/km_fehler.txt; echo "$n" >> /home/claude/b16/km_ok.txt; }; done
