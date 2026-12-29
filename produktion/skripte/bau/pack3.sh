# pack3.sh <muster…> : WAVs -> FLAC (md5-geprueft), nur fuer Clips, die fertig gerendert sind
cd /home/claude/hq/w
for f in "$@"; do [ -e "$f" ] || continue; g="${f%.wav}.flac"; [ -e "$g" ] || { ffmpeg -v error -nostdin -y -i "$f" -c:a flac -compression_level 5 -f flac "$g.t" && mv "$g.t" "$g"; }
a=$(ffmpeg -v error -nostdin -i "$f" -f md5 -c:a pcm_s16le - ); b=$(ffmpeg -v error -nostdin -i "$g" -f md5 -c:a pcm_s16le - ); [ -n "$a" ] && [ "$a" = "$b" ] && rm "$f"; done
