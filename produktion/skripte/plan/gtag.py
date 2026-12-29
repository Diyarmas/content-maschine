# gtag.py <alt> <neu> <dateien…> : Kalender-JSONs -> updateScheduledPost-Zeilen mit getauschtem Hashtag (id uuid blog, info)
import json,sys
a,n=sys.argv[1:3]
for f in sys.argv[3:]:
    for x in json.load(open(f))['data']:
        if a not in (x['text']+' '+' '.join((x.get('youtubeData') or {}).get('tags') or [])).lower(): continue
        if x.get('draft'): print('# ENTWURF',x['publicationDate']['dateTime'],x['text'][:50]);continue
        t=x['text'];t=t.replace('#'+a,'#'+n) if '#'+n not in t else t.replace('#'+a+' ','')
        i={'text':t,'firstCommentText':x.get('firstCommentText',''),'providers':[{'network':p['network']} for p in x['providers']],'media':x['media'],'publicationDate':x['publicationDate']}
        if x.get('videoThumbnailUrl'): i['videoThumbnailUrl']=x['videoThumbnailUrl']
        if x.get('facebookData'): i['facebookData']={'type':x['facebookData']['type']}
        if x.get('instagramData'): i['instagramData']={'type':x['instagramData']['type'],'isAiGenerated':True}
        y=x.get('youtubeData')
        if y: g=[n if q==a else q for q in y['tags']];i['youtubeData']={'title':y['title'],'type':y['type'],'tags':list(dict.fromkeys(g)),'madeForKids':False,'isAiGeneratedContent':True}
        k=x.get('tiktokData')
        if k: i['tiktokData']={'title':k['title'],'isAigc':True,**({'commercialContentOwnBrand':True} if k.get('commercialContentOwnBrand') else {})}
        print(x['id'],x['uuid'],x['publicationDate']['dateTime'],'KI' if (k or {}).get('isAigc') else 'KI-FEHLT');print(json.dumps(i,ensure_ascii=False,separators=(',',':')))
