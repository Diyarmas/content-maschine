# dauer.py : Laenge aller noch geplanten Clips (eine Sprache) aus den Dateikoepfen lesen -> dauer.json {clip: sek}
import json,subprocess,datetime as D
from concurrent.futures import ThreadPoolExecutor as X
S=json.load(open('/home/claude/voice/shas.json'));L=json.load(open('/home/claude/hq/jahr/ledger.json'))
try: R=json.load(open('/home/claude/hq/jahr/dauer.json'))
except Exception: R={}
B={'7925556':'de','8100147':'en','8382915':'es','8441257':'pt','8586907':'fr'};A={}
for v in L.values():
    if v['t']>D.datetime.now().isoformat() and not v['draft']:
        x=v['n']; 
        for f in (f"stm_{x.replace('stm_','')}_{B[v['b']]}.mp4",f"{x}_{B[v['b']]}.mp4"):
            if f in S and x not in R: A.setdefault(x,f);break
def h(i):
    x,f=i
    try: return x,round(float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f'https://raw.githubusercontent.com/Diyarmas/content-maschine/{S[f]}/{f}'],capture_output=True,text=True,timeout=40).stdout),2)
    except Exception: return x,None
with X(4) as p:
    for n,(x,d) in enumerate(p.map(h,A.items())):
        if d: R[x]=d
        if n%50==0: json.dump(R,open('/home/claude/hq/jahr/dauer.json','w'))
json.dump(R,open('/home/claude/hq/jahr/dauer.json','w'));print('fertig',len(R),'von',len(A))
