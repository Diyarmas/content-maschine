import json,subprocess,numpy as np,re,difflib,unicodedata
from faster_whisper import WhisperModel
m=WhisperModel('small',device='cpu',compute_type='int8',cpu_threads=2)
I=json.load(open('/tmp/sbib/idx_raw.json'))
B='/home/claude/content-maschine/produktion/stimmen_bib'
def n(s):
    s=unicodedata.normalize('NFKD',s.lower()).encode('ascii','ignore').decode()
    return re.sub(r'[^a-z0-9 ]','',re.sub(r'\s+',' ',s)).strip()
for lang,L in I.items():
    for x in L:
        raw=subprocess.run(['ffmpeg','-nostdin','-v','error','-i',f'{B}/{lang}/{x["datei"]}','-af','apad=pad_dur=0.4','-ac','1','-ar','16000','-f','s16le','-'],capture_output=True).stdout
        a=np.frombuffer(raw,np.int16).astype(np.float32)/32768
        segs,_=m.transcribe(a,language=lang,beam_size=1,condition_on_previous_text=False,vad_filter=False)
        t=' '.join(s.text.strip() for s in segs)
        x['asr']=t; x['asr_score']=round(difflib.SequenceMatcher(None,n(t),n(x['text'])).ratio(),2)
    print(lang,'done',flush=True)
json.dump(I,open('/tmp/sbib/idx_asr.json','w'),ensure_ascii=False,indent=1)
