# hooktausch.py <lang> <mp4> : „Such dir einen aus …“ -> „Merk dir schnell einen …“ in fertigen pick3w-Videos (alte Stimme per Anpassung herausgerechnet, neue an gleicher Stelle)
import sys,os,subprocess,numpy as np
H=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,H+'/../../hq3d')
from lib import *
from scipy.signal import fftconvolve
B=os.path.dirname(os.path.abspath(__file__))+'/../../stimmen_bib/'
def lade(f,ch=1): 
    x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ac',str(ch),'-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,np.float32).astype(float);return x.reshape(-1,ch) if ch>1 else x.copy()
def main(l,f):
    a=lade(f,2);h=lev(lade(B+f'{l}/serie/r_wahl_0.flac'));n=lev(lade(B+f'{l}/serie/h_merk_0.flac'))
    if l=='en': # Pause nach „Quick,“ kuerzen
        e=np.sqrt(np.convolve(n**2,np.ones(441)/441,'same'));w=e[int(.25*SR):int(.9*SR)];q=np.convolve(w,np.ones(int(.12*SR)),'valid').argmin()+int(.25*SR);n=np.concatenate([n[:q],n[q+int(.12*SR):]])
    m=a.mean(1);c=fftconvolve(m[:int(6*SR)],h[::-1],'valid');p=int(np.abs(c).argmax());g=float(m[p:p+len(h)]@h/(h@h));rest=m[p:p+len(h)]-g*h;d=10*np.log10((rest**2).mean()/((g*h)**2).mean())
    assert abs(p/SR-.1)<.03 and d<-2 and .8<g<2,(p/SR,round(d,1))
    s=p-int((.06 if l=='en' else 0)*SR);a[p:p+len(h)]-=(g*h)[:,None];a[s:s+len(n)]+=(g*n)[:,None];a=np.clip(a,-.99,.99)
    o=f+'.h.mp4';r=subprocess.run(['ffmpeg','-v','error','-y','-i',f,'-f','f32le','-ar',str(SR),'-ac','2','-i','-','-map','0:v','-map','1:a','-c:v','copy','-c:a','aac','-b:a','192k','-movflags','+faststart',o],input=a.astype(np.float32).tobytes());assert r.returncode==0;os.replace(o,f)
    print(l,os.path.basename(f),'Rest',round(d,1),'dB g',round(g,2),flush=True)
main(*sys.argv[1:3])
