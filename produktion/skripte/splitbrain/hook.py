# hook.py D OUT factor gapSec [hookSrcDir]  -> OUT/voice_tight.wav + words.json (Hook 0-3 beschleunigt, Countdown-Luecke danach)
import json,sys,re,subprocess,os
D,OUT,F,SEC=sys.argv[1],sys.argv[2],float(sys.argv[3]),float(sys.argv[4]);HS=sys.argv[5] if len(sys.argv)>5 else D
os.makedirs(OUT,exist_ok=True)
def cutp(W,K=int(os.environ.get("HK","3"))):
    si=0
    for i,w in enumerate(W):
        if re.search(r'[.?!:]$',w['w']):
            if si==K: return w['e']+0.25,i+1
            si+=1
M=json.load(open(f'{D}/words.json'));H=json.load(open(f'{HS}/words.json'))
cut,idx=cutp(M['words']);hcut,hidx=cutp(H['words'])
A=hcut/F;wa=[dict(w,s=round(w['s']/F,3),e=round(min(w['e'],hcut)/F,3)) for w in H['words'][:hidx]]
wb=[dict(w,s=round(w['s']-cut+A+SEC,3),e=round(w['e']-cut+A+SEC,3)) for w in M['words'][idx:]]
dur=round(A+SEC+M['duration']-cut,3)
json.dump({'words':wa+wb,'duration':dur,'gap':[round(A,3),round(A+SEC,3)]},open(f'{OUT}/words.json','w'),ensure_ascii=False)
subprocess.check_call(['ffmpeg','-y','-v','error','-i',f'{HS}/voice_tight.wav','-i',f'{D}/voice_tight.wav','-filter_complex',
 f"[0]atrim=0:{hcut},asetpts=N/SR/TB,aresample=44100,aformat=channel_layouts=mono,atempo={F}[a];[1]atrim={cut},asetpts=N/SR/TB,aresample=44100,aformat=channel_layouts=mono[b];anullsrc=r=44100:cl=mono,atrim=0:{SEC}[s];[a][s][b]concat=n=3:v=0:a=1[o]",
 '-map','[o]','-ar','44100','-ac','1',f'{OUT}/voice_tight.wav'])
print(OUT,'hook',round(A,2),'gap',round(A,2),round(A+SEC,2),'dur',dur)
