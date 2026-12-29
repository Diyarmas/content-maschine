# fbtausch.py <datei> <+id|-id> ...  -> fertige info fuer updateScheduledPost, Facebook dazu/weg
import json,sys
D={p['id']:p for p in json.load(open(sys.argv[1]))['data']}
K=('text','firstCommentText','media','videoThumbnailUrl','publicationDate','instagramData','youtubeData','tiktokData')
for a in sys.argv[2:]:
    p=D[int(a[1:])]; n=[x['network'] for x in p['providers'] if x['network']!='facebook']
    i={k:p[k] for k in K if k in p}
    if a[0]=='+': n.append('facebook'); i['facebookData']={'type':'REEL'}
    i['providers']=[{'network':x} for x in n]
    print(p['id'],p['uuid'],json.dumps(i,ensure_ascii=False)); print()
