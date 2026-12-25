# tausch.py <blogId|sprache> <zeit YYYY-MM-DDTHH:MM> <datei_{l}.mp4 | clip>  -> id uuid blogId + fertige info (Medium/Texte getauscht); bei "clip" werden Texte aus post.py genommen
import json,sys,glob;sys.path.insert(0,'/home/claude/hq/jahr')
LB={'de':'7925556','en':'8100147','es':'8382915','pt':'8441257','fr':'8586907'};A={}
for f in glob.glob('/home/claude/hq/jahr/roh/n[pqrstu]_*.json'):
    for x in json.load(open(f))['data']: A[x['uuid']]=(f[-12:-5],x)
S=json.load(open('/home/claude/voice/shas.json'));a=sys.argv[1:]
from post import info
L=json.load(open('/home/claude/hq/jahr/ledger.json'))
for l,t,c in zip(a[::3],a[1::3],a[2::3]):
    b=LB[l];H=[x for bb,x in A.values() if bb==b and x['publicationDate']['dateTime'][:16]==t and x['media'] and not x['draft']];assert len(H)==1,(l,t,[h['id'] for h in H]);x=H[0];i=L.get(x['uuid'],{}).get('id',x['id'])
    if c.endswith('.mp4'):
        m=c.format(l=l);q={k:x[k] for k in('autoPublish','draft','firstCommentText')};q.update(media=[f"https://raw.githubusercontent.com/Diyarmas/content-maschine/{S[m]}/{m}"],providers=[{"network":p['network']} for p in x['providers']],publicationDate=x['publicationDate'],text=x['text'])
        q['facebookData']={"type":"REEL"};q['instagramData']={"type":"REEL","showReelOnFeed":True,"isAiGenerated":True};y=x['youtubeData'];q['youtubeData']={k:y[k] for k in('title','type','privacy','tags','madeForKids','isAiGeneratedContent')};k=x['tiktokData'];q['tiktokData']={z:k[z] for z in('privacyOption','title','isAigc','commercialContentOwnBrand') if z in k}
    else:
        try: q=info(c,l,t)
        except Exception:
            G=[f for f in sorted(glob.glob('/home/claude/content-maschine/produktion/hq3d/posts27/*_'+l+'.json')) if f'_{c}_{l}.mp4' in open(f).read()];q=json.load(open(G[0]));q=q.get('info',q);m=f'stm_{c}_{l}.mp4';q['media']=[f"https://raw.githubusercontent.com/Diyarmas/content-maschine/{S[m]}/{m}"];q['publicationDate']={"dateTime":t+':00',"timezone":"Europe/Berlin"};sys.stderr.write(c+' '+l+' spaeter schon: '+str([g[-18:-8] for g in G])+'\n')
    print(i,x['uuid'],b,'|',json.dumps(q,ensure_ascii=False,separators=(',',':')))
