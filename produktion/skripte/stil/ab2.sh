cd /home/claude/content-maschine/produktion/hq3d
flock /tmp/r3.lock timeout -k 5 1500 node r3.mjs "nachbau/schachjagd.html?v=1" "/home/claude/voice/out/stm_schachjagd_1_{l}.mp4" en,es,pt,fr
echo "SCHACH $(date +%H:%M)"
bash /home/claude/hq/jahr/schau.sh schachjagd_1 5 > /tmp/hx/schau_schach.txt 2>&1
echo AB2ENDE
