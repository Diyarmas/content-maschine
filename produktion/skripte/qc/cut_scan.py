# cut_scan.py f1 [f2 ...] -> findet abgehackte Schnitte: digitale Stille (>=80 ms) direkt an lautem Ton (Wort zerschnitten)
import sys,subprocess,numpy as np
SR=16000;W=160  # 10 ms
def scan(f,th=1200):
    raw=subprocess.run(['ffmpeg','-nostdin','-v','error','-i',f,'-vn','-ac','1','-ar',str(SR),'-f','s16le','-'],capture_output=True).stdout
    a=np.frombuffer(raw,np.int16).astype(np.float32)
    n=len(a)//W;r=np.sqrt((a[:n*W].reshape(n,W)**2).mean(1))
    z=np.abs(a[:n*W]).reshape(n,W).max(1)<=2
    hits=[];i=0
    while i<n:
        if z[i]:
            j=i
            while j<n and z[j]:j+=1
            if (j-i)>=8 and i>0 and j<n:
                pre=r[max(0,i-3):i].max();post=r[j:j+3].max()
                if pre>th: hits.append((round(i*W/SR,2),round(j*W/SR,2),int(pre),int(post)))
            i=j
        else:i+=1
    return hits
if __name__=='__main__':
  for f in sys.argv[1:]:
    h=scan(f);print(('CUT ' if h else 'OK  ')+f+' '+str(h))
