cd /home/claude/content-maschine/produktion/hq3d
OHNE_RAND=1 flock /tmp/r3.lock timeout -k 5 5000 node r3.mjs "nachbau/hooks.html?v=1" "/home/claude/voice/out/stm_hooks_1_{l}.mp4" de
echo "HOOKS $(date +%H:%M)"
