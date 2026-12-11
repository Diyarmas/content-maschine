cd /home/claude/content-maschine/produktion/remotion
B=/opt/pw-browsers/chromium-1243/chrome-linux64/chrome; R=/home/claude/content-maschine
declare -A DIR=([de]=knobelzeit/Knobelzeit [en]=riddletime/RiddleTime [es]=horadeacertijos/HoraDeAcertijos [pt]=horadacharada/HoraDaCharada [fr]=heuredesenigmes/HeureDesEnigmes)
declare -A NM=([lampe]=Lampe [tuer]=Haustuer [tasse]=Tasse [handtuch]=Handtuch [jacke]=Jacke [kerze]=Kerze)
for v in $1; do for l in $2; do U=$(echo $l | tr a-z A-Z); O=/home/claude/wv2/out_${v}_$l.mp4
 npx remotion render src/wv_root.tsx WV$v$U $O --concurrency=1 --browser-executable=$B --log=error 2>&1 | grep -v -i webpack
 python3 $R/produktion/skripte/qc/glitch_scan.py $O | tail -1
 EV=$(python3 - /home/claude/wv2/m_${v}_$l <<'P'
import json,re,sys
d=json.load(open(sys.argv[1]+'/words.json'));S=[];c=[]
for w in d['words']:
    c.append(w)
    if re.search(r'[.?!:]$',w['w']):S.append(c[0]['s']);c=[]
g=d['gap'][0];ev=[["whoosh",0,-0.05,0.4],["pop",2,0,0.5]]
ev+=[["tick",3,round(g-S[3]+0.2+k,2),0.7 if k>=12 else 0.45] for k in range(15)]
ev+=[["stamp",4,-0.05,0.7],["pop",6,0,0.4],["pop",7,0,0.4],["whoosh",10,-0.1,0.4],["success",11,0.2,0.4]]
print(json.dumps(ev))
P
)
 python3 $R/produktion/audio/mix.py $O /home/claude/wv2/m_${v}_$l $R/${DIR[$l]}_Veraenderungsblindheit_${NM[$v]}.mp4 "$EV" | tail -1 || echo MIXFAIL $v $l
done; done; echo fertig >> /home/claude/wv2/run.done
