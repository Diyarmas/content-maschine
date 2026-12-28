# kcov.py <von> <bis> : Update-Zeilen fuer Posts ohne Titelbild aus gespeicherten getScheduledPosts-Antworten
import json,sys,glob,os
S=json.load(open('/home/claude/cov/kal/sha.json'));fe=set(open('/home/claude/cov/kal/fertig.txt').read().split())
D={}
for f in sorted(glob.glob('/tmp/claude-tool-results/*/toolu_*.txt'),key=os.path.getmtime)[-5:]:
    try: d=json.load(open(f))['data']
    except Exception: continue
    for p in d: D[p['uuid']]=(p,os.path.basename(p['media'][0]).split('-')[0] if p.get('media') else '')
n=0
for u,(p,b) in sorted(D.items(),key=lambda x:(x[1][0]['publicationDate']['dateTime'],x[1][1])):
    t=p['publicationDate']['dateTime']
    if not sys.argv[1]<=t[:10]<=sys.argv[2] or p.get('draft') or p.get('videoThumbnailUrl') or u in fe: continue
    if u not in S: print('KEIN BILD',b,t,u,p['text'][:50]);continue
    k={x:p[x] for x in('autoPublish','draft','firstCommentText','media','publicationDate','text')}
    k['videoThumbnailUrl']=f'https://raw.githubusercontent.com/Diyarmas/content-maschine/{S[u]}/tb_{u}.jpg';k['providers']=[{'network':q['network']} for q in p['providers']]
    ns=[q['network'] for q in p['providers']]
    for w in ns:
        if p.get(w+'Data'): k[w+'Data']={a:c for a,c in p[w+'Data'].items() if a not in('autoPublish','isPaidPartnership','photoCoverIndex')}
    n+=1;print(b,p['id'],u,t);print(json.dumps(k,ensure_ascii=False,separators=(',',':')))
print(n)
