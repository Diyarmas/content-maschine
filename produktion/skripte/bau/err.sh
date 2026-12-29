cd /home/claude/content-maschine/produktion/hq3d; export OHNE_RAND=1; O=/home/claude/voice/out
for v in 1 2; do for k in 1 2; do flock /tmp/r3.lock timeout -k 5 5000 node r3.mjs "nachbau/errate.html?v=$v" "$O/stm_errate_${v}_{l}.mp4" de,en,es,pt,fr && break; done; echo "FERTIG $v $(date +%H:%M)"; done
