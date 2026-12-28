# alle5.sh <wandel4|wandel5|pick3w|lebt3> <folge>… : EIN Bild-Rendern fuer alle 5 Sprachen (r3.mjs), Text/Marke als Ebene
S=$1; shift; cd /home/claude/content-maschine/produktion/hq3d; O=/home/claude/voice/out; OK=/home/claude/b16/${S}_ok.txt
for v in "$@"; do grep -q "^$v ok" $OK 2>/dev/null && continue
[ $S = runde ] && { bash /home/claude/b16/runde3.sh $v; continue; }  # runde.html kann keine Textebene -> nie ueber r3
while [ $(df --output=avail / | tail -1) -lt 600000 ]; do sleep 60; done
[ $S = pick3w ] && python3 nachbau/pick_audio.py $v >/dev/null
[ $S = lebt3 ] && for l in de en es pt fr; do python3 al_audio.py $v $l >/dev/null; done
for q in /home/claude/hq/w/wandel3*_??.flac; do [ $S = lebt3 ] || [ -s ${q%.flac}.wav ] || ffmpeg -nostdin -v error -y -i $q ${q%.flac}.wav; done
T=$(date +%s); for k in 1 2 3; do [ -f $O/stm_${S}_${v}_fr.mp4 ] && break; flock /tmp/r3.lock timeout -k 5 2000 node r3.mjs "nachbau/$S.html?v=$v" "$O/teil_${S}_${v}_{l}.mp4" && for l in de en es pt fr; do mv $O/teil_${S}_${v}_$l.mp4 $O/stm_${S}_${v}_$l.mp4; done; rm -f $O/teil_${S}_${v}_??.mp4; done
[ $S = lebt3 ] && rm -f /home/claude/hq/w/al${v}_??.wav
n=$(ls $O/stm_${S}_${v}_??.mp4 2>/dev/null | wc -l); echo "$S $v $n Dateien $(date +%H:%M) in $(( $(date +%s)-T ))s"; [ $n = 5 ] && echo "$v ok" >> $OK; done
