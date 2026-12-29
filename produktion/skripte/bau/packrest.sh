cd /home/claude/hq/w
for f in *.wav; do case "$f" in lampen*|show_f2*) continue;; esac
 g="${f%.wav}.flac"; [ -e "$g" ] && continue
 ffmpeg -v error -nostdin -y -i "$f" -c:a flac -compression_level 5 "$g.t.flac" </dev/null || { rm -f "$g.t.flac"; continue; }
 a=$(ffmpeg -v error -nostdin -i "$f" -f md5 -c:a pcm_s16le - </dev/null); b=$(ffmpeg -v error -nostdin -i "$g.t.flac" -f md5 -c:a pcm_s16le - </dev/null)
 sf=$(ffprobe -v error -show_entries stream=codec_name -of csv=p=0 "$f")
 if [ "$a" = "$b" ] && [ "$sf" = pcm_s16le ]; then mv "$g.t.flac" "$g"; rm "$f"; else rm -f "$g.t.flac"; echo "BLEIBT $f $sf"; fi
done; echo PACKENDE
