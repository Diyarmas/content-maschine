# hoer.py <dateien…> (name_<lang>.mp4): schreibt, was Whisper in der ganzen Datei hoert
import sys,subprocess;FI=sys.argv[1:];sys.path.insert(0,'/home/claude/content-maschine/produktion');sys.argv=['x'];import fcntl;LK=open('/tmp/hoer.lock','w');fcntl.flock(LK,2) # nur eine Spracherkennung gleichzeitig (Speicher)
import nachaufnahme as N,numpy as np
for p in FI:
    x=np.frombuffer(subprocess.run(['ffmpeg','-nostdin','-v','error','-i',p,'-ac','1','-ar',str(N.SR),'-f','f32le','-'],capture_output=True).stdout,np.float32);print(p.split('/')[-1][:-4],round(len(x)/N.SR,1),N.hoer(x,p[-6:-4],'')[1],flush=True)
