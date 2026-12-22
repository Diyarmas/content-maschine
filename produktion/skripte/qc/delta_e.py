# ΔE76 eines Bildbereichs zwischen zwei Zeitpunkten. usage: delta_e.py video x y r t1 t2 [t3 ...]
import sys,subprocess,numpy as np
V=sys.argv[1];x,y,r=map(int,sys.argv[2:5]);ts=[float(a) for a in sys.argv[5:]]
def frame(t):
    raw=subprocess.check_output(['ffmpeg','-v','error','-ss',str(t),'-i',V,'-frames:v','1','-f','rawvideo','-pix_fmt','rgb24','-'])
    return np.frombuffer(raw,np.uint8).reshape(1920,1080,3).astype(float)
def lab(c):
    c=c/255.0;c=np.where(c>0.04045,((c+0.055)/1.055)**2.4,c/12.92)
    M=np.array([[0.4124,0.3576,0.1805],[0.2126,0.7152,0.0722],[0.0193,0.1192,0.9505]]);X,Y,Z=M@c
    X/=0.95047;Z/=1.08883;f=lambda t:np.cbrt(t) if t>0.008856 else 7.787*t+16/116
    return np.array([116*f(Y)-16,500*(f(X)-f(Y)),200*(f(Y)-f(Z))])
yy,xx=np.mgrid[-r:r+1,-r:r+1];m=(xx**2+yy**2)<=r*r
L=[]
for t in ts:
    F=frame(t);reg=F[y-r:y+r+1,x-r:x+r+1][m];L.append(lab(np.median(reg,axis=0)))
for i in range(1,len(ts)):
    print(f'dE76 {ts[0]:.1f}s->{ts[i]:.1f}s = {np.linalg.norm(L[i]-L[0]):.1f}')
