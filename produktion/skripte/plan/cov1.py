# cov1.py <kalender.json> <TBcommit> <uuid=clip_l> ... -> id uuid info mit neuem Titelbild
import json,sys
D={}
for p in json.load(open(sys.argv[1]))['data']: D[p['uuid']]=p
K=('text','firstCommentText','media','videoThumbnailUrl','publicationDate','instagramData','youtubeData','tiktokData','facebookData')
for a in sys.argv[3:]:
    u,c=a.split('='); p=D.get(u)
    if not p: continue
    i={k:p[k] for k in K if k in p}; i['videoThumbnailUrl']=f'https://raw.githubusercontent.com/Diyarmas/content-maschine/{sys.argv[2]}/tb_{c}.jpg'
    i['providers']=[{'network':x['network']} for x in p['providers']]
    print(p['id'],u,json.dumps(i,ensure_ascii=False)); print()
