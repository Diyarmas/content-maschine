import json,subprocess,numpy as np,re,difflib,unicodedata,glob
from faster_whisper import WhisperModel
m=WhisperModel('small',device='cpu',compute_type='int8',cpu_threads=2)
B='/home/claude/content-maschine/produktion/stimmen_bib'
NUM={'de':{'1':'eins','2':'zwei','3':'drei','4':'vier','5':'fünf','15':'fünfzehn'},'en':{'1':'one','2':'two','3':'three','4':'four','5':'five','15':'fifteen'},'es':{'1':'uno','2':'dos','3':'tres','4':'cuatro','5':'cinco','15':'quince'},'pt':{'1':'um','2':'dois','3':'três','4':'quatro','5':'cinco','15':'quinze'},'fr':{'1':'un','2':'deux','3':'trois','4':'quatre','5':'cinq','15':'quinze'}}
def n(s,lang):
    s=s.replace('%',' por ciento' if lang=='es' else ' por cento' if lang=='pt' else ' prozent' if lang=='de' else ' percent')
    s=re.sub(r'\d+',lambda mm:' '+NUM[lang].get(mm.group(),mm.group())+' ',s)
    s=unicodedata.normalize('NFKD',s.lower()).encode('ascii','ignore').decode()
    return re.sub(r'\s+',' ',re.sub(r'[^a-z0-9 ]',' ',s)).strip()
for lang in ['de','en','es','pt','fr']:
    P=f'{B}/{lang}/index.json';L=json.load(open(P))
    for x in L:
        if x['asr_score']>=0.85: continue
        raw=subprocess.run(['ffmpeg','-nostdin','-v','error','-i',f'{B}/{lang}/{x["datei"]}','-af','adelay=500,apad=pad_dur=0.5','-ac','1','-ar','16000','-f','s16le','-'],capture_output=True).stdout
        a=np.frombuffer(raw,np.int16).astype(np.float32)/32768
        segs,_=m.transcribe(a,language=lang,beam_size=5,condition_on_previous_text=False)
        t=' '.join(s.text.strip() for s in segs)
        sc=round(difflib.SequenceMatcher(None,n(t,lang),n(x['text'],lang)).ratio(),2)
        x['asr']=t;x['asr_score']=sc
        if sc<0.8: print(lang,sc,x['text'],'|',t)
    for x in L:
        if x['asr_score']<0.85 and x['asr_score']>=0: pass
    json.dump(L,open(P,'w'),ensure_ascii=False,indent=1)
    print(lang,'ok',flush=True)
