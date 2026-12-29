while ! grep -q STIMMEFERTIG /tmp/e28b.log; do sleep 5; done
python3 - <<'P'
import json
p='/home/claude/voice/nach_ok.json';d=json.load(open(p))
for l,k,t in json.load(open('/home/claude/voice/e28c.json')):
    if d.get(f'{l}/{k}',[0]*4)[3]!=t: d.pop(f'{l}/{k}',None)
json.dump(d,open(p,'w'),ensure_ascii=False,indent=0)
P
cd /home/claude/content-maschine/produktion; python3 nachaufnahme.py /home/claude/voice/e28c.json --echt; echo ZWEIFERTIG
