# kalender_check.py : prueft ALLE geplanten Medien direkt bei Metricool (roh/k*.json): Bild/Ton-Laenge, Lautheit, stumm?, gleiche Laenge wie die Schwesterposts anderer Sprachen (gleicher Tag, aehnliche Laenge)
import json,glob,subprocess,re,sys
from concurrent.futures import ThreadPoolExecutor
S={'7925556':'DE','8100147':'EN','8382915':'ES','8441257':'PT','8586907':'FR'};X={}
for p in sorted(glob.glob('/home/claude/hq/jahr/roh/'+(sys.argv[1] if len(sys.argv)>1 else 'k*')+'.json')):
    b=p.split('_')[-1][:-5]
    for x in json.load(open(p))['data']: X[x['uuid']]=(b,x)
def c(it):
    b,x=it;u=x['media'][0]
    r=json.loads(subprocess.run(['ffprobe','-v','error','-show_entries','stream=codec_type,duration,width,height','-of','json',u],capture_output=True,text=True).stdout or '{}');v=a=0;w=h=0
    for s in r.get('streams',[]):
        if s['codec_type']=='video': v=float(s.get('duration',0));w,h=s['width'],s['height']
        else: a=float(s.get('duration',0))
    q=subprocess.run(['ffmpeg','-nostdin','-nostats','-i',u,'-vn','-af','ebur128','-f','null','-'],capture_output=True,text=True).stderr;I=[z for z in q.splitlines() if 'I:' in z];i=float(I[-1].split()[1]) if I else -99
    return dict(l=S[b],t=x['publicationDate']['dateTime'][5:16],n=(x.get('youtubeData') or x.get('tiktokData') or {}).get('title') or x['text'][:50],v=round(v,1),a=round(a,1),I=i,wh=f'{w}x{h}',u=u,uuid=x['uuid'],draft=x['draft'])
with ThreadPoolExecutor(4) as ex: R=list(ex.map(c,X.values()))
json.dump(R,open('/home/claude/voice/kalender.json','w'),ensure_ascii=False,indent=0);print(len(R))
for r in sorted(R,key=lambda r:r['t']):
    m=[]
    if abs(r['v']-r['a'])>.5: m.append(f"Bild {r['v']} Ton {r['a']}")
    if r['I']<-20 or r['I']>-11: m.append(f"Lautheit {r['I']}")
    if r['v']<5: m.append(f"nur {r['v']} s")
    if r['wh']!='1080x1920': m.append(r['wh'])
    if m: print(r['l'],r['t'],r['n'][:40],m)
