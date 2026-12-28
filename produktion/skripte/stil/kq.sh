cd /home/claude/content-maschine/produktion/hq3d; O=/home/claude/voice/out
node r3.mjs "nachbau/klein.html?v=1" "$O/stm_klein_1_{l}.mp4" 2>&1 | grep -v 404 | tail -3; echo KFERTIG
