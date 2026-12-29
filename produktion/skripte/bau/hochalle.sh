cd /home/claude/laden; mkdir -p p; for c in $@; do bash auf.sh n-${c//_/-} /home/claude/voice/out "stm_${c}_{l}.mp4" | tail -1; python3 -c "
import json;s=json.load(open('/home/claude/voice/shas.json'));p='/home/claude/hq/jahr/sha.json';d=json.load(open(p));c='$c'
if f'stm_{c}_de.mp4' in s: d[c]=[s[f'stm_{c}_de.mp4'],f'stm_{c}_{{l}}.mp4'];json.dump(d,open(p,'w'))"; done; echo ALLES
