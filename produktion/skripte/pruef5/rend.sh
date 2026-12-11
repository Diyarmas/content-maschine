cd /home/claude/content-maschine/produktion/remotion
for l in "$@"; do U=$(echo $l|tr a-z A-Z); M=m_$l; [ -d /home/claude/pruef5/m2_$l ] && M=m2_$l
 npx remotion render src/pruef5_root.tsx Pruef5$U /home/claude/pruef5/out_$l.mp4 --concurrency=1 --browser-executable=/opt/pw-browsers/chromium-1243/chrome-linux64/chrome --log=error < /dev/null 2>&1 | grep -v -i webpack
 python3 /home/claude/content-maschine/produktion/audio/mix.py /home/claude/pruef5/out_$l.mp4 /home/claude/pruef5/$M /home/claude/pruef5/final_$l.mp4 "$(cat /home/claude/pruef5/ev.json)" >/dev/null 2>&1 && echo done $l || echo FAIL $l
done
echo ALLDONE
