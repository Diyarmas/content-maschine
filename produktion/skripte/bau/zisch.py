import subprocess,numpy as np,sys,glob
from faster_whisper import WhisperModel
m=WhisperModel('small',device='cpu',compute_type='int8',cpu_threads=1)
def pcm(p,r): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',p,'-ar',str(r),'-ac','1','-f','s16le','-'],capture_output=True).stdout,np.int16).astype(float)/32768
def f0(x,r=16000):
    o=[]
    for i in range(0,len(x)-1024,320):
        w=x[i:i+1024]*np.hanning(1024)
        if np.sqrt((w**2).mean())<.02: continue
        a=np.correlate(w,w,'full')[1023:];a/=a[0];lo,hi=r//400,r//65;j=lo+a[lo:hi].argmax()
        if a[j]>.5:o.append(r/j)
    return np.array(o)
for lab,p,l in [('milo',f'/home/claude/hq/instinct/zip/{l}_{k}.mp3',l) for l in('en','es','pt','fr') for k in('te01','te02','te03')]+[('alt',q,l) for l in('es','pt') for q in sorted(glob.glob(f'/home/claude/content-maschine/produktion/stimmen_bib/{l}/serie/e28_mw0[1-5].flac'))]:
    x=pcm(p,44100);y=pcm(p,16000);F=f0(y);st=12*np.log2(np.percentile(F,90)/np.percentile(F,10))
    r=[];n=1024
    for i in range(0,len(x)-n,512):
        w=x[i:i+n]*np.hanning(n);S=np.abs(np.fft.rfft(w))**2;q=np.fft.rfftfreq(n,1/44100);hf=S[(q>2000)&(q<11000)].sum();lf=S[(q>80)&(q<1500)].sum()
        if hf>3*lf and hf>.02: r.append((round(i/44100,2),int((S*q)[(q>1500)&(q<11000)].sum()/S[(q>1500)&(q<11000)].sum())))
    s,_=m.transcribe(y.astype(np.float32),language=l,word_timestamps=True)
    W=[(w.word.strip(),w.start,w.end) for a in s for w in a.words]
    out=[]
    for w,a,b in W:
        z=[c for t,c in r if a-.05<=t<b+.02]
        if z: out.append(f'{w}:{"/".join(map(str,z))}')
    print(lab,l,p.split('/')[-1],f'F0 {np.median(F):.0f} Spanne {st:.1f}HT',' '.join(out),flush=True)
