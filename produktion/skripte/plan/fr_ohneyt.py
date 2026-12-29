import json,sys
D=json.load(open(sys.argv[1]))['data'];keep=set(map(int,sys.argv[2].split(',')))
L=json.load(open('/home/claude/hq/jahr/ledger.json'));cur={v['id']:u for u,v in L.items()}
von,bis=sys.argv[3:5]
for p in sorted(D,key=lambda p:p['publicationDate']['dateTime']):
    t=p['publicationDate']['dateTime']
    if p['draft'] or not von<=t[:10]<=bis or p['id'] in keep or p['id'] not in cur: continue
    n=[q['network'] for q in p['providers']]
    if 'youtube' not in n: continue
    n.remove('youtube')
    i={'publicationDate':{'dateTime':t,'timezone':'Europe/Berlin'},'media':p['media'],'videoThumbnailUrl':p.get('videoThumbnailUrl'),'text':p['text'],'firstCommentText':p['firstCommentText'],'providers':[{'network':x} for x in n],'instagramData':{'type':'REEL','isAiGenerated':True},'tiktokData':{'title':p['tiktokData']['title'],'isAigc':True}}
    if p['tiktokData'].get('commercialContentOwnBrand'): i['tiktokData']['commercialContentOwnBrand']=True
    if 'facebook' in n: i['facebookData']={'type':'REEL'}
    if not i['videoThumbnailUrl']: del i['videoThumbnailUrl']
    print(p['id'],p['uuid']);print(json.dumps(i,ensure_ascii=False,separators=(',',':')))
