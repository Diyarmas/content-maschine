while ! grep -q FAKTENDE /home/claude/b16/fakt.log; do sleep 10; done
sed 's/s-fakt-\$v/s-fakt2-$v/' /home/claude/b16/fakt.sh > /home/claude/b16/fakt_b.sh
bash /home/claude/b16/fakt_b.sh insel
