#!/bin/bash
# usage: append.sh <video-url-or-file> <out.mp4>   -> hängt Buch-Abspann (DE) an
set -e
SRC="$1"; OUT="$2"; OUTRO=${3:-/home/claude/content-maschine/produktion/skripte/buchabspann/outro_de.mp4}
T=$(mktemp -d /tmp/ap.XXXX)
if [[ "$SRC" == http* ]]; then curl -s -o $T/in.mp4 "$SRC"; else cp "$SRC" $T/in.mp4; fi
D=$(ffprobe -v error -select_streams v:0 -show_entries stream=duration -of default=nw=1:nk=1 $T/in.mp4 | head -1)
HASA=$(ffprobe -v error -select_streams a -show_entries stream=index -of default=nw=1:nk=1 $T/in.mp4 | head -1)
if [ -z "$HASA" ]; then A0="anullsrc=r=44100:cl=stereo,atrim=0:$D[a0]"; else A0="[0:a]aresample=44100,aformat=channel_layouts=stereo,apad,atrim=0:$D,asetpts=N/SR/TB[a0]"; fi
ffmpeg -nostdin -loglevel error -y -i $T/in.mp4 -i $OUTRO -filter_complex "[0:v]scale=1080:1920,fps=30,setsar=1,format=yuv420p[v0];[1:v]scale=1080:1920,fps=30,setsar=1,format=yuv420p[v1];$A0;[1:a]aresample=44100,aformat=channel_layouts=stereo[a1];[v0][a0][v1][a1]concat=n=2:v=1:a=1[v][a]" -map "[v]" -map "[a]" -c:v libx264 -preset veryfast -crf 20 -maxrate 8M -bufsize 16M -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart "$OUT"
echo "$OUT in=$D out=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$OUT")"
