# umzf.py <uuid>=<YYYY-MM-DDTHH:MM> … : wie umzug.py, Text/Medien aber aus frisch geholten getScheduledPosts-Dateien
import json,sys,glob,os
P={}
for x in sorted(glob.glob('/tmp/claude-tool-results/*/toolu_*.txt'),key=os.path.getmtime)[-20:]:
    try:
        for p in json.load(open(x))['data']: P[str(p['uuid'])]=p
    except Exception: pass
L=json.load(open('ledger.json'))
for a in sys.argv[1:]:
    u,t=a.split('=');p=P[u];n=[q['network'] for q in p['providers']];y=p.get('youtubeData');k=p['tiktokData']
    i=dict(videoThumbnailUrl=p.get('videoThumbnailUrl'),firstCommentText=p['firstCommentText'],media=p['media'],providers=[{'network':w} for w in n],publicationDate={'dateTime':t+':00','timezone':'Europe/Berlin'},text=p['text'])
    if not i['videoThumbnailUrl']: i.pop('videoThumbnailUrl')
    if 'facebook' in n:i['facebookData']={'type':'REEL'}
    if 'instagram' in n:i['instagramData']={'type':'REEL','isAiGenerated':True}
    if 'youtube' in n:i['youtubeData']={'title':y['title'],'type':y['type'],'tags':y['tags'],'madeForKids':False,'isAiGeneratedContent':True}
    if 'tiktok' in n:i['tiktokData']={'title':k['title'],'isAigc':True,**({'commercialContentOwnBrand':True} if k.get('commercialContentOwnBrand') else {})}
    print(L[u]['b'],p['id'],u);print(json.dumps(i,ensure_ascii=False,separators=(',',':')))
