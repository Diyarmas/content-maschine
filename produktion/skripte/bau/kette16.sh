# kette16.sh : pick3w 4. Staffel (Themenwelten)
exec 8>/tmp/kette16.lock; flock -n 8 || exit 0
bash /home/claude/b16/alle5.sh pick3w mbunt mparty mall msommer mschach mkoenig mgeschenk mglueck 8>&- >> /home/claude/b16/kette16.log 2>&1
