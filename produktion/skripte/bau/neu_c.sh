# neu_c.sh <clip> <datum> <M|N|A|E> … : hochladen in Reihe
cd /home/claude/hq/jahr
while [ $# -gt 0 ]; do case $3 in M) Z="07:00 02:00 03:00 08:00 07:30";; N) Z="12:00 07:00 12:00 13:00 12:00";; A) Z="17:00 19:00 17:00 17:30 17:00";; E) Z="21:00 13:00 21:00 21:00 21:00";; esac
flock /tmp/neuc.lock bash neu.sh $1 $2 $Z; echo "FERTIG $1"; shift 3; done; echo UPFERTIG
