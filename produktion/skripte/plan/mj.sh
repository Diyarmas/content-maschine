# mj.sh <clip> <datum> : JSON fuer Umzug auf den fuenften Platz laut /tmp/fp.txt, mit id/uuid aus dem Ledger
python3 - "$1" "$2" <<'P'
import re,json,sys
sys.path.insert(0,'/home/claude/hq/jahr')
c,d=sys.argv[1:]
z=[l for l in open('/tmp/fp.txt') if l.startswith(d+' '+c+' ')][0]
Z=dict(re.findall(r"'(\w\w)': '(\d\d:\d\d)",z))
L=json.load(open('/home/claude/hq/jahr/ledger.json'))
from post import info,LB
for l,b in LB.items():
    if not [1 for v in L.values() if v["b"]==b and v["n"]==c and not v.get("draft")]: continue
    k,v=[(k,v) for k,v in L.items() if v['b']==b and v['n']==c and not v.get('draft')][0]
    q=info(c,l,f'{d}T{Z[l]}')
    print(b,v.get('i') or v.get('id'),k,l,Z[l],'|',q['media'][0].split('maschine/')[1],'|',q['firstCommentText'],'|',q['text'].replace('\n\n',' // '),'|',q['youtubeData']['title'],'| TB',q.get('videoThumbnailUrl','FEHLT').split('maschine/')[-1])
P
