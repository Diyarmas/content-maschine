# neu5.py [von-index] [bis-index] [datei=/tmp/platz5.json] : createScheduledPost-Zeilen fuer den 5. Platz (Instagram, TikTok, YouTube; ohne Facebook), nach Datum sortiert
import json,sys
from post import info
B=dict(de=7925556,en=8100147,es=8382915,pt=8441257,fr=8586907)
O=json.load(open(sys.argv[3] if len(sys.argv)>3 else '/tmp/platz5.json'));R=sorted((t,l,c) for c,z in O for l,t in z.items())
a=int(sys.argv[1]) if len(sys.argv)>1 else 0;b=int(sys.argv[2]) if len(sys.argv)>2 else len(R)
EG=json.load(open('/home/claude/hq/jahr/eigen.json'));import datetime as DT;LG=[v for v in json.load(open('/home/claude/hq/jahr/ledger.json')).values() if v.get('txt') and not v.get('draft')]
for t,l,c in R[a:b]:
    i=info(c,l,t)
    for k in('autoPublish','draft','facebookData'): i.pop(k,None)
    i['providers']=[p for p in i['providers'] if p['network']!='facebook']
    if c.startswith('seil'): i['providers']=[p for p in i['providers'] if p['network']!='youtube'];i.pop('youtubeData',None)
    if c in EG and l in EG[c]:
        q=EG[c][l];i['text']=q[1]+'\n\n'+i['text'].split('\n\n')[-1];i['firstCommentText']=q[2]
        for x in('youtubeData','tiktokData'):
            if x in i: i[x]['title']=q[0]
    for v in LG:
        if v['b']==str(B[l]) and v['n']!=c and v['txt'].split('\n')[0].strip()==i['text'].split('\n')[0].strip() and abs((DT.datetime.fromisoformat(v['t'][:16])-DT.datetime.fromisoformat(t[:16])).days)<16: print('!! GLEICHER TEXT',c,l,t,v['n'],v['t'])
    for x,y in(('instagramData','showReelOnFeed'),('youtubeData','privacy'),('tiktokData','privacyOption')):
        if x in i: i[x].pop(y,None)
    print(B[l],t,c);print(json.dumps(i,ensure_ascii=False,separators=(',',':')))
