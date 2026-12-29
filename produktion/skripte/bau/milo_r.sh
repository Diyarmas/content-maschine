# tempo/erbe in EN ES PT FR rendern (Milo-Stimme)
cd /home/claude/content-maschine/produktion/hq3d; O=/home/claude/voice/out; export OHNE_RAND=1
for c in tempo erbe; do flock /tmp/r3.lock timeout -k 5 3000 node r3.mjs "nachbau/$c.html?v=1" "$O/teil_${c}_1_{l}.mp4" en,es,pt,fr && for l in en es pt fr; do mv $O/teil_${c}_1_$l.mp4 $O/stm_${c}_1_$l.mp4; done; echo "MILOFERTIG $c $(date +%H:%M)"; done
