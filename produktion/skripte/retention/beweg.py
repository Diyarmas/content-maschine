# Bewegung in den ersten 3 s: Anteil veraenderter Pixel je 0,25-s-Schritt (Median) ; python3 beweg.py <dateien/urls>
import sys,subprocess,numpy as np
def b(p):
    r=subprocess.run(['ffmpeg','-nostdin','-v','error','-t','3.2','-i',p,'-vf','fps=4,scale=180:320,format=gray','-f','rawvideo','-'],capture_output=True).stdout
    a=np.frombuffer(r,np.uint8).reshape(-1,320,180).astype(int);d=(abs(np.diff(a,axis=0))>18).mean((1,2))*100;return d
for p in sys.argv[1:]:
    d=b(p);print(f"{p.split('/')[-1][:40]:40s} median {np.median(d):5.2f}%  tote Schritte(<0.3%) {int((d<.3).sum())}/{len(d)}")
