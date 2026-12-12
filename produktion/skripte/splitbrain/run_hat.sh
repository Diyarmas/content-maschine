cd /home/claude/content-maschine/produktion/remotion
B=/opt/pw-browsers/chromium-1243/chrome-linux64/chrome
for l in de en es pt fr; do U=$(echo $l | tr a-z A-Z)
 npx remotion render src/sb2_root.tsx SBhat$U /home/claude/sbhat/out_$l.mp4 --concurrency=1 --browser-executable=$B --log=error < /dev/null 2>&1 | grep -v -i webpack
 EV=$(python3 - $l <<'P'
import json,re,sys
l=sys.argv[1];d=json.load(open(f'/home/claude/sb2/m_{l}/words.json'));S=[];c=[]
for w in d['words']:
    c.append(w)
    if re.search(r'[.?!:]$',w['w']):S.append(c[0]['s']);c=[]
g=d['gap'][0];ev=[["whoosh",0,-0.05,0.4],["pop",0,0.25,0.5]]
ev+=[["tap",1,round(g-S[1]+0.25+k*0.75,2),0.35] for k in range(13)]
ev+=[["tick",4,0,0.6],["tick",5,0,0.6],["tick",6,0,0.6],["stamp",7,-0.05,0.7],["success",7,0.3,0.4],["pop",9,0,0.5]]
print(json.dumps(ev))
P
)
 python3 /home/claude/content-maschine/produktion/audio/mix.py /home/claude/sbhat/out_$l.mp4 /home/claude/sb2/m_$l /home/claude/sbhat/final_$l.mp4 "$EV" || echo MIXFAIL $l
done
echo fertig > /home/claude/sbhat/run.done
