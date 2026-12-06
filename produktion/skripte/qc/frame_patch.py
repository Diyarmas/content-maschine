import sys,subprocess,numpy as np
src,dst=sys.argv[1],sys.argv[2]
raw=subprocess.run(['ffmpeg','-nostdin','-v','error','-i',src,'-vf','scale=54:96,format=gray','-f','rawvideo','-'],capture_output=True).stdout
a=np.frombuffer(raw,np.uint8).reshape(-1,96,54).astype(float);n=len(a)
D=lambda i,j:abs(a[i]-a[j]).mean()
bad=set()
for i in range(n):
    p=i-1 if i>0 else None; q=i+1 if i<n-1 else None
    if p is not None and q is not None and D(i,p)>6 and D(i,q)>6 and D(p,q)<2: bad.add(i)
    if i==0 and n>2 and D(0,1)>6 and D(1,2)<2: bad.add(0)
    if p is not None and i+2<n and D(i,p)>6 and D(i+1,i+2)>6 and D(p,i+2)<2 and D(i,i+1)<6: bad.update([i,i+1])
bad=sorted(bad);print(src.split('/')[-1],'patch',bad)
W,H=[int(x) for x in subprocess.run(['ffprobe','-v','error','-select_streams','v','-show_entries','stream=width,height','-of','csv=p=0',src],capture_output=True,text=True).stdout.strip().split(',') if x][:2]
fps=subprocess.run(['ffprobe','-v','error','-select_streams','v','-show_entries','stream=r_frame_rate','-of','csv=p=0',src],capture_output=True,text=True).stdout.strip().strip(',')
dec=subprocess.Popen(['ffmpeg','-nostdin','-v','error','-i',src,'-f','rawvideo','-pix_fmt','rgb24','-'],stdout=subprocess.PIPE)
enc=subprocess.Popen(['ffmpeg','-nostdin','-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r',fps,'-i','-','-i',src,'-map','0:v','-map','1:a','-c:v','libx264','-preset','veryfast','-crf','18','-pix_fmt','yuv420p','-c:a','copy','-shortest','-movflags','+faststart',dst],stdin=subprocess.PIPE)
fs=W*H*3;last=None;i=0;bs=set(bad);pending=[]
while True:
    fr=dec.stdout.read(fs)
    if len(fr)<fs: break
    if i in bs:
        if last is None: pending.append(i)
        else: enc.stdin.write(last)
    else:
        for _ in pending: enc.stdin.write(fr)
        pending=[];enc.stdin.write(fr);last=fr
    i+=1
enc.stdin.close();enc.wait();dec.wait()
