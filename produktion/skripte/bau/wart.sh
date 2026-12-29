# wart.sh <log> <spur> <clips…>: nach NBENDE im Log weiterbauen
L=$1;S=$2;shift 2;until grep -q NBENDE $L;do sleep 5;done;cd /home/claude/b16;bash nb.sh $S "$@"
