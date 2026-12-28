# neu.sh <clip> <datum> <DE> <EN> <ES> <PT> <FR>-Zeiten : hochladen, sha.json, Post-Zeilen ausgeben
c0=$1; python3 -c "import json,sys;sys.exit(f'tb_$c0'+'_de.jpg' not in json.load(open('/home/claude/hq/jahr/cov.json')))" || { (cd /home/claude/content-maschine/produktion/hq3d; python3 cover_bau.py $c0 >/dev/null; cp /home/claude/cov/bogen.jpg /home/claude/cov/bg_$c0.jpg); bash /home/claude/laden/cov.sh $c0; }
c=$1; D=$2; shift 2; cd /home/claude/laden; bash auf.sh n-${c//_/-} /home/claude/voice/out "stm_${c}_{l}.mp4" | tail -1; cd /home/claude/hq/jahr
python3 -c "
import json;s=json.load(open('/home/claude/voice/shas.json'));d=json.load(open('sha.json'));c='$c';d[c]=[s[f'stm_{c}_de.mp4'],f'stm_{c}_{{l}}.mp4'];json.dump(d,open('sha.json','w'))"
T=("$@"); i=0; for l in de en es pt fr; do python3 ps.py $c $l ${D}T${T[$i]}; i=$((i+1)); done
