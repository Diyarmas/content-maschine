# kuerz.py <lang> <ein.mp4> <aus.mp4> : langen Countdown (10/15 s) auf 3-2-1 kuerzen und den Satz „Du hast 10 Sekunden“ entfernen (Diyar 27.12.: „10 Sekunden viel zu viel“)
import sys,subprocess,re,json,numpy as np
from faster_whisper import WhisperModel
M=None;SR=44100;ABZ=2
ZEIT=dict(de=r'^(du|sie)$',en=r"^you$",es=r'^tienes$',pt=r'^(tens|voce|você|tem)$',fr=r'^(tu|t|vous)$')
SEK=dict(de='sekund',en='second',es='segundo',pt='segundo',fr='second')
def pcm(f): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','2','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,np.float32).reshape(-1,2)
def worte(f,l):
    global M
    if M is None: M=WhisperModel('small',device='cpu',compute_type='int8',cpu_threads=2)
    return [w for s in M.transcribe(np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar','16000','-f','f32le','-'],capture_output=True).stdout,np.float32),language=l,word_timestamps=True,beam_size=3)[0] for w in s.words]
def kuerz(l,f,o):
    W=worte(f,l);n=[re.sub(r'[^\w]','',w.word.lower()) for w in W]
    k=next(i for i,x in enumerate(n) if x.startswith(SEK[l]) and W[i].start>6);j=max(i for i in range(k-5,k) if re.match(ZEIT[l],n[i]) or n[i] in('du','you','tienes','tens','tu'))
    a=W[j].start;z=W[k+1].start # Satzanfang, naechstes Wort nach dem Countdown
    p=pcm(f);mono=p.mean(1);h=441;e=np.sqrt((mono[:len(mono)//h*h].reshape(-1,h)**2).mean(1));w0=max(0,int(W[j-1].end*100)-5);w1=int(a*100)+8;a=(w0+int(np.argmin(np.convolve(e[w0:w1],np.ones(3)/3,'same'))))/100 # leiseste Stelle vor dem Satz
    v=subprocess.run(['ffmpeg','-v','error','-ss',str(W[k].end-.5),'-t','19','-i',f,'-vf','fps=30,crop=280:400:400:60,scale=70:100,format=gray','-f','rawvideo','-'],capture_output=True).stdout
    G=np.frombuffer(v,np.uint8).reshape(-1,10,10,7,10).astype(int);d=np.abs(np.diff(G,axis=0)).mean((2,4)).max((1,2));t0=W[k].end-.5
    m=len(d);T=[i for i in range(3,m-3) if d[i]==d[max(0,i-9):i+10].max() and d[i]>2.2*np.median(d[max(0,i-14):i+15])+.3] # Ziffernwechsel
    L={}
    for i in T: L[i]=max([L[j]+[i] for j in L if 29<=i-j<=31],key=len,default=[i]) # laengste Kette im Sekundentakt
    kette=max(L.values(),key=len);assert len(kette)>=5,kette
    ende=t0+(kette[-1]+1)/30;b=ende-ABZ
    import os;a=float(os.environ.get("SCHNITT") or a) # von Hand, falls kein Atemloch vor dem Satz
    b=round(b*30)/30;a=round(a*30)/30;assert b-a>3,(a,b)
    x=int(.03*SR);A=p[:int(a*SR)+x].copy();B=p[int(b*SR):].copy();r=np.linspace(0,1,x)[:,None];A[-x:]=A[-x:]*(1-r)+B[:x]*r;q=np.concatenate([A,B[x:]])
    c=subprocess.run(['ffmpeg','-v','error','-y','-i',f,'-f','f32le','-ar',str(SR),'-ac','2','-i','-','-filter_complex',f"[0:v]fps=30,split=2[p][q];[p]trim=0:{a},setpts=PTS-STARTPTS[u];[q]trim={b},setpts=PTS-STARTPTS[w];[u][w]concat=n=2:v=1[v]",'-map','[v]','-map','1:a','-c:v','libx264','-preset','superfast','-crf','14','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-shortest',o],input=q.tobytes());assert c.returncode==0
    print(len(kette),'Wechsel bis',round(ende,2),l,f.split('/')[-1],'Schnitt',a,'->',round(b,2),'Zeit-um-Wort',round(z,2),'neu',round(len(q)/SR,1),flush=True);return a
if __name__=='__main__':
    A=sys.argv[1:]
    for l,f,o in zip(A[::3],A[1::3],A[2::3]):
        try: kuerz(l,f,o)
        except Exception as x: print('FEHLER',l,f,repr(x),flush=True)
