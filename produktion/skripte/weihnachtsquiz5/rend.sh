cd /home/claude/content-maschine/produktion/remotion
for l in "$@"; do U=$(echo $l|tr a-z A-Z)
 npx remotion render src/wq5_root.tsx QuizHQ5$U /home/claude/wq5/out_$l.mp4 --concurrency=1 --browser-executable=/opt/pw-browsers/chromium-1243/chrome-linux64/chrome --log=error 2>&1 | grep -v -i webpack
 python3 /home/claude/content-maschine/produktion/audio/mix.py /home/claude/wq5/out_$l.mp4 /home/claude/wq5/m_$l /home/claude/wq5/final_$l.mp4 "$(cat /home/claude/wq5/ev.json)" >/dev/null 2>&1 && echo done $l || echo FAIL $l
done
