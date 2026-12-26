#!/bin/bash
# Folge 1 rendern: Teile a 1000 Bilder, 2 parallel; am Ende Ton dran
cd /home/claude/content-maschine/produktion/hq3d; O=/home/claude/show/f1; N=$(python3 -c "import json;print(round(json.load(open('/home/claude/hq/w/show_f1.json'))['dur']*30))")
exec 9>/tmp/f1r.lock; flock -n 9 || exit 0
seq 0 1000 $((N-1)) | xargs -P 1 -I{} bash -c 'a={};e=$((a+1000));[ $e -gt '$N' ] && e='$N';for k in 1 2 3;do node show/rend.mjs "show/folge1.html?x=1&c=1" $a $e '$O'/$(printf %05d $a).mp4 9>&- >/tmp/f1r_$a.log 2>&1 && break;done'
ls $O/[0-9]*.mp4 | grep -v halb | sed "s/^/file '/;s/$/'/" > $O/l.txt
[ $(wc -l < $O/l.txt) -eq $(( (N+999)/1000 )) ] && ffmpeg -v error -y -f concat -safe 0 -i $O/l.txt -i /home/claude/hq/w/show_f1.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -movflags +faststart /home/claude/show/Brandts_Raetselshow_Folge1.halb.mp4 && mv /home/claude/show/Brandts_Raetselshow_Folge1.halb.mp4 /home/claude/show/Brandts_Raetselshow_Folge1.mp4
