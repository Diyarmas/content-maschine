# cut_fix.py in.mp4 out.mp4 -> repariert zerschnittene Wörter an eingefügten Stille-Lücken (Timing/Länge bleibt gleich)
#  SPLIT (laut vor UND nach der Lücke): Wortanfang vor der Lücke wird hinter die Lücke verschoben
#  END   (laut vor, leise nach der Lücke, Lücke < 0,7 s): abgeschnittenes Wortende hinter der Lücke wird vor die Lücke geholt
#  OUTRO (Lücke >= 0,7 s): nur 25-ms-Ausblendung vor der Lücke (kein Knacksen)
import sys,subprocess,numpy as np,tempfile,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)));from cut_scan import scan
src,out=sys.argv[1],sys.argv[2]
hits=scan(src)
if not hits: print('nohit',src);sys.exit(0)
SR=48000
raw=subprocess.run(['ffmpeg','-nostdin','-v','error','-i',src,'-vn','-ac','2','-ar',str(SR),'-f','s16le','-'],capture_output=True).stdout
a=np.frombuffer(raw,np.int16).reshape(-1,2).astype(np.float32)
m=np.abs(a).mean(1);W=SR//100
rms=lambda i:np.sqrt((m[max(0,i):i+W]**2).mean()) if i+W<=len(m) else 0
for g0,g1,pre,post in hits:
    i0,i1=int(g0*SR),int(g1*SR)
    while i0>0 and m[i0-1]<=3: i0-=1
    while i1<len(m) and m[i1]<=3: i1+=1
    gap=i1-i0
    if gap>=0.7*SR:
        f=int(.025*SR);a[i0-f:i0]*=np.linspace(1,0,f)[:,None];print(f'outro-fade {g0}');continue
    if post>1000:
        pk=m[max(0,i0-int(.8*SR)):i0].max();o=i0;k=i0-4*W
        while k>max(0,i0-int(.8*SR)):
            if rms(k)<0.04*pk: o=k+W;break
            k-=W//2
        if (i0-o)>0.3*SR: print(f'skip {g0}: Satzgrenze (Fragment {(i0-o)/SR:.2f}s)');continue
        frag=a[o:i0].copy();a[o:o+gap]=0;a[o+gap:i1]=frag
        print(f'split {g0}-{g1}: Wortanfang {(i0-o)/SR:.2f}s hinter die Lücke')
    else:
        pk=max(m[max(0,i0-int(.3*SR)):i0].max(),1);q=i1;k=i1
        while k<min(len(m)-W,i1+int(.5*SR)):
            if rms(k)<0.02*pk: q=k;break
            k+=W//2
        frag=a[i1:q].copy();n=len(frag);a[i0:i0+n]=frag;a[i0+n:q]=0
        f=min(int(.01*SR),n) if n else 0
        if n==0:
            f=int(.02*SR);a[i0-f:i0]*=np.linspace(1,0,f)[:,None]
        print(f'end {g0}-{g1}: Wortende {n/SR:.2f}s vor die Lücke geholt')
t=tempfile.mktemp(suffix='.wav')
subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-f','s16le','-ar',str(SR),'-ac','2','-i','-',t],input=np.clip(a,-32768,32767).astype(np.int16).tobytes(),check=True)
subprocess.check_call(['ffmpeg','-nostdin','-v','error','-y','-i',src,'-i',t,'-map','0:v','-map','1:a','-c:v','copy','-c:a','aac','-b:a','192k','-movflags','+faststart',out])
os.remove(t)
print('after',out,[h for h in scan(out) if (h[1]-h[0])<0.7])
