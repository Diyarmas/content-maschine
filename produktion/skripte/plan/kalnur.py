# kalnur.py <clip,clip…> : aus den 5 neuesten Kalenderdateien nur Posts dieser Clips (laut ledger) behalten -> /tmp/hx/kalnur.json ; druckt uuid + Zeit
import json,glob,os,sys
L=json.load(open('/home/claude/hq/jahr/ledger.json'));C=sys.argv[1].split(',');n=int(sys.argv[2]) if len(sys.argv)>2 else 5
F=sorted(glob.glob('/tmp/claude-tool-results/*/toolu_*.txt'),key=os.path.getmtime)[-n:];o=[]
for f in F:
    for d in json.load(open(f))['data']:
        q=L.get(d['uuid'],{})
        if any(str(q.get(k,'')) in C for k in('c','clip','k')) or any(c in json.dumps(q) for c in C): o.append(d);print(d['uuid'],d['publicationDate']['dateTime'][:16],q)
json.dump({'data':o},open('/tmp/hx/kalnur.json','w'))
