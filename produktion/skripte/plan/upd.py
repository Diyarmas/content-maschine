# upd.py medium <name> <sha> <dateimuster {l}>        -> je Post (stumm.json) id|uuid|blogId|info mit neuem Medium
# upd.py clip <uuid> <clip> <lang>                     -> Post bekommt Medium+Texte des Clips (Netze/Zeit bleiben)
import sys,json,glob;sys.path.insert(0,'/home/claude/hq/jahr')
A={}
for p in sorted(glob.glob('/home/claude/hq/jahr/roh/*.json')):
    d=json.load(open(p));b=p[:-5].split('_')[-1]
    for x in (d if isinstance(d,list) else d.get('data',d)):
        if isinstance(x,dict) and 'uuid' in x: A[x['uuid']]=dict(x,b=b)
def rein(x):
    n=[q['network'] for q in x['providers']];o=dict(autoPublish=x.get('autoPublish',True),draft=x.get('draft',False),firstCommentText=x.get('firstCommentText',''),media=x['media'],providers=[{'network':q} for q in n],publicationDate=x['publicationDate'],text=x['text'])
    if 'facebook' in n: o['facebookData']=dict(x['facebookData'],type='REEL')
    if 'instagram' in n: o['instagramData']=dict(type='REEL',showReelOnFeed=True,isAiGenerated=True)
    if 'youtube' in n: o['youtubeData']=dict(x['youtubeData'],isAiGeneratedContent=True)
    if 'tiktok' in n: o['tiktokData']={k:v for k,v in x['tiktokData'].items() if k in('privacyOption','title','isAigc','commercialContentOwnBrand')}|{'isAigc':True}
    return o
def druck(x,o):
    import datetime as D
    z=o['publicationDate']['dateTime']
    if x['b']=='8100147' and z[11:16]=='17:00': # 17 Uhr -> freier Rasterplatz am selben Tag
        L=json.load(open('/home/claude/hq/jahr/ledger.json'));m=lambda t:int(t[:2])*60+int(t[3:5]);q=[m(y['t'][11:]) for u,y in L.items() if y['b']==x['b'] and y['t'][:10]==z[:10] and u!=str(x['uuid']) and not y['draft']]
        for k in('07:00','13:00','02:00','19:00'):
            if all(abs(m(k)-r)>=150 for r in q): o['publicationDate']=dict(o['publicationDate'],dateTime=z[:11]+k+':00');break
    print(x['id'],x['uuid'],x['b'],json.dumps(o,ensure_ascii=False,separators=(',',':')),sep='|')
if __name__=='__main__':
    if sys.argv[1]=='medium':
        n,s,m=sys.argv[2:5];S=json.load(open('/home/claude/ton/stumm.json'))[n]
        for l,a in S.items():
            for q in a:
                if q['sp']>1.3 and n=='stroh': continue
                x=A[q['uuid']];o=rein(x);o['media']=[f"https://raw.githubusercontent.com/Diyarmas/content-maschine/{s}/{m.format(l=l)}"];druck(x,o)
    else:
        from post import info
        for u,c,l in zip(sys.argv[2::3],sys.argv[3::3],sys.argv[4::3]):
            x=A[u];o=rein(x);i=info(c,l,x['publicationDate']['dateTime'][:16]);n=[q['network'] for q in o['providers']]
            for k in('media','text','firstCommentText'): o[k]=i[k]
            for a,b in(('youtube','youtubeData'),('tiktok','tiktokData'),('facebook','facebookData')):
                if a in n: o[b]=i[b]
            druck(x,o)
