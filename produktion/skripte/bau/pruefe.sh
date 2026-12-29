# pruefe.sh : alle FERTIG-Clips der Warteschlangen, deren Rendern NICHT mit „fertig 0“ endete (Speicherabbruch) oder deren Hochladen fehlt
cd /home/claude/b16
for c in $(cat eb*.log fakt*.log sw2.log 2>/dev/null | awk '/^FERTIG/{print $2}' | sort -u); do t=/tmp/hx/$c.txt; [ -f $t ] || continue; tail -3 $t | grep -q "^fertig 0" || echo "ABBRUCH $c"; s=/tmp/hx/schau_$c.txt; [ -f $s ] && { tail -1 $s | grep -q "5 von 5" || echo "UPLOAD $c"; }; done; echo PRUEFENDE
