# neu.py <clip> <de-zeit> <en> <es> <pt> <fr> : kompakte createScheduledPost-Zeilen (Zeit als YYYY-MM-DDTHH:MM, '-' = Sprache auslassen)
import json,sys
from post import info
B=dict(de=7925556,en=8100147,es=8382915,pt=8441257,fr=8586907)
for l,t in zip(B,sys.argv[2:]):
    if t=='-': continue
    i=info(sys.argv[1],l,t)
    for k in('autoPublish','draft'): i.pop(k,None)
    for a,b in(('instagramData','showReelOnFeed'),('youtubeData','privacy'),('tiktokData','privacyOption')):
        if a in i: i[a].pop(b,None)
    print(B[l],t);print(json.dumps(i,ensure_ascii=False,separators=(',',':')))
