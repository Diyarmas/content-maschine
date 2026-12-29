# ueberspringt fertige Clips (Logs q1/q2/q3)
F(){ grep -hq "^FERTIG $1 " /tmp/hx/q*.log; }
r(){ s=$1; shift; for x in "$@"; do F ${x%%=*} || bash /home/claude/b16/nb.sh $s $x; done; }
if [ "$1" = 1 ]; then
r 1 lampen_7=13.6@0.5 goldjagd_16=14@0.9:60,330,960 echo_26=8@4.36:30,560,1020
for x in 21 25 31 19; do F errate_$x || bash /home/claude/b16/errate.sh $x; done
r 1 land_marokko=27@9:60,560,960 land_griechenland=27@9:60,560,960 land_portugal=27@9:60,560,960 land_indien=27@9:60,560,960
for x in 26 32 27 33 28 22 34 37 30 5 8 14; do F errate_$x || bash /home/claude/b16/errate.sh $x; done
else r 2 blind_salzig=13@12.4:60,340,960 vier_38=3.3@1.0 zweimal_x32=11@3.32:60,520,960; fi
