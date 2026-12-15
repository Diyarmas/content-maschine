#!/bin/bash
# append_es.sh <in.mp4|url> <out.mp4>  (ES-Kurzabspann Hora de Acertijos)  -> KURZ-Abspann: Schlussbild bleibt stehen, Buch-Overlay + kurzer Satz (Diyar 11.12., Watchtime)
set -e
SRC="$1"; OUT="$2"; V="$3"; H=/home/claude/content-maschine/produktion/skripte/buchabspann
if [ "$V" = old ]; then OV=/home/claude/outro_s_ES.mov; A=$H/es/voice_es.wav; else OV=/home/claude/outro_s_ES2.mov; A=$H/es3/voice_tight.wav; fi
T=$(mktemp -d /tmp/as.XXXX)
if [[ "$SRC" == http* ]]; then curl -s -o $T/in.mp4 "$SRC"; else cp "$SRC" $T/in.mp4; fi
D=$(ffprobe -v error -select_streams v:0 -show_entries stream=duration -of default=nw=1:nk=1 $T/in.mp4 | head -1)
DO=$(ffprobe -v error -show_entries format=duration -of csv=p=0 $OV)
ffmpeg -nostdin -loglevel error -y -i $T/in.mp4 -i $OV -i $A -filter_complex "[0:v]scale=1080:1920,fps=30,setsar=1,tpad=stop_mode=clone:stop_duration=$DO,format=yuv420p[v0];[1:v]fps=30,setpts=PTS+$D/TB[ov];[v0][ov]overlay=0:0:eof_action=pass:format=auto,format=yuv420p[v];[0:a]aresample=44100,aformat=channel_layouts=stereo,apad,atrim=0:$D,afade=t=out:st=$(python3 -c "print(max(0,$D-0.04))"):d=0.04[a0];[2:a]aresample=44100,aformat=channel_layouts=stereo,loudnorm=I=-14:TP=-1.5,apad,atrim=0:$DO[a1];[a0][a1]concat=n=2:v=0:a=1[a]" -map "[v]" -map "[a]" -c:v libx264 -preset veryfast -crf 20 -maxrate 8M -bufsize 16M -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart "$OUT"
echo "$OUT in=$D out=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$OUT")"
