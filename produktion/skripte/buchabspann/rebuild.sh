#!/bin/bash
# rebuild.sh <in.mp4> <old_outro_sec> <new_outro.mp4> <out.mp4>
set -e
IN=$1; OLD=$2; NEW=$3; OUT=$4
D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$IN")
L=$(python3 -c "print(round($D-$OLD,3))")
ffmpeg -nostdin -loglevel error -y -t $L -i "$IN" -i "$NEW" -filter_complex "[0:v]scale=1080:1920,fps=30,setsar=1,format=yuv420p[v0];[1:v]scale=1080:1920,fps=30,setsar=1,format=yuv420p[v1];[0:a]aresample=44100,aformat=channel_layouts=stereo,apad,atrim=0:$L,asetpts=N/SR/TB[a0];[1:a]aresample=44100,aformat=channel_layouts=stereo[a1];[v0][a0][v1][a1]concat=n=2:v=1:a=1[v][a]" -map "[v]" -map "[a]" -c:v libx264 -preset veryfast -crf 20 -maxrate 8M -bufsize 16M -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart "$OUT" < /dev/null
echo "$OUT orig=$L out=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$OUT")"
