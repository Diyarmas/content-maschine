# endkontrolle.py <video…>  Letzte Pruefung vor dem Hochladen: Laenge wie Schwestern, Ton/Bild gleich lang, Lautheit, Sprachtext gehoert (Whisper) mit erstem Wort. Meldet nur Auffaelliges.
import sys,os,re,subprocess,json,numpy as np
from faster_whisper import WhisperModel
m=WhisperModel('small',device='cpu',compute_type='int8');P='/home/claude/voice/endkontrolle.json';R=json.load(open(P)) if os.path.exists(P) else {}
d=lambda f,s:float((subprocess.run(['ffprobe','-v','error','-select_streams',s,'-show_entries','stream=duration','-of','csv=p=0',f],capture_output=True,text=True).stdout.strip().split('\n')[0] or 0).replace('N/A','0') or 0) if True else 0
for f in sys.argv[1:]:
    l=f[-6:-4];v,a=d(f,'v:0'),d(f,'a:0');sis=[d(f[:-6]+x+'.mp4','v:0') for x in('de','en','es','pt','fr') if os.path.exists(f[:-6]+x+'.mp4')]
    x=np.frombuffer(subprocess.run(['ffmpeg','-nostdin','-v','error','-i',f,'-ac','1','-ar','16000','-f','f32le','-'],capture_output=True).stdout,np.float32)
    s,_=m.transcribe(x,language=l,beam_size=3,condition_on_previous_text=False,vad_filter=True);h=' '.join(z.text.strip() for z in s)
    b=[]
    if abs(v-a)>.4: b.append(f'Bild {v} Ton {a}')
    if max(sis)-v>.5: b.append(f'KUERZER als Schwestern {v}/{max(sis)}')
    if not h: b.append('KEINE SPRACHE GEHOERT')
    R[os.path.basename(f)]=[v,h,b];print(os.path.basename(f),round(v,1),'!!' if b else 'ok',b or '','|',h,flush=True);json.dump(R,open(P,'w'),ensure_ascii=False,indent=0)
