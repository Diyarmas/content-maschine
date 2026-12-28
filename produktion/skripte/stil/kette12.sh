# kette12.sh : Welten eule/schnecke/schnee/spuk – abwechselnd pick3w, lebt3, wandel4
while pgrep -f "b16/kette11.sh" >/dev/null; do sleep 10; done
B="bash /home/claude/b16"
$B/pick3w.sh eule; $B/lebt3.sh eule0 schnecke1; $B/pick3w.sh schnecke; $B/wandel4.sh eule; $B/lebt3.sh eule2 schnecke3
$B/pick3w.sh spuk schnee; $B/wandel4.sh schnecke; $B/lebt3.sh eule9 schnecke8 spuk3 schnee1; $B/wandel4.sh spuk schnee; $B/lebt3.sh spuk1 spuk8 schnee0 schnee7
