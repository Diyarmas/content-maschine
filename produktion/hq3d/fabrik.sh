# fabrik.sh <liste> : Zeilen "format variante"; rendert 5 Sprachen, prueft (Dauer, Schwarzbild, Lautheit), laedt auf Branch medien-fab-<format>-<variante>, loescht lokal. Fertige stehen in fabrik.tsv
exec < /dev/null; cd "$(dirname "$0")"; H=$PWD; TSV=$H/fabrik.tsv; touch $TSV; WD=/home/claude/hq/nb/fab; mkdir -p $WD; REPO=/home/claude/content-maschine; U=$(git -C $REPO remote get-url --push origin)
while read -r f v x <&3; do [ -z "$f" ] && continue; grep -qP "^$f\t$v\t" $TSV && continue; mkdir $WD/$f-$v 2>/dev/null || continue; O=$WD/$f-$v
 K=$(node -e "import('./fabrik_ton.mjs').then(m=>console.log(m.ton('$f','$v')))"); read -r skript wav <<< "$K"; [ "$skript" != - ] && [ ! -s /home/claude/hq/w/$wav.wav ] && python3 nachbau/$skript $v
 if grep -q "window.multi" nachbau/$f.html; then CRF=23 node r3.mjs "nachbau/$f.html?v=$v" $O/neu_${f}_$v 2>&1 | grep -v 404; else for l in ${x:-de en es pt fr}; do CRF=23 node r2.mjs "nachbau/$f.html?l=$l&v=$v" video $O/neu_${f}_${v}_$l.mp4 2>&1 | grep -v 404; done; fi
 Q=""; ok=1; for m in $O/*.mp4; do d=$(ffprobe -v error -show_entries format=duration -of csv=p=0 $m); b=$(ffmpeg -v info -i $m -vf "fps=2,scale=108:-1,blackdetect=d=0.4:pix_th=0.06" -an -f null - 2>&1 | grep -c black_start); i=$(ffmpeg -i $m -af ebur128 -vn -f null - 2>&1 | grep "I:" | tail -1 | grep -oE "\-?[0-9.]+"); Q="$Q $(basename $m .mp4|grep -oE '..$'):${d%.*}s/$b/$i"; [ "$b" = 0 ] || ok=0; awk "BEGIN{exit !($i>-20)}" || ok=0; done
 [ "$(ls $O/*.mp4 | wc -l)" = "$(wc -w <<< "${x:-de en es pt fr}")" ] || ok=0
 if [ $ok = 1 ]; then ( cd $O; git init -q; git -C $REPO config --local --get-regexp '^(credential|http|user)' 2>/dev/null | while read k w; do git config "$k" "$w"; done; git remote add origin "$U"; B=medien-fab-$f-$v; git checkout -q -b $B; git -c core.compression=0 add *.mp4; git commit -qm "Medien $f $v

Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01VYv6jzn3AP5vhyszHPwsF5"; git push -q -f origin $B && git rev-parse HEAD > sha ); S=$(cat $O/sha 2>/dev/null); [ -n "$S" ] && printf "%s\t%s\t%s\t%s\n" $f $v $S "$Q" >> $TSV; else printf "%s %s PRUEFEN%s\n" $f $v "$Q" >> $WD/fehler.txt; fi
 [ -d "$O" ] && find "$O" -mindepth 1 -delete; rmdir $O; [ "$skript" != - ] && [ -n "$wav" ] && [ -f /home/claude/hq/w/$wav.wav ] && unlink /home/claude/hq/w/$wav.wav; done 3< "$1"; echo FERTIG
