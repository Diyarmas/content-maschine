cd /home/claude/content-maschine/produktion/remotion
B=/opt/pw-browsers/chromium-1243/chrome-linux64/chrome
for l in de en es pt fr; do U=$(echo $l | tr a-z A-Z)
 npx remotion render src/wandel_root.tsx WK$U /home/claude/wandel/out_k_$l.mp4 --concurrency=2 --browser-executable=$B --log=error 2>&1 | grep -v webpack || true
 EV=$(python3 - $l <<'P'
import json,re,sys
l=sys.argv[1];d=json.load(open(f'/home/claude/wandel/m_{l}/words.json'));S=[];c=[]
for w in d['words']:
    c.append(w)
    if re.search(r'[.?!:]$',w['w']):S.append(c[0]['s']);c=[]
g=d['gap'][0];ev=[["whoosh",0,-0.05,0.4],["pop",2,0,0.5]]
ev+=[["tick",3,round(g-S[3]+0.2+k,2),0.7 if k>=12 else 0.45] for k in range(15)]
ev+=[["stamp",4,-0.05,0.7],["pop",6,0,0.4],["pop",7,0,0.4],["whoosh",10,-0.1,0.4],["success",11,0.2,0.4]]
print(json.dumps(ev))
P
)
 python3 /home/claude/content-maschine/produktion/audio/mix.py /home/claude/wandel/out_k_$l.mp4 /home/claude/wandel/m_$l /home/claude/wandel/Wandel_kurz_$l.mp4 "$EV" || echo MIXFAIL $l
done
echo fertig > /home/claude/wandel/run_k.done
