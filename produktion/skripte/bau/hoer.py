import sys,subprocess,numpy as np
from faster_whisper import WhisperModel
m=WhisperModel('small',device='cpu',compute_type='int8',cpu_threads=1)
for p in sys.argv[1:]:
    l=p[-6:-4];x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',p,'-ar','16000','-ac','1','-f','s16le','-'],capture_output=True).stdout,np.int16).astype(np.float32)/32768
    s,_=m.transcribe(x,language=l,beam_size=2);print('##',p.split('/')[-1]);print(' '.join(f'[{a.start:.1f}]{a.text.strip()}' for a in s),flush=True)
