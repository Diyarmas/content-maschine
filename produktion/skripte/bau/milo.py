import sys,re,unicodedata,subprocess,numpy as np,difflib,os
sys.path.insert(0,'/home/claude/content-maschine/produktion/hq3d/nachbau/texte')
from erzaehl_2812e import E5
from faster_whisper import WhisperModel
m=WhisperModel('small',device='cpu',compute_type='int8',cpu_threads=2);I=['de','en','es','pt','fr'];Z='/home/claude/hq/instinct/zip/'
n=lambda s:re.sub(r'[^a-z0-9]+',' ',''.join(c for c in unicodedata.normalize('NFD',s.lower()) if unicodedata.category(c)!='Mn')).strip()
def pcm(p): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',p,'-ar','16000','-ac','1','-f','s16le','-'],capture_output=True).stdout,np.int16).astype(np.float32)/32768
for l in sys.argv[1].split(','):
    tot=0;ch=0
    for k,v in E5.items():
        if k[:2] not in('te','er'): continue
        p=f'{Z}{l}_{k}.mp3'
        if not os.path.exists(p): print('FEHLT',l,k);continue
        a=pcm(p);t=v[I.index(l)];s,_=m.transcribe(a,language=l,beam_size=3);h=' '.join(x.text.strip() for x in s);r=difflib.SequenceMatcher(None,n(t),n(h)).ratio();d=len(a)/16000;tot+=d;ch+=len(t)
        rms=20*np.log10(np.sqrt((a[np.abs(a)>.01]**2).mean())+1e-9)
        print(l,k,f'{d:.2f}s {len(t)/d:.1f}z/s {rms:.0f}dB {r:.2f}',('' if r>.93 else f'| SOLL {t} | IST {h}'),flush=True)
    print('SUMME',l,round(tot,1),round(ch/tot,1),flush=True)
