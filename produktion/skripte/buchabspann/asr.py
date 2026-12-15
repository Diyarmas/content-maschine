import sys,subprocess,numpy as np
from faster_whisper import WhisperModel
m=WhisperModel('small',device='cpu',compute_type='int8')
for f in sys.argv[1:]:
    raw=subprocess.run(['ffmpeg','-nostdin','-v','error','-i',f,'-vn','-ac','1','-ar','16000','-f','s16le','-'],capture_output=True).stdout
    a=np.frombuffer(raw,np.int16).astype(np.float32)/32768
    segs,_=m.transcribe(a,language=__import__('os').environ.get('ASRL','de'),word_timestamps=True,condition_on_previous_text=False)
    print('==',f); print(' '.join(f'{w.word.strip()}@{w.start:.2f}' for s in segs for w in s.words))
