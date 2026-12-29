while pgrep -x bash -a | grep -qE "b16/(errate|vier)\.sh"; do sleep 15; done
bash /home/claude/b16/errate.sh 1 2 3 4 6 ; bash /home/claude/b16/vier.sh 1 2 3; echo NACHENDE
