# tonref.py <clip> : Serien mit immer gleichem Sprechertext (lebt3, wandel5k/r) gegen eine abgehoerte Referenzspur vergleichen statt 5x Whisper. Gibt 0 zurueck, wenn alle 5 Sprachen gleich klingen
import sys,wave,os,shutil,numpy as np
c=sys.argv[1];s=c.split('_')[0];g=s+('k' if c.endswith('k') else 'r') if s=='wandel5' else s;R='/home/claude/hq/jahr/tonref/';os.makedirs(R,exist_ok=True)
def rd(f): w=wave.open(f);return np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(np.float32)
if s not in('lebt3','wandel5'): sys.exit(1)
if len(sys.argv)>2:
    for l in('de','en','es','pt','fr'): shutil.copy(f'/tmp/hx/stm_{c}_{l}.wav',R+f'{g}_{l}.wav')
    print('Referenz',g);sys.exit(0)
o=[]
for l in('de','en','es','pt','fr'):
    r=R+f'{g}_{l}.wav'
    if not os.path.exists(r): sys.exit(1)
    a,b=rd(r),rd(f'/tmp/hx/stm_{c}_{l}.wav');n=1<<int(np.ceil(np.log2(len(a)+len(b))));k=np.fft.irfft(np.fft.rfft(a,n)*np.conj(np.fft.rfft(b,n)));m=float(k.max()/np.sqrt((a*a).sum()*(b*b).sum()));o.append((l,round(m,2),abs(len(a)-len(b))/16000))
print('Ton wie Referenz',g,o);sys.exit(0 if all(m>.8 and d<.3 for _,m,d in o) else 1)
