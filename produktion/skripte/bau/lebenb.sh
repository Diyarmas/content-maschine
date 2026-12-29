O=/home/claude/voice/out; cd /home/claude/content-maschine/produktion/hq3d; OHNE_RAND=1 node r3.mjs "nachbau/leben.html?v=1" "$O/stm_leben_1_{l}.mp4" > /tmp/hx/leben.txt 2>&1; tail -1 /tmp/hx/leben.txt
cd /home/claude/hq/jahr; bash schau.sh leben_1 19 @0.6:0,420,1080 > /tmp/hx/schau_leben.txt 2>&1; cd /home/claude/laden; bash auf.sh s-leben-1 $O "stm_leben_1_{l}.mp4" | tail -1; echo LEBENENDE
