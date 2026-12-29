# nach2.sh : fehlende Einzelfassungen nachrendern (nach den Hauptketten)
while pgrep -f "b16/pick3w.sh koffer" >/dev/null; do sleep 5; done
bash /home/claude/b16/pick3w.sh pilz >> /home/claude/b16/pick3w.log 2>&1
while pgrep -f "b16/lebt3.sh kater0" >/dev/null; do sleep 10; done
bash /home/claude/b16/lebt3.sh monster3 >> /home/claude/b16/lebt3.log 2>&1
