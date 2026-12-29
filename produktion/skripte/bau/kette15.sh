# kette15.sh : pick3w 3. Staffel (gemischte Welten)
exec 8>/tmp/kette15.lock; flock -n 8 || exit 0
bash /home/claude/b16/alle5.sh pick3w mwg mreise mgrusel mdessert mwinter mchamp 8>&- >> /home/claude/b16/kette15.log 2>&1
