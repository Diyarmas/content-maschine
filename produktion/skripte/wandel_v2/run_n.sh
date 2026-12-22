#!/bin/bash
# run_n.sh "<szene:sprache> ..."  -> Render WandelN, Mix, Glitch-Fix, Ablage, KZ/ES-Abspann + TT
cd /home/claude/content-maschine/produktion/remotion
B=/opt/pw-browsers/chromium-1243/chrome-linux64/chrome; R=/home/claude/content-maschine; Q=$R/produktion/skripte/qc; WV=/home/claude/wvn
declare -A DIR=([de]=knobelzeit/Knobelzeit [en]=riddletime/RiddleTime [es]=horadeacertijos/HoraDeAcertijos [pt]=horadacharada/HoraDaCharada [fr]=heuredesenigmes/HeureDesEnigmes)
declare -A NM=([aqua]=Aquarium [markt]=Weihnachtsmarkt [kinder]=Kinderzimmer [xmas]=Weihnachtszimmer)
declare -A GDE=([aqua]=m [markt]=f [kinder]=m [xmas]=m); declare -A GFR=([aqua]=f [markt]=f [kinder]=m [xmas]=f)
for it in $1; do v=${it%%:*}; l=${it##*:}; U=$(echo $l | tr a-z A-Z)
 g=m; [ $l = de ] && g=${GDE[$v]}; [ $l = fr ] && g=${GFR[$v]}; VD=$WV/v_${g}_$l
 O=$WV/r_${v}_$l.mp4; M=$WV/m_${v}_$l.mp4
 [ -f $O ] || npx remotion render src/WandelN.tsx WN$v$U $O --concurrency=2 --browser-executable=$B --log=error 2>&1 | grep -v -i webpack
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
 python3 $R/produktion/audio/mix.py $O $VD $M "$EV" | tail -1 || { echo MIXFAIL $v $l; continue; }
 BAD=$(python3 $Q/glitch_scan.py $M | sed 's/.*glitch frames: \(\[.*\]\) .*/\1/')
 if [ "$BAD" != "[]" ]; then   ALL=$(python3 -c "
import subprocess,numpy as np,sys
raw=subprocess.run(['ffmpeg','-nostdin','-v','error','-i','$M','-vf','scale=54:96,format=gray','-f','rawvideo','-'],capture_output=True).stdout
a=np.frombuffer(raw,np.uint8).reshape(-1,96,54).astype(float);bad=[]
for i in range(1,len(a)-1):
  d1=abs(a[i]-a[i-1]).mean();d2=abs(a[i]-a[i+1]).mean();d0=abs(a[i-1]-a[i+1]).mean()
  if d1>6 and d2>6 and d0<2: bad.append(i)
print(bad)")
  python3 $Q/deglitch.py $M $M.fix.mp4 "$ALL" >/dev/null && mv $M.fix.mp4 $M
 fi
 echo "QC $v $l $(python3 $Q/glitch_scan.py $M | tail -1)"
 BASE=$R/${DIR[$l]}_Veraenderungsblindheit_${NM[$v]}.mp4; cp $M $BASE
 if [ $l = de ]; then bash $R/produktion/skripte/buchabspann/append_s.sh $M $R/knobelzeit/abspann_bio/Knobelzeit_Veraenderungsblindheit_${NM[$v]}.mp4 c | tail -1; cp $M $R/tiktok_ohne_buch/TT_KZ_Veraenderungsblindheit_${NM[$v]}.mp4; rm -rf /tmp/as.*; fi
 if [ $l = es ]; then bash $R/produktion/skripte/buchabspann/append_es.sh $M $R/horadeacertijos/abspann_bio/HoraDeAcertijos_Veraenderungsblindheit_${NM[$v]}.mp4 | tail -1; cp $M $R/tiktok_ohne_buch/TT_ES_Veraenderungsblindheit_${NM[$v]}.mp4; rm -rf /tmp/as.*; fi
 rm -f $O; echo "DONE $v $l"
done
echo fertig >> $WV/run_$2.done
