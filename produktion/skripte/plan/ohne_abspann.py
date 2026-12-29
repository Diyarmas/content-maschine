#!/usr/bin/env python3
"""Schneidet den Buch-Abspann ab (alte Fassungen sagen 'Link in der Beschreibung').
python3 ohne_abspann.py <ein.mp4> <aus.mp4>  -> findet den Moment, in dem die untere Haelfte dunkel wird und das Buch kommt; Schnitt nach dem letzten Wort davor."""
import sys,subprocess as sp,numpy as np
a,b=sys.argv[1:3];W,H=54,96
v=np.frombuffer(sp.run(['ffmpeg','-v','error','-i',a,'-vf',f'fps=10,scale={W}:{H}','-pix_fmt','gray','-f','rawvideo','-'],capture_output=True).stdout,np.uint8).reshape(-1,H,W).astype(float)
z=v[:,72:92,:].mean((1,2));e=z[-5:].mean();T=None
for i in range(len(z)-3,10,-1):
    if z[i]>e*1.35+2: T=i/10;break
if T is None or len(z)/10-T>9 or len(z)/10-T<2: sys.exit(f'KEIN ABSPANN erkannt ({T})')
n=800;s=np.frombuffer(sp.run(['ffmpeg','-v','error','-i',a,'-ac','1','-ar','8000','-f','s16le','-'],capture_output=True).stdout,'<i2').astype(float)
r=[np.sqrt((s[k*n:(k+1)*n]**2).mean()) for k in range(len(s)//n)]
k=int(T*10)-2
while k>0 and r[k]<200:k-=1
c=min(T-.15,(k+1)/10+.45)
sp.run(['ffmpeg','-v','error','-y','-i',a,'-t',f'{c:.2f}','-c:v','copy','-af',f'afade=t=out:st={c-.2:.2f}:d=0.2','-c:a','aac','-b:a','192k','-movflags','+faststart',b],check=True)
print(f'Abspann ab {T:.1f}s, Schnitt {c:.2f}s von {len(z)/10:.1f}s')
