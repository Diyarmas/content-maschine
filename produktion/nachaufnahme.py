#!/usr/bin/env python3
"""Nimmt fehlerhafte Einzelsaetze neu auf (ein Satz = eine Aufnahme, daher kein Schnitt mitten im Wort) und prueft sie: sauberer Anfang/Ende + Spracherkennung.
python3 nachaufnahme.py <liste.json [[l,key,…,text],…]> [--echt]   alte Fassung -> stimmen_bib/<l>/alt/"""
import sys,json,os,re,base64,subprocess,urllib.request,unicodedata,difflib,time,threading,queue,numpy as np
from concurrent.futures import ThreadPoolExecutor
H=os.path.dirname(os.path.abspath(__file__));B=H+'/stimmen_bib/';SR=44100
V=dict(de='NBqeXKdZHweef6y0B67V',en='cjVigY5qzO86Huf0OWal',es='0tWO78FqrLTPX0qcRxQg',pt='36rVQA1AOIPwpA3Hg1tC',fr='aQROLel5sQbj1vuIVi6B');K=open(os.path.expanduser('~/.secrets/eleven')).read().strip()
def call(p,body=None):
    for n in range(4):
        try:
            r=urllib.request.Request('https://api.elevenlabs.io/v1/'+p,data=json.dumps(body).encode() if body else None,headers={'xi-api-key':K,'Content-Type':'application/json'});return json.loads(urllib.request.urlopen(r,timeout=200).read())
        except urllib.error.HTTPError as e:
            if e.code not in(429,500,502,503) or n==3: raise
            time.sleep(4*(n+1))
def pcm(b): return np.frombuffer(subprocess.run(['ffmpeg','-nostdin','-v','error','-i','-','-ac','1','-ar',str(SR),'-f','f32le','-'],input=b,capture_output=True).stdout,np.float32).copy()
def trimmen(a,ende=None):
    n=441;e=np.sqrt((a[:len(a)//n*n].reshape(-1,n)**2).mean(1))+1e-7;ref=np.sort(e)[int(len(e)*.85)];on=20*np.log10(e/ref)>-34;on=np.convolve(on,np.ones(3),'same')>=2;ix=np.where(on)[0]
    if not len(ix): return None
    i0=ix[0];i1=ix[-1]
    if ende: # nach dem letzten Wort alles hinter der ersten Stille weg
        j=int(ende*100)
        while j<i1 and not (~on[j:j+18]).all(): j+=1
        i1=min(i1,j+2)
    s0=max(0,i0*n-int(.07*SR));s1=min(len(a),(i1+1)*n+int(.17*SR));x=a[s0:s1].copy();f=int(.012*SR);x[:f]*=np.linspace(0,1,f);f=int(.05*SR);x[-f:]*=np.linspace(1,0,f);return x,i0*n/SR,(i0*n>int(.02*SR))
nm=lambda s:re.sub(r'\s+',' ',re.sub(r'[^a-z0-9 ]',' ',unicodedata.normalize('NFD',s.lower()).encode('ascii','ignore').decode())).strip()
_m=None
def hoer(x,l,t):
    global _m
    if _m is None:
        from faster_whisper import WhisperModel;_m=WhisperModel('small',device='cpu',compute_type='int8',cpu_threads=2)
    y=np.interp(np.arange(0,len(x),SR/16000),np.arange(len(x)),x).astype(np.float32);y=np.concatenate([np.zeros(6000,np.float32),y,np.zeros(8000,np.float32)]);s,_=_m.transcribe(y,language=l,beam_size=3,condition_on_previous_text=False);h=' '.join(z.text for z in s).strip();a,b=nm(t),nm(h);r=difflib.SequenceMatcher(None,a,b).ratio();w=a.split()[0] if a else '';v=b.split()[0] if b else '';zahl=bool(re.match(r'\d',v)) or bool(re.match(r'\d',w));first=zahl or difflib.SequenceMatcher(None,w,v).ratio()>=.6;return r,h,first
RUHIG=('e28_kn',) # tiefe, ernste Erzaehlung statt aufgeregt
def eine(l,s,k=''):
    r=k.startswith(RUHIG);d=call(f'text-to-speech/{V[l]}/with-timestamps?output_format=mp3_44100_128',dict(text=('[serious] ' if r else '[excited] [speaking fast] ' if l=='de' and k.startswith(('e28_kl','e28_ju')) or k.startswith(('e28_mw','e28_ze','e28_te','e28_er','e28_jg')) else '[excited] ')+s,model_id='eleven_v3',language_code=l,voice_settings=dict(stability=.5 if r else 0.0,similarity_boost=.8,style=.6,speed=1.02 if r else 1.2 if k.startswith(('e28_kl','e28_mw','e28_ze','e28_te','e28_er','e28_jg')) else 1.1)));al=d['alignment'];return pcm(base64.b64decode(d['audio_base64'])),al['character_end_times_seconds'][-1]
if __name__=='__main__':
    import soundfile as sf
    Lj=json.load(open(sys.argv[1]));U=call('user/subscription');rest=U['character_limit']-U['character_count'];z=sum(len(x[-1])+10 for x in Lj);print('Saetze',len(Lj),'Zeichen',z,'frei',rest,flush=True)
    if '--echt' not in sys.argv: sys.exit()
    assert rest>z*float(os.environ.get('KOSTEN','1.35'))+int(os.environ.get('RESERVE','5000'));P='/home/claude/voice/nach_ok.json';OK=json.load(open(P)) if os.path.exists(P) else {}
    offen=[x for x in Lj if f'{x[0]}/{x[1]}' not in OK];best={}
    for runde in range(3):
        if not offen: break
        neu=[]
        with ThreadPoolExecutor(4) as ex:
            for x,f in [(x,ex.submit(eine,x[0],x[-1],x[1])) for x in offen]:
                l,k,t=x[0],x[1],x[-1];q=f'{l}/{k}'
                try: a,en=f.result()
                except Exception as e: print('FEHLER',q,e,flush=True);neu.append(x);continue
                c=trimmen(a,en)
                if c is None: neu.append(x);continue
                y,st,sauber=c;r,h,first=hoer(y,l,t);D=len(y)/SR;kurz=len(nm(t))<=8;gut=first and (r>=.72 or bool(re.search(r'\d',h)) and r>=.35 or kurz and r>=.5) and D<len(t)/7+2.2
                if q not in best or r+(.3 if first else 0)>best[q][0]: best[q]=(r+(.3 if first else 0),y,h,round(r,2),gut)
                if not gut: neu.append(x)
                if gut or runde==2:
                    y=best[q][1];o=f'{B}{l}/{k}.flac' if '/' in k else f'{B}{l}/serie/{k}.flac';ka=k.replace('/','__');os.makedirs(f'{B}{l}/alt',exist_ok=True)
                    if os.path.exists(o) and not os.path.exists(f'{B}{l}/alt/{ka}.flac'): os.rename(o,f'{B}{l}/alt/{ka}.flac')
                    sf.write(o,y,SR);OK[q]=[best[q][3],best[q][2],round(len(y)/SR,2),t,best[q][4]];json.dump(OK,open(P,'w'),ensure_ascii=False,indent=0)
                    if not best[q][4]: print('PRUEFEN',q,best[q][3],'|',t,'|',best[q][2],flush=True)
        offen=neu;print('Runde',runde+1,'noch offen',len(offen),flush=True)
    U=call('user/subscription');print('NACH_FERTIG frei',U['character_limit']-U['character_count'])
