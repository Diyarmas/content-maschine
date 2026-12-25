# clipkontrolle.py <praefix…>: hoert jeden Einzelclip der Serie ab (erstes Wort + Verstaendlichkeit) -> /home/claude/voice/clip_schlecht.json ([l,key,x,text]) fuer nachaufnahme.py
import sys,os,json,numpy as np;P=tuple(sys.argv[1:]);H='/home/claude/content-maschine/produktion/';sys.path.insert(0,H);sys.argv=['x'];import nachaufnahme as N,soundfile as sf
S=[]
for l in('de','en','es','pt','fr'):
    T={x['datei'][6:-5]:x['text'] for x in json.load(open(f'{H}stimmen_bib/{l}/serie.json'))}
    for k,t in T.items():
        p=f'{H}stimmen_bib/{l}/serie/{k}.flac'
        if not k.startswith(P) or not os.path.exists(p): continue
        x,sr=sf.read(p,dtype='float32');x=x if x.ndim==1 else x[:,0];r,h,first=N.hoer(x,l,t)
        if not first or r<.75: S.append([l,k,0,t]);print(l,k,round(r,2),t,'|',h,flush=True)
        json.dump(S,open('/home/claude/voice/clip_schlecht.json','w'),ensure_ascii=False)
print('CLIP_FERTIG',len(S))
