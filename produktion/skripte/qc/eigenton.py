# eigenton.py <format_variante…>  Videos mit eigener Tonspur (gesch, lueg, fang): Whisper ueber die fertige Datei gegen die Solltexte, plus Laenge gegen die eigene wav
import sys,os,json,re,subprocess,difflib;FI=sys.argv[1:];H0='/home/claude/content-maschine/produktion/';sys.path.insert(0,H0);sys.argv=['x'];import nachaufnahme as N,numpy as np
SR=N.SR;W='/home/claude/hq/w/';O='/home/claude/b16/out/'
dur=lambda p:float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',p],capture_output=True,text=True).stdout or 0)
TX={l:{x['datei'][6:-5]:x['text'] for x in json.load(open(f'{H0}stimmen_bib/{l}/serie.json'))} for l in('de','en','es','pt','fr')}
for k,v in json.load(open('/home/claude/voice/nach_ok.json')).items(): TX[k.split('/')[0]].setdefault(k.split('/',1)[1],v[3])
for b in FI:
    for l in('de','en','es','pt','fr'):
        p=f'{O}neu_{b}_{l}.mp4'
        if not os.path.exists(p): print(b,l,'FEHLT');continue
        d,w=dur(p),dur(f'{W}{b}_{l}.wav');f,v=b.split('_');soll=[TX[l].get(f'g_{v}_{i}','') for i in range(3)] if f=='gesch' else []
        x=N.pcm(open(p,'rb').read()) if 0 else np.frombuffer(subprocess.run(['ffmpeg','-nostdin','-v','error','-i',p,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,np.float32)
        r,h,first=N.hoer(x,l,' '.join(soll));print(b,l,f'{d:.1f}/{w:.1f}',round(r,2),h,flush=True)
