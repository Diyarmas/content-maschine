# kkurz.py <kc.txt>: kompakte Ausgabe fuer updateScheduledPost + Hinweis auf zu lange/kurze Texte
import json,sys,re
L=[x.rstrip('\n') for x in open(sys.argv[1])]
for i in range(0,len(L)-1,2):
    b,id_,u,z=L[i].split(' ')[:4];d=json.loads(L[i+1])
    for k in('autoPublish','draft'):d.pop(k,None)
    for n in('instagramData','tiktokData','youtubeData'):
        if n in d:
            for k in('showReelOnFeed','privacyOption','privacy'):d[n].pop(k,None)
    if d.get('youtubeData'): d['youtubeData']['privacy']='public'; d['youtubeData'].pop('privacy')
    s=json.dumps(d,ensure_ascii=False,separators=(',',':'))
    if b=='8586907': s=re.sub(r'(?<!l)heuredesenigmes','lheuredesenigmes',s)
    n=len(d['text']);print(f"{b} {id_} {u} {z}"+(f' !!{n}' if n>200 or n<100 else ''));print(s)
