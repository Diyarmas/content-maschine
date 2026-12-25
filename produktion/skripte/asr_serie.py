# prueft stimmen_bib/<l>/serie: asr_serie.py <json…>  -> meldet Clips mit schlechter Uebereinstimmung / zu leise / abgeschnitten
import sys,json,re,os,subprocess,difflib,unicodedata,numpy as np
from faster_whisper import WhisperModel
B=os.path.dirname(os.path.abspath(__file__))+'/../stimmen_bib/';m=WhisperModel('small',device='cpu',compute_type='int8');J={}
for a in sys.argv[1:]: J.update(json.load(open(a)))
E='/home/claude/lk/asr_serie.json';R=json.load(open(E)) if os.path.exists(E) else {}
n=lambda s:re.sub(r'[^a-z0-9 ]','',unicodedata.normalize('NFD',s.lower()).encode('ascii','ignore').decode()).strip()
for l in('de','en','es','pt','fr'):
    for k,v in J.items():
        if not isinstance(v,dict): continue
        for i,t in enumerate(v.get(l,[])):
            p=f'{B}{l}/serie/{k}_{i}.flac';q=f'{l}/{k}_{i}'
            if q in R and R[q][3]==t: continue
            if not os.path.exists(p): print('FEHLT',q);continue
            a=np.frombuffer(subprocess.run(['ffmpeg','-nostdin','-v','error','-i',p,'-ac','1','-ar','16000','-f','f32le','-'],capture_output=True).stdout,np.float32);x=np.concatenate([np.zeros(4000,np.float32),a,np.zeros(8000,np.float32)])
            s,_=m.transcribe(x,language=l,beam_size=3,condition_on_previous_text=False,initial_prompt=None);h=' '.join(z.text for z in s).strip();r=difflib.SequenceMatcher(None,n(t),n(h)).ratio();d=len(a)/16000
            R[q]=[round(r,2),h,round(d,2),t]
            if r<.62 or d<.25 or d>len(t)/6+1.6: print(q,round(r,2),round(d,1),'|',t,'|',h,flush=True)
    json.dump(R,open(E,'w'),ensure_ascii=False)
print('geprueft',len(R))
