# pack.sh : fertige Zwischen-Tonspuren verlustfrei als FLAC ablegen (bitgenau geprueft), nur dann WAV entfernen
cd /home/claude/hq/w; n=0
for f in $(find . -maxdepth 1 \( -name 'runde_*.wav' -o -name 'pick_*.wav' -o -name 'gesch*.wav' -o -name 'wandel3*.wav' -o -name 'zweiter3*.wav' -o -name 'rubik*.wav' -o -name 'winkel*.wav' -o -name 'summe*.wav' -o -name 'show_f1.wav' \) -mmin +60 -printf '%f\n' | grep -vE 'runde_(ta4|fe4)_'); do
 [ "$(ffprobe -v error -show_entries stream=codec_name -of csv=p=0 $f)" = pcm_s16le ] || continue
 g=${f%.wav}.flac; ffmpeg -nostdin -v error -y -i $f -c:a flac $g || { rm -f $g; continue; }
 a=$(ffmpeg -nostdin -v error -i $f -f s16le - | md5sum); b=$(ffmpeg -nostdin -v error -i $g -f s16le - | md5sum)
 if [ "$a" = "$b" ]; then rm -f $f; n=$((n+1)); else rm -f $g; fi
done; echo gepackt $n; df -h /home | tail -1
