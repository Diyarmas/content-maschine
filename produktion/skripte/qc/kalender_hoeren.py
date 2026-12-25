# kalender_hoeren.py <von> <bis>: hoert alle geplanten Videos ab, deren Ton noch nicht einzeln geprueft ist (Ledger ohne 'stimme'), Ergebnis /home/claude/voice/hoeren.json
import sys,json,glob,subprocess,os;v,b=sys.argv[1:3];sys.path.insert(0,'/home/claude/content-maschine/produktion');sys.argv=['x'];import nachaufnahme as N,numpy as np
L=json.load(open('/home/claude/hq/jahr/ledger.json'));LA={'7925556':'de','8100147':'en','8382915':'es','8441257':'pt','8586907':'fr'};P='/home/claude/voice/hoeren.json';R=json.load(open(P)) if os.path.exists(P) else {};A={}
for f in sorted(glob.glob('/home/claude/hq/jahr/roh/*.json'),key=lambda f:('/n' in f,f)):
    for x in json.load(open(f))['data']: A[x['uuid']]=(f.rsplit('_',1)[1][:7],x)
S=sorted((x['publicationDate']['dateTime'],B,u,(x.get('youtubeData') or {}).get('title') or x['text'][:40],x['media'][0]) for u,(B,x) in A.items() if v<=x['publicationDate']['dateTime']<b and not x['draft'] and (os.environ.get('ALLE') or not L.get(u,{}).get('stimme')) and x['media'] and x['media'][0].endswith('.mp4'))
import re
if os.environ.get('PRIO'): r=re.compile(os.environ['PRIO'],re.I);S.sort(key=lambda x:(not r.search(x[3]),x[0]))
print(len(S),flush=True)
for t,B,u,n,m in S:
    if R.get(u,{}).get('m')==m: continue
    x=np.frombuffer(subprocess.run(['ffmpeg','-nostdin','-v','error','-i',m,'-ac','1','-ar',str(N.SR),'-f','f32le','-'],capture_output=True).stdout,np.float32)
    try: h=N.hoer(x,LA[B],'')[1]
    except Exception as e: h='FEHLER '+str(e)
    R[u]=dict(m=m,t=t,l=LA[B],n=n,h=h);json.dump(R,open(P,'w'),ensure_ascii=False,indent=0);print(LA[B],t[5:16],n[:34],'|',h,flush=True)
print('HOEREN_FERTIG')
