# nach dem Rendern: Laenge pruefen. Formate mit sprachabhaengiger Laenge (gesch, lueg, fang) gegen die eigene Tonspur, alle anderen gegen die Schwestersprachen.
import sys,subprocess,os
f,v=sys.argv[1:3];d={};du=lambda p:float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',p],capture_output=True,text=True).stdout.strip() or 0)
for l in('de','en','es','pt','fr'):
    p=f'/home/claude/b16/out/neu_{f}_{v}_{l}.mp4'
    if os.path.exists(p): d[l]=(p,du(p))
if d:
    m=max(x for _,x in d.values())
    for l,(p,x) in d.items():
        w=f'/home/claude/hq/w/{f}_{v}_{l}.wav';s=du(w) if f in('gesch','lueg','fang') and os.path.exists(w) else m
        if x<s*.97: os.rename(p,'/home/claude/b16/alt/'+os.path.basename(p));print('ZU KURZ, neu:',p,x,s)
