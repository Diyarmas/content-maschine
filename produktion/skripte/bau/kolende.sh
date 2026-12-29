O=/home/claude/voice/out; T=/tmp/hx/kolt; mkdir -p $T; cd /home/claude/content-maschine/produktion/hq3d
for a in de:52 en:56 es:54 pt:50 fr:50; do l=${a%:*}; s=${a#*:}; f=$O/stm_kolosseum_1_$l.mp4; [ -f $T/$l.ok ] && continue
[ -f $T/e_$l.mp4 ] || node ende_neu.mjs "nachbau/kolosseum.html?v=1&l=$l" $((s*30)) $T/e_$l.mp4 || exit 1
rm -f $T/k_${l}_*; ffmpeg -v error -y -i $f -map 0:v -c copy -f segment -segment_times $((s-1)).5 -reset_timestamps 1 $T/k_${l}_%d.mp4
printf "file '%s'\nfile '%s'\n" $T/k_${l}_0.mp4 $T/e_$l.mp4 > $T/$l.txt; ffmpeg -v error -y -f concat -safe 0 -i $T/$l.txt -i $f -map 0:v -map 1:a -c copy -movflags +faststart $T/n_$l.mp4
echo $l $(ffprobe -v error -count_frames -select_streams v -show_entries stream=nb_read_frames -of csv=p=0 $f) $(ffprobe -v error -count_frames -select_streams v -show_entries stream=nb_read_frames -of csv=p=0 $T/n_$l.mp4) $(ffprobe -v error -show_entries format=duration -of csv=p=0 $T/n_$l.mp4); touch $T/$l.ok; done; echo KENDE
