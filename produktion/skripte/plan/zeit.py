# zeit.py <gespeicherte getScheduledPosts-Datei> <uuid> <neue Zeit HH:MM> … : fertiges info-JSON (voller Inhalt, nur Uhrzeit neu)
import json,sys
D={x['uuid']:x for x in json.load(open(sys.argv[1]))['data']}
def info(x,zeit,tag=None):
    d=(tag or x['publicationDate']['dateTime'][:10])+'T'+zeit+':00';n=[p['network'] for p in x['providers']];o=dict(autoPublish=x['autoPublish'],draft=x['draft'],firstCommentText=x.get('firstCommentText') or '',media=x['media'])
    if x.get('videoThumbnailUrl'): o['videoThumbnailUrl']=x['videoThumbnailUrl']
    o.update(providers=[dict(network=q) for q in n],publicationDate=dict(dateTime=d,timezone='Europe/Berlin'),text=x['text'])
    if 'facebook' in n: o['facebookData']={'type':x['facebookData']['type']}
    if 'instagram' in n: o['instagramData']={k:x['instagramData'][k] for k in('type','showReelOnFeed','isAiGenerated')}
    if 'youtube' in n: o['youtubeData']={k:v for k,v in x['youtubeData'].items() if k in('title','type','privacy','tags','madeForKids','isAiGeneratedContent')}
    if 'tiktok' in n: o['tiktokData']={k:v for k,v in x['tiktokData'].items() if k in('privacyOption','title','isAigc','commercialContentOwnBrand','commercialContentThirdParty') and v not in(None,False)}
    return json.dumps(o,ensure_ascii=False,separators=(',',':'))
if __name__=='__main__':
    A=sys.argv[2:]
    for u,z in zip(A[::2],A[1::2]): print(D[u]['id'],u,info(D[u],z))
