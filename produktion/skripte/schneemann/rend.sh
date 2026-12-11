cd /home/claude/content-maschine/produktion/remotion
for c in "$@"; do l=$(echo ${c:2:2}|tr A-Z a-z)
 npx remotion render src/sm_root.tsx $c /home/claude/sm/out_$l.mp4 --concurrency=1 --browser-executable=/opt/pw-browsers/chromium-1243/chrome-linux64/chrome --log=error < /dev/null 2>&1 | grep -v -i webpack
 python3 /home/claude/content-maschine/produktion/audio/mix.py /home/claude/sm/out_$l.mp4 /home/claude/sm/m_$l /home/claude/sm/final_$l.mp4 "$(cat /home/claude/sm/ev.json)" >/dev/null 2>&1 && echo done $c || echo FAIL $c
done
