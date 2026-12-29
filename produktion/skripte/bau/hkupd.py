import json,glob,os
L=json.load(open('/home/claude/hq/jahr/ledger.json'));B={'7925556':'de','8100147':'en','8382915':'es','8441257':'pt','8586907':'fr'}
S=dict(l.split() for l in open('/tmp/hx/hks.txt') if l.strip())
F=sorted(glob.glob('/tmp/claude-tool-results/*/toolu_*.txt'),key=os.path.getmtime)[-40:];P={}
for f in F:
    try: d=json.load(open(f))
    except Exception: continue
    for p in d.get('data',[]) if isinstance(d,dict) else []: 
        if isinstance(p,dict) and 'uuid' in p: P[p['uuid']]=p
for u,p in P.items():
    v=L.get(u)
    if not v or v['n'] not in S or not v['t'].startswith('2027'): continue
    l=B[v['b']];n=v['n'];y=dict(p['youtubeData']);
    i=dict(text=p['text'],firstCommentText=p['firstCommentText'],providers=[{'network':x['network']} for x in p['providers']],publicationDate=p['publicationDate'],media=[f"https://raw.githubusercontent.com/Diyarmas/content-maschine/{S[n]}/stm_{n}hk_{l}.mp4"],videoThumbnailUrl=p.get('videoThumbnailUrl'),facebookData={'type':'REEL'},instagramData={'type':'REEL','isAiGenerated':True},youtubeData=dict(title=y['title'],type='short',madeForKids=False,isAiGeneratedContent=True),tiktokData=dict(title=p['tiktokData']['title'],isAigc=True))
    print(n,l,p['id'],u,v['b']);print(json.dumps(i,ensure_ascii=False,separators=(',',':')))
