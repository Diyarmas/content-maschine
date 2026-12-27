# raus.py : Zusatz-Posts auf freie Plaetze legen (Diyar 27.12. 12:52: nie extra, immer tauschen). Zeilen: <uuid> <neue Zeit>
import json,sys,re
k=json.load(open('/home/claude/cov/kal/kal.json'));S=json.load(open('/home/claude/cov/kal/sha.json'));L=json.load(open('ledger.json'))
for r in sys.stdin.read().split('\n'):
    if not r.strip(): continue
    u,z=r.split()[:2]
    if u not in k: print('FEHLT',u);continue
    v=k[u];i=dict(v['info']);i['videoThumbnailUrl']=f"https://raw.githubusercontent.com/Diyarmas/content-maschine/{S[u]}/tb_{u}.jpg" if u in S else i.get('videoThumbnailUrl');i['publicationDate']={'dateTime':z+':00','timezone':'Europe/Berlin'}
    if not i['videoThumbnailUrl']: i.pop('videoThumbnailUrl')
    if isinstance(i.get('instagramData'),dict): i['instagramData']={a:b for a,b in i['instagramData'].items() if a in('type','showReelOnFeed','isAiGenerated')}
    if isinstance(i.get('tiktokData'),dict): i['tiktokData'].pop('photoCoverIndex',None)
    n={p['network'] for p in i['providers']}
    for a,b in(('tiktok','tiktokData'),('youtube','youtubeData'),('facebook','facebookData'),('instagram','instagramData')):
        if a not in n: i.pop(b,None)
    if v['l']=='en' and 'youtube' not in n:   # YouTube-Pause endet 09.01.
        i['providers']=i['providers']+[{'network':'youtube'}];i['youtubeData']={'title':i['tiktokData']['title'],'type':'short','privacy':'public','tags':re.findall(r'#(\w+)',i['text']),'madeForKids':False,'isAiGeneratedContent':True}
    s=json.dumps(i,ensure_ascii=False,separators=(',',':'))
    if v['l']=='fr': s=re.sub(r'(?<!l)heuredesenigmes','lheuredesenigmes',s)
    print(v['l'],z[5:],'id',L[u]['id'],'uuid',u,v['b'],s,'\n')
