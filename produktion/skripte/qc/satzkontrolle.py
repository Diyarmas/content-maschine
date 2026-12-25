# satzkontrolle.py [<datei…>]  Hoert jeden gesprochenen Satz in der FERTIGEN Mischung einzeln ab (Whisper) und vergleicht mit dem Solltext: erstes Wort da? verstaendlich? Dazu Laenge gegen Schwesterdateien.
import sys,os,glob,json,subprocess,re
FI=sys.argv[1:];sys.argv=['x'];H0='/home/claude/content-maschine/produktion/';src=open(H0+'mix_stimme.py').read().split('for f,v in zip(')[0].replace('__file__',"'"+H0+"mix_stimme.py'");exec(src)
sys.path.insert(0,H0);sys.argv=['x'];import nachaufnahme as N
TX={}
for l in('de','en','es','pt','fr'):
    for x in json.load(open(f'{H0}stimmen_bib/{l}/serie.json')): TX[l+'/'+x['datei'][6:-5]]=x['text']
for k,v in json.load(open('/home/claude/voice/nach_ok.json')).items(): TX[k]=v[3]
P='/home/claude/voice/satz.json';R=json.load(open(P)) if os.path.exists(P) else {}
dur=lambda p:float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',p],capture_output=True,text=True).stdout or 0)
for p in FI or sorted(glob.glob(OUT+'stm_*.mp4')):
    n=os.path.basename(p)[4:-4];b,l=n.rsplit('_',1);f,v=b.split('_',1);mt=os.path.getmtime(p)
    if R.get(n,{}).get('mt')==mt: continue
    x=rd(p)[:,0];D=len(x)/SR;le=0;bad=[];S=[dur(q) for q in glob.glob(OUT+f'stm_{b}_??.mp4')]
    if max(S)-D>.6: bad.append(f'KURZ {D:.1f}/{max(S):.1f}')
    for k,t in (ZT.get(f'{f}_{v}_{l}') or plan(f,v,D)):
        d=len(rd(f'{H}/stimmen_bib/{l}/serie/{k}.flac'))/SR;t=max(t,le+.12);t=min(t,D-d-.05);le=t+d;s=TX.get(l+'/'+k,'')
        r,h,first=N.hoer(x[max(0,int((t-.05)*SR)):int((le+.1)*SR)],l,s)
        if not(first and r>=.6 or re.search(r'\d',h) or r>=.85): bad.append([k,round(r,2),s,h])
    R[n]=dict(mt=mt,bad=bad);json.dump(R,open(P,'w'),ensure_ascii=False,indent=0)
    if bad: print(n,bad,flush=True)
print('SATZ_FERTIG',len(R),'Dateien, auffaellig',sum(bool(x['bad']) for x in R.values()))
