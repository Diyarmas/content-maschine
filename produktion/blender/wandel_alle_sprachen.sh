# alle.sh <szene> <sprachen...>  -> /home/claude/laden/out/neu_wandel_<szene>_<l>.mp4
cd /home/claude/content-maschine/produktion/remotion; C=/opt/pw-browsers/chromium-1243/chrome-linux64/chrome; Q=/home/claude/content-maschine/produktion/skripte/qc; O=/home/claude/laden/out; mkdir -p $O; S=$1; shift
for l in "$@"; do F=$O/neu_wandel_${S}_$l.mp4; [ -f $F ] && continue
 g=m; [ $S = markt4 ] && [ $l = fr ] && g=f; [ $S = markt3x ] && { [ $l = de ] || [ $l = fr ]; } && g=f; VD=/home/claude/wvn/v_${g}_$l; [ -d $VD ] || VD=/home/claude/wvn/v_m_$l; T=/home/claude/laden/tmp_${S}_$l
 for v in 1 2 3; do npx remotion render src/WandelN.tsx WN$S${l^^} $T.r.mp4 --concurrency=1 --crf=17 --browser-executable=$C --log=error 2>&1 | grep -v -i webpack; n=$(python3 $Q/glitch_scan.py $T.r.mp4 | grep -oE "[0-9]+$"); echo "$S $l Lauf $v: $n Aussetzer"; [ "$n" -le 3 ] && break; done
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
 python3 ../audio/mix.py $T.r.mp4 $VD $T.f.mp4 "$EV" | tail -1
 BAD=$(python3 $Q/glitch_scan.py $T.f.mp4 | sed 's/.*glitch frames: \(\[.*\]\) .*/\1/'); echo "$S $l BAD $BAD"
 [ "$BAD" != "[]" ] && { python3 $Q/deglitch.py $T.f.mp4 $T.g.mp4 "$BAD" | tail -1; mv $T.g.mp4 $T.f.mp4; python3 $Q/glitch_scan.py $T.f.mp4 | tail -1; }
 python3 $Q/glitch_scan.py $T.f.mp4 | grep -q " 0$" || { echo "FEHLER $S $l"; continue; }
 mv $T.f.mp4 $F; rm -f $T.r.mp4; echo "OK $S $l $(date +%T)"
done
