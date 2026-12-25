import json,subprocess,numpy as np,os,sys
from concurrent.futures import ThreadPoolExecutor as T
from faster_whisper.vad import get_speech_timestamps,VadOptions
P=json.load(open('posts.json'));R=json.load(open('erg.json')) if os.path.exists('erg.json') else {}
def dl(m):
    r=subprocess.run(['ffmpeg','-nostdin','-v','error','-i',m,'-vn','-ac','1','-ar','16000','-f','f32le','-'],capture_output=True,timeout=120).stdout;return np.frombuffer(r,np.float32)
U=[(u,p) for u,p in P.items() if p['m'] not in R]
with T(6) as ex:
    for (u,p),a in zip(U,ex.map(lambda q:dl(q[1]['m']),U)):
        s=get_speech_timestamps(a.copy(),VadOptions(threshold=.6,min_speech_duration_ms=250));R[p['m']]=dict(d=len(a)/16000,sp=sum(x['end']-x['start'] for x in s)/16000)
json.dump(R,open('erg.json','w'))
for u,p in sorted(P.items(),key=lambda q:(q[1]['t'],q[1]['l'])):
    r=R[p['m']];print(p['t'][5:16],p['l'],f"{r['sp']:.1f}/{r['d']:.0f}s",'STUMM' if r['sp']<1.2 else '',p['x'][:40].replace('\n',' '))
