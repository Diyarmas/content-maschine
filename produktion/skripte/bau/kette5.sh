exec </dev/null; while pgrep -f "b16/kette4.sh" >/dev/null; do sleep 5; done; bash /home/claude/b16/alle.sh flaschen,flaschen,x "$@" > /home/claude/b16/alle6.log 2>&1
