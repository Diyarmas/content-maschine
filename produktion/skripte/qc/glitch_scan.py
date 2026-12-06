import sys,subprocess,numpy as np
for f in sys.argv[1:]:
    raw=subprocess.run(['ffmpeg','-nostdin','-v','error','-i',f,'-vf','scale=54:96,format=gray','-f','rawvideo','-'],capture_output=True).stdout
    a=np.frombuffer(raw,np.uint8).reshape(-1,96,54).astype(float)
    bad=[]
    for i in range(1,len(a)-1):
        d1=abs(a[i]-a[i-1]).mean();d2=abs(a[i]-a[i+1]).mean();d0=abs(a[i-1]-a[i+1]).mean()
        if d1>6 and d2>6 and d0<2: bad.append(i)
    print(f.split('/')[-1],len(a),'glitch frames:',bad[:20],len(bad))
