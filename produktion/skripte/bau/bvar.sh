cd /home/claude/content-maschine/produktion/hq3d
for x in handy leser flaggen memo; do [ -s /home/claude/voice/out/stm_${x}_b_fr.mp4 ] || flock /tmp/r3.lock timeout 900 node r3.mjs "nachbau/$x.html?v=b" "/home/claude/voice/out/stm_${x}_b_{l}.mp4" de,en,es,pt,fr; echo "$x fertig $(date +%H:%M)"; done
