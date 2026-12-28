# ohne_yt27.py <von> <bis>: Flaggen-Seilspiele aus posts27 (17-Uhr-Posts) -> update-Angaben ohne YouTube
import json,sys,re,os,contextlib,io
s=open('/home/claude/b16/w27.py').read();s=s[:s.index("from collections import Counter")];exec(s)
sys.path.insert(0,'.');T=re.compile(open('ohne_yt.py').read().split("re.compile(r'")[1].split("')")[0]);P='/home/claude/content-maschine/produktion/hq3d/posts27/';R={v:k for k,v in B.items()}
from collections import Counter
import glob
NR=Counter();N={}
for p in sorted(glob.glob(P+'2027-*.json')):
    d,l=os.path.basename(p)[:-5].split('_');q=json.load(open(p));fa=q['media'][0].split('neu_')[-1].split('_')[0];N[d,l]=(q,fa,NR[l,fa]%3);NR[l,fa]+=1
n=0
for u,e in sorted(L.items(),key=lambda x:x[1]['t']):
    if e.get('yt')==0 or not T.search(e['n']) or not sys.argv[1]<=e['t'][:10]<=sys.argv[2]: continue
    l=R[str(e['b'])];k=N.get((e['t'][:10],l))
    if not k or k[1]!='seil': print('OHNE POSTS27',e['t'],l,e['n'],u,e['id']);continue
    q,fa,nv=k
    if e['t']>'2027-08' and VT.get(fa) and VT[fa][nv]: q['text']=VT[fa][nv][l]+'\n\n'+q['text'].split('\n\n')[-1]
    m=q['media'][0];c=re.sub(r'neu_|\.mp4','',m.split('/')[-1]);i=dict(text=q['text'].replace('#heuredesenigmes','#lheuredesenigmes'),firstCommentText=q['firstCommentText'],providers=[{'network':x} for x in('facebook','instagram','tiktok')],publicationDate=dict(dateTime=e['t'][:16]+':00',timezone='Europe/Berlin'),media=[m])
    if C.get('tb_'+c+'.jpg'): i['videoThumbnailUrl']=f"https://raw.githubusercontent.com/Diyarmas/content-maschine/{C['tb_'+c+'.jpg']}/tb_{c}.jpg"
    i.update(facebookData={'type':'REEL'},instagramData={'type':'REEL','isAiGenerated':True},tiktokData={'title':q['tiktokData']['title'] if 'tiktokData' in q else q['youtubeData']['title'],'isAigc':True});n+=1
    print('##',e['n'],e['id'],u,e['b'],e['net']);print(json.dumps(i,ensure_ascii=False,separators=(',',':')))
print(n)
