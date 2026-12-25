#!/usr/bin/env python3
# betroffen.py -> welche fertigen Videos enthalten Clips aus /home/claude/voice/nach_ok.json (neu aufgenommen) und wo sind sie eingeplant
import sys,os,re,json,glob,subprocess,importlib.util
sys.argv=['mix_stimme.py'];src=open('/home/claude/content-maschine/produktion/mix_stimme.py').read().split('for f,v in zip(')[0].replace('__file__',"'/home/claude/content-maschine/produktion/mix_stimme.py'");exec(src)
OK={k for k in json.load(open('/home/claude/voice/nach_ok.json'))}|{x[0]+'/'+x[1] for x in json.load(open('/home/claude/voice/schnitt.json'))}
L=json.load(open('/home/claude/hq/jahr/ledger.json'));bl={'de':'7925556','en':'8100147','es':'8382915','pt':'8441257','fr':'8586907'};R=[]
for p in sorted(glob.glob('/home/claude/voice/out/stm_*.mp4')):
    n=os.path.basename(p)[4:-4];b,l=n.rsplit('_',1);f,v=b.split('_',1);D=float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',p],capture_output=True,text=True).stdout)
    try: P=ZT.get(f'{f}_{v}_{l}') or plan(f,v,D)
    except BaseException as e: print('?',n,e);continue
    c=[k for k,_ in P if f'{l}/{k}' in OK]
    if c:
        w=[(x['t'],u) for u,x in L.items() if x['b']==bl[l] and x['n'] in(b,'stm_'+b)];R.append([b,l,c,w])
json.dump(R,open('/home/claude/voice/betroffen.json','w'),ensure_ascii=False,indent=0)
import collections
G=collections.defaultdict(dict)
for b,l,c,w in R: G[b][l]=(len(c),w[0][0][5:] if w else '-')
for b,x in sorted(G.items(),key=lambda q:min(z[1] for z in q[1].values())): print(b,x)
print(len(R),'Dateien')
