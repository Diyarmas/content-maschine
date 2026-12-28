cd /home/claude/content-maschine/produktion/hq3d; O=/home/claude/voice/out
python3 nachbau/erz_takt.py juenger; python3 nachbau/erz_audio.py juenger; node r3.mjs "nachbau/juenger.html?v=1" "$O/stm_juenger_1_{l}.mp4" 2>&1 | grep -v 404 | tail -3; echo JFERTIG
