cd /home/claude/content-maschine/produktion/remotion
B=/opt/pw-browsers/chromium-1243/chrome-linux64/chrome
for l in de en es pt; do U=$(echo $l | tr a-z A-Z)
 npx remotion render src/xmas_root.tsx QuizHQ3$U /home/claude/xq/out_$l.mp4 --concurrency=2 --browser-executable=$B --log=error 2>&1 | grep -v -i webpack
 python3 /home/claude/content-maschine/produktion/audio/mix.py /home/claude/xq/out_$l.mp4 /home/claude/xq/$l /home/claude/xq/mix_$l.mp4 "$(cat /home/claude/xq/ev.json)" || echo MIXFAIL $l
 CTA_Y=330 python3 /home/claude/content-maschine/produktion/cta_overlay.py /home/claude/xq/mix_$l.mp4 /home/claude/xq/final_$l.mp4 ${U}_TT || echo CTAFAIL $l
done
echo fertig > /home/claude/xq/run.done
