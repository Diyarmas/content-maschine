# kette13.sh : Mischwelten (pick3w, wandel4) + A/B-Aufbauten „Was veraendert sich“ (wandel5 k/r) – im Wechsel
while pgrep -f "b16/kette12.sh" >/dev/null && [ $(cut -d' ' -f1 /proc/loadavg | cut -d. -f1) -gt 9 ]; do sleep 20; done
B="bash /home/claude/b16"
$B/wandel5.sh katerk ballr; $B/pick3w.sh mtier; $B/wandel4.sh mlecker; $B/wandel5.sh donutk euler; $B/pick3w.sh mlecker; $B/wandel4.sh mtier; $B/wandel5.sh dinok spukr; $B/pick3w.sh mschatz; $B/wandel4.sh mgarten; $B/wandel5.sh robok planetr; $B/pick3w.sh mspiel; $B/wandel4.sh mschatz; $B/wandel5.sh eisk herzr; $B/pick3w.sh mgarten; $B/wandel4.sh mspiel; $B/wandel5.sh monsterk hutr pilzk tasser tassek kuerbisr
