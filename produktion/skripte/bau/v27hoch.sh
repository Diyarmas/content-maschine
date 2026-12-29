# v27hoch.sh : fertige Titelbilder aus cov/v27 hochladen (aelter als 1 Min, ohne Seil-Posts bis zur Neufassung)
exec 6>/tmp/schau.lock; flock 6; cd /home/claude/cov/v27; rm -f /home/claude/cov/b/*; find . -name 'tb_*.jpg' -exec cp {} /home/claude/cov/b/ \;
ls /home/claude/cov/b | wc -l; bash /home/claude/laden/cov.sh v27-$(date +%H%M)
