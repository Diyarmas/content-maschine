import sys,subprocess,numpy as np,wave
src,out,cap=sys.argv[1],sys.argv[2],float(sys.argv[3])
subprocess.run(['ffmpeg','-v','error','-y','-i',src,'-ac','1','-ar','44100','/tmp/t.wav'],check=True)
w=wave.open('/tmp/t.wav');sr=w.getframerate();x=np.frombuffer(w.readframes(w.getnframes()),dtype=np.int16).astype(np.float32)/32768
hop=int(sr*0.01);n=len(x)//hop;rms=np.sqrt((x[:n*hop].reshape(n,hop)**2).mean(1)+1e-12);db=20*np.log10(rms)
sil=db<-35;keep=np.ones(n,bool);i=0
while i<n:
    if sil[i]:
        j=i
        while j<n and sil[j]:j+=1
        L=j-i;c=int(cap/0.01)
        if L>c:keep[i+c//2:j-c//2]=False
        i=j
    else:i+=1
y=np.concatenate([x[k*hop:(k+1)*hop] for k in range(n) if keep[k]])
ww=wave.open('/tmp/t2.wav','wb');ww.setnchannels(1);ww.setsampwidth(2);ww.setframerate(sr);ww.writeframes((np.clip(y,-1,1)*32767).astype(np.int16).tobytes());ww.close()
subprocess.run(['ffmpeg','-v','error','-y','-i','/tmp/t2.wav','-af','loudnorm=I=-14:TP=-1.5','-ar','44100','-b:a','160k',out],check=True)
print(out,round(len(y)/sr,1))
