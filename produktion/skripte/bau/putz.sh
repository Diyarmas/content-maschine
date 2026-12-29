# putz.sh : raeumt nur eigene Zwischenstaende auf (fertige r3_-Ordner, WAVs fertiger Clips -> FLAC geprueft)
cd /home/claude/hq/w
for d in r3_*; do n=${d#r3_}; grep -qs "FERTIG $n " /tmp/hx/*.log && rm -rf "$d"; done
exit 0 # WAVs nur von Hand packen: Clips werden manchmal unter gleichem Namen neu gerendert
 g="${f%.wav}.flac"; [ -e "$g" ] || { ffmpeg -v error -nostdin -y -i "$f" -c:a flac -compression_level 5 "$g.t.flac" && mv "$g.t.flac" "$g"; }
 a=$(ffmpeg -v error -nostdin -i "$f" -f md5 -c:a pcm_s16le - ); b=$(ffmpeg -v error -nostdin -i "$g" -f md5 -c:a pcm_s16le - ); [ "$a" = "$b" ] && rm "$f"; done; done
echo PUTZENDE; df -h / | tail -1
