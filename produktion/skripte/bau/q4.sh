F(){ grep -hq "^FERTIG $1 " /tmp/hx/q*.log; }
for x in 26 32 27 33 28 22 34 37 30 14 8 5; do F errate_$x || AF=anull bash /home/claude/b16/nb.sh 2 errate_$x=5@9.5:20,250,1040; done
