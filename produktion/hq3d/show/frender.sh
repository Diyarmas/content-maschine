#!/bin/bash
# frender.sh <folge> : Folge rendern, Teile a 1000 Bilder, 2 parallel, am Ende Ton dran -> /home/claude/show/Brandts_Raetselshow_Folge<n>.mp4
F=$1;cd /home/claude/content-maschine/produktion/hq3d; O=/home/claude/show/f$F; mkdir -p $O; N=$(python3 -c "import json;print(round(json.load(open('/home/claude/hq/w/show_f$F.json'))['dur']*30))")
exec 9>/tmp/f${F}r.lock; flock -n 9 || exit 0
seq 0 1000 $((N-1)) | xargs -P 2 -I{} bash -c 'a={};e=$((a+1000));[ $e -gt '$N' ] && e='$N';for k in 1 2 3;do node show/rend.mjs "show/folge'$F'.html?x=1&c=1" $a $e '$O'/$(printf %05d $a).mp4 9>&- >/tmp/f'$F'r_$a.log 2>&1 && break;done'
ls $O/[0-9]*.mp4 | grep -v halb | sed "s/^/file '/;s/$/'/" > $O/l.txt
Z=/home/claude/show/Brandts_Raetselshow_Folge$F
[ $(wc -l < $O/l.txt) -eq $(( (N+999)/1000 )) ] && ffmpeg -v error -y -f concat -safe 0 -i $O/l.txt -i /home/claude/hq/w/show_f$F.wav -map 0:v -map 1:a -c:v copy -af "volume=2.1dB,alimiter=limit=0.89:level=false" -c:a aac -b:a 192k -movflags +faststart $Z.halb.mp4 && mv $Z.halb.mp4 $Z.mp4 && echo FERTIG $Z.mp4
