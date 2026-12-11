# speed.py D OUT F GAP : ganzes Voice (ohne Countdown-Luecke) auf F beschleunigen, Luecke bleibt GAP s
import json,sys,re,subprocess,os
D,OUT,F,SEC,F1=sys.argv[1],sys.argv[2],float(sys.argv[3]),float(sys.argv[4]),float(sys.argv[5]);os.makedirs(OUT,exist_ok=True)
M=json.load(open(f'{D}/words.json'));W=M['words'];si=0;cut=idx=None
for i,w in enumerate(W):
    if re.search(r'[.?!:]$',w['w']):
        if si==int(os.environ.get('HK','3')):
            # Schnitt NIE ins nächste Wort setzen (11.12.: Stotterer „Nu… r“): Einsatz des nächsten Worts im Audio suchen, 30 ms davor schneiden
            import numpy as np
            raw=subprocess.run(['ffmpeg','-v','error','-i',f'{D}/voice_tight.wav','-ac','1','-ar','16000','-f','s16le','-'],capture_output=True).stdout
            a=np.frombuffer(raw,np.int16).astype(np.float32);r=np.sqrt((a[:len(a)//160*160].reshape(-1,160)**2).mean(1));th=0.1*r.max()
            # leiseste Stelle (echte Pause) zwischen Satzende-0,2 s und +0,45 s suchen und dort schneiden
            lo=max(0,int(w['e']*100)-20);hi=min(len(r)-1,int(w['e']*100)+45)
            win=r[lo:hi+1];thq=0.05*r.max();best=None;run=0;bs=0
            for k,v in enumerate(win):
                if v<thq:
                    run+=1
                    if best is None or run>best[1]: best=(k-run+1,run)
                else: run=0
            if best and best[1]>=3: cut=(lo+best[0]+best[1]/2)/100
            else: cut=(lo+int(np.argmin(win)))/100
            idx=i+1;break
        si+=1
A=cut/F1;wa=[dict(w,s=round(w["s"]/F1,3),e=round(min(w["e"],cut)/F1,3)) for w in W[:idx]]
wb=[dict(w,s=round((w['s']-cut)/F+A+SEC,3),e=round((w['e']-cut)/F+A+SEC,3)) for w in W[idx:]]
dur=round(A+SEC+(M['duration']-cut)/F,3)
json.dump({'words':wa+wb,'duration':dur,'gap':[round(A,3),round(A+SEC,3)]},open(f'{OUT}/words.json','w'),ensure_ascii=False)
subprocess.check_call(['ffmpeg','-y','-v','error','-i',f'{D}/voice_tight.wav','-filter_complex',
 f"[0]atrim=0:{cut},asetpts=N/SR/TB,aresample=44100,aformat=channel_layouts=mono,atempo={F1}[a];[0]atrim={cut},asetpts=N/SR/TB,aresample=44100,aformat=channel_layouts=mono,atempo={F}[b];anullsrc=r=44100:cl=mono,atrim=0:{SEC}[s];[a][s][b]concat=n=3:v=0:a=1[o]",
 '-map','[o]','-ar','44100','-ac','1',f'{OUT}/voice_tight.wav'])
print(OUT,dur)
