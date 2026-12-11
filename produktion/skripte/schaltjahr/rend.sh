cd /home/claude/content-maschine/produktion/remotion
for c in "$@"; do l=$(echo ${c:2:2}|tr A-Z a-z)
 npx remotion render src/sj_root.tsx $c /home/claude/schalt/out_$l.mp4 --concurrency=1 --browser-executable=/opt/pw-browsers/chromium-1243/chrome-linux64/chrome --log=error < /dev/null 2>&1 | grep -v -i webpack
 python3 /home/claude/content-maschine/produktion/audio/mix.py /home/claude/schalt/out_$l.mp4 /home/claude/schalt/m_$l /home/claude/schalt/final_$l.mp4 "$(cat /home/claude/schalt/ev.json)" >/dev/null 2>&1 && echo done $c || echo FAIL $c
done
