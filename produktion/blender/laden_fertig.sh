cd /home/claude/content-maschine/produktion/remotion; C=/opt/pw-browsers/chromium-1243/chrome-linux64/chrome; Q=/home/claude/content-maschine/produktion/skripte/qc; M=/home/claude/laden; VD=/home/claude/wvn/v_m_de; unlink $M/r.mp4 2>/dev/null
npx remotion render src/WandelN.tsx WNladen3DE $M/r.mp4 --concurrency=2 --crf=17 --browser-executable=$C --log=error 2>&1 | grep -v -i webpack
EV=$(python3 - $VD <<'P'
import json,re,sys
d=json.load(open(sys.argv[1]+'/words.json'));S=[];c=[]
for w in d['words']:
    c.append(w)
    if re.search(r'[.?!:]$',w['w']):S.append(c[0]['s']);c=[]
g=d['gap'][0];ev=[["whoosh",0,-0.05,0.4],["pop",2,0,0.5]]
ev+=[["tick",3,round(g-S[3]+0.2+k,2),0.7 if k>=12 else 0.45] for k in range(15)]
ev+=[["stamp",4,-0.05,0.7],["pop",6,0,0.45],["pop",7,0,0.4],["whoosh",9,-0.1,0.4],["success",10,0.2,0.4]]
print(json.dumps(ev))
P
)
python3 /home/claude/content-maschine/produktion/audio/mix.py $M/r.mp4 $VD $M/f.mp4 "$EV" | tail -1
BAD=$(python3 $Q/glitch_scan.py $M/f.mp4 | sed 's/.*glitch frames: \(\[.*\]\) .*/\1/'); echo "BAD $BAD"
if [ "$BAD" != "[]" ]; then python3 $Q/deglitch.py $M/f.mp4 $M/g.mp4 "$BAD" | tail -1; mv $M/g.mp4 $M/f.mp4; python3 $Q/glitch_scan.py $M/f.mp4 | tail -1; fi
echo FERTIG
