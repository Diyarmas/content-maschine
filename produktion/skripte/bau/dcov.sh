exec 6>/tmp/schau.lock; flock 6
cd /home/claude/content-maschine/produktion/hq3d; rm -f /home/claude/cov/b/*
python3 cover_bau.py seil_d2 seil_d14 seil_d20 seil_d12 seil_d11 seil_d3 seil_d4 seil_d5 seil_d6 seil_d7 seil_d8 seil_d9
cp /home/claude/cov/bogen.jpg /tmp/hx/dbogen.jpg; ls /home/claude/cov/b
bash /home/claude/laden/cov.sh seil_d
echo DCOVENDE
