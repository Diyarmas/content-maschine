while pgrep -f "pruef5_root" >/dev/null; do sleep 15; done
cd /home/claude/content-maschine/produktion/remotion
for l in "$@"; do U=$(echo $l|tr a-z A-Z)
 npx remotion render src/kg_root.tsx KG$U /home/claude/kugeln/out_$l.mp4 --concurrency=1 --browser-executable=/opt/pw-browsers/chromium-1243/chrome-linux64/chrome --log=error < /dev/null 2>&1 | grep -v -i webpack
 python3 /home/claude/content-maschine/produktion/audio/mix.py /home/claude/kugeln/out_$l.mp4 /home/claude/kugeln/m_$l /home/claude/kugeln/final_$l.mp4 "$(cat /home/claude/kugeln/ev.json)" >/dev/null 2>&1 && echo done $l || echo FAIL $l
done
echo ALLDONE
