# zuegig.py : druckt Update-Infos (verschieben) fuer Posts aus gespeicherten getScheduledPosts-Dateien. args: <neues dateTime>:<id> …
import sys,json,glob
P={}
for f in glob.glob('/tmp/claude-tool-results/*/*.txt'):
    try:
        for x in json.load(open(f))['data']: P[str(x['id'])]=x
    except Exception: pass
for a in sys.argv[1:]:
    i,t=a.split('=');x=P[i]
    J=dict(text=x['text'],firstCommentText=x['firstCommentText'],providers=[{'network':p['network']} for p in x['providers']],publicationDate=dict(dateTime=t,timezone='Europe/Berlin'),media=x['media'],autoPublish=True,draft=x['draft'])
    if x.get('videoThumbnailUrl'): J['videoThumbnailUrl']=x['videoThumbnailUrl']
    n=[p['network'] for p in x['providers']]
    if 'facebook' in n: J['facebookData']={'type':'REEL'}
    if 'instagram' in n: J['instagramData']={'type':'REEL','showReelOnFeed':True,'isAiGenerated':True}
    if 'youtube' in n: y=x['youtubeData'];J['youtubeData']={k:y[k] for k in('title','type','privacy','tags','madeForKids','isAiGeneratedContent') if k in y}
    if 'tiktok' in n: J['tiktokData']={'title':x['tiktokData'].get('title',''),'privacyOption':'PUBLIC_TO_EVERYONE','isAigc':True}
    print(i,x['uuid'],x['publicationDate']['dateTime'],[p['status'] for p in x['providers']]);print(json.dumps(J,ensure_ascii=False,separators=(',',':')))
